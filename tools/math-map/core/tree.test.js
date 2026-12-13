import test from 'node:test';
import assert from 'node:assert/strict';
import { BRANCHES, LESSONS } from '../content/manifest.js';
import {
  buildBreadcrumbs,
  buildTree,
  collectAllBranchPaths,
  collectTimelineEvents,
  computeFitTransform,
  computeInitialExpandedPaths,
  computeZoomAtPoint,
  countDirectBranches,
  countLessons,
  countVisibleEnds,
  findNodeByPath,
  flattenTree,
  getAncestorPaths,
  getDeepestVisibleAncestor,
  getNextLesson,
  getParentPath,
  getPrevLesson,
  normalizePath,
} from './tree.js';
import {
  buildStructuredBlocks,
  isPromotableEquation,
  splitIntoSentences,
  tokenizeMathText,
} from './format-math.js';
import { buildSearchIndex, searchMathIndex, stripLatex } from './search.js';

import {
  computeAbsDistance,
  computeAmGm,
  computeAngleAddition,
  computeAntiderivativeFamily,
  computeArchimedesPolygon,
  computeArchimedesSolids,
  computeBayesTest,
  computeBinomialDist,
  computeBinomialExpansion,
  computeChainRule,
  computeChebyshevBound,
  computeCircleAngles,
  computeCircleRelation,
  computeCombinatorics,
  computeComplexOps,
  computeCompoundVsSimple,
  computeCoordinateMetrics,
  computeCubicAnalysis,
  computeDecimalExpansion,
  computeDivisionRemainder,
  computeEigen2x2,
  computeEuclideanSteps,
  computeExpLogEq,
  computeFibonacciRecurrence,
  computeFourierWave,
  computeGramSchmidt2D,
  computeHornerDivision,
  computeHyperbolaAsymptotes,
  computeImproperPIntegral,
  computeInclusionExclusion,
  computeLimitApproach,
  computeLineEquation,
  computeMatrix2x2,
  computeModularOps,
  computeMvtCubic,
  computeNormalProb,
  computeOdeSolution,
  computeOrderOfOperations,
  computeParallelogramMetrics,
  computePigeonhole,
  computePolyIdentities,
  computePowerLadder,
  computeProgression,
  computeProportion,
  computePSeries,
  computeQuadraticForm,
  computeQuadraticFunction,
  computeQuadraticInequality,
  computeRadicalEq,
  computeRiemannSquare,
  computeScientificProduct,
  computeSecantTangent,
  computeSieveStates,
  computeSimilarity,
  computeSurfaceGradient,
  computeTaylorApprox,
  computeTriangleCongruence,
  computeTriangleCoords,
  computeTriangleLaw,
  computeTrigRatios,
  computeTwoDiceProb,
  computeVectorMetrics,
  computeVectorSpan,
  computeVolumeRevolution,
  computeGraphDegrees,
  computeInductionStep,
  computeKruskalMst,
  computePlanarEuler,
  computeSetOperations,
  computeTruthTable,
  evaluateSqrt2Approx,
  formatFactorizationLatex,
  gcd,
  primeFactorize,
  solveLinearEquation,
  solveLinearSystem2x2,
  solveQuadraticEquation,
} from './math-labs.js';

test('normalizePath strips hashes and leading/trailing slashes', () => {
  assert.equal(normalizePath('#/mathematics/algebra/'), 'mathematics/algebra');
  assert.equal(normalizePath('#mathematics'), 'mathematics');
  assert.equal(normalizePath(''), '');
});

test('buildTree constructs hierarchy and counts all lessons', () => {
  const root = buildTree(BRANCHES, LESSONS);
  assert.equal(root.path, 'mathematics');
  assert.equal(countLessons(root), Object.keys(LESSONS).length);
  assert.ok(flattenTree(root).length > Object.keys(LESSONS).length);
});

test('findNodeByPath, getParentPath, getAncestorPaths, and buildBreadcrumbs resolve lesson paths', () => {
  const root = buildTree(BRANCHES, LESSONS);
  const lessonPath = 'mathematics/arithmetic/natural/peano-axioms';
  const node = findNodeByPath(root, lessonPath);
  assert.ok(node);
  assert.equal(node.type, 'lesson');
  assert.equal(getParentPath(lessonPath), 'mathematics/arithmetic/natural');
  assert.equal(getParentPath('mathematics'), null);

  assert.deepEqual(getAncestorPaths(lessonPath), [
    'mathematics',
    'mathematics/arithmetic',
    'mathematics/arithmetic/natural',
    'mathematics/arithmetic/natural/peano-axioms',
  ]);

  const crumbs = buildBreadcrumbs(root, lessonPath);
  assert.equal(crumbs.length, 4);
  assert.equal(crumbs[0].path, 'mathematics');
  assert.equal(crumbs[3].path, lessonPath);
});

test('collectTimelineEvents returns lessons in chronological order and scopes to subtrees', () => {
  const root = buildTree(BRANCHES, LESSONS);
  const allEvents = collectTimelineEvents(root);
  assert.equal(allEvents.length, 84);
  assert.deepEqual(
    allEvents.map((e) => e.year),
    [-20000, -2000, -1650, -600, -585, -530, -500, -370, -300, -298, -295, -285, -280, -275, -240, -225, -222, -220, -200, -140, 628, 820, 830, 1202, 1350, 1545, 1557, 1572, 1575, 1579, 1585, 1591, 1614, 1629, 1631, 1635, 1636, 1637, 1638, 1639, 1654, 1655, 1665, 1666, 1683, 1684, 1690, 1691, 1708, 1713, 1715, 1733, 1734, 1736, 1747, 1748, 1749, 1750, 1752, 1763, 1764, 1768, 1785, 1797, 1801, 1806, 1807, 1817, 1821, 1823, 1829, 1834, 1844, 1847, 1852, 1857, 1858, 1867, 1874, 1879, 1881, 1889, 1904, 1907]
  );

  const arithmetic = findNodeByPath(root, 'mathematics/arithmetic');
  const arithmeticEvents = collectTimelineEvents(arithmetic);
  assert.equal(arithmeticEvents.length, 21);
  assert.deepEqual(
    arithmeticEvents.map((e) => e.year),
    [-20000, -2000, -1650, -500, -370, -300, -295, -285, -240, -220, -200, 628, 1557, 1585, 1614, 1637, 1683, 1801, 1806, 1829, 1889]
  );

  const geometry = findNodeByPath(root, 'mathematics/geometry');
  const geometryEvents = collectTimelineEvents(geometry);
  assert.equal(geometryEvents.length, 15);
  assert.deepEqual(
    geometryEvents.map((e) => e.year),
    [-600, -585, -530, -298, -280, -275, -225, -222, -140, 1579, 1636, 1638, 1639, 1749, 1881]
  );

  const algebra = findNodeByPath(root, 'mathematics/algebra');
  const algebraEvents = collectTimelineEvents(algebra);
  assert.equal(algebraEvents.length, 16);
  assert.deepEqual(
    algebraEvents.map((e) => e.year),
    [820, 830, 1545, 1572, 1591, 1631, 1747, 1750, 1764, 1785, 1844, 1852, 1858, 1879, 1904, 1907]
  );

  const combinatorics = findNodeByPath(root, 'mathematics/combinatorics');
  const combinatoricsEvents = collectTimelineEvents(combinatorics);
  assert.equal(combinatoricsEvents.length, 10);
  assert.deepEqual(
    combinatoricsEvents.map((e) => e.year),
    [1202, 1654, 1655, 1665, 1708, 1713, 1733, 1763, 1834, 1867]
  );

  const analysis = findNodeByPath(root, 'mathematics/analysis');
  const analysisEvents = collectTimelineEvents(analysis);
  assert.equal(analysisEvents.length, 16);
  assert.deepEqual(
    analysisEvents.map((e) => e.year),
    [1350, 1629, 1635, 1666, 1684, 1690, 1691, 1715, 1734, 1748, 1768, 1797, 1807, 1817, 1821, 1823]
  );

  const discrete = findNodeByPath(root, 'mathematics/discrete');
  const discreteEvents = collectTimelineEvents(discrete);
  assert.equal(discreteEvents.length, 6);
  assert.deepEqual(
    discreteEvents.map((e) => e.year),
    [1575, 1736, 1752, 1847, 1857, 1874]
  );
});

test('getPrevLesson and getNextLesson traverse lessons in tree order', () => {
  const root = buildTree(BRANCHES, LESSONS);
  const seq = [
    'mathematics/arithmetic/natural/counting',
    'mathematics/arithmetic/natural/addition-and-multiplication',
    'mathematics/arithmetic/natural/order-of-operations',
    'mathematics/arithmetic/natural/division-with-remainder',
    'mathematics/arithmetic/natural/zero-and-place-value',
    'mathematics/arithmetic/natural/peano-axioms',
    'mathematics/arithmetic/integers/negative-numbers',
    'mathematics/arithmetic/integers/absolute-value',
    'mathematics/arithmetic/integers/divisibility',
    'mathematics/arithmetic/integers/primes-and-factorization',
    'mathematics/arithmetic/integers/euclidean-algorithm',
    'mathematics/arithmetic/integers/modular-arithmetic',
    'mathematics/arithmetic/rational/fractions',
    'mathematics/arithmetic/rational/decimals-and-percentages',
    'mathematics/arithmetic/rational/ratios-and-proportions',
    'mathematics/arithmetic/rational/percentages-and-means',
    'mathematics/arithmetic/real/irrational-numbers',
    'mathematics/arithmetic/real/powers-and-roots',
    'mathematics/arithmetic/real/scientific-notation',
    'mathematics/arithmetic/real/logarithms',
    'mathematics/arithmetic/real/number-inequalities',
    'mathematics/geometry/euclidean/lines-and-angles',
    'mathematics/geometry/euclidean/congruent-triangles',
    'mathematics/geometry/euclidean/pythagorean-theorem',
    'mathematics/geometry/euclidean/quadrilaterals',
    'mathematics/geometry/euclidean/area-and-circle',
    'mathematics/geometry/euclidean/circle-angles-and-tangents',
    'mathematics/geometry/euclidean/similar-triangles',
    'mathematics/geometry/euclidean/solid-geometry-and-volumes',
    'mathematics/geometry/analytic/coordinate-plane',
    'mathematics/geometry/analytic/line-equation',
    'mathematics/geometry/analytic/circle-equation',
    'mathematics/geometry/analytic/vectors-in-the-plane',
    'mathematics/geometry/trigonometry/sine-and-cosine',
    'mathematics/geometry/trigonometry/law-of-cosines-and-sines',
    'mathematics/geometry/trigonometry/trigonometric-identities',
    'mathematics/algebra/elementary/linear-equations',
    'mathematics/algebra/elementary/polynomials-and-identities',
    'mathematics/algebra/elementary/quadratic-equations',
    'mathematics/algebra/elementary/polynomial-roots-bezout-and-horner',
    'mathematics/algebra/elementary/algebraic-inequalities',
    'mathematics/algebra/elementary/systems-of-linear-equations',
    'mathematics/algebra/elementary/rational-and-radical-equations',
    'mathematics/algebra/elementary/sequences-and-progressions',
    'mathematics/algebra/elementary/exponential-and-logarithmic-equations',
    'mathematics/algebra/elementary/complex-numbers',
    'mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence',
    'mathematics/algebra/linear/matrices/determinants-and-inverses',
    'mathematics/algebra/linear/matrices/rank',
    'mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors',
    'mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt',
    'mathematics/algebra/linear/matrices/quadratic-forms-and-sylvester',
    'mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles',
    'mathematics/combinatorics/counting-methods/permutations-and-combinations',
    'mathematics/combinatorics/counting-methods/binomial-theorem',
    'mathematics/combinatorics/counting-methods/inclusion-exclusion-and-derangements',
    'mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions',
    'mathematics/combinatorics/probability/classical-probability',
    'mathematics/combinatorics/probability/conditional-probability-and-bayes',
    'mathematics/combinatorics/probability/random-variables-and-binomial-distribution',
    'mathematics/combinatorics/probability/normal-distribution-and-central-limit',
    'mathematics/combinatorics/probability/law-of-large-numbers-and-statistics',
    'mathematics/analysis/functions/functions-and-graphs',
    'mathematics/analysis/functions/limits-and-continuity',
    'mathematics/analysis/functions/asymptotes-and-limits-at-infinity',
    'mathematics/analysis/functions/infinite-series-and-convergence',
    'mathematics/analysis/functions/fourier-series-and-harmonics',
    'mathematics/analysis/differential/derivatives',
    'mathematics/analysis/differential/differentiation-rules-and-chain-rule',
    'mathematics/analysis/differential/extrema-concavity-and-optimization',
    'mathematics/analysis/differential/mean-value-theorem-and-lhopital',
    'mathematics/analysis/differential/taylor-series-and-approximations',
    'mathematics/analysis/differential/multivariable-calculus-and-gradients',
    'mathematics/analysis/integral/definite-integrals',
    'mathematics/analysis/integral/indefinite-integrals-and-techniques',
    'mathematics/analysis/integral/applications-of-integrals-and-volumes',
    'mathematics/analysis/integral/improper-integrals-and-convergence',
    'mathematics/analysis/integral/ordinary-differential-equations',
    'mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan',
    'mathematics/discrete/logic-and-sets/sets-relations-and-functions',
    'mathematics/discrete/logic-and-sets/mathematical-induction',
    'mathematics/discrete/graph-theory/graphs-and-handshaking-lemma',
    'mathematics/discrete/graph-theory/trees-and-spanning-trees',
    'mathematics/discrete/graph-theory/planar-graphs-and-euler-formula',
  ];
  assert.equal(getPrevLesson(root, seq[0]), null);
  for (let i = 0; i < seq.length - 1; i++) {
    assert.equal(getNextLesson(root, seq[i])?.path, seq[i + 1]);
    assert.equal(getPrevLesson(root, seq[i + 1])?.path, seq[i]);
  }
  assert.equal(getNextLesson(root, seq[seq.length - 1]), null);
});

test('math-labs pure helpers compute gcd, prime factorization, sieve, triangle geometry, decimals, sqrt2, powers, euclid, archimedes, and linear equations', () => {
  assert.equal(gcd(12, 18), 6);
  assert.equal(gcd(7, 13), 1);

  assert.deepEqual(primeFactorize(60), [
    { prime: 2, exp: 2 },
    { prime: 3, exp: 1 },
    { prime: 5, exp: 1 },
  ]);
  assert.equal(formatFactorizationLatex(84), '2^{2} \\cdot 3 \\cdot 7');
  assert.equal(formatFactorizationLatex(53), '53');

  const sieve = computeSieveStates(50, [2, 3, 5, 7]);
  const primesLeft = Array.from(sieve.entries())
    .filter(([, st]) => st.status !== 'composite')
    .map(([n]) => n);
  assert.equal(primesLeft.length, 15);
  assert.equal(primesLeft[0], 2);
  assert.equal(primesLeft[primesLeft.length - 1], 47);

  const tri = computeTriangleCoords(60, 60);
  assert.ok(tri.cy < tri.ay);
  assert.ok(Math.abs(tri.cx - (tri.ax + tri.bx) / 2) < 1e-6);

  const decQuarter = computeDecimalExpansion(1, 4);
  assert.equal(decQuarter.isTerminating, true);
  assert.equal(decQuarter.latex, '0.25');
  assert.equal(decQuarter.percentStr, '25');

  const decSeventh = computeDecimalExpansion(1, 7);
  assert.equal(decSeventh.isTerminating, false);
  assert.equal(decSeventh.repeating, '142857');
  assert.equal(decSeventh.latex, '0.\\overline{142857}');

  const decMixed = computeDecimalExpansion(5, 6);
  assert.equal(decMixed.isTerminating, false);
  assert.equal(decMixed.nonRepeating, '8');
  assert.equal(decMixed.repeating, '3');

  const approx = evaluateSqrt2Approx(17, 12);
  assert.equal(approx.gap, 1);
  assert.equal(approx.side, 'above');
  assert.ok(approx.error < 0.003);

  const ladder = computePowerLadder(2, -2, 3);
  assert.equal(ladder.length, 6);
  assert.equal(ladder[0].label, '8');
  assert.equal(ladder[3].label, '1');
  assert.equal(ladder[5].label, '1/4');

  const euc = computeEuclideanSteps(252, 105);
  assert.equal(euc.gcd, 21);
  assert.equal(euc.lcm, 1260);
  assert.equal(euc.steps.length, 3);

  const arch = computeArchimedesPolygon(12, 5);
  assert.ok(arch.piApprox > 3.0 && arch.piApprox < Math.PI);
  assert.ok(arch.coveragePct > 95);

  const lin = solveLinearEquation(3, -7, 11);
  assert.equal(lin.status, 'unique');
  assert.equal(lin.value, 6);
  assert.equal(lin.latex, '6');

  const linNone = solveLinearEquation(0, 4, 9);
  assert.equal(linNone.status, 'none');

  const sim = computeSimilarity(3, 4, 2);
  assert.equal(sim.aPrime, 6);
  assert.equal(sim.bPrime, 8);
  assert.equal(sim.area, 6);
  assert.equal(sim.areaPrime, 24);
  assert.equal(sim.areaRatio, 4);

  const coord = computeCoordinateMetrics(1, 2, 4, 6);
  assert.equal(coord.dist, 5);
  assert.equal(coord.isExactInt, true);
  assert.equal(coord.midX, 2.5);
  assert.equal(coord.midY, 4);

  const quadTwo = solveQuadraticEquation(1, -5, 6);
  assert.equal(quadTwo.discriminant, 1);
  assert.equal(quadTwo.status, 'two');
  assert.deepEqual(quadTwo.roots, [2, 3]);

  const quadOne = solveQuadraticEquation(1, -4, 4);
  assert.equal(quadOne.status, 'one');
  assert.deepEqual(quadOne.roots, [2]);

  const quadNone = solveQuadraticEquation(1, 0, 4);
  assert.equal(quadNone.status, 'none');

  const sysUnique = solveLinearSystem2x2(1, 1, 5, 1, -1, 1);
  assert.equal(sysUnique.status, 'unique');
  assert.equal(sysUnique.x, 3);
  assert.equal(sysUnique.y, 2);

  const sysPar = solveLinearSystem2x2(1, 2, 4, 2, 4, 10);
  assert.equal(sysPar.status, 'none');

  const sysSame = solveLinearSystem2x2(1, 1, 3, 2, 2, 6);
  assert.equal(sysSame.status, 'infinite');

  const line = computeLineEquation(2, -4);
  assert.equal(line.xIntercept, 2);
  assert.equal(line.perpSlope, -0.5);
  assert.equal(line.direction, 'rising');

  const trig = computeTrigRatios(30);
  assert.ok(Math.abs(trig.sinVal - 0.5) < 1e-9);
  assert.ok(Math.abs(trig.sumSq - 1) < 1e-12);

  const comb = computeCombinatorics(6, 2);
  assert.equal(comb.factorialN, 720);
  assert.equal(comb.variations, 30);
  assert.equal(comb.combinations, 15);
  assert.equal(comb.rows[5][2], 10);

  const diceEq = computeTwoDiceProb(7, 'eq');
  assert.equal(diceEq.favorable, 6);
  assert.equal(diceEq.num, 1);
  assert.equal(diceEq.den, 6);
  assert.equal(diceEq.compNum, 5);
  assert.equal(diceEq.compDen, 6);

  const diceGe = computeTwoDiceProb(10, 'ge');
  assert.equal(diceGe.favorable, 6);

  const fn = computeQuadraticFunction(1, -4, 3, 2);
  assert.equal(fn.vx, 2);
  assert.equal(fn.vy, -1);
  assert.equal(fn.y0, -1);
  assert.deepEqual(fn.roots, [1, 3]);
  assert.equal(fn.opensUp, true);

  const lim = computeLimitApproach(3, 0.1);
  assert.equal(lim.limit, 6);
  assert.ok(Math.abs(lim.fLeft - 5.9) < 1e-9);
  assert.ok(Math.abs(lim.fRight - 6.1) < 1e-9);

  const der = computeSecantTangent(2, 0.5);
  assert.equal(der.tangentSlope, 4);
  assert.equal(der.secantSlope, 4.5);
  assert.equal(der.error, 0.5);

  const intg = computeRiemannSquare(3, 12);
  assert.equal(intg.exact, 9);
  assert.equal(intg.rects.length, 12);
  assert.ok(intg.midError < 0.02);

  const ops = computeOrderOfOperations(2, 3, 4);
  assert.equal(ops.withoutParens, 50);
  assert.equal(ops.withParens, 80);
  assert.equal(ops.gap, 30);

  const absOpp = computeAbsDistance(-4, 3);
  assert.equal(absOpp.distance, 7);
  assert.equal(absOpp.absSum, 1);
  assert.equal(absOpp.sumAbs, 7);
  assert.equal(absOpp.isStrict, true);

  const absSame = computeAbsDistance(2, 6);
  assert.equal(absSame.isStrict, false);

  const prop = computeProportion(3, 5, 12);
  assert.equal(prop.x, 20);
  assert.equal(prop.xLatex, '20');
  assert.equal(prop.scale, 4);
  assert.equal(prop.crossProduct, 60);

  const propFrac = computeProportion(4, 9, 6);
  assert.equal(propFrac.xNum, 27);
  assert.equal(propFrac.xDen, 2);

  const sciCarry = computeScientificProduct(3, 8, 5, 2);
  assert.equal(sciCarry.rawMantissa, 15);
  assert.equal(sciCarry.carried, true);
  assert.equal(sciCarry.normMantissa, 1.5);
  assert.equal(sciCarry.normExp, 11);

  const sciPlain = computeScientificProduct(2, 6, 4, 3);
  assert.equal(sciPlain.carried, false);
  assert.equal(sciPlain.normMantissa, 8);
  assert.equal(sciPlain.normExp, 9);

  const divr = computeDivisionRemainder(47, 6);
  assert.equal(divr.q, 7);
  assert.equal(divr.r, 5);
  assert.equal(divr.isExact, false);

  const divrExact = computeDivisionRemainder(24, 6);
  assert.equal(divrExact.q, 4);
  assert.equal(divrExact.r, 0);
  assert.equal(divrExact.isExact, true);

  const modOps = computeModularOps(9, 5, 12);
  assert.equal(modOps.sumMod, 2);
  assert.equal(modOps.prodMod, 9);
  assert.equal(modOps.wraps, 1);

  const pct = computeCompoundVsSimple(1000, 10, 3);
  assert.equal(pct.simple, 1300);
  assert.equal(pct.compound, 1331);
  assert.equal(pct.bonus, 31);
  assert.equal(pct.series.length, 4);

  const amgmDiff = computeAmGm(4, 9);
  assert.equal(amgmDiff.am, 6.5);
  assert.equal(amgmDiff.gm, 6);
  assert.ok(Math.abs(amgmDiff.gap - 0.5) < 1e-9);
  assert.equal(amgmDiff.isEqual, false);

  const amgmEq = computeAmGm(6, 6);
  assert.equal(amgmEq.isEqual, true);
  assert.equal(amgmEq.gap, 0);

  const cong = computeTriangleCongruence(3, 4, 90);
  assert.ok(Math.abs(cong.c - 5) < 1e-9);
  assert.ok(Math.abs(cong.area - 6) < 1e-9);

  const quadSq = computeParallelogramMetrics(6, 6, 90);
  assert.equal(quadSq.kind, 'square');
  assert.equal(quadSq.area, 36);
  assert.ok(Math.abs(quadSq.d1 - quadSq.d2) < 1e-9);

  const quadRhomb = computeParallelogramMetrics(6, 6, 60);
  assert.equal(quadRhomb.kind, 'rhombus');

  const cirOn = computeCircleRelation(0, 0, 5, 3, 4);
  assert.equal(cirOn.position, 'on');
  assert.equal(cirOn.distSq, 25);

  const cirIn = computeCircleRelation(1, -1, 4, 2, 1);
  assert.equal(cirIn.position, 'inside');

  const cosLaw = computeTriangleLaw(5, 8, 60);
  assert.ok(Math.abs(cosLaw.c - 7) < 1e-9);
  assert.equal(cosLaw.angleType, 'acute');

  const cosObtuse = computeTriangleLaw(3, 5, 120);
  assert.ok(Math.abs(cosObtuse.c - 7) < 1e-9);
  assert.equal(cosObtuse.angleType, 'obtuse');

  const cAng = computeCircleAngles(180);
  assert.equal(cAng.inscribedDeg, 90);
  assert.equal(cAng.isRight, true);

  const solids = computeArchimedesSolids(3);
  assert.equal(solids.h, 6);
  assert.equal(solids.coneCoeff, 18);
  assert.equal(solids.sphereCoeff, 36);
  assert.equal(solids.cylCoeff, 54);
  assert.equal(solids.sphereAreaCoeff, 36);

  const vecPerp = computeVectorMetrics(3, 1, -1, 3);
  assert.equal(vecPerp.dot, 0);
  assert.equal(vecPerp.relation, 'perp');
  assert.ok(Math.abs(vecPerp.angleDeg - 90) < 1e-9);

  const trigAdd = computeAngleAddition(45, 30);
  assert.equal(trigAdd.sumDeg, 75);
  assert.ok(Math.abs(trigAdd.sinSum - Math.sin((75 * Math.PI) / 180)) < 1e-9);
  assert.ok(Math.abs(trigAdd.sin2Alpha - 1) < 1e-9);
  assert.ok(Math.abs(trigAdd.cos2Alpha) < 1e-9);

  const poly = computePolyIdentities(6, 3);
  assert.equal(poly.sumSq, 81);
  assert.equal(poly.twoAB, 36);
  assert.equal(poly.diffSq, 27);

  const ineqInner = computeQuadraticInequality(-1, 3, 'lt');
  assert.equal(ineqInner.region, 'inner');
  assert.equal(ineqInner.lo, -1);
  assert.equal(ineqInner.hi, 3);

  const ineqSame = computeQuadraticInequality(2, 2, 'gt');
  assert.equal(ineqSame.same, true);
  assert.equal(ineqSame.region, 'all-except');

  const progArith = computeProgression('arith', 1, 2, 7);
  assert.equal(progArith.last, 13);
  assert.equal(progArith.sum, 49);

  const progGeo = computeProgression('geo', 8, 0.5, 6);
  assert.equal(progGeo.infSum, 16);

  const matInv = computeMatrix2x2(3, 1, 2, 2);
  assert.equal(matInv.det, 4);
  assert.equal(matInv.invertible, true);
  assert.equal(matInv.orientation, 'preserved');

  const matSing = computeMatrix2x2(2, 4, 1, 2);
  assert.equal(matSing.det, 0);
  assert.equal(matSing.invertible, false);

  const radExt = computeRadicalEq(3, 1);
  assert.equal(radExt.validRoots.length, 1);
  assert.equal(radExt.validRoots[0].x, 1);
  assert.equal(radExt.extraneousRoots.length, 1);
  assert.equal(radExt.extraneousRoots[0].x, -2);

  const radTwo = computeRadicalEq(0, 0);
  assert.equal(radTwo.validRoots.length, 2);
  assert.equal(radTwo.extraneousRoots.length, 0);

  const radNone = computeRadicalEq(1, 2);
  assert.equal(radNone.validRoots.length, 0);
  assert.ok(radNone.disc < 0);

  const expExact = computeExpLogEq(2, 8);
  assert.equal(expExact.hasSolution, true);
  assert.equal(expExact.isExactInt, true);
  assert.equal(Math.round(expExact.x), 3);

  const expDec = computeExpLogEq(0.5, 4);
  assert.equal(expDec.isIncreasing, false);
  assert.equal(Math.round(expDec.x), -2);

  const expNone = computeExpLogEq(2, -2);
  assert.equal(expNone.hasSolution, false);
  assert.equal(expNone.x, null);

  const cplx = computeComplexOps(2, 1, 1, 2);
  assert.deepEqual(cplx.sum, { re: 3, im: 3 });
  assert.deepEqual(cplx.prod, { re: 0, im: 5 });
  assert.ok(Math.abs(cplx.modProd - cplx.mod1 * cplx.mod2) < 1e-9);

  const eigTri = computeEigen2x2(3, 1, 0, 2);
  assert.equal(eigTri.type, 'two-real');
  assert.equal(eigTri.trace, 5);
  assert.equal(eigTri.det, 6);
  assert.deepEqual(eigTri.lambdas, [3, 2]);

  const eigRot = computeEigen2x2(0, -1, 1, 0);
  assert.equal(eigRot.type, 'complex');
  assert.equal(eigRot.realPart, 0);
  assert.equal(eigRot.imagPart, 1);

  const pig = computePigeonhole(10, 4);
  assert.equal(pig.minMax, 3);
  assert.equal(pig.guaranteedCollision, true);
  assert.deepEqual(pig.counts, [3, 3, 2, 2]);
  assert.equal(pig.worstCaseForSame, 9);

  const pigWeek = computePigeonhole(25, 7);
  assert.equal(pigWeek.n, 25);
  assert.equal(pigWeek.minMax, 4);

  const pigSafe = computePigeonhole(4, 5);
  assert.equal(pigSafe.guaranteedCollision, false);
  assert.equal(pigSafe.minMax, 1);

  const binExp = computeBinomialExpansion(4, 1, 2);
  assert.equal(binExp.coeffSum, 16);
  assert.equal(binExp.total, 81);
  assert.equal(binExp.terms.length, 5);

  const binAlt = computeBinomialExpansion(4, 1, -1);
  assert.equal(binAlt.total, 0);

  const bayes = computeBayesTest(2, 95, 5);
  assert.ok(Math.abs(bayes.posterior - 0.019 / 0.068) < 1e-9);
  assert.ok(bayes.posteriorPct > 27.9 && bayes.posteriorPct < 28.0);

  const bdist = computeBinomialDist(10, 50);
  assert.equal(bdist.mean, 5);
  assert.equal(bdist.variance, 2.5);
  assert.equal(bdist.modeK, 5);
  assert.equal(bdist.probs.length, 11);
  const probSum = bdist.probs.reduce((acc, item) => acc + item.prob, 0);
  assert.ok(Math.abs(probSum - 1) < 1e-9);

  const asy = computeHyperbolaAsymptotes(2, 1, 1);
  assert.equal(asy.vert, 1);
  assert.equal(asy.horiz, 2);
  assert.equal(asy.residue, 3);
  assert.equal(asy.isDegenerate, false);
  assert.equal(asy.evalAt(4), 3);

  const asyDeg = computeHyperbolaAsymptotes(2, -2, 1);
  assert.equal(asyDeg.isDegenerate, true);

  const chn = computeChainRule(2, 1, 3, 1);
  assert.equal(chn.u, 3);
  assert.equal(chn.y, 27);
  assert.equal(chn.duDx, 2);
  assert.equal(chn.dyDu, 27);
  assert.equal(chn.dyDx, 54);

  const ext = computeCubicAnalysis(1, 0);
  assert.equal(ext.hasExtrema, true);
  assert.equal(ext.localMax.x, -1);
  assert.equal(ext.localMax.y, 2);
  assert.equal(ext.localMin.x, 1);
  assert.equal(ext.localMin.y, -2);

  const extInf = computeCubicAnalysis(0, 2);
  assert.equal(extInf.hasExtrema, false);
  assert.equal(extInf.inflection.y, 2);

  const anti = computeAntiderivativeFamily(3, 2, -1);
  assert.equal(anti.slopeAt1, 5);
  assert.equal(anti.valueAt1, 1);
  assert.equal(anti.evalF(2, 0), 12);

  const pConv = computePSeries(2, 16);
  assert.equal(pConv.converges, true);
  assert.equal(pConv.partialSums.length, 16);
  assert.ok(Math.abs(pConv.limitApprox - (Math.PI * Math.PI) / 6) < 1e-6);
  assert.ok(pConv.sum < pConv.limitApprox);

  const pDiv = computePSeries(1, 10);
  assert.equal(pDiv.converges, false);
  assert.equal(pDiv.limitApprox, null);

  const mvt = computeMvtCubic(0, 2);
  assert.equal(mvt.secantSlope, 4);
  assert.ok(Math.abs(mvt.c - Math.sqrt(4 / 3)) < 1e-9);

  const taySin = computeTaylorApprox('sin', 5, 1);
  assert.ok(taySin.error < 0.0005);

  const tayExp = computeTaylorApprox('exp', 4, 1);
  assert.ok(Math.abs(tayExp.approxVal - 65 / 24) < 1e-9);

  const volCone = computeVolumeRevolution('cone', 3, 6, 10);
  assert.equal(volCone.exactCoeff, 18);
  assert.ok(volCone.errorPct < 1);

  const volPara = computeVolumeRevolution('paraboloid', 3, 6, 10);
  assert.equal(volPara.exactCoeff, 27);
  assert.ok(volPara.errorPct < 0.01);

  const ie60 = computeInclusionExclusion(60, 2, 3, 5);
  assert.equal(ie60.unionCount, 44);
  assert.equal(ie60.outside, 16);
  assert.equal(ie60.countABC, 2);
  assert.equal(ie60.onlyA + ie60.onlyB + ie60.onlyC + ie60.onlyAB + ie60.onlyAC + ie60.onlyBC + ie60.countABC, 44);

  const fib = computeFibonacciRecurrence(0, 1, 10);
  assert.equal(fib.lastVal, 55);
  assert.ok(fib.ratioError < 0.0006);

  const luc = computeFibonacciRecurrence(2, 1, 8);
  assert.equal(luc.lastVal, 47);

  const nrm1 = computeNormalProb(-1, 1);
  assert.ok(Math.abs(nrm1.probPct - 68.2689) < 0.01);

  const nrm2 = computeNormalProb(-2, 2);
  assert.ok(Math.abs(nrm2.probPct - 95.4499) < 0.01);

  const cheb = computeChebyshevBound(50, 200, 2);
  assert.equal(cheb.insideMinPct, 75);
  assert.ok(cheb.runningFreqs.length > 10);
  assert.ok(cheb.deviation < 0.15);

  const hornerRoot = computeHornerDivision(-6, 11, -6, 1);
  assert.equal(hornerRoot.isRoot, true);
  assert.equal(hornerRoot.remainder, 0);
  assert.deepEqual(hornerRoot.quotient, [1, -5, 6]);

  const hornerRem = computeHornerDivision(-2, -5, 6, 2);
  assert.equal(hornerRem.isRoot, false);
  assert.equal(hornerRem.remainder, -4);

  const vspanOk = computeVectorSpan(2, 1, 1, 3, 5, 5);
  assert.equal(vspanOk.isBasis, true);
  assert.equal(vspanOk.det, 5);
  assert.equal(vspanOk.alpha, 2);
  assert.equal(vspanOk.beta, 1);

  const vspanDep = computeVectorSpan(2, 1, 4, 2, 3, 2);
  assert.equal(vspanDep.isBasis, false);
  assert.equal(vspanDep.spanDim, 1);

  const gs = computeGramSchmidt2D(3, 1, 1, 3);
  assert.equal(gs.isIndependent, true);
  assert.ok(Math.abs(gs.dotCheck) < 1e-9);
  assert.ok(Math.abs(Math.hypot(gs.e1.x, gs.e1.y) - 1) < 1e-9);
  assert.ok(Math.abs(Math.hypot(gs.e2.x, gs.e2.y) - 1) < 1e-9);

  const qfPos = computeQuadraticForm(2, 1, 2);
  assert.equal(qfPos.kind, 'pos-def');
  assert.equal(qfPos.d1, 2);
  assert.equal(qfPos.d2, 3);

  const qfIndef = computeQuadraticForm(1, 2, 1);
  assert.equal(qfIndef.kind, 'indefinite');
  assert.equal(qfIndef.d2, -3);

  const qfNeg = computeQuadraticForm(-3, 1, -2);
  assert.equal(qfNeg.kind, 'neg-def');
  assert.equal(qfNeg.d2, 5);

  const impConv = computeImproperPIntegral(2.0, 10.0);
  assert.equal(impConv.converges, true);
  assert.ok(Math.abs(impConv.partialArea - 0.9) < 1e-9);
  assert.ok(Math.abs(impConv.limitArea - 1.0) < 1e-9);
  assert.ok(Math.abs(impConv.limitVol - Math.PI) < 1e-9);

  const impDiv = computeImproperPIntegral(1.0, Math.E);
  assert.equal(impDiv.converges, false);
  assert.equal(impDiv.limitArea, Infinity);

  const odeExp = computeOdeSolution('exp', 0.5, 2.0);
  assert.ok(Math.abs(odeExp.exactAt(2) - 2 * Math.E) < 1e-9);
  assert.equal(odeExp.eulerPts.length, 11);

  const odeLog = computeOdeSolution('logistic', 1.0, 2.0);
  assert.ok(odeLog.exactAt(4) > 3.8 && odeLog.exactAt(4) < 4.0);

  const surfPar = computeSurfaceGradient('paraboloid', 1.0, 1.0);
  assert.equal(surfPar.z0, 1.0);
  assert.equal(surfPar.fx, 1.0);
  assert.equal(surfPar.fy, 1.0);
  assert.ok(Math.abs(surfPar.gradMag - Math.SQRT2) < 1e-9);

  const surfSad = computeSurfaceGradient('saddle', 1.0, 1.0);
  assert.equal(surfSad.z0, 0);
  assert.equal(surfSad.fy, -1.0);

  const fourSq = computeFourierWave('square', 5);
  assert.equal(fourSq.terms.length, 5);
  assert.equal(fourSq.terms[0].k, 1);
  assert.equal(fourSq.terms[4].k, 9);
  assert.ok(fourSq.energyPct > 94 && fourSq.energyPct < 100);
  assert.ok(fourSq.evalAt(Math.PI / 2) > 0.9 && fourSq.evalAt(Math.PI / 2) < 1.15);

  const tt = computeTruthTable('demorgan-and');
  assert.equal(tt.rows.length, 4);
  assert.equal(tt.allEqual, true);
  assert.deepEqual(
    tt.rows.map((r) => r.left),
    [0, 1, 1, 1]
  );

  const ttOr = computeTruthTable('demorgan-or');
  assert.equal(ttOr.allEqual, true);
  assert.deepEqual(
    ttOr.rows.map((r) => r.left),
    [0, 0, 0, 1]
  );

  const sets = computeSetOperations([1, 2, 3, 4], [3, 4, 5, 6]);
  assert.deepEqual(sets.union, [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(sets.intersection, [3, 4]);
  assert.deepEqual(sets.diffAB, [1, 2]);
  assert.deepEqual(sets.symDiff, [1, 2, 5, 6]);
  assert.equal(sets.ieValid, true);

  const indN = computeInductionStep('sum-n', 6);
  assert.equal(indN.sum, 21);
  assert.equal(indN.formulaVal, 21);
  assert.equal(indN.baseOk, true);
  assert.equal(indN.stepOk, true);

  const indOdd = computeInductionStep('sum-odd', 5);
  assert.equal(indOdd.sum, 25);
  assert.equal(indOdd.formulaVal, 25);

  const gdeg = computeGraphDegrees(5, [
    [0, 1],
    [0, 4],
    [1, 4],
    [1, 2],
    [2, 3],
    [3, 4],
  ]);
  assert.equal(gdeg.edgeCount, 6);
  assert.equal(gdeg.degreeSum, 12);
  assert.equal(gdeg.handshakingOk, true);
  assert.equal(gdeg.oddCount, 2);
  assert.equal(gdeg.oddCountEven, true);

  const mst = computeKruskalMst(6, [
    { id: 'AB', u: 0, v: 1, w: 4 },
    { id: 'AC', u: 0, v: 2, w: 2 },
    { id: 'BC', u: 1, v: 2, w: 5 },
    { id: 'BD', u: 1, v: 3, w: 3 },
    { id: 'CE', u: 2, v: 4, w: 6 },
    { id: 'BE', u: 1, v: 4, w: 1 },
    { id: 'DE', u: 3, v: 4, w: 7 },
    { id: 'DF', u: 3, v: 5, w: 4 },
    { id: 'EF', u: 4, v: 5, w: 8 },
  ]);
  assert.equal(mst.isComplete, true);
  assert.equal(mst.acceptedEdges.length, 5);
  assert.equal(mst.totalWeight, 14);

  for (const preset of ['tree', 'tetrahedron', 'pyramid', 'cube', 'octahedron']) {
    const pl = computePlanarEuler(preset);
    assert.equal(pl.eulerChar, 2);
    assert.equal(pl.edgesWithinBound, true);
  }
});

test('progressive mind map expansion, visible ancestor lookup, and canvas fit transform scale cleanly', () => {
  const root = buildTree(BRANCHES, LESSONS);
  assert.equal(countDirectBranches(root), 6);

  // At mathematics root (84 lessons, 16 sub-branches > 10), cleanly shows depth 1 pillars so the map never crowds
  const rootExpanded = computeInitialExpandedPaths(root);
  assert.deepEqual(Array.from(rootExpanded), ['mathematics']);
  assert.equal(countVisibleEnds(root, rootExpanded), 6);

  // Allowing up to 18 two-level ends opens level 1 pillars too
  const wideExpanded = computeInitialExpandedPaths(root, { maxAutoFullLessons: 8, maxAutoTwoLevels: 18 });
  assert.equal(wideExpanded.has('mathematics/arithmetic'), true);
  assert.equal(wideExpanded.has('mathematics/analysis'), true);
  assert.equal(wideExpanded.has('mathematics/discrete'), true);
  assert.equal(countVisibleEnds(root, wideExpanded), 16);

  // Small nested subtree (Linear Algebra, 6 lessons <= 8) expands fully so lessons show right away
  const linear = findNodeByPath(root, 'mathematics/algebra/linear');
  const linearExpanded = computeInitialExpandedPaths(linear);
  assert.equal(linearExpanded.has('mathematics/algebra/linear'), true);
  assert.equal(linearExpanded.has('mathematics/algebra/linear/matrices'), true);

  // Subtree with 10 two-level ends (Combinatorics, 10 lessons <= maxAutoTwoLevels=10) opens both sub-branches
  const combinatorics = findNodeByPath(root, 'mathematics/combinatorics');
  const combinatoricsExpanded = computeInitialExpandedPaths(combinatorics);
  assert.deepEqual(Array.from(combinatoricsExpanded), [
    'mathematics/combinatorics',
    'mathematics/combinatorics/counting-methods',
    'mathematics/combinatorics/probability',
  ]);

  // Larger subtree (Analysis, 16 lessons > 8) opens its 3 sub-branches without crowding all 16 leaves
  const analysis = findNodeByPath(root, 'mathematics/analysis');
  const analysisExpanded = computeInitialExpandedPaths(analysis);
  assert.deepEqual(Array.from(analysisExpanded), ['mathematics/analysis']);

  // Collect all branches returns all collapsible nodes in subtree
  assert.equal(collectAllBranchPaths(root).length, 24);

  // Deepest visible ancestor resolves collapsed lessons to their visible sub-branch
  const visible = new Set([
    'mathematics',
    'mathematics/arithmetic',
    'mathematics/arithmetic/integers',
  ]);
  assert.equal(
    getDeepestVisibleAncestor('mathematics/arithmetic/integers/euclidean-algorithm', visible),
    'mathematics/arithmetic/integers'
  );
  assert.equal(
    getDeepestVisibleAncestor('mathematics/geometry/euclidean/area-and-circle', visible),
    'mathematics'
  );

  // Fit transform never enlarges past 1.0 and scales down large trees cleanly within bounds
  const smallFit = computeFitTransform(1440, 700, 800, 420);
  assert.equal(smallFit.scale, 1);
  assert.ok(smallFit.x > 0 && smallFit.y > 0);

  const largeFit = computeFitTransform(1440, 700, 1800, 1200);
  assert.ok(largeFit.scale >= 0.42 && largeFit.scale < 0.6);

  // Cursor-anchored zoom keeps the canvas point under (pivotX, pivotY) stationary
  const initial = { scale: 1, x: 100, y: 60 };
  const pivotX = 520;
  const pivotY = 310;
  const canvasXBefore = (pivotX - initial.x) / initial.scale;
  const canvasYBefore = (pivotY - initial.y) / initial.scale;
  const zoomedIn = computeZoomAtPoint(initial, 1.5, pivotX, pivotY);
  assert.equal(zoomedIn.scale, 1.5);
  assert.ok(Math.abs((pivotX - zoomedIn.x) / zoomedIn.scale - canvasXBefore) < 0.02);
  assert.ok(Math.abs((pivotY - zoomedIn.y) / zoomedIn.scale - canvasYBefore) < 0.02);

  // Scale clamps cleanly at minScale and maxScale without drifting
  const maxed = computeZoomAtPoint(zoomedIn, 5, pivotX, pivotY);
  assert.equal(maxed.scale, 2.6);
  const minned = computeZoomAtPoint(initial, 0.05, pivotX, pivotY);
  assert.equal(minned.scale, 0.3);
});

test('format-math splits lab notes, binds punctuation, and promotes long derivations cleanly', () => {
  // Multi-sentence lab note splits into distinct balanced rows without splitting inside math or decimals
  const noteRows = splitIntoSentences(
    String.raw`Наивният сбор дава $\sin 45^\circ + \sin 45^\circ \approx 1.414$ (разлика $0.414$). Двоен ъгъл: $\sin(90^\circ) \approx 1.000$ и $\cos(90^\circ) \approx 0.000$.`
  );
  assert.equal(noteRows.length, 2);
  assert.ok(noteRows[0].endsWith('(разлика $0.414$).'));
  assert.ok(noteRows[1].startsWith('Двоен ъгъл:'));

  // Abbreviations like "г." and "см." never trigger false sentence breaks
  const abbrevRows = splitIntoSentences('През 1852 г. Силвестър формулира критерия за матрици с размер 3 см. Виж примера.');
  assert.equal(abbrevRows.length, 2);
  assert.ok(abbrevRows[0].includes('1852 г. Силвестър'));

  // Inline punctuation binds directly to math tokens so periods and commas never orphan
  const tokens = tokenizeMathText(String.raw`Ако $\alpha$, то $\beta$ (разлика $0.414$).`);
  const inlineTokens = tokens.filter((tok) => tok.kind === 'inline');
  assert.equal(inlineTokens.length, 3);
  assert.equal(inlineTokens[0].trailingPunct, ',');
  assert.equal(inlineTokens[1].trailingPunct, '');
  assert.equal(inlineTokens[2].trailingPunct, ').');

  // Long multi-step equations promote to display blocks and absorb trailing orphan periods
  const trigEx1 = LESSONS['mathematics/geometry/trigonometry/trigonometric-identities'].bg.examples[0];
  const ex1Blocks = buildStructuredBlocks(trigEx1);
  assert.equal(ex1Blocks.length, 2);
  assert.deepEqual(ex1Blocks[0], { kind: 'text', text: 'Пресмятаме:' });
  assert.equal(ex1Blocks[1].kind, 'display');
  assert.equal(isPromotableEquation(ex1Blocks[1].expr), true);

  // Paired inline bolded clauses ("... и **$\cos 2\alpha = ...$**") stay together without splitting or dangling **
  const pairedSentence = String.raw`Тогава **$\sin 2\alpha = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}$** и **$\cos 2\alpha = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$**.`;
  const pairedBlocks = buildStructuredBlocks(pairedSentence);
  assert.equal(pairedBlocks.length, 1);
  assert.equal(pairedBlocks[0].kind, 'text');

  // Across ALL 78 lessons, buildStructuredBlocks must never leave unbalanced ** or [[...]] in any text block
  for (const [path, lesson] of Object.entries(LESSONS)) {
    for (const lang of ['bg', 'en']) {
      const l = lesson[lang];
      const strs = [
        ...(l.examples || []),
        ...((l.exercises || []).map((ex) => ex.solution)),
      ];
      for (const s of strs) {
        for (const blk of buildStructuredBlocks(s)) {
          if (blk.kind === 'text') {
            const strippedMath = blk.text.replace(/\$\$[\s\S]*?\$\$|\$[^$]+?\$/g, '');
            const boldCount = (strippedMath.match(/\*\*/g) || []).length;
            assert.equal(boldCount % 2, 0, `${path}.${lang} text block has unbalanced **: ${blk.text}`);
            const openLinks = (strippedMath.match(/\[\[/g) || []).length;
            const closeLinks = (strippedMath.match(/\]\]/g) || []).length;
            assert.equal(openLinks, closeLinks, `${path}.${lang} text block has unbalanced [[ ]]: ${blk.text}`);
          }
        }
      }
    }
  }
});

test('full-knowledge search indexes theorems, lemmas, concepts, properties, lessons, and mathematicians', () => {
  const tree = buildTree(BRANCHES, LESSONS);
  const flat = flattenTree(tree);
  const index = buildSearchIndex(flat, LESSONS);

  assert.ok(index.length > 500, 'search index should cover branches, lessons, theorems, lemmas, concepts, and properties');
  assert.equal(stripLatex(String.raw`\int_1^{\infty} \frac{dx}{x^p}`), '∫_1∞ dx/xp');

  // Searching "лема" prioritizes actual Lemma entries (Euclid's Lemma)
  const lemmaHits = searchMathIndex(index, 'лема', 'bg', 10);
  assert.ok(lemmaHits.length >= 2);
  assert.equal(lemmaHits[0].kind, 'lemma');
  assert.ok(lemmaHits.some((h) => h.title.bg.toLowerCase().includes('лема на евклид')));

  // Searching "теорема питагор" finds Pythagoras theorem directly and targets the theorem section
  const pythHits = searchMathIndex(index, 'теорема питагор', 'bg', 10);
  assert.ok(pythHits.length > 0);
  assert.ok(pythHits.some((h) => h.kind === 'theorem' && h.path.includes('pythagorean-theorem') && h.sectionId === 'mm-sec-theorem'));

  // Searching a concept inside axioms/notation ("градиент" or "понятие сходимост") works cleanly
  const gradHits = searchMathIndex(index, 'градиент', 'bg', 10);
  assert.ok(gradHits.length > 0);
  assert.ok(gradHits.some((h) => h.path.includes('multivariable-calculus-and-gradients')));

  const convConcepts = searchMathIndex(index, 'понятие сходимост', 'bg', 10);
  assert.ok(convConcepts.length > 0);
  assert.equal(convConcepts[0].kind, 'concept');

  // Searching by mathematician name ("Торичели" or "Фурие") finds the relevant lesson
  const torricelliHits = searchMathIndex(index, 'Торичели', 'bg', 10);
  assert.ok(torricelliHits.some((h) => h.path.includes('improper-integrals-and-convergence')));

  // English search works equally well for lemmas and theorems
  const enLemmaHits = searchMathIndex(index, 'euclid lemma', 'en', 10);
  assert.ok(enLemmaHits.length > 0);
  assert.equal(enLemmaHits[0].kind, 'lemma');

  // Discrete Mathematics search hits De Morgan and Handshaking Lemma
  const deMorganHits = searchMathIndex(index, 'Де Морган', 'bg', 10);
  assert.ok(deMorganHits.some((h) => h.path.includes('propositional-logic-and-de-morgan')));

  const handshakeHits = searchMathIndex(index, 'ръкостисканията', 'bg', 10);
  assert.ok(handshakeHits.some((h) => h.path.includes('graphs-and-handshaking-lemma')));
});



