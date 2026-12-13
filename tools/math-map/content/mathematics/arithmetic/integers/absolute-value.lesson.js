// Lesson: Absolute Value and Distance (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'absolute-value',
    order: 0.5,
    year: 1806,
    yearLabel: { bg: '1806 г.', en: '1806' },
    figure: { bg: 'Жан-Робер Арган и Карл Вайерщрас', en: 'Jean-Robert Argand & Karl Weierstrass' },
    timelineNote: {
      bg: 'Арган въвежда понятието модул, а Вайерщрас записва |x|, измервайки разстоянието до нулата без оглед на посоката.',
      en: 'Argand names the modulus and Weierstrass introduces |x| to measure pure distance from zero regardless of sign.',
    },
    historyImage: {
      wikiTitle: 'Karl_Weierstrass',
      caption: {
        bg: 'Карл Вайерщрас (1815 - 1897), въвел съвременния запис |x| за абсолютна стойност през 1841 г.',
        en: 'Karl Weierstrass (1815 - 1897), who introduced the modern vertical-bar notation |x| in 1841',
      },
    },
    prerequisites: ['mathematics/arithmetic/integers/negative-numbers'],
    next: [
      'mathematics/arithmetic/integers/divisibility',
      'mathematics/analysis/functions/limits-and-continuity',
    ],
  },
  bg: {
    title: 'Абсолютна стойност (модул) и разстояние',
    history: String.raw`Ако температурата навън е **$-5^\circ\text{C}$**, тя е на **$5$ градуса** под нулата, а **$+5^\circ\text{C}$** е на **$5$ градуса** над нулата. Често ни интересува само колко далеч е едно число от нулата, без да гледаме наляво или надясно от [[mathematics/arithmetic/integers/negative-numbers|числовата ос]] се намира. През **1806 г.** швейцарският математик Жан-Робер Арган нарича това разстояние „модул“, а през **1841 г.** Карл Вайерщрас въвежда ясния запис с две вертикални черти **$|x|$**. С модула разстоянието между произволни две числа $a$ и $b$ върху числовата ос се записва просто като **$|a - b|$**.`,
    notation: [
      {
        symbol: String.raw`|x|`,
        meaning: String.raw`Чете се „**модул от хикс**“ или „**абсолютна стойност на хикс**“: разстоянието от числото $x$ до $0$ върху [[mathematics/arithmetic/integers/negative-numbers|числовата ос]]. Винаги е неотрицателно ($|x| \ge 0$).`,
      },
      {
        symbol: String.raw`|a - b|`,
        meaning: String.raw`**Разстоянието** между две числа $a$ и $b$ върху числовата ос, без значение кое от двете е по-голямо.`,
      },
      {
        symbol: String.raw`d(a, b)`,
        meaning: String.raw`Кратко означение за разстоянието между $a$ и $b$, тоест $d(a, b) = |a - b|$.`,
      },
      {
        symbol: String.raw`\ge \quad \text{и} \quad \le`,
        meaning: String.raw`Знаци за „**по-голямо или равно**“ и „**по-малко или равно**“: позволяват двете страни да бъдат и равни.`,
      },
      {
        symbol: String.raw`\sqrt{x^2}`,
        meaning: String.raw`[[mathematics/arithmetic/real/powers-and-roots|Квадратен корен]] от $x^2$: неотрицателното число, чийто квадрат е $x^2$, което винаги съвпада с $|x|$.`,
      },
      {
        symbol: String.raw`\implies \text{ и } \iff`,
        meaning: String.raw`Знакът $\implies$ означава „**следователно**“, а $\iff$ означава „**тогава и само тогава**“ (двете условия са равносилни).`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Абсолютната стойност (модулът)** на всяко число $x$ се определя чрез **две кратки правила** според знака на $x$:`,
    axiomsList: [
      String.raw`Ако $x \ge 0$, то **$|x| = x$**. Ако $x < 0$, то **$|x| = -x$** (обръщаме знака, защото [[mathematics/arithmetic/integers/negative-numbers|минус по минус дава плюс]]).`,
      String.raw`**Неотрицателност**: **$|x| \ge 0$** за всяко $x$, като $|x| = 0$ единствено когато $x = 0$.`,
      String.raw`**Двустранна оценка**: за всяко число $x$ е вярно **$-|x| \le x \le |x|$**.`,
      String.raw`**Мултипликативност**: модулът на произведение е произведение от модулите, тоест **$|a \cdot b| = |a| \cdot |b|$**.`,
    ],
    theorem: String.raw`**Неравенство на триъгълника**: за всеки две числа $a$ и $b$ е изпълнено **$|a + b| \le |a| + |b|$**, като равенство се достига точно когато $a$ и $b$ имат еднакъв знак (или поне едното е $0$).`,
    proof: [
      {
        step: String.raw`За всяко число $x$ е ясно, че то не може да бъде по-голямо от своя модул $|x|$ и не може да бъде по-малко от $-|x|$.`,
        formula: String.raw`-|a| \le a \le |a|, \qquad -|b| \le b \le |b|`,
        reason: String.raw`При $a \ge 0$ имаме $a = |a|$, а при $a < 0$ имаме $a = -|a|$, така че и в двата случая числото е затворено между $-|a|$ и $|a|$.`,
      },
      {
        step: String.raw`Събираме почленно двете двойни неравенства: левите страни с левите, средните със средните, десните с десните.`,
        formula: String.raw`-(|a| + |b|) \le a + b \le |a| + |b|`,
        reason: String.raw`Когато $u_1 \le v_1$ и $u_2 \le v_2$, сборът $u_1 + u_2$ е не по-голям от $v_1 + v_2$.`,
      },
      {
        step: String.raw`Едно число $S$ удовлетворява $-M \le S \le M$ (за $M \ge 0$) тогава и само тогава, когато разстоянието му до нулата е най-много $M$.`,
        formula: String.raw`|a + b| \le |a| + |b|`,
        reason: String.raw`Прилагаме това за $S = a + b$ и $M = |a| + |b|$ и получаваме **неравенството на триъгълника**.`,
      },
      {
        step: String.raw`Проверяваме кога двете страни са **равни**: ако $a$ и $b$ са с еднакви знаци, стъпките им сочат в една и съща посока и се натрупват изцяло.`,
        formula: String.raw`a \cdot b \ge 0 \iff |a + b| = |a| + |b|`,
        reason: String.raw`Ако $a$ и $b$ имат противоположни знаци, двете стъпки се съкращават частично, затова $|a + b|$ е **строго по-малко** от $|a| + |b|$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Разстояние между две точки',
        formula: String.raw`d(a, b) = |a - b| = |b - a|`,
        text: String.raw`Разстоянието от **$-3$** до **$5$** е $|-3 - 5| = |-8| =$ **$8$ единици**, точно колкото и $|5 - (-3)| = 8$.`,
      },
      {
        title: 'Уравнение с модул |x| = r',
        formula: String.raw`|x| = r \iff x = r \text{ или } x = -r \quad (r > 0)`,
        text: String.raw`На разстояние $r$ от нулата има точно **две точки** по числовата ос: една вдясно и една вляво.`,
      },
      {
        title: 'Неравенство |x| ≤ r',
        formula: String.raw`|x| \le r \iff -r \le x \le r`,
        text: String.raw`Всички числа, отдалечени на най-много $r$ от нулата, образуват затворения интервал **$[-r, r]$**.`,
      },
      {
        title: 'Връзка с квадратния корен',
        formula: String.raw`\sqrt{x^2} = |x|`,
        text: String.raw`Квадратът на всяко число е неотрицателен, затова $\sqrt{(-5)^2} = \sqrt{25} =$ **$5$** $= |-5|$, а не $-5$.`,
      },
    ],
    examples: [
      String.raw`Намираме разстоянието между **$-4$** и **$7$** по числовата ос: $|-4 - 7| = |-11| =$ **$11$**.`,
      String.raw`Проверяваме неравенството на триъгълника за **$a = -6$** и **$b = 4$**: $|a + b| = |-6 + 4| = |-2| =$ **$2$**, докато $|a| + |b| = 6 + 4 =$ **$10$**, и наистина **$2 \le 10$**.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни стойността на израза **$|-9| - |4 - 11| + |-2| \cdot 3$**.`,
        solution: String.raw`Имаме $|-9| =$ **$9$**, $|4 - 11| = |-7| =$ **$7$** и $|-2| =$ **$2$**. Получаваме $9 - 7 + 2 \cdot 3 = 2 + 6 =$ **$8$**.`,
      },
      {
        question: String.raw`Кои две числа върху числовата ос се намират на разстояние точно **$5$** единици от числото **$2$**?`,
        solution: String.raw`Решаваме $|x - 2| = 5$. Оттук $x - 2 = 5$ (тоест $x = 7$) или $x - 2 = -5$ (тоест $x = -3$). Двете числа са **$-3$** и **$7$**.`,
      },
    ],
  },
  en: {
    title: 'Absolute Value and Distance',
    history: String.raw`A temperature of **$-5^\circ\text{C}$** sits **$5$ degrees** below zero, while **$+5^\circ\text{C}$** sits **$5$ degrees** above zero. Very often we care only about how far a number lies from zero, regardless of direction on the [[mathematics/arithmetic/integers/negative-numbers|number line]]. In **1806** the Swiss mathematician Jean-Robert Argand named this magnitude the modulus, and in **1841** Karl Weierstrass introduced the clean vertical-bar notation **$|x|$**. Using absolute value, the distance between any two numbers $a$ and $b$ becomes simply **$|a - b|$**.`,
    notation: [
      {
        symbol: String.raw`|x|`,
        meaning: String.raw`Read as "**the absolute value of x**": the distance from $x$ to $0$ on the [[mathematics/arithmetic/integers/negative-numbers|number line]]. Always nonnegative ($|x| \ge 0$).`,
      },
      {
        symbol: String.raw`|a - b|`,
        meaning: String.raw`**Distance** between $a$ and $b$ on the number line, regardless of which number is larger.`,
      },
      {
        symbol: String.raw`d(a, b)`,
        meaning: String.raw`Short notation for the distance between $a$ and $b$, defined as $d(a, b) = |a - b|$.`,
      },
      {
        symbol: String.raw`\ge \quad \text{and} \quad \le`,
        meaning: String.raw`**Greater than or equal to**, and **less than or equal to**: allows both sides to be equal as well.`,
      },
      {
        symbol: String.raw`\sqrt{x^2}`,
        meaning: String.raw`[[mathematics/arithmetic/real/powers-and-roots|Square root]] of $x^2$: the nonnegative number whose square is $x^2$, which always equals $|x|$.`,
      },
      {
        symbol: String.raw`\implies \text{ and } \iff`,
        meaning: String.raw`The arrow $\implies$ reads "**therefore**", and $\iff$ reads "**if and only if**" (both conditions are equivalent).`,
      },
    ],
    axiomsAndDefinitions: String.raw`The **absolute value** of any real number $x$ is defined cleanly by **two cases** based on its sign:`,
    axiomsList: [
      String.raw`If $x \ge 0$, then **$|x| = x$**. If $x < 0$, then **$|x| = -x$** (flipping the minus sign into a positive distance, as [[mathematics/arithmetic/integers/negative-numbers|negative times negative is positive]]).`,
      String.raw`**Nonnegativity**: **$|x| \ge 0$** for every $x$, and $|x| = 0$ if and only if $x = 0$.`,
      String.raw`**Two-sided bound**: every number satisfies **$-|x| \le x \le |x|$**.`,
      String.raw`**Multiplicativity**: the absolute value of a product equals the product of the absolute values, **$|a \cdot b| = |a| \cdot |b|$**.`,
    ],
    theorem: String.raw`**Triangle Inequality**: for any two numbers $a$ and $b$, **$|a + b| \le |a| + |b|$**, with equality if and only if $a$ and $b$ have the same sign (or at least one is $0$).`,
    proof: [
      {
        step: String.raw`Every number lies between the negative of its absolute value and its absolute value.`,
        formula: String.raw`-|a| \le a \le |a|, \qquad -|b| \le b \le |b|`,
        reason: String.raw`When $a \ge 0$ we have $a = |a|$, and when $a < 0$ we have $a = -|a|$, so both bounds always hold.`,
      },
      {
        step: String.raw`Add the two double inequalities together term by term.`,
        formula: String.raw`-(|a| + |b|) \le a + b \le |a| + |b|`,
        reason: String.raw`If $u_1 \le v_1$ and $u_2 \le v_2$, then $u_1 + u_2 \le v_1 + v_2$.`,
      },
      {
        step: String.raw`A number $S$ satisfies $-M \le S \le M$ (for $M \ge 0$) if and only if its distance from zero is at most $M$.`,
        formula: String.raw`|a + b| \le |a| + |b|`,
        reason: String.raw`Applying this to $S = a + b$ and $M = |a| + |b|$ gives the **triangle inequality**.`,
      },
      {
        step: String.raw`Check when **equality holds**: if $a$ and $b$ point in the same direction, their steps reinforce each other completely.`,
        formula: String.raw`a \cdot b \ge 0 \iff |a + b| = |a| + |b|`,
        reason: String.raw`When $a$ and $b$ have opposite signs, they partially cancel, making $|a + b|$ **strictly smaller** than $|a| + |b|$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Distance between two points',
        formula: String.raw`d(a, b) = |a - b| = |b - a|`,
        text: String.raw`The distance from **$-3$** to **$5$** is $|-3 - 5| = |-8| =$ **$8$ units**, matching $|5 - (-3)| = 8$.`,
      },
      {
        title: 'Absolute value equation |x| = r',
        formula: String.raw`|x| = r \iff x = r \text{ or } x = -r \quad (r > 0)`,
        text: String.raw`Exactly **two points** sit at distance $r$ from zero: one to the right and one to the left.`,
      },
      {
        title: 'Inequality |x| ≤ r',
        formula: String.raw`|x| \le r \iff -r \le x \le r`,
        text: String.raw`All numbers within distance $r$ of zero form the closed interval **$[-r, r]$**.`,
      },
      {
        title: 'Link with square roots',
        formula: String.raw`\sqrt{x^2} = |x|`,
        text: String.raw`Squaring removes the sign, so $\sqrt{(-5)^2} = \sqrt{25} =$ **$5$** $= |-5|$, never $-5$.`,
      },
    ],
    examples: [
      String.raw`Find the distance between **$-4$** and **$7$** on the number line: $|-4 - 7| = |-11| =$ **$11$**.`,
      String.raw`Verify the triangle inequality for **$a = -6$** and **$b = 4$**: $|a + b| = |-2| =$ **$2$**, while $|a| + |b| = 6 + 4 =$ **$10$**, and **$2 \le 10$**.`,
    ],
    exercises: [
      {
        question: String.raw`Evaluate **$|-9| - |4 - 11| + |-2| \cdot 3$**.`,
        solution: String.raw`We have $|-9| =$ **$9$**, $|4 - 11| = |-7| =$ **$7$**, and $|-2| =$ **$2$**. Thus $9 - 7 + 2 \cdot 3 = 2 + 6 =$ **$8$**.`,
      },
      {
        question: String.raw`Which two numbers on the number line lie at distance exactly **$5$** units from **$2$**?`,
        solution: String.raw`Solve $|x - 2| = 5$. Either $x - 2 = 5$ ($x = 7$) or $x - 2 = -5$ ($x = -3$). The two numbers are **$-3$** and **$7$**.`,
      },
    ],
  },
  interactive: {
    type: 'abs-distance-lab',
    title: {
      bg: 'Разстояние |a − b| и неравенство на триъгълника',
      en: 'Distance |a − b| and Triangle Inequality explorer',
    },
    intro: {
      bg: String.raw`Избери числата $a$ и $b$, за да видиш разстоянието $|a - b|$ върху числовата ос и да провериш кога $|a + b|$ е равно или по-малко от $|a| + |b|$.`,
      en: String.raw`Pick numbers $a$ and $b$ to see their distance $|a - b|$ on the number line and test when $|a + b|$ equals or stays below $|a| + |b|$.`,
    },
  },
};
