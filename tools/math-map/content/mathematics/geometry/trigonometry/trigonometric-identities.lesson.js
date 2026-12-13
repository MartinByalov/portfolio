// Lesson: Trigonometric Identities and Angle-Addition Formulas (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'trigonometric-identities',
    order: 3,
    year: 1749,
    yearLabel: { bg: '1749 г.', en: '1749' },
    figure: { bg: 'Леонард Ойлер', en: 'Leonhard Euler' },
    timelineNote: {
      bg: 'Леонард Ойлер превръща тригонометричните формули за сбор и удвоен ъгъл в единен алгебричен апарат.',
      en: 'Leonhard Euler unifies trigonometric angle-addition and double-angle identities into modern analytical form.',
    },
    historyImage: {
      wikiTitle: 'Leonhard_Euler',
      caption: {
        bg: 'Леонард Ойлер (1707 - 1783), придал съвременния вид на тригонометричните тъждества и формулите за сбор на ъгли',
        en: 'Leonhard Euler (1707 - 1783), who gave trigonometric identities and angle-addition formulas their modern form',
      },
    },
    prerequisites: [
      'mathematics/geometry/trigonometry/sine-and-cosine',
      'mathematics/geometry/trigonometry/law-of-cosines-and-sines',
    ],
    next: ['mathematics/algebra/elementary/linear-equations'],
  },
  bg: {
    title: 'Тригонометрични тъждества и формули за сбор',
    history: String.raw`Една от най-честите грешки в тригонометрията е да предположим, че $\sin(30^\circ + 60^\circ)$ е равно на $\sin 30^\circ + \sin 60^\circ$. Но $\sin 90^\circ = \mathbf{1}$, докато $0.5 + 0.866 = \mathbf{1.366}$ (дори по-голямо от **$1$**, което е невъзможно за [[mathematics/geometry/trigonometry/sine-and-cosine|синус]]). Още древногръцкият астроном Птолемей намира геометричната връзка за сбора на два ъгъла, а през **$1748$-$1749$ г.** Леонард Ойлер обединява тези правила в чиста алгебрична система, с която днес изчисляваме вълни, звук, трептения и завъртания.`,
    notation: [
      {
        symbol: String.raw`\sin^2\alpha + \cos^2\alpha = 1`,
        meaning: String.raw`**Основно тригонометрично тъждество** (доказано в [[mathematics/geometry/trigonometry/sine-and-cosine|синус и косинус]]): вярно за абсолютно всеки ъгъл $\alpha$.`,
      },
      {
        symbol: String.raw`\tan\alpha = \frac{\sin\alpha}{\cos\alpha}`,
        meaning: String.raw`**Тангенс** на $\alpha$: отношението между синуса и косинуса (при $\cos\alpha \neq 0$, за да не делим на нула).`,
      },
      {
        symbol: String.raw`\sin(\alpha \pm \beta)`,
        meaning: String.raw`**Синус от сбор или разлика** на два ъгъла: смесва синуса на единия с косинуса на другия и **запазва знака** между тях.`,
      },
      {
        symbol: String.raw`\cos(\alpha \pm \beta)`,
        meaning: String.raw`**Косинус от сбор или разлика** на два ъгъла: умножава косинусите и синусите поотделно, като **обръща знака** в средата.`,
      },
      {
        symbol: String.raw`\sin 2\alpha = 2\sin\alpha\cos\alpha`,
        meaning: String.raw`**Синус от удвоен ъгъл**: получава се, като положим $\beta = \alpha$ във формулата за $\sin(\alpha + \beta)$.`,
      },
      {
        symbol: String.raw`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha`,
        meaning: String.raw`**Косинус от удвоен ъгъл**: идва при $\beta = \alpha$ във формулата за $\cos(\alpha + \beta)$ и се преписва още като $1 - 2\sin^2\alpha$ и $2\cos^2\alpha - 1$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Тригонометрично тъждество** е равенство, което остава вярно за всеки допустим ъгъл (точно както алгебричните тъждества са верни за всяко число). На единичната окръжност (радиус **$1$**) всяка точка под ъгъл $\theta$ има координати $(\cos\theta, \sin\theta)$, като $\cos(-\theta) = \cos\theta$ и $\sin(-\theta) = -\sin\theta$. Ето четирите главни групи формули:`,
    axiomsList: [
      String.raw`**Питагорови тъждества**: освен $\sin^2\alpha + \cos^2\alpha = 1$, като разделим двете страни на $\cos^2\alpha$ ($\cos\alpha \neq 0$), получаваме **$1 + \tan^2\alpha = \frac{1}{\cos^2\alpha}$**.`,
      String.raw`**Формули за сбор**: $\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$ и $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$.`,
      String.raw`**Формули за разлика** (заменяме $\beta$ с $-\beta$): $\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta$ и $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.`,
      String.raw`**Формули за удвоен ъгъл** (слагаме $\beta = \alpha$): $\sin 2\alpha = 2\sin\alpha\cos\alpha$ и $\cos 2\alpha = \cos^2\alpha - \sin^2\alpha$.`,
    ],
    theorem: String.raw`За произволни реални ъгли $\alpha$ и $\beta$ са в сила тъждествата **$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$** и **$\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$**.`,
    proof: [
      {
        step: String.raw`Върху единичната окръжност (с радиус $R = 1$) избираме две точки при ъгли $\alpha$ и $\beta$. Стрелките от центъра $O(0, 0)$ до тях са [[mathematics/geometry/analytic/vectors-in-the-plane|единични вектори]] $\vec{u}$ и $\vec{v}$ с дължина $1$.`,
        formula: String.raw`\vec{u} = (\cos\alpha,\, \sin\alpha), \qquad \vec{v} = (\cos\beta,\, \sin\beta)`,
        reason: String.raw`Дължините са $|\vec{u}| = \sqrt{\cos^2\alpha + \sin^2\alpha} = 1$ и $|\vec{v}| = 1$, а ъгълът между двете стрелки е разликата $\alpha - \beta$.`,
      },
      {
        step: String.raw`Пресмятаме скаларното произведение $\vec{u} \cdot \vec{v}$ по двата равносилни начина от урока за [[mathematics/geometry/analytic/vectors-in-the-plane|векторите]]: веднъж по координати и втори път чрез ъгъла $\alpha - \beta$.`,
        formula: String.raw`\vec{u} \cdot \vec{v} = \cos\alpha\cos\beta + \sin\alpha\sin\beta = 1 \cdot 1 \cdot \cos(\alpha - \beta)`,
        reason: String.raw`Тъй като и двата вектора имат дължина $1$ (и самата връзка за скаларното произведение се доказва от [[mathematics/geometry/trigonometry/law-of-cosines-and-sines|косинусовата теорема]]), получаваме директно $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.`,
      },
      {
        step: String.raw`За да намерим $\cos(\alpha + \beta)$, записваме $\alpha + \beta = \alpha - (-\beta)$ и заместваме $\beta$ с $-\beta$.`,
        formula: String.raw`\cos(\alpha + \beta) = \cos(\alpha - (-\beta)) = \cos\alpha\cos(-\beta) + \sin\alpha\sin(-\beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta`,
        reason: String.raw`Огледалният ъгъл $-\beta$ има същия косинус ($\cos(-\beta) = \cos\beta$) и противоположен синус ($\sin(-\beta) = -\sin\beta$).`,
      },
      {
        step: String.raw`За да получим $\sin(\alpha + \beta)$, използваме допълващия ъгъл $\sin\theta = \cos(90^\circ - \theta)$ за $\theta = \alpha + \beta$.`,
        formula: String.raw`\sin(\alpha + \beta) = \cos((90^\circ - \alpha) - \beta) = \cos(90^\circ - \alpha)\cos\beta + \sin(90^\circ - \alpha)\sin\beta = \sin\alpha\cos\beta + \cos\alpha\sin\beta`,
        reason: String.raw`Тъй като $\cos(90^\circ - \alpha) = \sin\alpha$ и $\sin(90^\circ - \alpha) = \cos\alpha$, веднага намираме формулата за синус от сбор, а при $\beta = \alpha$ и формулите за **$2\alpha$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Точни стойности за 75° и 15°',
        formula: String.raw`\sin 75^\circ = \sin(45^\circ + 30^\circ) = \frac{\sqrt{6} + \sqrt{2}}{4}`,
        text: String.raw`Разбивайки ъгли като **$75^\circ = 45^\circ + 30^\circ$** или **$15^\circ = 45^\circ - 30^\circ$**, изчисляваме точни стойности чрез табличните ъгли.`,
      },
      {
        title: 'Трите форми на cos 2α',
        formula: String.raw`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha`,
        text: String.raw`Замествайки $\sin^2\alpha = 1 - \cos^2\alpha$ или обратно, превръщаме $\cos 2\alpha$ само в косинус или само в синус.`,
      },
      {
        title: 'Понижаване на степента',
        formula: String.raw`\sin^2\alpha = \frac{1 - \cos 2\alpha}{2}, \qquad \cos^2\alpha = \frac{1 + \cos 2\alpha}{2}`,
        text: String.raw`Тези две формули заменят квадратите $\sin^2\alpha$ и $\cos^2\alpha$ с първа степен, ключов похват в математическия анализ.`,
      },
      {
        title: 'Защо sin(α + β) ≠ sin α + sin β',
        formula: String.raw`\sin(30^\circ + 60^\circ) = 1 \neq \frac{1}{2} + \frac{\sqrt{3}}{2}`,
        text: String.raw`Синусът и косинусът описват криви върху окръжност, затова никога не се разкриват като обикновени скоби.`,
      },
    ],
    examples: [
      String.raw`Пресмятаме $\cos 75^\circ = \cos(45^\circ + 30^\circ) = \cos 45^\circ \cos 30^\circ - \sin 45^\circ \sin 30^\circ = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \mathbf{\frac{\sqrt{6} - \sqrt{2}}{4}}$.`,
      String.raw`Ако $\sin\alpha = \frac{3}{5}$ за остър ъгъл $\alpha$, намираме $\cos\alpha = \sqrt{1 - \frac{9}{25}} = \mathbf{\frac{4}{5}}$. Тогава **$\sin 2\alpha = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}$** и **$\cos 2\alpha = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Изчисли точната стойност на **$\sin 15^\circ$**, като запишеш $15^\circ = 45^\circ - 30^\circ$.`,
        solution: String.raw`Прилагаме формулата за разлика: $\sin(45^\circ - 30^\circ) = \sin 45^\circ \cos 30^\circ - \cos 45^\circ \sin 30^\circ = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \mathbf{\frac{\sqrt{6} - \sqrt{2}}{4}}$.`,
      },
      {
        question: String.raw`Опрости израза $\sin 20^\circ \cos 25^\circ + \cos 20^\circ \sin 25^\circ$.`,
        solution: String.raw`Разпознаваме дясната страна на формулата за синус от сбор: $\sin(20^\circ + 25^\circ) = \sin 45^\circ = \mathbf{\frac{\sqrt{2}}{2}}$.`,
      },
    ],
  },
  en: {
    title: 'Trigonometric Identities and Angle-Addition Formulas',
    history: String.raw`One of the most common mistakes in trigonometry is assuming $\sin(30^\circ + 60^\circ)$ equals $\sin 30^\circ + \sin 60^\circ$. Yet $\sin 90^\circ = \mathbf{1}$, while $0.5 + 0.866 = \mathbf{1.366}$ (exceeding **$1$**, impossible for [[mathematics/geometry/trigonometry/sine-and-cosine|sine]]). Ptolemy discovered the geometric chord addition rule in antiquity, and in **$1748$-$1749$** Leonhard Euler cast angle-addition and double-angle laws into modern algebraic form powering waves, sound, and rotations.`,
    notation: [
      {
        symbol: String.raw`\sin^2\alpha + \cos^2\alpha = 1`,
        meaning: String.raw`The **Pythagorean identity** (proved in [[mathematics/geometry/trigonometry/sine-and-cosine|sine and cosine]]): true for every angle $\alpha$.`,
      },
      {
        symbol: String.raw`\tan\alpha = \frac{\sin\alpha}{\cos\alpha}`,
        meaning: String.raw`**Tangent** of $\alpha$: the ratio of sine to cosine whenever $\cos\alpha \neq 0$.`,
      },
      {
        symbol: String.raw`\sin(\alpha \pm \beta)`,
        meaning: String.raw`**Sine of a sum or difference**: mixes sine of one angle with cosine of the other and **preserves the sign**.`,
      },
      {
        symbol: String.raw`\cos(\alpha \pm \beta)`,
        meaning: String.raw`**Cosine of a sum or difference**: multiplies cosines and sines separately and **flips the sign** in between.`,
      },
      {
        symbol: String.raw`\sin 2\alpha = 2\sin\alpha\cos\alpha`,
        meaning: String.raw`**Double-angle sine formula**, obtained by setting $\beta = \alpha$ in $\sin(\alpha + \beta)$.`,
      },
      {
        symbol: String.raw`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha`,
        meaning: String.raw`**Double-angle cosine formula**, obtained at $\beta = \alpha$ in $\cos(\alpha + \beta)$ (also written $1 - 2\sin^2\alpha$ or $2\cos^2\alpha - 1$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`A **trigonometric identity** is an equation valid for every allowed angle. On the unit circle (radius **$1$**), any angle $\theta$ gives point $(\cos\theta, \sin\theta)$ with $\cos(-\theta) = \cos\theta$ and $\sin(-\theta) = -\sin\theta$. Four families form the toolkit:`,
    axiomsList: [
      String.raw`**Pythagorean identities**: $\sin^2\alpha + \cos^2\alpha = 1$, and dividing by $\cos^2\alpha$ ($\cos\alpha \neq 0$) yields **$1 + \tan^2\alpha = \frac{1}{\cos^2\alpha}$**.`,
      String.raw`**Sum formulas**: $\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$ and $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$.`,
      String.raw`**Difference formulas** (replace $\beta$ with $-\beta$): $\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta$ and $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.`,
      String.raw`**Double-angle formulas** (set $\beta = \alpha$): $\sin 2\alpha = 2\sin\alpha\cos\alpha$ and $\cos 2\alpha = \cos^2\alpha - \sin^2\alpha$.`,
    ],
    theorem: String.raw`For all real angles $\alpha$ and $\beta$, **$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$** and **$\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$** hold identically.`,
    proof: [
      {
        step: String.raw`On the unit circle ($R = 1$), take two points at angles $\alpha$ and $\beta$. Their arrows from $O(0, 0)$ are [[mathematics/geometry/analytic/vectors-in-the-plane|unit vectors]] $\vec{u}$ and $\vec{v}$ of length $1$.`,
        formula: String.raw`\vec{u} = (\cos\alpha,\, \sin\alpha), \qquad \vec{v} = (\cos\beta,\, \sin\beta)`,
        reason: String.raw`Both vectors have length $|\vec{u}| = |\vec{v}| = 1$, and the angle between them is $\alpha - \beta$.`,
      },
      {
        step: String.raw`Evaluate the dot product $\vec{u} \cdot \vec{v}$ both in coordinates and via angle $\alpha - \beta$ (from the [[mathematics/geometry/trigonometry/law-of-cosines-and-sines|Law of Cosines]]).`,
        formula: String.raw`\vec{u} \cdot \vec{v} = \cos\alpha\cos\beta + \sin\alpha\sin\beta = 1 \cdot 1 \cdot \cos(\alpha - \beta)`,
        reason: String.raw`Equating the two expressions immediately yields $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.`,
      },
      {
        step: String.raw`Replace $\beta$ by $-\beta$ using $\cos(-\beta) = \cos\beta$ and $\sin(-\beta) = -\sin\beta$.`,
        formula: String.raw`\cos(\alpha + \beta) = \cos(\alpha - (-\beta)) = \cos\alpha\cos\beta - \sin\alpha\sin\beta`,
        reason: String.raw`This immediately produces the cosine of a sum.`,
      },
      {
        step: String.raw`Apply the cofunction rule $\sin\theta = \cos(90^\circ - \theta)$ to $\theta = \alpha + \beta$.`,
        formula: String.raw`\sin(\alpha + \beta) = \cos((90^\circ - \alpha) - \beta) = \cos(90^\circ - \alpha)\cos\beta + \sin(90^\circ - \alpha)\sin\beta = \sin\alpha\cos\beta + \cos\alpha\sin\beta`,
        reason: String.raw`Setting $\beta = \alpha$ then immediately gives both double-angle formulas for **$2\alpha$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Exact radicals for 75° and 15°',
        formula: String.raw`\sin 75^\circ = \sin(45^\circ + 30^\circ) = \frac{\sqrt{6} + \sqrt{2}}{4}`,
        text: String.raw`Splitting **$75^\circ = 45^\circ + 30^\circ$** or **$15^\circ = 45^\circ - 30^\circ$** gives exact values using standard angles.`,
      },
      {
        title: 'Three forms of cos 2α',
        formula: String.raw`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha`,
        text: String.raw`Rewrites $\cos 2\alpha$ purely in terms of cosine or purely in terms of sine.`,
      },
      {
        title: 'Power-reduction formulas',
        formula: String.raw`\sin^2\alpha = \frac{1 - \cos 2\alpha}{2}, \qquad \cos^2\alpha = \frac{1 + \cos 2\alpha}{2}`,
        text: String.raw`Replaces squared sine and cosine with linear double-angle terms, crucial in calculus.`,
      },
      {
        title: 'Why sin(α + β) ≠ sin α + sin β',
        formula: String.raw`\sin(30^\circ + 60^\circ) = 1 \neq \frac{1}{2} + \frac{\sqrt{3}}{2}`,
        text: String.raw`Sine and cosine trace curves on a circle, so parentheses never distribute linearly.`,
      },
    ],
    examples: [
      String.raw`$\cos 75^\circ = \cos(45^\circ + 30^\circ) = \cos 45^\circ \cos 30^\circ - \sin 45^\circ \sin 30^\circ = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \mathbf{\frac{\sqrt{6} - \sqrt{2}}{4}}$.`,
      String.raw`If $\sin\alpha = \frac{3}{5}$ (acute), then $\cos\alpha = \mathbf{\frac{4}{5}}$, giving **$\sin 2\alpha = \frac{24}{25}$** and **$\cos 2\alpha = \frac{7}{25}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the exact value of **$\sin 15^\circ$** using $15^\circ = 45^\circ - 30^\circ$.`,
        solution: String.raw`$\sin(45^\circ - 30^\circ) = \sin 45^\circ \cos 30^\circ - \cos 45^\circ \sin 30^\circ = \mathbf{\frac{\sqrt{6} - \sqrt{2}}{4}}$.`,
      },
      {
        question: String.raw`Simplify $\sin 20^\circ \cos 25^\circ + \cos 20^\circ \sin 25^\circ$.`,
        solution: String.raw`By the sine-sum rule, this equals $\sin(20^\circ + 25^\circ) = \sin 45^\circ = \mathbf{\frac{\sqrt{2}}{2}}$.`,
      },
    ],
  },
  interactive: {
    type: 'trig-identities-lab',
    title: {
      bg: 'Сбор на ъгли на единичната окръжност: sin(α + β) и cos(α + β)',
      en: 'Unit-circle angle addition lab: sin(α + β) and cos(α + β)',
    },
    intro: {
      bg: String.raw`Избери ъгли $\alpha$ и $\beta$, за да видиш точната формула за $\sin(\alpha + \beta)$ и $\cos(\alpha + \beta)$ на единичната окръжност и да я сравниш с грешния сбор $\sin\alpha + \sin\beta$.`,
      en: String.raw`Choose angles $\alpha$ and $\beta$ to inspect $\sin(\alpha + \beta)$ and $\cos(\alpha + \beta)$ on the unit circle and compare them against the naive sum $\sin\alpha + \sin\beta$.`,
    },
  },
};
