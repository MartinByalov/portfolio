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
  formatHtmlPrimes,
  formatSvgPrimes,
  isPromotableEquation,
  splitIntoSentences,
  tokenizeMathText,
} from './format-math.js';
import { renderProofDiagram } from './proof-diagrams.js';
import { getStepProofLessonIds, hasStepProofDiagram, renderProofStepDiagram } from './proof-steps.js';
import { renderExampleVisual, renderExerciseSolutionVisual } from './solution-diagrams.js';
import { buildSearchIndex, searchMathIndex, stripLatex } from './search.js';
import {
  clamp01,
  lerp,
  easeInOutCubic,
  phaseProgress,
  getActivePhaseIndex,
  createDrawHelpers,
} from './visual-engine.js';
import { getLessonAnimationSpec, renderVisualizationMarkup } from './visual-registry.js';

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
  computeBinarySearchTrace,
  computeBipartiteMatching,
  computeCosetPartition,
  computeCrtSystem,
  computeDihedralComposition,
  computeDijkstraSteps,
  computeFermatPowers,
  computeFiniteFieldOps,
  computeGaloisChain,
  computeGraphColoring,
  computeGraphDegrees,
  computeGroupHomomorphism,
  computeInductionStep,
  computeKruskalMst,
  computeModularRingTable,
  computePlanarEuler,
  computeSetOperations,
  computeTruthTable,
  computeCantorDiagonal,
  computeConicSection,
  computePointPlaneDistance3D,
  computeProofEquivalence,
  computeTrigEquationSolutions,
  computeWaveParameters,
  computeRsaDemo,
  computeDpCoinChange,
  computeQuotientGroup,
  computePermutationCycles,
  computePolynomialModReduce,
  computeContinuedFraction,
  computeIsometryTransform,
  computeSvd2x2,
  computeCatalanGrid,
  computeMarkovChain,
  computeGreenTheorem,
  computeEulerHamiltonCheck,
  computePolarCurve,
  computeLeastSquaresLine,
  computePoissonDist,
  computeLagrangeOpt,
  computeHuffmanEntropy,
  computeBurnsideNecklaces,
  computeSupremumAnalysis,
  computeHyperbolicValues,
  computeRamseyTriangles,
  computeDoubleIntegralFubini,
  buildQuantifierPreset,
  computeQuantifierMatrix,
  computeGaussianInteger,
  computeNumberBases,
  computeRoundingEstimation,
  computeFractionComparison,
  computeTriangleCenters,
  computeRegularPolygon,
  computeWordProblemModel,
  computeUnitConversion,
  computeLcmDivisibility,
  computeRadicalSimplify,
  computeRightTriangleMetrics,
  computeHeronTriangle,
  computeRationalExpression,
  computeProportionality,
  computeInterestGrowth,
  computeCompassConstruction,
  computeThalesMidsegment,
  computeLinearFunction,
  computeParabolaVertex,
  computeTriangleInequalityLab,
  computeInscribedCircumscribedLab,
  computeMonomialExpressionLab,
  computeLinearInequalityIntervalLab,
  computeVietaQuadraticLab,
  computeQuadraticSystemLab,
  computeIntegerSignOpsLab,
  computeFractionOpsLab,
  computeTrapezoidSpecialQuadLab,
  computePowerOfPointLab,
  computeUnitCircleLab,
  computeBiquadraticEqLab,
  computeDecimalOpsLab,
  computeFractionalExponentLab,
  computeAngleBisectorLab,
  computeSolidNetsLab,
  computeParametricEqLab,
  computeDescriptiveStatsLab,
  computeMatrixProductLab,
  computeRepeatingDecimalLab,
  computeAbsEqIneqLab,
  computeExpLogIneqLab,
  computeHomothetyScalingLab,
  computePointLineAreaLab,
  computeProbTreeLab,
  computeMenelausCevaLab,
  computeSequenceCauchyLab,
  computeHessianLab,
  computeArcLengthLab,
  computeQuadraticResidueLab,
  computeConfidenceTestLab,
  computeCrossTripleSkewLab,
  computeLinearOperatorLab,
  computePowerSeriesRadiusLab,
  computeJacobianImplicitLab,
  computeSecondOrderOdeLab,
  computePosetHasseLab,
  computeKroneckerCapelliLab,
  computeQuadricSurfacesLab,
  computeTripleIntegralCoordsLab,
  computeFluxDivergenceLab,
  computeDiophantineMobiusLab,
  computeCorrelationRegressionLab,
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
  assert.equal(allEvents.length, 187);
  assert.deepEqual(
    allEvents.map((e) => e.year),
    [-20000, -2000, -1650, -600, -585, -585, -530, -500, -370, -350, -300, -298, -296, -295, -295, -290, -285, -280, -275, -240, -225, -222, -220, -220, -210, -200, -140, 60, 250, 400, 450, 625, 628, 820, 830, 1150, 1202, 1202, 1350, 1350, 1360, 1494, 1540, 1544, 1545, 1557, 1572, 1575, 1579, 1585, 1590, 1591, 1591, 1595, 1608, 1614, 1615, 1619, 1629, 1631, 1632, 1635, 1636, 1637, 1638, 1639, 1640, 1654, 1655, 1657, 1659, 1662, 1664, 1665, 1666, 1678, 1683, 1684, 1685, 1690, 1691, 1694, 1697, 1702, 1703, 1707, 1708, 1713, 1714, 1715, 1725, 1729, 1731, 1733, 1734, 1736, 1737, 1743, 1746, 1747, 1748, 1748, 1749, 1750, 1750, 1752, 1761, 1763, 1764, 1765, 1768, 1770, 1773, 1785, 1786, 1788, 1795, 1797, 1797, 1798, 1801, 1805, 1806, 1807, 1815, 1816, 1817, 1821, 1823, 1824, 1826, 1826, 1827, 1828, 1829, 1830, 1831, 1832, 1832, 1832, 1834, 1837, 1838, 1841, 1841, 1844, 1844, 1844, 1847, 1852, 1854, 1857, 1858, 1858, 1859, 1861, 1865, 1867, 1870, 1872, 1872, 1873, 1874, 1879, 1879, 1881, 1881, 1882, 1889, 1890, 1891, 1895, 1897, 1904, 1906, 1907, 1907, 1921, 1926, 1930, 1935, 1937, 1946, 1948, 1953, 1959, 1977]
  );

  const arithmetic = findNodeByPath(root, 'mathematics/arithmetic');
  const arithmeticEvents = collectTimelineEvents(arithmetic);
  assert.equal(arithmeticEvents.length, 36);
  assert.deepEqual(
    arithmeticEvents.map((e) => e.year),
    [-20000, -2000, -1650, -500, -370, -300, -295, -285, -240, -220, -200, 625, 628, 1150, 1202, 1360, 1494, 1544, 1557, 1585, 1595, 1614, 1637, 1662, 1664, 1683, 1685, 1703, 1737, 1795, 1801, 1806, 1816, 1829, 1872, 1889]
  );

  const geometry = findNodeByPath(root, 'mathematics/geometry');
  const geometryEvents = collectTimelineEvents(geometry);
  assert.equal(geometryEvents.length, 40);
  assert.deepEqual(
    geometryEvents.map((e) => e.year),
    [-600, -585, -585, -530, -298, -296, -295, -290, -280, -275, -225, -222, -220, -210, -140, 60, 450, 1579, 1619, 1636, 1638, 1639, 1678, 1694, 1714, 1725, 1729, 1731, 1746, 1748, 1749, 1761, 1765, 1797, 1826, 1827, 1861, 1872, 1881, 1881]
  );

  const algebra = findNodeByPath(root, 'mathematics/algebra');
  const algebraEvents = collectTimelineEvents(algebra);
  assert.equal(algebraEvents.length, 33);
  assert.deepEqual(
    algebraEvents.map((e) => e.year),
    [250, 820, 830, 1350, 1540, 1545, 1572, 1590, 1591, 1591, 1608, 1615, 1631, 1632, 1659, 1697, 1707, 1747, 1750, 1750, 1764, 1785, 1805, 1841, 1844, 1844, 1852, 1858, 1858, 1873, 1879, 1904, 1907]
  );

  const combinatorics = findNodeByPath(root, 'mathematics/combinatorics');
  const combinatoricsEvents = collectTimelineEvents(combinatorics);
  assert.equal(combinatoricsEvents.length, 18);
  assert.deepEqual(
    combinatoricsEvents.map((e) => e.year),
    [1202, 1654, 1655, 1657, 1665, 1708, 1713, 1733, 1763, 1786, 1834, 1837, 1838, 1867, 1895, 1906, 1930, 1937]
  );

  const analysis = findNodeByPath(root, 'mathematics/analysis');
  const analysisEvents = collectTimelineEvents(analysis);
  assert.equal(analysisEvents.length, 27);
  assert.deepEqual(
    analysisEvents.map((e) => e.year),
    [1350, 1629, 1635, 1666, 1684, 1690, 1691, 1702, 1715, 1734, 1743, 1748, 1768, 1773, 1788, 1797, 1807, 1817, 1821, 1823, 1826, 1828, 1831, 1841, 1844, 1865, 1907]
  );

  const discrete = findNodeByPath(root, 'mathematics/discrete');
  const discreteEvents = collectTimelineEvents(discrete);
  assert.equal(discreteEvents.length, 22);
  assert.deepEqual(
    discreteEvents.map((e) => e.year),
    [-350, 400, 1575, 1640, 1736, 1752, 1798, 1832, 1847, 1857, 1859, 1874, 1879, 1890, 1891, 1926, 1935, 1946, 1948, 1953, 1959, 1977]
  );

  const absAlg = findNodeByPath(root, 'mathematics/abstract-algebra');
  const absAlgEvents = collectTimelineEvents(absAlg);
  assert.equal(absAlgEvents.length, 11);
  assert.deepEqual(
    absAlgEvents.map((e) => e.year),
    [1770, 1815, 1824, 1830, 1832, 1832, 1854, 1870, 1882, 1897, 1921]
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
    'mathematics/arithmetic/natural/number-bases-and-binary',
    'mathematics/arithmetic/natural/peano-axioms',
    'mathematics/arithmetic/natural/rounding-and-estimation',
    'mathematics/arithmetic/natural/units-and-metric-conversions',
    'mathematics/arithmetic/integers/negative-numbers',
    'mathematics/arithmetic/integers/integer-operations-and-sign-rules',
    'mathematics/arithmetic/integers/absolute-value',
    'mathematics/arithmetic/integers/divisibility',
    'mathematics/arithmetic/integers/primes-and-factorization',
    'mathematics/arithmetic/integers/lcm-and-divisibility-rules',
    'mathematics/arithmetic/integers/euclidean-algorithm',
    'mathematics/arithmetic/integers/modular-arithmetic',
    'mathematics/arithmetic/rational/fractions',
    'mathematics/arithmetic/rational/mixed-numbers-and-fraction-comparison',
    'mathematics/arithmetic/rational/fraction-operations-and-word-problems',
    'mathematics/arithmetic/rational/decimals-and-percentages',
    'mathematics/arithmetic/rational/decimal-operations-and-place-value-shifts',
    'mathematics/arithmetic/rational/repeating-decimals-and-rational-conversions',
    'mathematics/arithmetic/rational/ratios-and-proportions',
    'mathematics/arithmetic/rational/direct-and-inverse-proportionality',
    'mathematics/arithmetic/rational/percentages-and-means',
    'mathematics/arithmetic/rational/simple-and-compound-interest',
    'mathematics/arithmetic/rational/continued-fractions',
    'mathematics/arithmetic/real/irrational-numbers',
    'mathematics/arithmetic/real/square-roots-and-rationalization',
    'mathematics/arithmetic/real/powers-and-roots',
    'mathematics/arithmetic/real/integer-and-fractional-exponents',
    'mathematics/arithmetic/real/scientific-notation',
    'mathematics/arithmetic/real/logarithms',
    'mathematics/arithmetic/real/number-inequalities',
    'mathematics/arithmetic/real/completeness-and-supremum',
    'mathematics/geometry/euclidean/lines-and-angles',
    'mathematics/geometry/euclidean/congruent-triangles',
    'mathematics/geometry/euclidean/isosceles-triangle-and-triangle-inequality',
    'mathematics/geometry/euclidean/compass-and-straightedge-constructions',
    'mathematics/geometry/euclidean/pythagorean-theorem',
    'mathematics/geometry/euclidean/right-triangle-metric-relations',
    'mathematics/geometry/euclidean/triangle-centers-and-lines',
    'mathematics/geometry/euclidean/quadrilaterals',
    'mathematics/geometry/euclidean/trapezoids-and-special-quadrilaterals',
    'mathematics/geometry/euclidean/polygons-and-regular-polygons',
    'mathematics/geometry/euclidean/area-and-circle',
    'mathematics/geometry/euclidean/heron-formula-and-triangle-area',
    'mathematics/geometry/euclidean/circle-angles-and-tangents',
    'mathematics/geometry/euclidean/inscribed-and-circumscribed-circles',
    'mathematics/geometry/euclidean/metric-relations-in-circle-and-power-of-a-point',
    'mathematics/geometry/euclidean/thales-theorem-and-midsegment',
    'mathematics/geometry/euclidean/similar-triangles',
    'mathematics/geometry/euclidean/angle-bisector-theorem-and-triangle-ratios',
    'mathematics/geometry/euclidean/homothety-and-area-volume-scaling',
    'mathematics/geometry/euclidean/menelaus-and-ceva-theorems',
    'mathematics/geometry/euclidean/solid-geometry-and-volumes',
    'mathematics/geometry/euclidean/prisms-pyramids-and-solids-of-revolution',
    'mathematics/geometry/euclidean/geometric-transformations-and-isometries',
    'mathematics/geometry/analytic/coordinate-plane',
    'mathematics/geometry/analytic/line-equation',
    'mathematics/geometry/analytic/distance-point-to-line-and-coordinate-triangles',
    'mathematics/geometry/analytic/circle-equation',
    'mathematics/geometry/analytic/vectors-in-the-plane',
    'mathematics/geometry/analytic/conic-sections',
    'mathematics/geometry/analytic/analytic-geometry-3d',
    'mathematics/geometry/analytic/cross-product-triple-product-and-skew-lines',
    'mathematics/geometry/analytic/quadric-surfaces-and-canonical-equations',
    'mathematics/geometry/analytic/polar-coordinates-and-parametric-curves',
    'mathematics/geometry/trigonometry/sine-and-cosine',
    'mathematics/geometry/trigonometry/unit-circle-radians-and-reduction-formulas',
    'mathematics/geometry/trigonometry/law-of-cosines-and-sines',
    'mathematics/geometry/trigonometry/trigonometric-identities',
    'mathematics/geometry/trigonometry/inverse-trig-and-equations',
    'mathematics/geometry/trigonometry/trigonometric-graphs-and-waves',
    'mathematics/geometry/trigonometry/hyperbolic-functions-and-catenary',
    'mathematics/algebra/elementary/algebraic-expressions-and-monomials',
    'mathematics/algebra/elementary/linear-equations',
    'mathematics/algebra/elementary/linear-inequalities-and-intervals',
    'mathematics/algebra/elementary/linear-functions-and-graphs',
    'mathematics/algebra/elementary/absolute-value-equations-and-inequalities',
    'mathematics/algebra/elementary/polynomials-and-identities',
    'mathematics/algebra/elementary/factoring-and-rational-expressions',
    'mathematics/algebra/elementary/word-problems-and-modeling',
    'mathematics/algebra/elementary/quadratic-equations',
    'mathematics/algebra/elementary/vietas-formulas-and-quadratic-factoring',
    'mathematics/algebra/elementary/quadratic-functions-and-parabolas',
    'mathematics/algebra/elementary/polynomial-roots-bezout-and-horner',
    'mathematics/algebra/elementary/biquadratic-and-substitution-equations',
    'mathematics/algebra/elementary/parametric-linear-and-quadratic-equations',
    'mathematics/algebra/elementary/algebraic-inequalities',
    'mathematics/algebra/elementary/systems-of-linear-equations',
    'mathematics/algebra/elementary/nonlinear-and-quadratic-systems',
    'mathematics/algebra/elementary/rational-and-radical-equations',
    'mathematics/algebra/elementary/sequences-and-progressions',
    'mathematics/algebra/elementary/exponential-and-logarithmic-equations',
    'mathematics/algebra/elementary/exponential-and-logarithmic-functions-and-inequalities',
    'mathematics/algebra/elementary/complex-numbers',
    'mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence',
    'mathematics/algebra/linear/matrices/matrix-multiplication-and-linear-transformations',
    'mathematics/algebra/linear/matrices/determinants-and-inverses',
    'mathematics/algebra/linear/matrices/rank',
    'mathematics/algebra/linear/matrices/cramers-rule-and-kronecker-capelli-theorem',
    'mathematics/algebra/linear/matrices/linear-operators-kernel-image-and-change-of-basis',
    'mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors',
    'mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt',
    'mathematics/algebra/linear/matrices/quadratic-forms-and-sylvester',
    'mathematics/algebra/linear/matrices/svd-and-low-rank-approximation',
    'mathematics/algebra/linear/matrices/least-squares-and-orthogonal-projection',
    'mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles',
    'mathematics/combinatorics/counting-methods/permutations-and-combinations',
    'mathematics/combinatorics/counting-methods/binomial-theorem',
    'mathematics/combinatorics/counting-methods/inclusion-exclusion-and-derangements',
    'mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions',
    'mathematics/combinatorics/counting-methods/catalan-numbers-and-dyck-paths',
    'mathematics/combinatorics/counting-methods/ramsey-theory-and-pigeonhole-graphs',
    'mathematics/combinatorics/probability/descriptive-statistics-charts-and-averages',
    'mathematics/combinatorics/probability/classical-probability',
    'mathematics/combinatorics/probability/probability-trees-and-independent-events',
    'mathematics/combinatorics/probability/conditional-probability-and-bayes',
    'mathematics/combinatorics/probability/random-variables-and-binomial-distribution',
    'mathematics/combinatorics/probability/normal-distribution-and-central-limit',
    'mathematics/combinatorics/probability/law-of-large-numbers-and-statistics',
    'mathematics/combinatorics/probability/confidence-intervals-and-hypothesis-testing',
    'mathematics/combinatorics/probability/covariance-correlation-and-linear-regression',
    'mathematics/combinatorics/probability/markov-chains-and-stationary-distributions',
    'mathematics/combinatorics/probability/poisson-distribution-and-rare-events',
    'mathematics/analysis/functions/functions-and-graphs',
    'mathematics/analysis/functions/sequences-bolzano-weierstrass-and-cauchy',
    'mathematics/analysis/functions/limits-and-continuity',
    'mathematics/analysis/functions/asymptotes-and-limits-at-infinity',
    'mathematics/analysis/functions/infinite-series-and-convergence',
    'mathematics/analysis/functions/power-series-radius-and-uniform-convergence',
    'mathematics/analysis/functions/fourier-series-and-harmonics',
    'mathematics/analysis/differential/derivatives',
    'mathematics/analysis/differential/differentiation-rules-and-chain-rule',
    'mathematics/analysis/differential/extrema-concavity-and-optimization',
    'mathematics/analysis/differential/mean-value-theorem-and-lhopital',
    'mathematics/analysis/differential/taylor-series-and-approximations',
    'mathematics/analysis/differential/multivariable-calculus-and-gradients',
    'mathematics/analysis/differential/multivariable-extrema-and-hessian',
    'mathematics/analysis/differential/jacobian-and-implicit-function-theorem',
    'mathematics/analysis/differential/lagrange-multipliers-and-constrained-optimization',
    'mathematics/analysis/integral/definite-integrals',
    'mathematics/analysis/integral/indefinite-integrals-and-techniques',
    'mathematics/analysis/integral/rational-integrals-and-arc-length',
    'mathematics/analysis/integral/applications-of-integrals-and-volumes',
    'mathematics/analysis/integral/improper-integrals-and-convergence',
    'mathematics/analysis/integral/ordinary-differential-equations',
    'mathematics/analysis/integral/second-order-linear-odes-and-characteristic-equation',
    'mathematics/analysis/integral/line-integrals-and-greens-theorem',
    'mathematics/analysis/integral/double-integrals-and-fubini-theorem',
    'mathematics/analysis/integral/triple-integrals-cylindrical-and-spherical-coordinates',
    'mathematics/analysis/integral/surface-integrals-stokes-and-divergence-theorems',
    'mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan',
    'mathematics/discrete/logic-and-sets/sets-relations-and-functions',
    'mathematics/discrete/logic-and-sets/equivalence-relations-partial-orders-and-hasse-diagrams',
    'mathematics/discrete/logic-and-sets/mathematical-induction',
    'mathematics/discrete/logic-and-sets/proof-techniques-contradiction',
    'mathematics/discrete/logic-and-sets/countability-and-cantor-diagonal',
    'mathematics/discrete/logic-and-sets/predicate-logic-and-quantifiers',
    'mathematics/discrete/graph-theory/graphs-and-handshaking-lemma',
    'mathematics/discrete/graph-theory/trees-and-spanning-trees',
    'mathematics/discrete/graph-theory/planar-graphs-and-euler-formula',
    'mathematics/discrete/graph-theory/graph-coloring-and-chromatic-number',
    'mathematics/discrete/graph-theory/bipartite-graphs-and-matchings',
    'mathematics/discrete/graph-theory/shortest-paths-and-dijkstra',
    'mathematics/discrete/graph-theory/eulerian-and-hamiltonian-paths',
    'mathematics/discrete/number-theory-and-algorithms/chinese-remainder-theorem',
    'mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem',
    'mathematics/discrete/number-theory-and-algorithms/wilson-theorem-and-quadratic-residues',
    'mathematics/discrete/number-theory-and-algorithms/linear-diophantine-equations-and-mobius-inversion',
    'mathematics/discrete/number-theory-and-algorithms/algorithmic-complexity-and-binary-search',
    'mathematics/discrete/number-theory-and-algorithms/euler-totient-and-rsa',
    'mathematics/discrete/number-theory-and-algorithms/dynamic-programming-and-divide-and-conquer',
    'mathematics/discrete/number-theory-and-algorithms/shannon-entropy-and-huffman-coding',
    'mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry',
    'mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem',
    'mathematics/abstract-algebra/groups-and-symmetry/homomorphisms-and-isomorphisms',
    'mathematics/abstract-algebra/groups-and-symmetry/normal-subgroups-and-quotient-groups',
    'mathematics/abstract-algebra/groups-and-symmetry/cyclic-and-permutation-groups',
    'mathematics/abstract-algebra/groups-and-symmetry/group-actions-and-burnside-lemma',
    'mathematics/abstract-algebra/rings-and-fields/rings-and-ideals',
    'mathematics/abstract-algebra/rings-and-fields/fields-and-finite-fields',
    'mathematics/abstract-algebra/rings-and-fields/galois-theory-and-solvability',
    'mathematics/abstract-algebra/rings-and-fields/polynomial-rings-and-factorization',
    'mathematics/abstract-algebra/rings-and-fields/gaussian-integers-and-ufd',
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

  const crtSunzi = computeCrtSystem(2, 3, 3, 5);
  assert.equal(crtSunzi.coprime, true);
  assert.equal(crtSunzi.M, 15);
  assert.equal(crtSunzi.solution, 8);

  const crtNone = computeCrtSystem(1, 4, 2, 6);
  assert.equal(crtNone.coprime, false);
  assert.equal(crtNone.gcd, 2);
  assert.equal(crtNone.solution, null);

  const flt = computeFermatPowers(3, 7);
  assert.equal(flt.fermatHolds, true);
  assert.equal(flt.fermatVal, 1);
  assert.equal(flt.order, 6);
  assert.equal(flt.inverse, 5);
  assert.equal(flt.inverseCheck, true);

  const bsHit = computeBinarySearchTrace(23);
  assert.equal(bsHit.foundIndex, 6);
  assert.equal(bsHit.withinBound, true);
  assert.ok(bsHit.comparisons <= 5);

  const bsMiss = computeBinarySearchTrace(40);
  assert.equal(bsMiss.foundIndex, -1);
  assert.equal(bsMiss.withinBound, true);

  const gcolW = computeGraphColoring('wheel5');
  assert.equal(gcolW.isValid, true);
  assert.equal(gcolW.chromaticNumber, 4);
  assert.equal(gcolW.usedColorCount, 4);

  const gcolBad = computeGraphColoring('cycle5', [0, 0, 1, 2, 1]);
  assert.equal(gcolBad.isValid, false);
  assert.equal(gcolBad.conflicts.length, 1);

  const bipOk = computeBipartiteMatching('complete-ok');
  assert.equal(bipOk.hallHolds, true);
  assert.equal(bipOk.isComplete, true);
  assert.equal(bipOk.matchingSize, 4);

  const bipFail = computeBipartiteMatching('hall-fail');
  assert.equal(bipFail.hallHolds, false);
  assert.equal(bipFail.isComplete, false);
  assert.equal(bipFail.matchingSize, 3);
  assert.ok(bipFail.violatingSubset.length > bipFail.violatingNeighbors.length);

  const dijk = computeDijkstraSteps(6);
  assert.equal(dijk.totalDistToF, 13);
  assert.deepEqual(
    dijk.pathToF.map((i) => dijk.vertices[i].id),
    ['A', 'C', 'B', 'D', 'E', 'F']
  );

  const d3sr = computeDihedralComposition('s', 'r');
  assert.equal(d3sr.commutes, false);
  assert.equal(d3sr.ab.id, 'sr');
  assert.equal(d3sr.ba.id, 'sr2');

  const d3inv = computeDihedralComposition('r', 'r2');
  assert.equal(d3inv.commutes, true);
  assert.equal(d3inv.ab.id, 'e');

  const coset = computeCosetPartition(12, 4);
  assert.equal(coset.orderH, 3);
  assert.equal(coset.index, 4);
  assert.equal(coset.lagrangeHolds, true);

  const hom = computeGroupHomomorphism(2, 6);
  assert.deepEqual(hom.kernel, [0, 3, 6, 9]);
  assert.deepEqual(hom.image, [0, 2, 4]);
  assert.equal(hom.firstIsoHolds, true);

  const ring6 = computeModularRingTable(6);
  assert.equal(ring6.isField, false);
  assert.deepEqual(ring6.zeroDivisors, [2, 3, 4]);
  assert.equal(ring6.units.length, 2);

  const ring7 = computeModularRingTable(7);
  assert.equal(ring7.isField, true);
  assert.equal(ring7.zeroDivisors.length, 0);

  const ff7 = computeFiniteFieldOps(7, 3, 5);
  assert.equal(ff7.aInv, 5);
  assert.equal(ff7.quotient, 4);
  assert.equal(ff7.divisionCheck, true);

  const gal4 = computeGaloisChain(4);
  assert.equal(gal4.solvable, true);
  assert.equal(gal4.groupOrder, 24);

  const gal5 = computeGaloisChain(5);
  assert.equal(gal5.solvable, false);
  assert.equal(gal5.groupOrder, 120);

  const teqSin = computeTrigEquationSolutions('sin', 0.5);
  assert.equal(teqSin.solvable, true);
  assert.equal(teqSin.principalDeg, 30);
  assert.equal(teqSin.secondDeg, 150);

  const teqNone = computeTrigEquationSolutions('cos', 1.5);
  assert.equal(teqNone.solvable, false);

  const wav = computeWaveParameters(2, 2, 0);
  assert.equal(wav.amplitude, 2);
  assert.ok(Math.abs(wav.period - Math.PI) < 1e-3);

  const conEll = computeConicSection(0.6);
  assert.equal(conEll.kind, 'ellipse');
  assert.equal(conEll.b, 2.4);

  const conPar = computeConicSection(1);
  assert.equal(conPar.kind, 'parabola');

  const conHyp = computeConicSection(1.5);
  assert.equal(conHyp.kind, 'hyperbola');

  const p3d = computePointPlaneDistance3D(2, -2, 1, -4, 3, -1, 2);
  assert.equal(p3d.distance, 2);
  assert.equal(p3d.onPlane, false);

  const prf = computeProofEquivalence('even-square');
  assert.equal(prf.allThreeEquivalent, true);
  assert.equal(prf.rows.length, 4);

  const cnt = computeCantorDiagonal([
    [0, 1, 0],
    [1, 1, 0],
    [0, 0, 1],
  ]);
  assert.deepEqual(cnt.diagonal, [0, 1, 1]);
  assert.deepEqual(cnt.antiDiagonal, [1, 0, 0]);
  assert.equal(cnt.matchesAnyRow, false);

  const rsa = computeRsaDemo(5, 11, 3, 9);
  assert.equal(rsa.valid, true);
  assert.equal(rsa.n, 55);
  assert.equal(rsa.phi, 40);
  assert.equal(rsa.d, 27);
  assert.equal(rsa.cipher, 14);
  assert.equal(rsa.decrypted, 9);
  assert.equal(rsa.roundTripOk, true);

  const dpCoin = computeDpCoinChange(6, [1, 3, 4]);
  assert.equal(dpCoin.dpCount, 2);
  assert.equal(dpCoin.greedyCount, 3);
  assert.equal(dpCoin.dpBeatsGreedy, true);

  const qg = computeQuotientGroup(12, 4);
  assert.equal(qg.subgroupSize, 3);
  assert.equal(qg.quotientOrder, 4);
  assert.deepEqual(qg.cosets[0], [0, 4, 8]);
  assert.equal(qg.table[2][3], 1);

  const perm = computePermutationCycles([2, 3, 1, 5, 4]);
  assert.equal(perm.notation, '(1 2 3)(4 5)');
  assert.equal(perm.order, 6);
  assert.equal(perm.parity, 'odd');
  assert.equal(perm.sign, -1);

  const polyC = computePolynomialModReduce(2, 3, 1, -1, 'C');
  assert.deepEqual(polyC.raw, [2, 1, -3]);
  assert.deepEqual(polyC.rem, [1, -5]);

  const polyF4 = computePolynomialModReduce(1, 0, 1, 1, 'F4');
  assert.deepEqual(polyF4.rem, [0, 1]);

  const cf = computeContinuedFraction(43, 19);
  assert.deepEqual(cf.terms, [2, 3, 1, 4]);
  assert.equal(cf.convergents[cf.convergents.length - 1].p, 43);
  assert.equal(cf.convergents[cf.convergents.length - 1].q, 19);

  // Batch 3 pure math helpers
  const isoRot = computeIsometryTransform('rotate', 90);
  assert.equal(isoRot.isIsometry, true);
  assert.equal(isoRot.orientationPreserved, true);
  assert.equal(isoRot.areaRatio, 1);

  const isoRef = computeIsometryTransform('reflect', 90);
  assert.equal(isoRef.isIsometry, true);
  assert.equal(isoRef.orientationPreserved, false);

  const isoHom = computeIsometryTransform('homothety', 2);
  assert.equal(isoHom.isIsometry, false);
  assert.equal(isoHom.sideRatio, 2);
  assert.equal(isoHom.areaRatio, 4);

  const svdDiag = computeSvd2x2(3, 0, 0, 2);
  assert.equal(svdDiag.sigma1, 3);
  assert.equal(svdDiag.sigma2, 2);
  assert.equal(svdDiag.rank, 2);
  assert.equal(svdDiag.rank1Error, 2);
  assert.equal(svdDiag.conditionNumber, 1.5);

  const svdRank1 = computeSvd2x2(2, 2, 1, 1);
  assert.equal(svdRank1.rank, 1);
  assert.equal(svdRank1.energyRank1Pct, 100);

  const cat4 = computeCatalanGrid(4);
  assert.equal(cat4.totalPaths, 70);
  assert.equal(cat4.catalan, 14);
  assert.equal(cat4.invalidPaths, 56);
  assert.equal(cat4.paths.length, 14);

  const mk = computeMarkovChain(0.3, 0.5, 1, 15);
  assert.ok(Math.abs(mk.piA - 0.625) < 1e-4);
  assert.ok(Math.abs(mk.piB - 0.375) < 1e-4);
  assert.ok(Math.abs(mk.lambda2 - 0.2) < 1e-4);
  assert.ok(mk.finalError < 1e-4);

  const grn = computeGreenTheorem(-1, 2, 3, 2);
  assert.equal(grn.curl, 3);
  assert.equal(grn.area, 6);
  assert.equal(grn.circulation, 18);
  assert.equal(grn.doubleIntegral, 18);
  assert.equal(grn.matches, true);

  const ehKon = computeEulerHamiltonCheck('konigsberg');
  assert.equal(ehKon.oddCount, 4);
  assert.equal(ehKon.eulerStatus, 'none');
  assert.equal(ehKon.hasHamiltonCycle, false);

  const ehEnv = computeEulerHamiltonCheck('envelope');
  assert.equal(ehEnv.oddCount, 2);
  assert.equal(ehEnv.eulerStatus, 'trail');
  assert.equal(ehEnv.hasHamiltonCycle, true);

  const ehBow = computeEulerHamiltonCheck('bowtie');
  assert.equal(ehBow.oddCount, 0);
  assert.equal(ehBow.eulerStatus, 'circuit');
  assert.equal(ehBow.hasHamiltonCycle, false);

  // Batch 4 pure math helpers
  const polRose3 = computePolarCurve('rose', 2, 3);
  assert.equal(polRose3.petalCount, 3);
  assert.ok(Math.abs(polRose3.exactArea - Math.PI) < 1e-3);
  assert.ok(Math.abs(polRose3.exactArea - polRose3.numArea) < 1e-2);

  const polRose2 = computePolarCurve('rose', 2, 2);
  assert.equal(polRose2.petalCount, 4);
  assert.ok(Math.abs(polRose2.exactArea - 2 * Math.PI) < 1e-3);

  const polCard = computePolarCurve('cardioid', 2, 1);
  assert.ok(Math.abs(polCard.exactArea - 6 * Math.PI) < 1e-3);

  const lsq = computeLeastSquaresLine([1, 2, 3, 4]);
  assert.equal(lsq.c0, 0);
  assert.equal(lsq.c1, 1);
  assert.equal(lsq.rss, 0);
  assert.equal(lsq.rSquared, 1);

  const lsqNoisy = computeLeastSquaresLine([1.4, 2.8, 3.2, 5.0]);
  assert.ok(Math.abs(lsqNoisy.sumResiduals) < 1e-4);
  assert.ok(Math.abs(lsqNoisy.orthDot) < 1e-4);
  assert.ok(lsqNoisy.rSquared > 0.9);

  const poi = computePoissonDist(3, 120);
  assert.equal(poi.mean, 3);
  assert.equal(poi.variance, 3);
  assert.ok(Math.abs(poi.pZero - Math.exp(-3)) < 1e-4);
  assert.ok(poi.maxDiff < 0.005);

  const lag = computeLagrangeOpt(3, 4, 5);
  assert.equal(lag.maxVal, 25);
  assert.equal(lag.minVal, -25);
  assert.equal(lag.maxPt.x, 3);
  assert.equal(lag.maxPt.y, 4);
  assert.equal(lag.lambdaMax, 0.5);
  assert.ok(lag.collinearError < 1e-5);

  const hufDyadic = computeHuffmanEntropy([50, 25, 13, 12]);
  assert.equal(hufDyadic.kraftSum, 1);
  assert.equal(hufDyadic.withinShannonBound, true);
  assert.ok(hufDyadic.avgLength < 2);

  const hufUnif = computeHuffmanEntropy([25, 25, 25, 25]);
  assert.equal(hufUnif.entropy, 2);
  assert.equal(hufUnif.avgLength, 2);

  const brn62 = computeBurnsideNecklaces(6, 2);
  assert.equal(brn62.totalColorings, 64);
  assert.equal(brn62.sumFixed, 84);
  assert.equal(brn62.distinctNecklaces, 14);

  const brn43 = computeBurnsideNecklaces(4, 3);
  assert.equal(brn43.distinctNecklaces, 24);

  // Batch 5 pure math helpers
  const supHarm = computeSupremumAnalysis('harmonic', 0.1);
  assert.equal(supHarm.sup, 1);
  assert.equal(supHarm.inf, 0);
  assert.equal(supHarm.hasMax, false);
  assert.ok(supHarm.witnessValue > 0.9 && supHarm.witnessValue <= 1);

  const supSq2 = computeSupremumAnalysis('sqrt2', 0.05);
  assert.ok(Math.abs(supSq2.sup - Math.SQRT2) < 1e-3);
  assert.ok(supSq2.witnessValue * supSq2.witnessValue < 2);

  const hypLn2 = computeHyperbolicValues(Math.LN2, 1);
  assert.ok(Math.abs(hypLn2.coshX - 1.25) < 0.01);
  assert.ok(Math.abs(hypLn2.sinhX - 0.75) < 0.01);
  assert.ok(Math.abs(hypLn2.identityDiff - 1) < 1e-5);
  assert.ok(hypLn2.catenaryY >= hypLn2.parabolaY);

  const ram5 = computeRamseyTriangles(5);
  assert.equal(ram5.totalMono, 0);
  const ram6 = computeRamseyTriangles(6);
  assert.ok(ram6.totalMono >= 2);
  const ram6All = computeRamseyTriangles(6, Array(15).fill(0));
  assert.equal(ram6All.orangeTriangles.length, 20);

  const fubPlane = computeDoubleIntegralFubini('plane', 2, 1, 6);
  assert.equal(fubPlane.exactVolume, 4);
  assert.ok(Math.abs(fubPlane.riemannSum - 4) < 1e-4);

  const fubPar = computeDoubleIntegralFubini('paraboloid', 3, 3, 8);
  assert.equal(fubPar.exactVolume, 54);
  assert.ok(fubPar.absError < 0.3);

  const qEq = computeQuantifierMatrix(buildQuantifierPreset('eq'));
  assert.equal(qEq.allExists, true);
  assert.equal(qEq.existsAll, false);
  const qLe = computeQuantifierMatrix(buildQuantifierPreset('le'));
  assert.equal(qLe.allExists, true);
  assert.equal(qLe.existsAll, true);
  assert.equal(qLe.universalWitnessY, 4);

  const g5 = computeGaussianInteger(5, 0);
  assert.equal(g5.norm, 25);
  assert.equal(g5.isPrime, false);
  assert.ok(g5.factor1 && g5.factor2);
  assert.equal(g5.factor1.norm * g5.factor2.norm, 25);

  const g3 = computeGaussianInteger(3, 0);
  assert.equal(g3.isPrime, true);
  const gDiv = computeGaussianInteger(11, 3, 1, 2);
  assert.equal(gDiv.quotient.a, 3);
  assert.equal(gDiv.quotient.b, -4);
  assert.equal(gDiv.remainder.norm, 1);

  // Batch 6 foundational math pure helpers
  const nb42 = computeNumberBases(42);
  assert.equal(nb42.binary, '101010');
  assert.equal(nb42.binary8, '00101010');
  assert.equal(nb42.octal, '52');
  assert.equal(nb42.hex, '2A');
  assert.equal(nb42.activePowers.length, 3);

  const nb173 = computeNumberBases(173);
  assert.equal(nb173.binary8, '10101101');
  assert.equal(nb173.hex, 'AD');

  const rndUp = computeRoundingEstimation(248.65, 1);
  assert.equal(rndUp.rounded, 249);
  assert.equal(rndUp.truncated, 248);
  assert.equal(rndUp.roundUp, true);
  assert.ok(rndUp.absError <= rndUp.maxError);

  const rndTen = computeRoundingEstimation(248.65, 10);
  assert.equal(rndTen.rounded, 250);
  assert.equal(rndTen.midpoint, 245);

  const fracCmp = computeFractionComparison(3, 4, 5, 6);
  assert.equal(fracCmp.relation, '<');
  assert.equal(fracCmp.lcd, 12);
  assert.equal(fracCmp.aScaled, 9);
  assert.equal(fracCmp.cScaled, 10);
  assert.equal(fracCmp.mediant.redNum, 4);
  assert.equal(fracCmp.mediant.redDen, 5);
  assert.ok(fracCmp.val1 < fracCmp.mediant.val && fracCmp.mediant.val < fracCmp.val2);

  const fracMix = computeFractionComparison(17, 5, 10, 3);
  assert.deepEqual(fracMix.mixed1, { whole: 3, rem: 2, den: 5 });
  assert.equal(fracMix.relation, '>');

  const triAcute = computeTriangleCenters(2, 4.5);
  assert.equal(triAcute.kind, 'acute');
  assert.ok(Math.abs(triAcute.eulerRatio - 2) < 1e-6);

  const triObtuse = computeTriangleCenters(-1.5, 3);
  assert.equal(triObtuse.kind, 'obtuse');
  assert.ok(triObtuse.H.y < 0 && triObtuse.O.y > 3);
  assert.ok(Math.abs(triObtuse.eulerRatio - 2) < 1e-6);

  const poly8 = computeRegularPolygon(8, 5);
  assert.equal(poly8.interiorSum, 1080);
  assert.equal(poly8.interiorAngle, 135);
  assert.equal(poly8.exteriorAngle, 45);
  assert.equal(poly8.diagonals, 20);
  assert.equal(poly8.tilesPlane, false);

  const poly6 = computeRegularPolygon(6, 5);
  assert.equal(poly6.tilesPlane, true);
  assert.equal(poly6.interiorAngle, 120);

  const wpMot = computeWordProblemModel('motion', 270, 50, 40);
  assert.equal(wpMot.time, 3);
  assert.equal(wpMot.s1, 150);
  assert.equal(wpMot.s2, 120);

  const wpWork = computeWordProblemModel('work', 6, 3);
  assert.equal(wpWork.time, 2);
  assert.ok(Math.abs(wpWork.share1Pct + wpWork.share2Pct - 100) < 1e-6);

  const wpMix = computeWordProblemModel('mixture', 300, 10, 200, 35);
  assert.equal(wpMix.totalMass, 500);
  assert.equal(wpMix.totalSolute, 100);
  assert.equal(wpMix.finalConcPct, 20);

  // Batch 7 foundational math pure helpers
  const uArea = computeUnitConversion('area', 2.4);
  assert.equal(uArea.results.dm2, 240);
  assert.equal(uArea.results.cm2, 24000);
  const uSpeed = computeUnitConversion('speed', 90);
  assert.equal(uSpeed.results.ms, 25);
  const uVol = computeUnitConversion('volume', 1.2);
  assert.equal(uVol.results.liters, 1200);

  const lcm24 = computeLcmDivisibility(24, 36);
  assert.equal(lcm24.gcd, 12);
  assert.equal(lcm24.lcm, 72);
  assert.equal(lcm24.productMatches, true);
  assert.deepEqual(lcm24.shared, [2, 2, 3]);
  const div396 = computeLcmDivisibility(396, 132);
  assert.equal(div396.digitSum, 18);
  assert.equal(div396.altSum, 0);
  assert.equal(div396.rules.find((r) => r.d === 9).ok, true);
  assert.equal(div396.rules.find((r) => r.d === 11).ok, true);

  const rad72 = computeRadicalSimplify('simplify', { n: 72 });
  assert.equal(rad72.k, 6);
  assert.equal(rad72.m, 2);
  assert.equal(rad72.isPerfectSquare, false);
  const rad64 = computeRadicalSimplify('simplify', { n: 64 });
  assert.equal(rad64.k, 8);
  assert.equal(rad64.isPerfectSquare, true);
  const radRat = computeRadicalSimplify('rationalize', { p: 6, a: 5, b: 2, sign: '-' });
  assert.equal(radRat.rawDen, 3);
  assert.equal(radRat.numCoeff, 2);
  assert.equal(radRat.denSimp, 1);

  const rt49 = computeRightTriangleMetrics(4, 9);
  assert.equal(rt49.c, 13);
  assert.equal(rt49.hc, 6);
  assert.equal(rt49.mc, 6.5);
  assert.equal(rt49.altIdentityOk, true);
  assert.equal(rt49.pythOk, true);

  const her13 = computeHeronTriangle(13, 14, 15);
  assert.equal(her13.valid, true);
  assert.equal(her13.p, 21);
  assert.equal(her13.area, 84);
  assert.equal(her13.r, 4);
  assert.equal(her13.R, 8.125);
  const herBad = computeHeronTriangle(2, 3, 10);
  assert.equal(herBad.valid, false);

  const ratHole = computeRationalExpression(-3, 3, 2, 3);
  assert.equal(ratHole.status, 'hole');
  assert.deepEqual(ratHole.excluded, [2, 3]);
  assert.equal(ratHole.hole.y, 6);
  const ratPole = computeRationalExpression(-3, 3, 2, 2);
  assert.equal(ratPole.status, 'pole');
  const ratOk = computeRationalExpression(-3, 3, 2, 0);
  assert.equal(ratOk.status, 'defined');
  assert.equal(ratOk.originalVal, -1.5);

  // Batch 8 foundational math pure helpers
  const propDir = computeProportionality('direct', 2.5, 4);
  assert.equal(propDir.y, 10);
  assert.equal(propDir.invariant, 2.5);
  const propInv = computeProportionality('inverse', 24, 6);
  assert.equal(propInv.y, 4);
  assert.equal(propInv.invariant, 24);

  const intr = computeInterestGrowth(1000, 10, 2);
  assert.equal(intr.simpleAmount, 1200);
  assert.equal(intr.compoundAmount, 1210);
  assert.equal(intr.bonus, 10);
  assert.equal(intr.rule72, 7.2);
  assert.equal(intr.series.length, 3);

  const compPerp = computeCompassConstruction('perp-bisector', 4);
  assert.equal(compPerp.angleDeg, 90);
  assert.equal(compPerp.congruence, 'SSS');
  assert.equal(compPerp.points.M.x, 260);
  const compAng = computeCompassConstruction('angle-bisector', 3);
  assert.equal(compAng.halfAngleDeg, 32);
  const compEq = computeCompassConstruction('equilateral-60', 4);
  assert.equal(compEq.angleDeg, 60);

  const th = computeThalesMidsegment('thales', 4, 6, 6);
  assert.equal(th.abp, 9);
  assert.equal(th.ob, 10);
  assert.equal(th.obp, 15);
  const trap = computeThalesMidsegment('trapezoid', 14, 6, 5);
  assert.equal(trap.midsegment, 10);
  assert.equal(trap.diagMidSegment, 4);
  assert.equal(trap.area, 50);

  const linFn = computeLinearFunction(2, -6);
  assert.equal(linFn.xIntercept, 3);
  assert.equal(linFn.monotonicity, 'increasing');
  assert.equal(linFn.triangleArea, 9);
  const linConst = computeLinearFunction(0, 4);
  assert.equal(linConst.isConstant, true);
  assert.equal(linConst.xIntercept, null);

  const par = computeParabolaVertex(1, -4, 3);
  assert.equal(par.discriminant, 4);
  assert.equal(par.x0, 2);
  assert.equal(par.y0, -1);
  assert.equal(par.extremumType, 'min');
  assert.deepEqual(par.roots, [1, 3]);
  const parDown = computeParabolaVertex(-1, 2, -5);
  assert.equal(parDown.extremumType, 'max');
  assert.deepEqual(parDown.roots, []);

  // Batch 9 foundational math pure helpers
  const isoValid = computeTriangleInequalityLab(7, 7, 6);
  assert.equal(isoValid.valid, true);
  assert.equal(isoValid.kind, 'isosceles');
  assert.equal(isoValid.minThird, 0);
  assert.equal(isoValid.maxThird, 14);
  assert.equal(isoValid.angles.A, isoValid.angles.B);
  const isoBad = computeTriangleInequalityLab(4, 4, 9);
  assert.equal(isoBad.valid, false);
  assert.equal(isoBad.kind, 'invalid');

  const incRight = computeInscribedCircumscribedLab(6, 8, 10);
  assert.equal(incRight.valid, true);
  assert.equal(incRight.p, 12);
  assert.equal(incRight.area, 24);
  assert.equal(incRight.r, 2);
  assert.equal(incRight.R, 5);
  assert.deepEqual(incRight.tangents, [6, 4, 2]);
  const incEq = computeInscribedCircumscribedLab(9, 9, 9);
  assert.equal(incEq.ratioRr, 2);

  const mono = computeMonomialExpressionLab(2, -3, 1, 4, 3);
  assert.equal(mono.t1, 2);
  assert.equal(mono.lin, 5);
  assert.equal(mono.t4, -12);
  assert.equal(mono.factoredVal, mono.expandedVal);
  assert.equal(mono.factoredVal, 21);

  const ineqFlip = computeLinearInequalityIntervalLab(-3, 5, 14, '>=');
  assert.equal(ineqFlip.flipped, true);
  assert.equal(ineqFlip.solvedOp, '<=');
  assert.equal(ineqFlip.boundary, -3);
  assert.equal(ineqFlip.direction, 'left');
  assert.equal(ineqFlip.inclusive, true);
  assert.equal(ineqFlip.intervalText, '(-∞, -3]');
  const ineqKeep = computeLinearInequalityIntervalLab(2, -4, 6, '>');
  assert.equal(ineqKeep.flipped, false);
  assert.equal(ineqKeep.boundary, 5);
  assert.equal(ineqKeep.intervalText, '(5, +∞)');

  const vieta = computeVietaQuadraticLab(1, -2, 5);
  assert.equal(vieta.b, -3);
  assert.equal(vieta.c, -10);
  assert.equal(vieta.sum, 3);
  assert.equal(vieta.product, -10);
  assert.equal(vieta.sumSquares, 29);
  assert.equal(vieta.diffAbs, 7);

  const qSysTwo = computeQuadraticSystemLab(1, 2);
  assert.equal(qSysTwo.status, 'two');
  assert.equal(qSysTwo.D, 9);
  assert.deepEqual(qSysTwo.points, [
    { x: -1, y: 1 },
    { x: 2, y: 4 },
  ]);
  const qSysTan = computeQuadraticSystemLab(2, -1);
  assert.equal(qSysTan.status, 'tangent');
  assert.equal(qSysTan.D, 0);
  assert.deepEqual(qSysTan.points, [{ x: 1, y: 1 }]);
  const qSysNone = computeQuadraticSystemLab(0, -2);
  assert.equal(qSysNone.status, 'none');
  assert.deepEqual(qSysNone.points, []);

  // Batch 10 foundational math pure helpers
  const intSign = computeIntegerSignOpsLab(-4, -3, '*', 2);
  assert.equal(intSign.result, 12);
  assert.equal(intSign.signRule, 'same-positive');
  assert.equal(intSign.parenPow, 16);
  assert.equal(intSign.unparenPow, -16);
  assert.equal(intSign.powersDiffer, true);
  const intSub = computeIntegerSignOpsLab(-5, -7, '-', 3);
  assert.equal(intSub.result, 2);
  assert.equal(intSub.powersDiffer, false);

  const fracAdd = computeFractionOpsLab(2, 3, 3, 4, '+');
  assert.equal(fracAdd.lcd, 12);
  assert.equal(fracAdd.resNum, 17);
  assert.equal(fracAdd.resDen, 12);
  assert.deepEqual(fracAdd.mixed, { sign: 1, whole: 1, rem: 5, den: 12 });
  const fracDiv = computeFractionOpsLab(3, 4, 9, 8, '/');
  assert.equal(fracDiv.resNum, 2);
  assert.equal(fracDiv.resDen, 3);

  const trapIso = computeTrapezoidSpecialQuadLab(14, 6, 3, 'isosceles');
  assert.equal(trapIso.projection, 4);
  assert.equal(trapIso.legLeft, 5);
  assert.equal(trapIso.midsegment, 10);
  assert.equal(trapIso.area, 30);
  assert.equal(trapIso.perimeter, 30);
  const rhomb = computeTrapezoidSpecialQuadLab(16, 12, 6, 'rhombus');
  assert.equal(rhomb.legLeft, 10);
  assert.equal(rhomb.area, 96);
  assert.equal(rhomb.perimeter, 40);

  const popOut = computePowerOfPointLab(5, 13, 12);
  assert.equal(popOut.position, 'outside');
  assert.equal(popOut.power, 144);
  assert.equal(popOut.tangent, 12);
  assert.ok(Math.abs(popOut.product - 144) < 0.05);
  const popIn = computePowerOfPointLab(6, 3, 30);
  assert.equal(popIn.position, 'inside');
  assert.equal(popIn.power, -27);
  assert.ok(Math.abs(popIn.product - 27) < 0.05);

  const uc150 = computeUnitCircleLab(150);
  assert.equal(uc150.radText, '5π/6');
  assert.equal(uc150.quadrant, 'II');
  assert.equal(uc150.refDeg, 30);
  assert.equal(uc150.sinVal, 0.5);
  assert.ok(Math.abs(uc150.cosVal + Math.sqrt(3) / 2) < 0.001);
  const uc90 = computeUnitCircleLab(90);
  assert.equal(uc90.tanDefined, false);
  assert.equal(uc90.sinVal, 1);

  const biq4 = computeBiquadraticEqLab(1, -13, 36);
  assert.equal(biq4.D, 25);
  assert.deepEqual(biq4.xRoots, [-3, -2, 2, 3]);
  const biq2 = computeBiquadraticEqLab(1, -3, -4);
  assert.deepEqual(biq2.xRoots, [-2, 2]);
  assert.deepEqual(biq2.rejectedT, [-1]);
  const biq0 = computeBiquadraticEqLab(1, 5, 4);
  assert.deepEqual(biq0.xRoots, []);

  // Batch 11 foundational math pure helpers
  const decMul = computeDecimalOpsLab(2.45, 0.15, '*');
  assert.equal(decMul.totalDec, 4);
  assert.equal(decMul.result, 0.3675);
  const decDiv = computeDecimalOpsLab(4.5, 0.15, '/');
  assert.equal(decDiv.shiftFactor, 100);
  assert.equal(decDiv.shiftedA, 450);
  assert.equal(decDiv.shiftedB, 15);
  assert.equal(decDiv.result, 30);
  assert.equal(decDiv.isExact, true);

  const fexpPos = computeFractionalExponentLab(8, 2, 3);
  assert.equal(fexpPos.value, 4);
  assert.deepEqual(fexpPos.exactFrac, { num: 4, den: 1 });
  const fexpNeg = computeFractionalExponentLab(16, -3, 4);
  assert.equal(fexpNeg.isNegativeExp, true);
  assert.deepEqual(fexpNeg.exactFrac, { num: 1, den: 8 });
  assert.equal(fexpNeg.value, 0.125);
  const fexpZero = computeFractionalExponentLab(7, 0, 3);
  assert.equal(fexpZero.value, 1);

  const bis = computeAngleBisectorLab(9, 6, 10);
  assert.equal(bis.valid, true);
  assert.equal(bis.m, 4);
  assert.equal(bis.n, 6);
  assert.ok(Math.abs(bis.lc - Math.sqrt(30)) < 1e-6);
  const bisBad = computeAngleBisectorLab(3, 4, 10);
  assert.equal(bisBad.valid, false);

  const cone = computeSolidNetsLab('cone', 3, 4);
  assert.equal(cone.slant, 5);
  assert.equal(cone.sectorDeg, 216);
  assert.ok(Math.abs(cone.totalArea - 24 * Math.PI) < 1e-6);
  assert.ok(Math.abs(cone.volume - 12 * Math.PI) < 1e-6);
  const pyr = computeSolidNetsLab('pyramid', 6, 4);
  assert.equal(pyr.slant, 5);
  assert.equal(pyr.totalArea, 96);
  assert.equal(pyr.volume, 48);

  const parLin = computeParametricEqLab(0);
  assert.equal(parLin.kind, 'linear');
  assert.equal(parLin.rootCount, 1);
  assert.deepEqual(parLin.roots, [0.25]);
  const parTan = computeParametricEqLab(4);
  assert.equal(parTan.kind, 'double-root');
  assert.equal(parTan.discriminant, 0);
  assert.deepEqual(parTan.roots, [0.5]);
  const parNone = computeParametricEqLab(6);
  assert.equal(parNone.kind, 'no-real');
  assert.equal(parNone.rootCount, 0);
  const parTwo = computeParametricEqLab(3);
  assert.equal(parTwo.kind, 'two-roots');
  assert.equal(parTwo.rootSignSummary, 'both-positive');

  const stMod = computeDescriptiveStatsLab([4, 5, 5, 6, 10]);
  assert.equal(stMod.mean, 6);
  assert.equal(stMod.median, 5);
  assert.deepEqual(stMod.modes, [5]);
  assert.equal(stMod.range, 6);
  assert.equal(stMod.deviationSum, 0);
  const stOut = computeDescriptiveStatsLab([4, 5, 5, 6, 30]);
  assert.equal(stOut.mean, 10);
  assert.equal(stOut.median, 5);
  assert.equal(stOut.hasOutlier, true);
  assert.equal(stOut.deviationSum, 0);

  const mpNo = computeMatrixProductLab([0, -1, 1, 0], [1, 0, 0, -1]);
  assert.deepEqual(mpNo.AB, [0, 1, 1, 0]);
  assert.deepEqual(mpNo.BA, [0, -1, -1, 0]);
  assert.equal(mpNo.commute, false);
  assert.equal(mpNo.detAB, mpNo.detA * mpNo.detB);
  const mpYes = computeMatrixProductLab([0, -1, 1, 0], [1, -1, 1, 1]);
  assert.deepEqual(mpYes.AB, [-1, -1, 1, -1]);
  assert.equal(mpYes.commute, true);
  const mpClamp = computeMatrixProductLab([9, 'x', -9, 1.4], null);
  assert.deepEqual(mpClamp.A, [3, -1, -3, 1]);
  assert.deepEqual(mpClamp.B, [1, 0, 0, -1]);

  // Batch 12 foundational math pure helpers
  const repFin = computeRepeatingDecimalLab(3, 8);
  assert.equal(repFin.kind, 'terminating');
  assert.equal(repFin.decimalStr, '0.375');
  const repPure = computeRepeatingDecimalLab(1, 7);
  assert.equal(repPure.kind, 'pure-repeating');
  assert.equal(repPure.period, '142857');
  const repMix = computeRepeatingDecimalLab(5, 12);
  assert.equal(repMix.kind, 'mixed-repeating');
  assert.equal(repMix.prePeriod, '41');
  assert.equal(repMix.period, '6');

  const absInt = computeAbsEqIneqLab(2, 3, '<=');
  assert.equal(absInt.kind, 'closed-interval');
  assert.equal(absInt.left, -1);
  assert.equal(absInt.right, 5);
  const absTrap = computeAbsEqIneqLab(0, -2, '<');
  assert.equal(absTrap.kind, 'empty');
  const absAll = computeAbsEqIneqLab(1, -1, '>');
  assert.equal(absAll.kind, 'all-real');

  const expIneqInc = computeExpLogIneqLab(2, 3);
  assert.equal(expIneqInc.isIncreasing, true);
  assert.equal(expIneqInc.flipsSign, false);
  assert.equal(expIneqInc.thresholdY, 8);
  const expIneqDec = computeExpLogIneqLab(0.5, 2);
  assert.equal(expIneqDec.isIncreasing, false);
  assert.equal(expIneqDec.flipsSign, true);
  assert.equal(expIneqDec.thresholdY, 0.25);

  const homPos = computeHomothetyScalingLab(2, 12, 27);
  assert.equal(homPos.areaScale, 4);
  assert.equal(homPos.volScale, 8);
  assert.equal(homPos.scaledArea, 48);
  assert.equal(homPos.scaledVol, 216);
  const homNeg = computeHomothetyScalingLab(-1.5, 10, 8);
  assert.equal(homNeg.isInverted, true);
  assert.equal(homNeg.scaledArea, 22.5);
  assert.equal(homNeg.scaledVol, 27);

  const pla = computePointLineAreaLab(3, -4, -2, 4, 5);
  assert.equal(pla.norm, 5);
  assert.equal(pla.distance, 2);
  assert.ok(Math.abs(pla.hx - 5.2) < 1e-6);
  assert.ok(Math.abs(pla.hy - 3.4) < 1e-6);
  assert.ok(Math.abs(pla.shoelaceArea - 4) < 1e-6);
  const plaOn = computePointLineAreaLab(2, -1, -3, 2, 1);
  assert.equal(plaOn.onLine, true);
  assert.equal(plaOn.distance, 0);

  const pNoRepl = computeProbTreeLab(4, 6, false);
  assert.ok(Math.abs(pNoRepl.pRR - 12 / 90) < 1e-9);
  assert.ok(Math.abs(pNoRepl.pDiff - 48 / 90) < 1e-9);
  assert.ok(Math.abs(pNoRepl.totalSum - 1) < 1e-9);
  const pRepl = computeProbTreeLab(4, 6, true);
  assert.ok(Math.abs(pRepl.pRR - 0.16) < 1e-9);
  assert.ok(Math.abs(pRepl.pDiff - 0.48) < 1e-9);

  // Batch 13 FMI foundational labs
  const mcCeva = computeMenelausCevaLab('ceva', 0.5, 0.8);
  assert.equal(mcCeva.mode, 'ceva');
  assert.ok(Math.abs(mcCeva.r3 - 2.5) < 1e-6);
  assert.ok(Math.abs(mcCeva.product - 1) < 1e-3);
  assert.ok(mcCeva.O !== null);
  const mcMen = computeMenelausCevaLab('menelaus', 0.5, 3);
  assert.equal(mcMen.mode, 'menelaus');
  assert.equal(mcMen.O, null);
  assert.ok(Math.abs(mcMen.product - 1) < 1e-3);

  const seqMono = computeSequenceCauchyLab('monotone', 0.2);
  assert.equal(seqMono.converges, true);
  assert.equal(seqMono.isCauchy, true);
  assert.equal(seqMono.limit, 2);
  assert.equal(seqMono.thresholdN, 33);
  const seqOsc = computeSequenceCauchyLab('oscillating', 0.2);
  assert.equal(seqOsc.converges, false);
  assert.equal(seqOsc.isBounded, true);
  assert.deepEqual(seqOsc.subLimits, [-1, 1]);
  const seqHarm = computeSequenceCauchyLab('harmonic', 0.2);
  assert.equal(seqHarm.isBounded, false);
  assert.ok(seqHarm.cauchyGap > 0.5);

  const hesMin = computeHessianLab(4, 1, 3);
  assert.equal(hesMin.det, 11);
  assert.equal(hesMin.kind, 'min');
  const hesMax = computeHessianLab(-3, 1, -4);
  assert.equal(hesMax.det, 11);
  assert.equal(hesMax.kind, 'max');
  const hesSad = computeHessianLab(2, 3, 1);
  assert.equal(hesSad.det, -7);
  assert.equal(hesSad.kind, 'saddle');
  const hesDeg = computeHessianLab(2, 2, 2);
  assert.equal(hesDeg.det, 0);
  assert.equal(hesDeg.kind, 'degenerate');

  const arcSemi = computeArcLengthLab('semicubic', 12);
  assert.ok(Math.abs(arcSemi.exactLength - 14 / 3) < 1e-3);
  assert.ok(arcSemi.polyLength <= arcSemi.exactLength + 1e-6);
  assert.ok(arcSemi.coveragePct > 99);
  const arcSine = computeArcLengthLab('sine', 12);
  assert.ok(arcSine.exactLength > 3.8 && arcSine.exactLength < 3.85);

  const qr11 = computeQuadraticResidueLab(11, 3);
  assert.deepEqual(qr11.residues, [1, 3, 4, 5, 9]);
  assert.equal(qr11.legendre, 1);
  assert.deepEqual(qr11.roots, [5, 6]);
  assert.equal(qr11.wilsonFactMod, 10);
  assert.equal(qr11.negOneLegendre, -1);
  const qr13 = computeQuadraticResidueLab(13, 12);
  assert.equal(qr13.legendre, 1);
  assert.equal(qr13.negOneLegendre, 1);
  assert.equal(qr13.wilsonFactMod, 12);

  const ciRej = computeConfidenceTestLab(52, 50, 10, 100, 95);
  assert.equal(ciRej.se, 1);
  assert.equal(ciRej.zScore, 2);
  assert.equal(ciRej.rejectNull, true);
  assert.equal(ciRej.mu0Inside, false);
  assert.ok(ciRej.pValue > 0.04 && ciRej.pValue < 0.05);
  const ciKeep = computeConfidenceTestLab(51.5, 50, 10, 100, 95);
  assert.equal(ciKeep.rejectNull, false);
  assert.equal(ciKeep.mu0Inside, true);

  // Batch 14 FMI foundational labs
  const ctsOrtho = computeCrossTripleSkewLab(90, 3);
  assert.equal(ctsOrtho.baseArea, 4);
  assert.equal(ctsOrtho.volume, 12);
  assert.equal(ctsOrtho.tetVolume, 2);
  assert.equal(ctsOrtho.distance, 3);
  assert.equal(ctsOrtho.intersects, false);
  const ctsInt = computeCrossTripleSkewLab(45, 0);
  assert.equal(ctsInt.volume, 0);
  assert.equal(ctsInt.intersects, true);

  const linSym = computeLinearOperatorLab('sym', 'eigen');
  assert.equal(linSym.rank, 2);
  assert.equal(linSym.nullity, 0);
  assert.equal(linSym.detA, 3);
  assert.equal(linSym.detAprime, 3);
  assert.equal(linSym.traceA, 4);
  assert.equal(linSym.traceAprime, 4);
  assert.deepEqual(linSym.Aprime, [[3, 0], [0, 1]]);
  const linProj = computeLinearOperatorLab('proj', 'std');
  assert.equal(linProj.rank, 1);
  assert.equal(linProj.nullity, 1);
  assert.equal(linProj.detA, 0);
  assert.ok(Array.isArray(linProj.kerVec));

  const psGeom = computePowerSeriesRadiusLab('geom', 8, 0.5);
  assert.equal(psGeom.radius, 1);
  assert.equal(psGeom.inside, true);
  assert.equal(psGeom.exactVal, 2);
  assert.ok(psGeom.error < 0.01);
  const psGeomOut = computePowerSeriesRadiusLab('geom', 6, 1.5);
  assert.equal(psGeomOut.inside, false);
  assert.equal(psGeomOut.exactVal, null);
  const psExp = computePowerSeriesRadiusLab('exp', 10, 1);
  assert.equal(psExp.radius, Infinity);
  assert.equal(psExp.inside, true);
  assert.ok(psExp.error < 1e-4);

  const jacCircle = computeJacobianImplicitLab('circle', 45);
  assert.equal(jacCircle.isVertical, false);
  assert.ok(Math.abs(jacCircle.slope - -1) < 1e-3);
  assert.equal(jacCircle.polarJacobian, 2);
  const jacVert = computeJacobianImplicitLab('circle', 0);
  assert.equal(jacVert.isVertical, true);
  assert.equal(jacVert.slope, null);

  const odeUnder = computeSecondOrderOdeLab(1, 4);
  assert.equal(odeUnder.regime, 'underdamped');
  assert.equal(odeUnder.stable, true);
  assert.ok(odeUnder.disc < 0);
  const odeCrit = computeSecondOrderOdeLab(4, 4);
  assert.equal(odeCrit.regime, 'critical');
  assert.equal(odeCrit.r1.re, -2);
  const odeOver = computeSecondOrderOdeLab(5, 4);
  assert.equal(odeOver.regime, 'overdamped');
  assert.equal(odeOver.r1.re, -1);
  assert.equal(odeOver.r2.re, -4);
  const odeUndamp = computeSecondOrderOdeLab(0, 4);
  assert.equal(odeUndamp.regime, 'undamped');
  assert.equal(odeUndamp.stable, false);

  const poset12 = computePosetHasseLab(12, 4, 6);
  assert.deepEqual(poset12.divisors, [1, 2, 3, 4, 6, 12]);
  assert.equal(poset12.infVal, 2);
  assert.equal(poset12.supVal, 12);
  assert.equal(poset12.comparable, false);
  assert.equal(poset12.coverEdges.length, 7);
  const posetComp = computePosetHasseLab(12, 2, 6);
  assert.equal(posetComp.comparable, true);
  assert.equal(posetComp.infVal, 2);
  assert.equal(posetComp.supVal, 6);

  // Batch 15 FMI foundational labs
  const kcUnique = computeKroneckerCapelliLab(1, 6);
  assert.equal(kcUnique.status, 'unique');
  assert.equal(kcUnique.det, -3);
  assert.equal(kcUnique.rankA, 2);
  assert.equal(kcUnique.rankAug, 2);
  assert.equal(kcUnique.x, 3);
  assert.equal(kcUnique.y, 0);
  const kcInf = computeKroneckerCapelliLab(4, 6);
  assert.equal(kcInf.status, 'infinite');
  assert.equal(kcInf.rankA, 1);
  assert.equal(kcInf.rankAug, 1);
  assert.equal(kcInf.freeParams, 1);
  const kcIncons = computeKroneckerCapelliLab(4, 10);
  assert.equal(kcIncons.status, 'inconsistent');
  assert.equal(kcIncons.rankA, 1);
  assert.equal(kcIncons.rankAug, 2);

  const qHyp1 = computeQuadricSurfacesLab('hyperboloid1', 0);
  assert.equal(qHyp1.sectionType, 'ellipse');
  assert.equal(qHyp1.ruled, true);
  assert.equal(qHyp1.rx, 1.2);
  const qHyp2Empty = computeQuadricSurfacesLab('hyperboloid2', 0);
  assert.equal(qHyp2Empty.sectionType, 'empty');
  assert.equal(qHyp2Empty.ruled, false);
  const qSaddleZero = computeQuadricSurfacesLab('hyperbolic_paraboloid', 0);
  assert.equal(qSaddleZero.sectionType, 'lines');
  assert.equal(qSaddleZero.ruled, true);

  const tiCyl = computeTripleIntegralCoordsLab('cylinder', 2, 3);
  assert.equal(tiCyl.coordSystem, 'cylindrical');
  assert.equal(tiCyl.coeffPi, 12);
  const tiCone = computeTripleIntegralCoordsLab('cone', 3, 4);
  assert.equal(tiCone.coeffPi, 12);
  const tiSphere = computeTripleIntegralCoordsLab('sphere', 3, 3);
  assert.equal(tiSphere.coordSystem, 'spherical');
  assert.equal(tiSphere.coeffPi, 36);

  const fdRadial = computeFluxDivergenceLab('radial', 2);
  assert.equal(fdRadial.divVal, 3);
  assert.equal(fdRadial.curlZ, 0);
  assert.equal(fdRadial.fluxCoeffPi, 32);
  assert.equal(fdRadial.circulationCoeffPi, 0);
  const fdRot = computeFluxDivergenceLab('rotational', 2);
  assert.equal(fdRot.divVal, 0);
  assert.equal(fdRot.curlZ, 2);
  assert.equal(fdRot.fluxCoeffPi, 0);
  assert.equal(fdRot.circulationCoeffPi, 8);

  const dmSolve = computeDiophantineMobiusLab(15, 10, 25, 12);
  assert.equal(dmSolve.g, 5);
  assert.equal(dmSolve.solvable, true);
  assert.equal(15 * dmSolve.x0 + 10 * dmSolve.y0, 25);
  assert.equal(dmSolve.tau, 6);
  assert.equal(dmSolve.sigma, 28);
  assert.equal(dmSolve.muN, 0);
  assert.equal(dmSolve.phiN, 4);
  assert.equal(dmSolve.muSum, 0);
  assert.equal(dmSolve.phiSum, 12);
  const dmNo = computeDiophantineMobiusLab(6, 9, 10, 1);
  assert.equal(dmNo.solvable, false);
  assert.equal(dmNo.muSum, 1);

  const crPos = computeCorrelationRegressionLab('strong_pos', 0);
  assert.equal(crPos.r, 1);
  assert.equal(crPos.rSquared, 1);
  assert.equal(crPos.slope, 0.8);
  assert.equal(crPos.sse, 0);
  const crZero = computeCorrelationRegressionLab('parabola_zero', 0);
  assert.equal(crZero.r, 0);
  assert.equal(crZero.slope, 0);
});

test('progressive mind map expansion, visible ancestor lookup, and canvas fit transform scale cleanly', () => {
  const root = buildTree(BRANCHES, LESSONS);
  assert.equal(countDirectBranches(root), 7);

  // At mathematics root (96 lessons, 19 sub-branches > 10), cleanly shows depth 1 pillars so the map never crowds
  const rootExpanded = computeInitialExpandedPaths(root);
  assert.deepEqual(Array.from(rootExpanded), ['mathematics']);
  assert.equal(countVisibleEnds(root, rootExpanded), 7);

  // Allowing up to 20 two-level ends opens level 1 pillars too
  const wideExpanded = computeInitialExpandedPaths(root, { maxAutoFullLessons: 8, maxAutoTwoLevels: 20 });
  assert.equal(wideExpanded.has('mathematics/arithmetic'), true);
  assert.equal(wideExpanded.has('mathematics/analysis'), true);
  assert.equal(wideExpanded.has('mathematics/discrete'), true);
  assert.equal(wideExpanded.has('mathematics/abstract-algebra'), true);
  assert.equal(countVisibleEnds(root, wideExpanded), 19);

  // Small nested subtree (Linear Algebra, 6 lessons <= 8) expands fully so lessons show right away
  const linear = findNodeByPath(root, 'mathematics/algebra/linear');
  const linearExpanded = computeInitialExpandedPaths(linear);
  assert.equal(linearExpanded.has('mathematics/algebra/linear'), true);
  assert.equal(linearExpanded.has('mathematics/algebra/linear/matrices'), true);

  // Subtree with 11 two-level ends (Abstract Algebra, 11 lessons <= maxAutoTwoLevels=12) opens both sub-branches
  const absAlgSub = findNodeByPath(root, 'mathematics/abstract-algebra');
  const absAlgExpanded = computeInitialExpandedPaths(absAlgSub, { maxAutoFullLessons: 8, maxAutoTwoLevels: 12 });
  assert.deepEqual(Array.from(absAlgExpanded), [
    'mathematics/abstract-algebra',
    'mathematics/abstract-algebra/groups-and-symmetry',
    'mathematics/abstract-algebra/rings-and-fields',
  ]);

  // Larger subtree (Analysis, 16 lessons > 8) opens its 3 sub-branches without crowding all 16 leaves
  const analysis = findNodeByPath(root, 'mathematics/analysis');
  const analysisExpanded = computeInitialExpandedPaths(analysis);
  assert.deepEqual(Array.from(analysisExpanded), ['mathematics/analysis']);

  // Collect all branches returns all collapsible nodes in subtree
  assert.equal(collectAllBranchPaths(root).length, 28);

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

  const crtHits = searchMathIndex(index, 'Китайска', 'bg', 10);
  assert.ok(crtHits.some((h) => h.path.includes('chinese-remainder-theorem')));

  const dijkstraHits = searchMathIndex(index, 'Дейкстра', 'bg', 10);
  assert.ok(dijkstraHits.some((h) => h.path.includes('shortest-paths-and-dijkstra')));

  const lagrangeHits = searchMathIndex(index, 'Лагранж подгрупи', 'bg', 10);
  assert.ok(lagrangeHits.some((h) => h.path.includes('subgroups-and-lagrange-theorem')));

  const galoisHits = searchMathIndex(index, 'Галоа', 'bg', 10);
  assert.ok(galoisHits.some((h) => h.path.includes('galois-theory-and-solvability')));

  const conicHits = searchMathIndex(index, 'конични сечения', 'bg', 10);
  assert.ok(conicHits.some((h) => h.path.includes('conic-sections')));

  const arcHits = searchMathIndex(index, 'аркуссинус', 'bg', 10);
  assert.ok(arcHits.some((h) => h.path.includes('inverse-trig-and-equations')));

  const cantorHits = searchMathIndex(index, 'Кантор', 'bg', 10);
  assert.ok(cantorHits.some((h) => h.path.includes('countability-and-cantor-diagonal')));

  const rsaHits = searchMathIndex(index, 'RSA', 'bg', 10);
  assert.ok(rsaHits.some((h) => h.path.includes('euler-totient-and-rsa')));

  const cfHits = searchMathIndex(index, 'верижни дроби', 'bg', 10);
  assert.ok(cfHits.some((h) => h.path.includes('continued-fractions')));

  const qgHits = searchMathIndex(index, 'факторгрупа', 'bg', 10);
  assert.ok(qgHits.some((h) => h.path.includes('normal-subgroups-and-quotient-groups')));

  const catHits = searchMathIndex(index, 'Каталан', 'bg', 10);
  assert.ok(catHits.some((h) => h.path.includes('catalan-numbers-and-dyck-paths')));

  const mkHits = searchMathIndex(index, 'Марков', 'bg', 10);
  assert.ok(mkHits.some((h) => h.path.includes('markov-chains-and-stationary-distributions')));

  const grnHits = searchMathIndex(index, 'Грийн', 'bg', 10);
  assert.ok(grnHits.some((h) => h.path.includes('line-integrals-and-greens-theorem')));

  const svdHits = searchMathIndex(index, 'SVD', 'bg', 10);
  assert.ok(svdHits.some((h) => h.path.includes('svd-and-low-rank-approximation')));

  const polHits = searchMathIndex(index, 'полярни', 'bg', 10);
  assert.ok(polHits.some((h) => h.path.includes('polar-coordinates-and-parametric-curves')));

  const lsqHits = searchMathIndex(index, 'най-малки квадрати', 'bg', 10);
  assert.ok(lsqHits.some((h) => h.path.includes('least-squares-and-orthogonal-projection')));

  const poiHits = searchMathIndex(index, 'Поасон', 'bg', 10);
  assert.ok(poiHits.some((h) => h.path.includes('poisson-distribution-and-rare-events')));

  const lagHits = searchMathIndex(index, 'множители на Лагранж', 'bg', 10);
  assert.ok(lagHits.some((h) => h.path.includes('lagrange-multipliers-and-constrained-optimization')));

  const shaHits = searchMathIndex(index, 'Шанън', 'bg', 10);
  assert.ok(shaHits.some((h) => h.path.includes('shannon-entropy-and-huffman-coding')));

  const brnHits = searchMathIndex(index, 'Бърнсайд', 'bg', 10);
  assert.ok(brnHits.some((h) => h.path.includes('group-actions-and-burnside-lemma')));

  const supHits = searchMathIndex(index, 'супремум', 'bg', 10);
  assert.ok(supHits.some((h) => h.path.includes('completeness-and-supremum')));

  const hypHits = searchMathIndex(index, 'верижна линия', 'bg', 10);
  assert.ok(hypHits.some((h) => h.path.includes('hyperbolic-functions-and-catenary')));

  const ramHits = searchMathIndex(index, 'Рамзи', 'bg', 10);
  assert.ok(ramHits.some((h) => h.path.includes('ramsey-theory-and-pigeonhole-graphs')));

  const fubHits = searchMathIndex(index, 'Фубини', 'bg', 10);
  assert.ok(fubHits.some((h) => h.path.includes('double-integrals-and-fubini-theorem')));

  const quantHits = searchMathIndex(index, 'квантори', 'bg', 10);
  assert.ok(quantHits.some((h) => h.path.includes('predicate-logic-and-quantifiers')));

  const gaussHits = searchMathIndex(index, 'гаусови цели', 'bg', 10);
  assert.ok(gaussHits.some((h) => h.path.includes('gaussian-integers-and-ufd')));

  const binHits = searchMathIndex(index, 'двоична', 'bg', 10);
  assert.ok(binHits.some((h) => h.path.includes('number-bases-and-binary')));

  const rndHits = searchMathIndex(index, 'закръгляне', 'bg', 10);
  assert.ok(rndHits.some((h) => h.path.includes('rounding-and-estimation')));

  const medHits = searchMathIndex(index, 'медианта', 'bg', 10);
  assert.ok(medHits.some((h) => h.path.includes('mixed-numbers-and-fraction-comparison')));

  const triCHits = searchMathIndex(index, 'Медиани', 'bg', 10);
  assert.ok(triCHits.some((h) => h.path.includes('triangle-centers-and-lines')));

  const polyHits = searchMathIndex(index, 'многоъгълници', 'bg', 10);
  assert.ok(polyHits.some((h) => h.path.includes('polygons-and-regular-polygons')));

  const wpHits = searchMathIndex(index, 'текстови задачи', 'bg', 10);
  assert.ok(wpHits.some((h) => h.path.includes('word-problems-and-modeling')));

  const unitHits = searchMathIndex(index, 'метрична', 'bg', 10);
  assert.ok(unitHits.some((h) => h.path.includes('units-and-metric-conversions')));

  const lcmHits = searchMathIndex(index, 'НОК', 'bg', 10);
  assert.ok(lcmHits.some((h) => h.path.includes('lcm-and-divisibility-rules')));

  const radHits = searchMathIndex(index, 'рационализиране', 'bg', 10);
  assert.ok(radHits.some((h) => h.path.includes('square-roots-and-rationalization')));

  const rtHits = searchMathIndex(index, 'метрични зависимости', 'bg', 10);
  assert.ok(rtHits.some((h) => h.path.includes('right-triangle-metric-relations')));

  const herHits = searchMathIndex(index, 'Херон', 'bg', 10);
  assert.ok(herHits.some((h) => h.path.includes('heron-formula-and-triangle-area')));

  const ratHits = searchMathIndex(index, 'алгебрични дроби', 'bg', 10);
  assert.ok(ratHits.some((h) => h.path.includes('factoring-and-rational-expressions')));

  const boyleHits = searchMathIndex(index, 'Бойл', 'bg', 10);
  assert.ok(boyleHits.some((h) => h.path.includes('direct-and-inverse-proportionality')));

  const intHits = searchMathIndex(index, 'сложна лихва', 'bg', 10);
  assert.ok(intHits.some((h) => h.path.includes('simple-and-compound-interest')));

  const compHits = searchMathIndex(index, 'пергел', 'bg', 10);
  assert.ok(compHits.some((h) => h.path.includes('compass-and-straightedge-constructions')));

  const thalHits = searchMathIndex(index, 'Талес', 'bg', 10);
  assert.ok(thalHits.some((h) => h.path.includes('thales-theorem-and-midsegment')));

  const linFnHits = searchMathIndex(index, 'линейна функция', 'bg', 10);
  assert.ok(linFnHits.some((h) => h.path.includes('linear-functions-and-graphs')));

  const parHits = searchMathIndex(index, 'парабола', 'bg', 10);
  assert.ok(parHits.some((h) => h.path.includes('quadratic-functions-and-parabolas')));

  const isoHits = searchMathIndex(index, 'равнобедрен', 'bg', 10);
  assert.ok(isoHits.some((h) => h.path.includes('isosceles-triangle-and-triangle-inequality')));

  const incHits = searchMathIndex(index, 'вписана окръжност', 'bg', 10);
  assert.ok(incHits.some((h) => h.path.includes('inscribed-and-circumscribed-circles')));

  const monoHits = searchMathIndex(index, 'едночлен', 'bg', 10);
  assert.ok(monoHits.some((h) => h.path.includes('algebraic-expressions-and-monomials')));

  const ineqHits = searchMathIndex(index, 'интервали', 'bg', 10);
  assert.ok(ineqHits.some((h) => h.path.includes('linear-inequalities-and-intervals')));

  const vietaHits = searchMathIndex(index, 'Виет', 'bg', 10);
  assert.ok(vietaHits.some((h) => h.path.includes('vietas-formulas-and-quadratic-factoring')));

  const qSysHits = searchMathIndex(index, 'симетрични системи', 'bg', 10);
  assert.ok(qSysHits.some((h) => h.path.includes('nonlinear-and-quadratic-systems')));

  const intOpHits = searchMathIndex(index, 'Брахмагупта', 'bg', 10);
  assert.ok(intOpHits.some((h) => h.path.includes('integer-operations-and-sign-rules')));

  const fracOpHits = searchMathIndex(index, 'реципрочна', 'bg', 10);
  assert.ok(fracOpHits.some((h) => h.path.includes('fraction-operations-and-word-problems')));

  const trapHits = searchMathIndex(index, 'равнобедрен трапец', 'bg', 10);
  assert.ok(trapHits.some((h) => h.path.includes('trapezoids-and-special-quadrilaterals')));

  const popHits = searchMathIndex(index, 'степен на точка', 'bg', 10);
  assert.ok(popHits.some((h) => h.path.includes('metric-relations-in-circle-and-power-of-a-point')));

  const ucHits = searchMathIndex(index, 'радиани', 'bg', 10);
  assert.ok(ucHits.some((h) => h.path.includes('unit-circle-radians-and-reduction-formulas')));

  const biqHits = searchMathIndex(index, 'биквадратни', 'bg', 10);
  assert.ok(biqHits.some((h) => h.path.includes('biquadratic-and-substitution-equations')));

  const decOpHits = searchMathIndex(index, 'Питискус', 'bg', 10);
  assert.ok(decOpHits.some((h) => h.path.includes('decimal-operations-and-place-value-shifts')));

  const fexpHits = searchMathIndex(index, 'Никол Орем', 'bg', 10);
  assert.ok(fexpHits.some((h) => h.path.includes('integer-and-fractional-exponents')));

  const bisHits = searchMathIndex(index, 'Аполоний', 'bg', 10);
  assert.ok(bisHits.some((h) => h.path.includes('angle-bisector-theorem-and-triangle-ratios')));

  const solidHits = searchMathIndex(index, 'апотемата', 'bg', 10);
  assert.ok(solidHits.some((h) => h.path.includes('prisms-pyramids-and-solids-of-revolution')));

  const parEqHits = searchMathIndex(index, 'параметрично', 'bg', 10);
  assert.ok(parEqHits.some((h) => h.path.includes('parametric-linear-and-quadratic-equations')));

  const statHits = searchMathIndex(index, 'Плейфеър', 'bg', 10);
  assert.ok(statHits.some((h) => h.path.includes('descriptive-statistics-charts-and-averages')));

  const repHits = searchMathIndex(index, 'периодични десетични', 'bg', 10);
  assert.ok(repHits.some((h) => h.path.includes('repeating-decimals-and-rational-conversions')));

  const absIneqHits = searchMathIndex(index, 'Вайерщрас', 'bg', 10);
  assert.ok(absIneqHits.some((h) => h.path.includes('absolute-value-equations-and-inequalities')));

  const expLogHits = searchMathIndex(index, 'показателни неравенства', 'bg', 10);
  assert.ok(expLogHits.some((h) => h.path.includes('exponential-and-logarithmic-functions-and-inequalities')));

  const homHits = searchMathIndex(index, 'хомотетия', 'bg', 10);
  assert.ok(homHits.some((h) => h.path.includes('homothety-and-area-volume-scaling')));

  const hesseHits = searchMathIndex(index, 'Хесе', 'bg', 10);
  assert.ok(hesseHits.some((h) => h.path.includes('distance-point-to-line-and-coordinate-triangles')));

  const ptreeHits = searchMathIndex(index, 'дървета на вероятностите', 'bg', 10);
  assert.ok(ptreeHits.some((h) => h.path.includes('probability-trees-and-independent-events')));

  const cevaHits = searchMathIndex(index, 'Чева', 'bg', 10);
  assert.ok(cevaHits.some((h) => h.path.includes('menelaus-and-ceva-theorems')));

  const bwHits = searchMathIndex(index, 'Болцано-Вайерщрас', 'bg', 10);
  assert.ok(bwHits.some((h) => h.path.includes('sequences-bolzano-weierstrass-and-cauchy')));

  const hessHits = searchMathIndex(index, 'хесиан', 'bg', 10);
  assert.ok(hessHits.some((h) => h.path.includes('multivariable-extrema-and-hessian')));

  const arcLenHits = searchMathIndex(index, 'дължина на дъга', 'bg', 10);
  assert.ok(arcLenHits.some((h) => h.path.includes('rational-integrals-and-arc-length')));

  const wilsHits = searchMathIndex(index, 'Уилсън', 'bg', 10);
  assert.ok(wilsHits.some((h) => h.path.includes('wilson-theorem-and-quadratic-residues')));

  const confHits = searchMathIndex(index, 'доверителен интервал', 'bg', 10);
  assert.ok(confHits.some((h) => h.path.includes('confidence-intervals-and-hypothesis-testing')));

  const skewHits = searchMathIndex(index, 'кръстосани прави', 'bg', 10);
  assert.ok(skewHits.some((h) => h.path.includes('cross-product-triple-product-and-skew-lines')));

  const opHits = searchMathIndex(index, 'смяна на базиса', 'bg', 10);
  assert.ok(opHits.some((h) => h.path.includes('linear-operators-kernel-image-and-change-of-basis')));

  const pserHits = searchMathIndex(index, 'радиус на сходимост', 'bg', 10);
  assert.ok(pserHits.some((h) => h.path.includes('power-series-radius-and-uniform-convergence')));

  const jacHits = searchMathIndex(index, 'Якобиан', 'bg', 10);
  assert.ok(jacHits.some((h) => h.path.includes('jacobian-and-implicit-function-theorem')));

  const ode2Hits = searchMathIndex(index, 'характеристично уравнение', 'bg', 10);
  assert.ok(ode2Hits.some((h) => h.path.includes('second-order-linear-odes-and-characteristic-equation')));

  const hasseHits = searchMathIndex(index, 'Хасе', 'bg', 10);
  assert.ok(hasseHits.some((h) => h.path.includes('equivalence-relations-partial-orders-and-hasse-diagrams')));

  const kcHits = searchMathIndex(index, 'Кронекер', 'bg', 10);
  assert.ok(kcHits.some((h) => h.path.includes('cramers-rule-and-kronecker-capelli-theorem')));

  const quadHits = searchMathIndex(index, 'хиперболоид', 'bg', 10);
  assert.ok(quadHits.some((h) => h.path.includes('quadric-surfaces-and-canonical-equations')));

  const triHits = searchMathIndex(index, 'сферични координати', 'bg', 10);
  assert.ok(triHits.some((h) => h.path.includes('triple-integrals-cylindrical-and-spherical-coordinates')));

  const ostrHits = searchMathIndex(index, 'Остроградски', 'bg', 10);
  assert.ok(ostrHits.some((h) => h.path.includes('surface-integrals-stokes-and-divergence-theorems')));

  const mobHits = searchMathIndex(index, 'Мьобиус', 'bg', 10);
  assert.ok(mobHits.some((h) => h.path.includes('linear-diophantine-equations-and-mobius-inversion')));

  const pearsonHits = searchMathIndex(index, 'Пиърсън', 'bg', 10);
  assert.ok(pearsonHits.some((h) => h.path.includes('covariance-correlation-and-linear-regression')));
});

test('visual-engine helpers and all 187 lesson animations run cleanly in BG and EN without errors', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(2.1), 1);
  assert.equal(lerp(10, 20, 0.25), 12.5);
  assert.equal(easeInOutCubic(0), 0);
  assert.equal(easeInOutCubic(0.5), 0.5);
  assert.equal(easeInOutCubic(1), 1);
  assert.equal(phaseProgress(0.5, 0.25, 0.75), 0.5);
  assert.equal(
    getActivePhaseIndex(0.6, [
      { start: 0, label: 'a' },
      { start: 0.4, label: 'b' },
      { start: 0.8, label: 'c' },
    ]),
    1
  );

  // Lightweight mock Canvas 2D context to dry-run every single lesson animation frame
  const createMockCtx = () => {
    const noop = () => {};
    return {
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
      lineCap: 'butt',
      lineJoin: 'miter',
      globalAlpha: 1,
      font: '',
      textAlign: 'left',
      textBaseline: 'alphabetic',
      save: noop,
      restore: noop,
      translate: noop,
      rotate: noop,
      scale: noop,
      setTransform: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      arc: noop,
      arcTo: noop,
      ellipse: noop,
      rect: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      clip: noop,
      fill: noop,
      stroke: noop,
      fillRect: noop,
      strokeRect: noop,
      clearRect: noop,
      setLineDash: noop,
      fillText: noop,
      strokeText: noop,
      measureText: (s) => ({ width: String(s).length * 7 }),
    };
  };

  const lessonIds = Object.values(LESSONS).map((l) => l.meta.id);
  assert.equal(lessonIds.length, 187);

  const helpers = createDrawHelpers(createMockCtx(), 720, 340);
  const timestamps = [0, 0.35, 0.75, 1];
  const escapeStub = (s) => String(s);

  for (const id of lessonIds) {
    for (const lang of ['bg', 'en']) {
      const spec = getLessonAnimationSpec(id, lang);
      assert.ok(spec, `Missing animation spec for lesson "${id}" (${lang})`);
      assert.ok(typeof spec.title === 'string' && spec.title.trim().length > 0, `Empty title for "${id}" (${lang})`);
      assert.ok(Array.isArray(spec.phases) && spec.phases.length >= 2, `Need >= 2 phases for "${id}" (${lang})`);
      assert.equal(typeof spec.draw, 'function', `Missing draw() for "${id}" (${lang})`);

      for (const ts of timestamps) {
        assert.doesNotThrow(
          () => spec.draw(helpers, ts, lang),
          `draw() threw for lesson "${id}" (${lang}) at t=${ts}`
        );
      }

      const markup = renderVisualizationMarkup(id, lang, escapeStub);
      assert.ok(markup.includes('mm-viz-canvas'), `Missing canvas markup for "${id}" (${lang})`);
    }
  }
});

test('formatSvgPrimes and formatHtmlPrimes upgrade primes cleanly and cover all 150 proof diagrams', () => {
  const sampleSvg =
    '<svg aria-label="α′ = α"><text x="10" y="20">α′ = α и f″(x)</text></svg>';
  const upgradedSvg = formatSvgPrimes(sampleSvg);
  assert.ok(upgradedSvg.includes('aria-label="α′ = α"'), 'Must not alter SVG attribute values');
  assert.ok(
    upgradedSvg.includes('<tspan class="mm-sym-prime" baseline-shift="super" font-size="74%">′</tspan>'),
    'Must wrap single prime in superscript tspan'
  );
  assert.ok(
    upgradedSvg.includes('<tspan class="mm-sym-prime" baseline-shift="super" font-size="74%">′′</tspan>'),
    'Must wrap double prime in superscript tspan'
  );
  assert.equal(formatSvgPrimes(upgradedSvg), upgradedSvg, 'formatSvgPrimes must be idempotent');

  const sampleHtml = '<span>AA′ ∥ BB′ и f″(x)</span>';
  const upgradedHtml = formatHtmlPrimes(sampleHtml);
  assert.equal(
    upgradedHtml,
    '<span>AA<sup class="mm-html-prime">′</sup> ∥ BB<sup class="mm-html-prime">′</sup> и f<sup class="mm-html-prime">′′</sup>(x)</span>'
  );
  assert.equal(formatHtmlPrimes(upgradedHtml), upgradedHtml, 'formatHtmlPrimes must be idempotent');

  // Audit all 144 proof diagrams in BG and EN to ensure zero unwrapped primes inside <text>
  let diagramsWithPrimes = 0;
  for (const lesson of Object.values(LESSONS)) {
    const id = lesson.meta.id;
    for (const lang of ['bg', 'en']) {
      const diag = renderProofDiagram(id, lang);
      if (!diag || !diag.svg) continue;
      const textBlocks = diag.svg.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || [];
      for (const block of textBlocks) {
        if (/[′″]/.test(block)) {
          diagramsWithPrimes++;
          const strippedWrapped = block.replace(
            /<tspan\b[^>]*class="[^"]*mm-sym-prime[^"]*"[^>]*>[\s\S]*?<\/tspan>/g,
            ''
          );
          assert.equal(
            /[′″]/.test(strippedWrapped),
            false,
            `Unwrapped prime found in proof diagram "${id}" (${lang}): ${block}`
          );
        }
      }
    }
  }
  assert.ok(diagramsWithPrimes >= 10, `Expected >= 10 proof diagram text elements with primes, saw ${diagramsWithPrimes}`);
});

test('step-synchronized proof diagrams build progressively across all 4 steps in BG and EN with clean prime formatting', () => {
  const stepIds = getStepProofLessonIds();
  assert.equal(stepIds.length, 70, `Expected 70 progressive step-proof lessons, saw ${stepIds.length}`);

  const lessonIdSet = new Set(Object.values(LESSONS).map((l) => l.meta.id));
  for (const id of stepIds) {
    assert.ok(lessonIdSet.has(id), `Step-proof lesson "${id}" must exist in LESSONS`);
    assert.equal(hasStepProofDiagram(id), true);

    for (const lang of ['bg', 'en']) {
      const svgs = [];
      for (let s = 0; s < 4; s++) {
        const diag = renderProofStepDiagram(id, s, lang);
        assert.ok(diag && typeof diag.svg === 'string' && diag.svg.includes('<svg'), `Missing SVG for "${id}" step ${s} (${lang})`);
        assert.ok(typeof diag.caption === 'string' && diag.caption.trim().length > 0, `Empty caption for "${id}" step ${s} (${lang})`);
        assert.ok(typeof diag.title === 'string' && diag.title.trim().length > 0, `Empty title for "${id}" step ${s} (${lang})`);
        svgs.push(diag.svg);

        // Verify zero unwrapped raw primes inside SVG <text> blocks
        const textBlocks = diag.svg.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || [];
        for (const block of textBlocks) {
          if (/[′″]/.test(block)) {
            const stripped = block.replace(
              /<tspan\b[^>]*class="[^"]*mm-sym-prime[^"]*"[^>]*>[\s\S]*?<\/tspan>/g,
              ''
            );
            assert.equal(
              /[′″]/.test(stripped),
              false,
              `Unwrapped prime found in step proof diagram "${id}" step ${s} (${lang}): ${block}`
            );
          }
        }
      }
      assert.notEqual(svgs[0], svgs[1], `Step 0 and Step 1 should be visually distinct for "${id}" (${lang})`);
      assert.notEqual(svgs[0], svgs[3], `Step 0 and Step 3 should be visually distinct for "${id}" (${lang})`);
    }
  }

  // Specific sequence check for lines-and-angles (parallel line p || AB appears at step 2, not step 1)
  const laStep1 = renderProofStepDiagram('lines-and-angles', 0, 'bg');
  const laStep2 = renderProofStepDiagram('lines-and-angles', 1, 'bg');
  const laStep3 = renderProofStepDiagram('lines-and-angles', 2, 'bg');
  const laStep4 = renderProofStepDiagram('lines-and-angles', 3, 'bg');
  assert.equal(laStep1.svg.includes('stroke-dasharray'), false, 'Step 1 of lines-and-angles must NOT draw parallel line p yet');
  assert.equal(laStep2.svg.includes('stroke-dasharray'), true, 'Step 2 of lines-and-angles MUST draw parallel line p');
  assert.equal(laStep2.svg.includes('α'), true);
  assert.equal(laStep3.svg.includes('mm-sym-prime'), true, 'Step 3 of lines-and-angles must show formatted α′ and β′');
  assert.equal(laStep4.svg.includes('180°'), true, 'Step 4 of lines-and-angles must show 180° conclusion');
});

test('inline worked example and exercise solution diagrams render cleanly with formatted primes', () => {
  const checkedLessons = [
    'lines-and-angles',
    'pythagorean-theorem',
    'congruent-triangles',
    'isosceles-triangle-and-triangle-inequality',
    'inscribed-and-circumscribed-circles',
    'thales-theorem-and-midsegment',
    'circle-angles-and-tangents',
    'quadrilaterals',
    'similar-triangles',
    'coordinate-plane',
    'triangle-centers-and-lines',
    'algebraic-expressions-and-monomials',
    'linear-inequalities-and-intervals',
    'vietas-formulas-and-quadratic-factoring',
    'nonlinear-and-quadratic-systems',
    'integer-operations-and-sign-rules',
    'fraction-operations-and-word-problems',
    'trapezoids-and-special-quadrilaterals',
    'metric-relations-in-circle-and-power-of-a-point',
    'unit-circle-radians-and-reduction-formulas',
    'biquadratic-and-substitution-equations',
    'decimal-operations-and-place-value-shifts',
    'integer-and-fractional-exponents',
    'angle-bisector-theorem-and-triangle-ratios',
    'prisms-pyramids-and-solids-of-revolution',
    'parametric-linear-and-quadratic-equations',
    'descriptive-statistics-charts-and-averages',
    'repeating-decimals-and-rational-conversions',
    'absolute-value-equations-and-inequalities',
    'exponential-and-logarithmic-functions-and-inequalities',
    'homothety-and-area-volume-scaling',
    'distance-point-to-line-and-coordinate-triangles',
    'probability-trees-and-independent-events',
    'menelaus-and-ceva-theorems',
    'sequences-bolzano-weierstrass-and-cauchy',
    'multivariable-extrema-and-hessian',
    'rational-integrals-and-arc-length',
    'wilson-theorem-and-quadratic-residues',
    'confidence-intervals-and-hypothesis-testing',
    'cross-product-triple-product-and-skew-lines',
    'linear-operators-kernel-image-and-change-of-basis',
    'power-series-radius-and-uniform-convergence',
    'jacobian-and-implicit-function-theorem',
    'second-order-linear-odes-and-characteristic-equation',
    'equivalence-relations-partial-orders-and-hasse-diagrams',
    'cramers-rule-and-kronecker-capelli-theorem',
    'quadric-surfaces-and-canonical-equations',
    'triple-integrals-cylindrical-and-spherical-coordinates',
    'surface-integrals-stokes-and-divergence-theorems',
    'linear-diophantine-equations-and-mobius-inversion',
    'covariance-correlation-and-linear-regression',
  ];

  let exampleCount = 0;
  let solutionCount = 0;

  for (const id of checkedLessons) {
    for (const lang of ['bg', 'en']) {
      for (let i = 0; i < 4; i++) {
        for (const [kind, fn] of [
          ['example', renderExampleVisual],
          ['solution', renderExerciseSolutionVisual],
        ]) {
          const vis = fn(id, i, lang);
          if (!vis) continue;
          if (kind === 'example') exampleCount++;
          else solutionCount++;

          assert.ok(vis.svg.includes('<svg') && vis.svg.includes('mm-sol-svg'), `Invalid SVG for ${kind} "${id}" #${i}`);
          assert.ok(typeof vis.title === 'string' && vis.title.trim().length > 0);
          const textBlocks = vis.svg.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || [];
          for (const block of textBlocks) {
            if (/[′″]/.test(block)) {
              const stripped = block.replace(
                /<tspan\b[^>]*class="[^"]*mm-sym-prime[^"]*"[^>]*>[\s\S]*?<\/tspan>/g,
                ''
              );
              assert.equal(
                /[′″]/.test(stripped),
                false,
                `Unwrapped prime in ${kind} diagram "${id}" #${i} (${lang}): ${block}`
              );
            }
          }
        }
      }
    }
  }

  assert.ok(exampleCount >= 20, `Expected >= 20 worked example visuals across BG/EN, saw ${exampleCount}`);
  assert.ok(solutionCount >= 20, `Expected >= 20 exercise solution visuals across BG/EN, saw ${solutionCount}`);
});

test('buildTree assigns contiguous 1-based local lesson numbers within each sub-branch independently', () => {
  const root = buildTree(BRANCHES, LESSONS);
  const allBranches = flattenTree(root).filter((n) => n.type === 'branch');
  let numberedBranches = 0;

  for (const branch of allBranches) {
    const directLessons = branch.children.filter((c) => c.type === 'lesson');
    if (directLessons.length === 0) continue;
    numberedBranches++;
    directLessons.forEach((lessonNode, idx) => {
      assert.equal(lessonNode.lessonIndex, idx + 1, `Expected lessonIndex ${idx + 1} for ${lessonNode.path}`);
      assert.equal(lessonNode.lessonTotal, directLessons.length, `Expected lessonTotal ${directLessons.length} for ${lessonNode.path}`);
    });
  }

  assert.ok(numberedBranches >= 15, `Expected >= 15 leaf sub-branches with numbered lessons, saw ${numberedBranches}`);

  const euclideanFirst = findNodeByPath(root, 'mathematics/geometry/euclidean/lines-and-angles');
  assert.equal(euclideanFirst.lessonIndex, 1);
  assert.equal(euclideanFirst.lessonTotal, 23);

  const isoscelesNode = findNodeByPath(root, 'mathematics/geometry/euclidean/isosceles-triangle-and-triangle-inequality');
  assert.equal(isoscelesNode.lessonIndex, 3);
  assert.equal(isoscelesNode.lessonTotal, 23);

  const elementaryFirst = findNodeByPath(root, 'mathematics/algebra/elementary/algebraic-expressions-and-monomials');
  assert.equal(elementaryFirst.lessonIndex, 1);
  assert.equal(elementaryFirst.lessonTotal, 22);

  const naturalFirst = findNodeByPath(root, 'mathematics/arithmetic/natural/counting');
  assert.equal(naturalFirst.lessonIndex, 1);
  assert.equal(naturalFirst.lessonTotal, 9);

  const intOpsNode = findNodeByPath(root, 'mathematics/arithmetic/integers/integer-operations-and-sign-rules');
  assert.equal(intOpsNode.lessonIndex, 2);
  assert.equal(intOpsNode.lessonTotal, 8);

  const fracOpsNode = findNodeByPath(root, 'mathematics/arithmetic/rational/fraction-operations-and-word-problems');
  assert.equal(fracOpsNode.lessonIndex, 3);
  assert.equal(fracOpsNode.lessonTotal, 11);

  const decOpsNode = findNodeByPath(root, 'mathematics/arithmetic/rational/decimal-operations-and-place-value-shifts');
  assert.equal(decOpsNode.lessonIndex, 5);
  assert.equal(decOpsNode.lessonTotal, 11);

  const repDecNode = findNodeByPath(root, 'mathematics/arithmetic/rational/repeating-decimals-and-rational-conversions');
  assert.equal(repDecNode.lessonIndex, 6);
  assert.equal(repDecNode.lessonTotal, 11);

  const statNode = findNodeByPath(root, 'mathematics/combinatorics/probability/descriptive-statistics-charts-and-averages');
  assert.equal(statNode.lessonIndex, 1);
  assert.equal(statNode.lessonTotal, 11);

  const ucNode = findNodeByPath(root, 'mathematics/geometry/trigonometry/unit-circle-radians-and-reduction-formulas');
  assert.equal(ucNode.lessonIndex, 2);
  assert.equal(ucNode.lessonTotal, 7);

  const analyticSkew = findNodeByPath(root, 'mathematics/geometry/analytic/cross-product-triple-product-and-skew-lines');
  assert.equal(analyticSkew.lessonIndex, 8);
  assert.equal(analyticSkew.lessonTotal, 10);

  const quadricNode = findNodeByPath(root, 'mathematics/geometry/analytic/quadric-surfaces-and-canonical-equations');
  assert.equal(quadricNode.lessonIndex, 9);
  assert.equal(quadricNode.lessonTotal, 10);

  const cramerNode = findNodeByPath(root, 'mathematics/algebra/linear/matrices/cramers-rule-and-kronecker-capelli-theorem');
  assert.equal(cramerNode.lessonIndex, 5);
  assert.equal(cramerNode.lessonTotal, 11);

  const linOp = findNodeByPath(root, 'mathematics/algebra/linear/matrices/linear-operators-kernel-image-and-change-of-basis');
  assert.equal(linOp.lessonIndex, 6);
  assert.equal(linOp.lessonTotal, 11);

  const powSer = findNodeByPath(root, 'mathematics/analysis/functions/power-series-radius-and-uniform-convergence');
  assert.equal(powSer.lessonIndex, 6);
  assert.equal(powSer.lessonTotal, 7);

  const jacNode = findNodeByPath(root, 'mathematics/analysis/differential/jacobian-and-implicit-function-theorem');
  assert.equal(jacNode.lessonIndex, 8);
  assert.equal(jacNode.lessonTotal, 9);

  const ode2Node = findNodeByPath(root, 'mathematics/analysis/integral/second-order-linear-odes-and-characteristic-equation');
  assert.equal(ode2Node.lessonIndex, 7);
  assert.equal(ode2Node.lessonTotal, 11);

  const tripleNode = findNodeByPath(root, 'mathematics/analysis/integral/triple-integrals-cylindrical-and-spherical-coordinates');
  assert.equal(tripleNode.lessonIndex, 10);
  assert.equal(tripleNode.lessonTotal, 11);

  const surfaceNode = findNodeByPath(root, 'mathematics/analysis/integral/surface-integrals-stokes-and-divergence-theorems');
  assert.equal(surfaceNode.lessonIndex, 11);
  assert.equal(surfaceNode.lessonTotal, 11);

  const diophNode = findNodeByPath(root, 'mathematics/discrete/number-theory-and-algorithms/linear-diophantine-equations-and-mobius-inversion');
  assert.equal(diophNode.lessonIndex, 4);
  assert.equal(diophNode.lessonTotal, 8);

  const corrNode = findNodeByPath(root, 'mathematics/combinatorics/probability/covariance-correlation-and-linear-regression');
  assert.equal(corrNode.lessonIndex, 9);
  assert.equal(corrNode.lessonTotal, 11);

  const hasseNode = findNodeByPath(root, 'mathematics/discrete/logic-and-sets/equivalence-relations-partial-orders-and-hasse-diagrams');
  assert.equal(hasseNode.lessonIndex, 3);
  assert.equal(hasseNode.lessonTotal, 7);

  const crumbs = buildBreadcrumbs(root, 'mathematics/geometry/euclidean/pythagorean-theorem');
  const lastCrumb = crumbs[crumbs.length - 1];
  assert.equal(lastCrumb.lessonIndex, 5);
  assert.equal(lastCrumb.lessonTotal, 23);
  assert.equal(crumbs[0].lessonIndex, undefined);
});
