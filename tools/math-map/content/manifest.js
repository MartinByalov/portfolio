// Central registry of branches and lessons for Math Map.
// Adding a new lesson: drop a *.lesson.js file in content/mathematics/... and add 1 line here.
import counting from './mathematics/arithmetic/natural/counting.lesson.js';
import additionAndMultiplication from './mathematics/arithmetic/natural/addition-and-multiplication.lesson.js';
import orderOfOperations from './mathematics/arithmetic/natural/order-of-operations.lesson.js';
import divisionWithRemainder from './mathematics/arithmetic/natural/division-with-remainder.lesson.js';
import zeroAndPlaceValue from './mathematics/arithmetic/natural/zero-and-place-value.lesson.js';
import peanoAxioms from './mathematics/arithmetic/natural/peano-axioms.lesson.js';
import negativeNumbers from './mathematics/arithmetic/integers/negative-numbers.lesson.js';
import absoluteValue from './mathematics/arithmetic/integers/absolute-value.lesson.js';
import divisibility from './mathematics/arithmetic/integers/divisibility.lesson.js';
import primesAndFactorization from './mathematics/arithmetic/integers/primes-and-factorization.lesson.js';
import euclideanAlgorithm from './mathematics/arithmetic/integers/euclidean-algorithm.lesson.js';
import modularArithmetic from './mathematics/arithmetic/integers/modular-arithmetic.lesson.js';
import fractions from './mathematics/arithmetic/rational/fractions.lesson.js';
import decimalsAndPercentages from './mathematics/arithmetic/rational/decimals-and-percentages.lesson.js';
import ratiosAndProportions from './mathematics/arithmetic/rational/ratios-and-proportions.lesson.js';
import percentagesAndMeans from './mathematics/arithmetic/rational/percentages-and-means.lesson.js';
import irrationalNumbers from './mathematics/arithmetic/real/irrational-numbers.lesson.js';
import powersAndRoots from './mathematics/arithmetic/real/powers-and-roots.lesson.js';
import scientificNotation from './mathematics/arithmetic/real/scientific-notation.lesson.js';
import logarithms from './mathematics/arithmetic/real/logarithms.lesson.js';
import numberInequalities from './mathematics/arithmetic/real/number-inequalities.lesson.js';
import linesAndAngles from './mathematics/geometry/euclidean/lines-and-angles.lesson.js';
import congruentTriangles from './mathematics/geometry/euclidean/congruent-triangles.lesson.js';
import pythagoreanTheorem from './mathematics/geometry/euclidean/pythagorean-theorem.lesson.js';
import quadrilaterals from './mathematics/geometry/euclidean/quadrilaterals.lesson.js';
import areaAndCircle from './mathematics/geometry/euclidean/area-and-circle.lesson.js';
import circleAnglesAndTangents from './mathematics/geometry/euclidean/circle-angles-and-tangents.lesson.js';
import similarTriangles from './mathematics/geometry/euclidean/similar-triangles.lesson.js';
import solidGeometryAndVolumes from './mathematics/geometry/euclidean/solid-geometry-and-volumes.lesson.js';
import coordinatePlane from './mathematics/geometry/analytic/coordinate-plane.lesson.js';
import lineEquation from './mathematics/geometry/analytic/line-equation.lesson.js';
import circleEquation from './mathematics/geometry/analytic/circle-equation.lesson.js';
import vectorsInThePlane from './mathematics/geometry/analytic/vectors-in-the-plane.lesson.js';
import sineAndCosine from './mathematics/geometry/trigonometry/sine-and-cosine.lesson.js';
import lawOfCosinesAndSines from './mathematics/geometry/trigonometry/law-of-cosines-and-sines.lesson.js';
import trigonometricIdentities from './mathematics/geometry/trigonometry/trigonometric-identities.lesson.js';
import linearEquations from './mathematics/algebra/elementary/linear-equations.lesson.js';
import polynomialsAndIdentities from './mathematics/algebra/elementary/polynomials-and-identities.lesson.js';
import quadraticEquations from './mathematics/algebra/elementary/quadratic-equations.lesson.js';
import polynomialRootsBezoutAndHorner from './mathematics/algebra/elementary/polynomial-roots-bezout-and-horner.lesson.js';
import algebraicInequalities from './mathematics/algebra/elementary/algebraic-inequalities.lesson.js';
import systemsOfLinearEquations from './mathematics/algebra/elementary/systems-of-linear-equations.lesson.js';
import rationalAndRadicalEquations from './mathematics/algebra/elementary/rational-and-radical-equations.lesson.js';
import sequencesAndProgressions from './mathematics/algebra/elementary/sequences-and-progressions.lesson.js';
import exponentialAndLogarithmicEquations from './mathematics/algebra/elementary/exponential-and-logarithmic-equations.lesson.js';
import complexNumbers from './mathematics/algebra/elementary/complex-numbers.lesson.js';
import vectorSpacesAndLinearIndependence from './mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence.lesson.js';
import determinantsAndInverses from './mathematics/algebra/linear/matrices/determinants-and-inverses.lesson.js';
import matrixRank from './mathematics/algebra/linear/matrices/rank.lesson.js';
import eigenvaluesAndEigenvectors from './mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors.lesson.js';
import orthogonalityAndGramSchmidt from './mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt.lesson.js';
import quadraticFormsAndSylvester from './mathematics/algebra/linear/matrices/quadratic-forms-and-sylvester.lesson.js';
import countingAndPigeonholePrinciples from './mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles.lesson.js';
import permutationsAndCombinations from './mathematics/combinatorics/counting-methods/permutations-and-combinations.lesson.js';
import binomialTheorem from './mathematics/combinatorics/counting-methods/binomial-theorem.lesson.js';
import inclusionExclusionAndDerangements from './mathematics/combinatorics/counting-methods/inclusion-exclusion-and-derangements.lesson.js';
import recurrenceRelationsAndGeneratingFunctions from './mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions.lesson.js';
import classicalProbability from './mathematics/combinatorics/probability/classical-probability.lesson.js';
import conditionalProbabilityAndBayes from './mathematics/combinatorics/probability/conditional-probability-and-bayes.lesson.js';
import randomVariablesAndBinomialDistribution from './mathematics/combinatorics/probability/random-variables-and-binomial-distribution.lesson.js';
import normalDistributionAndCentralLimit from './mathematics/combinatorics/probability/normal-distribution-and-central-limit.lesson.js';
import lawOfLargeNumbersAndStatistics from './mathematics/combinatorics/probability/law-of-large-numbers-and-statistics.lesson.js';
import functionsAndGraphs from './mathematics/analysis/functions/functions-and-graphs.lesson.js';
import limitsAndContinuity from './mathematics/analysis/functions/limits-and-continuity.lesson.js';
import asymptotesAndLimitsAtInfinity from './mathematics/analysis/functions/asymptotes-and-limits-at-infinity.lesson.js';
import infiniteSeriesAndConvergence from './mathematics/analysis/functions/infinite-series-and-convergence.lesson.js';
import fourierSeriesAndHarmonics from './mathematics/analysis/functions/fourier-series-and-harmonics.lesson.js';
import derivatives from './mathematics/analysis/differential/derivatives.lesson.js';
import differentiationRulesAndChainRule from './mathematics/analysis/differential/differentiation-rules-and-chain-rule.lesson.js';
import extremaConcavityAndOptimization from './mathematics/analysis/differential/extrema-concavity-and-optimization.lesson.js';
import meanValueTheoremAndLhopital from './mathematics/analysis/differential/mean-value-theorem-and-lhopital.lesson.js';
import taylorSeriesAndApproximations from './mathematics/analysis/differential/taylor-series-and-approximations.lesson.js';
import multivariableCalculusAndGradients from './mathematics/analysis/differential/multivariable-calculus-and-gradients.lesson.js';
import definiteIntegrals from './mathematics/analysis/integral/definite-integrals.lesson.js';
import indefiniteIntegralsAndTechniques from './mathematics/analysis/integral/indefinite-integrals-and-techniques.lesson.js';
import applicationsOfIntegralsAndVolumes from './mathematics/analysis/integral/applications-of-integrals-and-volumes.lesson.js';
import improperIntegralsAndConvergence from './mathematics/analysis/integral/improper-integrals-and-convergence.lesson.js';
import ordinaryDifferentialEquations from './mathematics/analysis/integral/ordinary-differential-equations.lesson.js';
import propositionalLogicAndDeMorgan from './mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan.lesson.js';
import setsRelationsAndFunctions from './mathematics/discrete/logic-and-sets/sets-relations-and-functions.lesson.js';
import mathematicalInduction from './mathematics/discrete/logic-and-sets/mathematical-induction.lesson.js';
import graphsAndHandshakingLemma from './mathematics/discrete/graph-theory/graphs-and-handshaking-lemma.lesson.js';
import treesAndSpanningTrees from './mathematics/discrete/graph-theory/trees-and-spanning-trees.lesson.js';
import planarGraphsAndEulerFormula from './mathematics/discrete/graph-theory/planar-graphs-and-euler-formula.lesson.js';

export const BRANCHES = {
  'mathematics': {
    title: { bg: 'Математика', en: 'Mathematics' },
    description: {
      bg: 'Йерархична карта на математическите дялове, аксиоми, теореми и доказателства.',
      en: 'Hierarchical map of mathematical branches, axioms, theorems, and proofs.',
    },
    order: 0,
  },
  'mathematics/arithmetic': {
    title: { bg: 'Аритметика', en: 'Arithmetic' },
    description: {
      bg: 'Числови системи от естествени до реални числа, действия, делимост, дроби, степени, корени и логаритми.',
      en: 'Number systems from natural to real numbers, operations, divisibility, fractions, powers, roots, and logarithms.',
    },
    order: 1,
  },
  'mathematics/arithmetic/natural': {
    title: { bg: 'Естествени числа', en: 'Natural Numbers' },
    description: {
      bg: 'Броене, основни действия, ред на действията, деление с остатък, позиционен запис и аксиоми на Пеано.',
      en: 'Counting, core operations, order of operations, division with remainder, place value, and Peano axioms.',
    },
    order: 1,
  },
  'mathematics/arithmetic/integers': {
    title: { bg: 'Цели числа', en: 'Integers' },
    description: {
      bg: 'Отрицателни числа, модул, делимост, прости числа, алгоритъм на Евклид и модулна аритметика.',
      en: 'Negative numbers, absolute value, divisibility, primes, Euclidean algorithm, and modular arithmetic.',
    },
    order: 2,
  },
  'mathematics/arithmetic/rational': {
    title: { bg: 'Рационални числа', en: 'Rational Numbers' },
    description: {
      bg: 'Обикновени и десетични дроби, отношения, пропорции, мащаб, проценти, лихва и средно аритметично.',
      en: 'Fractions, decimals, ratios, proportions, scale, percentages, compound growth, and arithmetic mean.',
    },
    order: 3,
  },
  'mathematics/arithmetic/real': {
    title: { bg: 'Реални числа', en: 'Real Numbers' },
    description: {
      bg: 'Ирационални числа, степени, корени, стандартен запис, логаритми и числови неравенства (AM-GM).',
      en: 'Irrational numbers, powers, roots, scientific notation, logarithms, and number inequalities (AM-GM).',
    },
    order: 4,
  },
  'mathematics/geometry': {
    title: { bg: 'Геометрия', en: 'Geometry' },
    description: {
      bg: 'Форми, ъгли, разстояния, лица и пространствени зависимости.',
      en: 'Shapes, angles, distances, areas, and spatial relationships.',
    },
    order: 2,
  },
  'mathematics/geometry/euclidean': {
    title: { bg: 'Евклидова геометрия', en: 'Euclidean Geometry' },
    description: {
      bg: 'Точки, прави, еднакви и подобни триъгълници, четириъгълници, окръжности, допирателни и пространствени тела.',
      en: 'Points, lines, congruent and similar triangles, quadrilaterals, circles, tangents, and 3D solids.',
    },
    order: 1,
  },
  'mathematics/geometry/analytic': {
    title: { bg: 'Аналитична геометрия', en: 'Analytic Geometry' },
    description: {
      bg: 'Декартова координатна система, уравнения на права и окръжност, вектори в равнината и скаларно произведение.',
      en: 'Cartesian coordinate plane, equations of lines and circles, vectors in the plane, and the dot product.',
    },
    order: 2,
  },
  'mathematics/geometry/trigonometry': {
    title: { bg: 'Тригонометрия', en: 'Trigonometry' },
    description: {
      bg: 'Синус, косинус, единична окръжност, косинусова и синусова теорема, тъждества и формули за сбор на ъгли.',
      en: 'Sine, cosine, unit circle, laws of cosines and sines, identities, and angle-addition formulas.',
    },
    order: 3,
  },
  'mathematics/algebra': {
    title: { bg: 'Алгебра', en: 'Algebra' },
    description: {
      bg: 'Многочлени, Безу и Хорнер, уравнения, неравенства, комплексни числа, векторни пространства, матрици, Грам-Шмид и квадратични форми.',
      en: 'Polynomials, Bézout and Horner, equations, inequalities, complex numbers, vector spaces, matrices, Gram-Schmidt, and quadratic forms.',
    },
    order: 3,
  },
  'mathematics/algebra/elementary': {
    title: { bg: 'Елементарна алгебра', en: 'Elementary Algebra' },
    description: {
      bg: 'Многочлени, Безу и Хорнер, линейни, квадратни, ирационални, показателни и логаритмични уравнения, неравенства, системи, прогресии и комплексни числа.',
      en: 'Polynomials, Bézout and Horner, linear, quadratic, radical, exponential, and logarithmic equations, inequalities, systems, progressions, and complex numbers.',
    },
    order: 0,
  },
  'mathematics/algebra/linear': {
    title: { bg: 'Линейна алгебра', en: 'Linear Algebra' },
    description: {
      bg: 'Векторни пространства и базис, детерминанти, ранг, собствени стойности, ортогонализация на Грам-Шмид и квадратични форми (Силвестър).',
      en: 'Vector spaces and basis, determinants, rank, eigenvalues, Gram-Schmidt orthogonalization, and quadratic forms (Sylvester).',
    },
    order: 1,
  },
  'mathematics/algebra/linear/matrices': {
    title: { bg: 'Матрици', en: 'Matrices' },
    description: {
      bg: 'Векторни пространства, детерминанти, обратна матрица, ранг, собствени стойности, ортогоналност на Грам-Шмид и квадратични форми.',
      en: 'Vector spaces, determinants, matrix inverses, rank, eigenvalues, Gram-Schmidt orthogonality, and quadratic forms.',
    },
    order: 1,
  },
  'mathematics/combinatorics': {
    title: { bg: 'Комбинаторика и вероятности', en: 'Combinatorics & Probability' },
    description: {
      bg: 'Преброяване, Нютонов бином, включване и изключване, рекурентни редици, Бейс, биномно и нормално разпределение, Чебишов и статистика.',
      en: 'Counting principles, binomial theorem, inclusion-exclusion, recurrences, Bayes, binomial and normal distributions, Chebyshev, and statistics.',
    },
    order: 4,
  },
  'mathematics/combinatorics/counting-methods': {
    title: { bg: 'Комбинаторика', en: 'Combinatorics' },
    description: {
      bg: 'Принцип на Дирихле, пермутации, комбинации, Нютонов бином, включване и изключване, безредици, рекурентни редици и Фибоначи.',
      en: 'Pigeonhole principle, permutations, combinations, binomial theorem, inclusion-exclusion, derangements, recurrences, and Fibonacci.',
    },
    order: 1,
  },
  'mathematics/combinatorics/probability': {
    title: { bg: 'Вероятности', en: 'Probability' },
    description: {
      bg: 'Класическа и условна вероятност, Бейс, биномно и нормално разпределение, централна гранична теорема, Чебишов и закон за големите числа.',
      en: 'Classical and conditional probability, Bayes, binomial and normal distributions, Central Limit Theorem, Chebyshev, and Law of Large Numbers.',
    },
    order: 2,
  },
  'mathematics/analysis': {
    title: { bg: 'Математически анализ', en: 'Calculus & Analysis' },
    description: {
      bg: 'Функции, граници, редове на Фурие, производни, Тейлър, градиенти в 3D, интеграли, несобствени интеграли и диференциални уравнения.',
      en: 'Functions, limits, Fourier series, derivatives, Taylor series, 3D gradients, integrals, improper integrals, and differential equations.',
    },
    order: 5,
  },
  'mathematics/analysis/functions': {
    title: { bg: 'Функции и граници', en: 'Functions & Limits' },
    description: {
      bg: 'Графики на функции, граници, непрекъснатост, асимптоти, безкрайни редове и редове на Фурие.',
      en: 'Function graphs, limits, continuity, asymptotes, infinite series, and Fourier harmonics.',
    },
    order: 1,
  },
  'mathematics/analysis/differential': {
    title: { bg: 'Диференциално смятане', en: 'Differential Calculus' },
    description: {
      bg: 'Производна, верижно правило, екстремуми, Лагранж, Лопитал, редове на Тейлър, частни производни и 3D градиент.',
      en: 'Derivatives, chain rule, extrema, MVT, L’Hôpital, Taylor series, partial derivatives, and 3D gradients.',
    },
    order: 2,
  },
  'mathematics/analysis/integral': {
    title: { bg: 'Интегрално смятане', en: 'Integral Calculus' },
    description: {
      bg: 'Определен и неопределен интеграл, ротационни обеми, несобствени интеграли (Тръба на Гавриил) и обикновени диференциални уравнения.',
      en: 'Definite and indefinite integrals, volumes of revolution, improper integrals (Gabriel’s Horn), and ordinary differential equations.',
    },
    order: 3,
  },
  'mathematics/discrete': {
    title: { bg: 'Дискретна математика и логика', en: 'Discrete Mathematics & Logic' },
    description: {
      bg: 'Съждения и закони на Де Морган, множества и изображения, математическа индукция, графи, дървета и планарни графи по Ойлер.',
      en: 'Propositional logic and De Morgan’s laws, sets and functions, mathematical induction, graphs, trees, and Euler’s planar formula.',
    },
    order: 6,
  },
  'mathematics/discrete/logic-and-sets': {
    title: { bg: 'Логика, множества и доказателства', en: 'Logic, Sets & Proofs' },
    description: {
      bg: 'Булева логика, таблици на истинност, закони на Де Морган, операции с множества, инекции и биекции, математическа индукция.',
      en: 'Boolean logic, truth tables, De Morgan’s laws, set operations, injections and bijections, and mathematical induction.',
    },
    order: 1,
  },
  'mathematics/discrete/graph-theory': {
    title: { bg: 'Теория на графите', en: 'Graph Theory' },
    description: {
      bg: 'Върхове, ребра, лема за ръкостисканията, мостовете на Кьонигсберг, дървета, алгоритъм на Крускал и формула на Ойлер за планарни графи.',
      en: 'Vertices, edges, Handshaking Lemma, Königsberg bridges, trees, Kruskal’s algorithm, and Euler’s formula for planar graphs.',
    },
    order: 2,
  },
};

export const LESSONS = {
  'mathematics/arithmetic/natural/counting': counting,
  'mathematics/arithmetic/natural/addition-and-multiplication': additionAndMultiplication,
  'mathematics/arithmetic/natural/order-of-operations': orderOfOperations,
  'mathematics/arithmetic/natural/division-with-remainder': divisionWithRemainder,
  'mathematics/arithmetic/natural/zero-and-place-value': zeroAndPlaceValue,
  'mathematics/arithmetic/natural/peano-axioms': peanoAxioms,
  'mathematics/arithmetic/integers/negative-numbers': negativeNumbers,
  'mathematics/arithmetic/integers/absolute-value': absoluteValue,
  'mathematics/arithmetic/integers/divisibility': divisibility,
  'mathematics/arithmetic/integers/primes-and-factorization': primesAndFactorization,
  'mathematics/arithmetic/integers/euclidean-algorithm': euclideanAlgorithm,
  'mathematics/arithmetic/integers/modular-arithmetic': modularArithmetic,
  'mathematics/arithmetic/rational/fractions': fractions,
  'mathematics/arithmetic/rational/decimals-and-percentages': decimalsAndPercentages,
  'mathematics/arithmetic/rational/ratios-and-proportions': ratiosAndProportions,
  'mathematics/arithmetic/rational/percentages-and-means': percentagesAndMeans,
  'mathematics/arithmetic/real/irrational-numbers': irrationalNumbers,
  'mathematics/arithmetic/real/powers-and-roots': powersAndRoots,
  'mathematics/arithmetic/real/scientific-notation': scientificNotation,
  'mathematics/arithmetic/real/logarithms': logarithms,
  'mathematics/arithmetic/real/number-inequalities': numberInequalities,
  'mathematics/geometry/euclidean/lines-and-angles': linesAndAngles,
  'mathematics/geometry/euclidean/congruent-triangles': congruentTriangles,
  'mathematics/geometry/euclidean/pythagorean-theorem': pythagoreanTheorem,
  'mathematics/geometry/euclidean/quadrilaterals': quadrilaterals,
  'mathematics/geometry/euclidean/area-and-circle': areaAndCircle,
  'mathematics/geometry/euclidean/circle-angles-and-tangents': circleAnglesAndTangents,
  'mathematics/geometry/euclidean/similar-triangles': similarTriangles,
  'mathematics/geometry/euclidean/solid-geometry-and-volumes': solidGeometryAndVolumes,
  'mathematics/geometry/analytic/coordinate-plane': coordinatePlane,
  'mathematics/geometry/analytic/line-equation': lineEquation,
  'mathematics/geometry/analytic/circle-equation': circleEquation,
  'mathematics/geometry/analytic/vectors-in-the-plane': vectorsInThePlane,
  'mathematics/geometry/trigonometry/sine-and-cosine': sineAndCosine,
  'mathematics/geometry/trigonometry/law-of-cosines-and-sines': lawOfCosinesAndSines,
  'mathematics/geometry/trigonometry/trigonometric-identities': trigonometricIdentities,
  'mathematics/algebra/elementary/linear-equations': linearEquations,
  'mathematics/algebra/elementary/polynomials-and-identities': polynomialsAndIdentities,
  'mathematics/algebra/elementary/quadratic-equations': quadraticEquations,
  'mathematics/algebra/elementary/polynomial-roots-bezout-and-horner': polynomialRootsBezoutAndHorner,
  'mathematics/algebra/elementary/algebraic-inequalities': algebraicInequalities,
  'mathematics/algebra/elementary/systems-of-linear-equations': systemsOfLinearEquations,
  'mathematics/algebra/elementary/rational-and-radical-equations': rationalAndRadicalEquations,
  'mathematics/algebra/elementary/sequences-and-progressions': sequencesAndProgressions,
  'mathematics/algebra/elementary/exponential-and-logarithmic-equations': exponentialAndLogarithmicEquations,
  'mathematics/algebra/elementary/complex-numbers': complexNumbers,
  'mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence': vectorSpacesAndLinearIndependence,
  'mathematics/algebra/linear/matrices/determinants-and-inverses': determinantsAndInverses,
  'mathematics/algebra/linear/matrices/rank': matrixRank,
  'mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors': eigenvaluesAndEigenvectors,
  'mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt': orthogonalityAndGramSchmidt,
  'mathematics/algebra/linear/matrices/quadratic-forms-and-sylvester': quadraticFormsAndSylvester,
  'mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles': countingAndPigeonholePrinciples,
  'mathematics/combinatorics/counting-methods/permutations-and-combinations': permutationsAndCombinations,
  'mathematics/combinatorics/counting-methods/binomial-theorem': binomialTheorem,
  'mathematics/combinatorics/counting-methods/inclusion-exclusion-and-derangements': inclusionExclusionAndDerangements,
  'mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions': recurrenceRelationsAndGeneratingFunctions,
  'mathematics/combinatorics/probability/classical-probability': classicalProbability,
  'mathematics/combinatorics/probability/conditional-probability-and-bayes': conditionalProbabilityAndBayes,
  'mathematics/combinatorics/probability/random-variables-and-binomial-distribution': randomVariablesAndBinomialDistribution,
  'mathematics/combinatorics/probability/normal-distribution-and-central-limit': normalDistributionAndCentralLimit,
  'mathematics/combinatorics/probability/law-of-large-numbers-and-statistics': lawOfLargeNumbersAndStatistics,
  'mathematics/analysis/functions/functions-and-graphs': functionsAndGraphs,
  'mathematics/analysis/functions/limits-and-continuity': limitsAndContinuity,
  'mathematics/analysis/functions/asymptotes-and-limits-at-infinity': asymptotesAndLimitsAtInfinity,
  'mathematics/analysis/functions/infinite-series-and-convergence': infiniteSeriesAndConvergence,
  'mathematics/analysis/functions/fourier-series-and-harmonics': fourierSeriesAndHarmonics,
  'mathematics/analysis/differential/derivatives': derivatives,
  'mathematics/analysis/differential/differentiation-rules-and-chain-rule': differentiationRulesAndChainRule,
  'mathematics/analysis/differential/extrema-concavity-and-optimization': extremaConcavityAndOptimization,
  'mathematics/analysis/differential/mean-value-theorem-and-lhopital': meanValueTheoremAndLhopital,
  'mathematics/analysis/differential/taylor-series-and-approximations': taylorSeriesAndApproximations,
  'mathematics/analysis/differential/multivariable-calculus-and-gradients': multivariableCalculusAndGradients,
  'mathematics/analysis/integral/definite-integrals': definiteIntegrals,
  'mathematics/analysis/integral/indefinite-integrals-and-techniques': indefiniteIntegralsAndTechniques,
  'mathematics/analysis/integral/applications-of-integrals-and-volumes': applicationsOfIntegralsAndVolumes,
  'mathematics/analysis/integral/improper-integrals-and-convergence': improperIntegralsAndConvergence,
  'mathematics/analysis/integral/ordinary-differential-equations': ordinaryDifferentialEquations,
  'mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan': propositionalLogicAndDeMorgan,
  'mathematics/discrete/logic-and-sets/sets-relations-and-functions': setsRelationsAndFunctions,
  'mathematics/discrete/logic-and-sets/mathematical-induction': mathematicalInduction,
  'mathematics/discrete/graph-theory/graphs-and-handshaking-lemma': graphsAndHandshakingLemma,
  'mathematics/discrete/graph-theory/trees-and-spanning-trees': treesAndSpanningTrees,
  'mathematics/discrete/graph-theory/planar-graphs-and-euler-formula': planarGraphsAndEulerFormula,
};
