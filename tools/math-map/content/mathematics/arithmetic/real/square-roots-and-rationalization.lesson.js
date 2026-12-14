// Lesson: Square Roots, Radical Operations & Rationalizing Denominators — BG + EN
export default {
  meta: {
    id: 'square-roots-and-rationalization',
    order: 1.5,
    year: 1544,
    yearLabel: { bg: '1544 г.', en: '1544' },
    figure: { bg: 'Михаел Щифел', en: 'Michael Stifel' },
    timelineNote: {
      bg: 'Михаел Щифел издава „Arithmetica Integra“, с която утвърждава знака за корен и систематичните действия с радикали.',
      en: 'Michael Stifel publishes “Arithmetica Integra”, standardizing the radical sign and systematic operations with square roots.',
    },
    historyImage: {
      wikiTitle: 'Michael_Stifel',
      caption: {
        bg: 'Михаел Щифел (1487 - 1567), систематизирал действията с квадратни корени в Arithmetica Integra (1544).',
        en: 'Michael Stifel (1487 - 1567), who systematized square-root arithmetic in Arithmetica Integra (1544).',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/real/irrational-numbers',
      'mathematics/arithmetic/real/powers-and-roots',
    ],
    next: ['mathematics/algebra/elementary/rational-and-radical-equations'],
  },
  bg: {
    title: 'Квадратен корен, действия с радикали и рационализиране',
    history: String.raw`След като питагорейците откриват [[mathematics/arithmetic/real/irrational-numbers|ирационалността на $\sqrt{2}$]], математиците векове наред описват корените с думи (*radix*, означаващо „корен“ на латински). От буквата **r** се ражда съвременният знак **$\sqrt{\phantom{x}}$**, популяризиран от немския математик **Михаел Щифел** в труда му *Arithmetica Integra* (**$1544$ г.**). Умението да изнасяме множител пред корена ($\sqrt{72} = 6\sqrt{2}$), да внимаваме за правилото $\sqrt{a^2} = |a|$ и да **рационализираме знаменателя** (премахвайки корените отдолу чрез спрегнат израз) е основен инструмент в цялата училищна алгебра и геометрия.`,
    notation: [
      {
        symbol: String.raw`\sqrt{a}`,
        meaning: String.raw`**Аритметичен квадратен корен** ($a \ge 0$): единственото **неотрицателно** число $x \ge 0$, за което $x^2 = a$.`,
      },
      {
        symbol: String.raw`\sqrt{a^2} = |a|`,
        meaning: String.raw`**Корен от квадрат**: винаги дава [[mathematics/arithmetic/integers/absolute-value|абсолютната стойност]] $|a|$ (затова $\sqrt{(-5)^2} = |-5| = 5$, а не $-5$).`,
      },
      {
        symbol: String.raw`k\sqrt{m}`,
        meaning: String.raw`**Опростен радикал**: $k$ е изнесеният множител пред корена, а $m$ не съдържа точни квадрати, по-големи от $1$.`,
      },
      {
        symbol: String.raw`\sqrt{a} \mp \sqrt{b}`,
        meaning: String.raw`**Спрегнат израз** на $\sqrt{a} \pm \sqrt{b}$: произведението им е рационалното число $a - b$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всички правила за опростяване и рационализиране следват от определението на аритметичния квадратен корен за $a, b \ge 0$:`,
    axiomsList: [
      String.raw`**Определение и неотрицателност**: за $a \ge 0$, **$\sqrt{a} = b \iff b \ge 0 \text{ и } b^2 = a$**. За отрицателни числа квадратният корен не съществува в $\mathbb{R}$.`,
      String.raw`**Произведение и частно под корен**: **$\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$** ($a, b \ge 0$) и **$\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$** ($a \ge 0, b > 0$).`,
      String.raw`**Внимание при сбор**: **$\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$** при $a, b > 0$ (напр. $\sqrt{9 + 16} = 5$, докато $\sqrt{9} + \sqrt{16} = 7$).`,
      String.raw`**Подобни радикали**: събираме и изваждаме само корени с еднаква подкоренна величина: **$p\sqrt{m} + q\sqrt{m} = (p + q)\sqrt{m}$**.`,
    ],
    theorem: String.raw`**Теорема за изнасяне на множител и рационализиране на знаменател**: всяко естествено число $N$ се записва еднозначно като $N = k^2 m$ ($m$ без квадратен делител $> 1$), така че $\sqrt{N} = k\sqrt{m}$, а за всеки $a, b \ge 0$ с $a \neq b$ важи $\frac{1}{\sqrt{a} + \sqrt{b}} = \frac{\sqrt{a} - \sqrt{b}}{a - b}$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Доказателство на $\sqrt{ab} = \sqrt{a}\sqrt{b}$)**: нека $x = \sqrt{a} \ge 0$ и $y = \sqrt{b} \ge 0$. Тогава произведението $x \cdot y \ge 0$.`,
        formula: String.raw`(xy)^2 = x^2 y^2 = (\sqrt{a})^2 (\sqrt{b})^2 = a \cdot b \implies \sqrt{a \cdot b} = xy = \sqrt{a}\sqrt{b}`,
        reason: String.raw`Понеже $xy \ge 0$ и квадратът му е $ab$, по единствеността на аритметичния корен получаваме $\sqrt{ab} = \sqrt{a}\sqrt{b}$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Изнасяне на най-големия квадратен множител)**: разлагаме $N = k^2 \cdot m$ на най-големия точен квадрат $k^2$ и остатък $m$.`,
        formula: String.raw`\sqrt{N} = \sqrt{k^2 \cdot m} = \sqrt{k^2} \cdot \sqrt{m} = |k|\sqrt{m} = k\sqrt{m} \quad (k > 0)`,
        reason: String.raw`Всички четни степени в простото разлагане на $N$ излизат пред корена, а нечетните оставят по един множител в $m$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Рационализиране на едночленен знаменател)**: умножаваме числителя и знаменателя по $\sqrt{b}$ ($b > 0$).`,
        formula: String.raw`\frac{p}{\sqrt{b}} = \frac{p \cdot \sqrt{b}}{\sqrt{b} \cdot \sqrt{b}} = \frac{p\sqrt{b}}{b}`,
        reason: String.raw`Умножаването на числителя и знаменателя по едно и също ненулево число не променя стойността на дробта.`,
      },
      {
        step: String.raw`**Стъпка 4 (Рационализиране на двучленен знаменател със спрегнат израз)**: използваме [[mathematics/algebra/elementary/polynomials-and-identities|разликата на квадрати]] $(u + v)(u - v) = u^2 - v^2$.`,
        formula: String.raw`\frac{1}{\sqrt{a} + \sqrt{b}} = \frac{\sqrt{a} - \sqrt{b}}{(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b})} = \frac{\sqrt{a} - \sqrt{b}}{(\sqrt{a})^2 - (\sqrt{b})^2} = \frac{\sqrt{a} - \sqrt{b}}{a - b}`,
        reason: String.raw`При $a \neq b$ знаменателят $a - b \neq 0$ вече не съдържа квадратни корени.`,
      },
    ],
    keyProperties: [
      {
        title: 'Капанът √(a²) = |a|',
        formula: String.raw`\sqrt{a^2} = |a| = \begin{cases} a, & a \ge 0 \\ -a, & a < 0 \end{cases}`,
        text: String.raw`Например $\sqrt{(2 - \sqrt{5})^2} = |2 - \sqrt{5}| = \sqrt{5} - 2$, защото $2 = \sqrt{4} < \sqrt{5}$.`,
      },
      {
        title: 'Внасяне под знака на корена',
        formula: String.raw`k\sqrt{m} = \sqrt{k^2 m} \quad (k \ge 0), \qquad k\sqrt{m} = -\sqrt{k^2 m} \quad (k < 0)`,
        text: String.raw`Удобно за сравняване на числа без калкулатор: $3\sqrt{5} = \sqrt{45} < \sqrt{48} = 4\sqrt{3}$.`,
      },
      {
        title: 'Спрегната формула за знак минус',
        formula: String.raw`\frac{p}{\sqrt{a} - \sqrt{b}} = \frac{p(\sqrt{a} + \sqrt{b})}{a - b} \quad (a \neq b)`,
        text: String.raw`Сменяме знака между двата члена в знаменателя, за да активираме $(u - v)(u + v) = u^2 - v^2$.`,
      },
      {
        title: 'Опростяване на телескопични суми',
        formula: String.raw`\frac{1}{\sqrt{n+1} + \sqrt{n}} = \sqrt{n+1} - \sqrt{n}`,
        text: String.raw`Понеже $(n+1) - n = 1$, дробта се превръща в чиста разлика и суми като $\sum_{n=1}^{99}\frac{1}{\sqrt{n+1}+\sqrt{n}}$ се съкращават мигновено до $\sqrt{100} - 1 = 9$.`,
      },
    ],
    examples: [
      String.raw`**Опростяване на израз с радикали**: $\sqrt{72} - \sqrt{18} + \sqrt{50} = \sqrt{36\cdot 2} - \sqrt{9\cdot 2} + \sqrt{25\cdot 2} = 6\sqrt{2} - 3\sqrt{2} + 5\sqrt{2} =$ **$8\sqrt{2}$**.`,
      String.raw`**Рационализиране на $\frac{6}{\sqrt{5} - \sqrt{2}}$**: умножаваме горе и долу по спрегнатия израз $\sqrt{5} + \sqrt{2}$: $\frac{6(\sqrt{5} + \sqrt{2})}{(\sqrt{5})^2 - (\sqrt{2})^2} = \frac{6(\sqrt{5} + \sqrt{2})}{5 - 2} = \frac{6(\sqrt{5} + \sqrt{2})}{3} =$ **$2(\sqrt{5} + \sqrt{2})$**.`,
    ],
    exercises: [
      {
        question: String.raw`Опрости израза $\sqrt{48} + 2\sqrt{27} - \sqrt{75}$.`,
        solution: String.raw`Изнасяме точните квадрати: $\sqrt{48} = 4\sqrt{3}$, $\sqrt{27} = 3\sqrt{3}$, $\sqrt{75} = 5\sqrt{3}$. Заместваме: $4\sqrt{3} + 2 \cdot 3\sqrt{3} - 5\sqrt{3} = (4 + 6 - 5)\sqrt{3} =$ **$5\sqrt{3}$**.`,
      },
      {
        question: String.raw`Рационализирай знаменателя и пресметни $\frac{4}{\sqrt{7} + \sqrt{3}} + \sqrt{3}$.`,
        solution: String.raw`Умножаваме дробта по $\frac{\sqrt{7} - \sqrt{3}}{\sqrt{7} - \sqrt{3}}$: $\frac{4(\sqrt{7} - \sqrt{3})}{7 - 3} + \sqrt{3} = (\sqrt{7} - \sqrt{3}) + \sqrt{3} =$ **$\sqrt{7}$**.`,
      },
    ],
  },
  en: {
    title: 'Square Roots, Radical Operations & Rationalizing Denominators',
    history: String.raw`After the Pythagoreans discovered [[mathematics/arithmetic/real/irrational-numbers|the irrationality of $\sqrt{2}$]], mathematicians wrote roots in words (*radix* in Latin) for centuries. The modern radical sign **$\sqrt{\phantom{x}}$** evolved from the letter **r** and was popularized by German algebraist **Michael Stifel** in *Arithmetica Integra* (**$1544$**). Extracting square factors ($\sqrt{72} = 6\sqrt{2}$), respecting the rule $\sqrt{a^2} = |a|$, and **rationalizing denominators** via conjugates are indispensable tools throughout school algebra and geometry.`,
    notation: [
      {
        symbol: String.raw`\sqrt{a}`,
        meaning: String.raw`**Principal square root** ($a \ge 0$): the unique **nonnegative** real number $x \ge 0$ satisfying $x^2 = a$.`,
      },
      {
        symbol: String.raw`\sqrt{a^2} = |a|`,
        meaning: String.raw`**Root of a square**: always equals the [[mathematics/arithmetic/integers/absolute-value|absolute value]] $|a|$ (so $\sqrt{(-5)^2} = |-5| = 5$, never $-5$).`,
      },
      {
        symbol: String.raw`k\sqrt{m}`,
        meaning: String.raw`**Simplified radical form**: $k$ is the extracted integer factor and $m$ is square-free (no square factor $> 1$).`,
      },
      {
        symbol: String.raw`\sqrt{a} \mp \sqrt{b}`,
        meaning: String.raw`**Conjugate** of $\sqrt{a} \pm \sqrt{b}$: multiplying them eliminates square roots to yield the rational number $a - b$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`All rules for simplifying and rationalizing square roots follow directly from the definition of the principal square root for $a, b \ge 0$:`,
    axiomsList: [
      String.raw`**Definition & nonnegativity**: for $a \ge 0$, **$\sqrt{a} = b \iff b \ge 0 \text{ and } b^2 = a$**. Negative numbers have no real square root.`,
      String.raw`**Product & quotient rules**: **$\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$** ($a, b \ge 0$) and **$\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$** ($a \ge 0, b > 0$).`,
      String.raw`**Sum warning**: **$\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$** for $a, b > 0$ (e.g., $\sqrt{9 + 16} = 5$, whereas $\sqrt{9} + \sqrt{16} = 7$).`,
      String.raw`**Combining like radicals**: add or subtract only terms sharing the same radicand: **$p\sqrt{m} + q\sqrt{m} = (p + q)\sqrt{m}$**.`,
    ],
    theorem: String.raw`**Radical Simplification & Rationalization Theorem**: every positive integer $N$ factors uniquely as $N = k^2 m$ ($m$ square-free) so $\sqrt{N} = k\sqrt{m}$, and for any $a, b \ge 0$ with $a \neq b$, $\frac{1}{\sqrt{a} + \sqrt{b}} = \frac{\sqrt{a} - \sqrt{b}}{a - b}$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Prove $\sqrt{ab} = \sqrt{a}\sqrt{b}$)**: set $x = \sqrt{a} \ge 0$ and $y = \sqrt{b} \ge 0$. Then $xy \ge 0$.`,
        formula: String.raw`(xy)^2 = x^2 y^2 = (\sqrt{a})^2 (\sqrt{b})^2 = a \cdot b \implies \sqrt{a \cdot b} = xy = \sqrt{a}\sqrt{b}`,
        reason: String.raw`Since $xy \ge 0$ and its square is $ab$, uniqueness of the principal square root forces $\sqrt{ab} = \sqrt{a}\sqrt{b}$.`,
      },
      {
        step: String.raw`**Step 2 (Extract the largest square factor)**: write $N = k^2 m$ where $k^2$ is the largest perfect square dividing $N$.`,
        formula: String.raw`\sqrt{N} = \sqrt{k^2 \cdot m} = \sqrt{k^2} \cdot \sqrt{m} = |k|\sqrt{m} = k\sqrt{m} \quad (k > 0)`,
        reason: String.raw`Every pair of identical prime factors leaves the radical, leaving only single primes inside $m$.`,
      },
      {
        step: String.raw`**Step 3 (Rationalize a single-term denominator)**: multiply top and bottom by $\sqrt{b}$ ($b > 0$).`,
        formula: String.raw`\frac{p}{\sqrt{b}} = \frac{p \cdot \sqrt{b}}{\sqrt{b} \cdot \sqrt{b}} = \frac{p\sqrt{b}}{b}`,
        reason: String.raw`Multiplying numerator and denominator by the same nonzero factor leaves the fraction unchanged.`,
      },
      {
        step: String.raw`**Step 4 (Rationalize a binomial denominator via conjugate)**: apply the [[mathematics/algebra/elementary/polynomials-and-identities|difference of squares]] $(u + v)(u - v) = u^2 - v^2$.`,
        formula: String.raw`\frac{1}{\sqrt{a} + \sqrt{b}} = \frac{\sqrt{a} - \sqrt{b}}{(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b})} = \frac{\sqrt{a} - \sqrt{b}}{(\sqrt{a})^2 - (\sqrt{b})^2} = \frac{\sqrt{a} - \sqrt{b}}{a - b}`,
        reason: String.raw`For $a \neq b$, the new denominator $a - b \neq 0$ is completely free of radicals.`,
      },
    ],
    keyProperties: [
      {
        title: 'The √(a²) = |a| trap',
        formula: String.raw`\sqrt{a^2} = |a| = \begin{cases} a, & a \ge 0 \\ -a, & a < 0 \end{cases}`,
        text: String.raw`For example, $\sqrt{(2 - \sqrt{5})^2} = |2 - \sqrt{5}| = \sqrt{5} - 2$ because $2 = \sqrt{4} < \sqrt{5}$.`,
      },
      {
        title: 'Moving a factor inside the radical',
        formula: String.raw`k\sqrt{m} = \sqrt{k^2 m} \quad (k \ge 0), \qquad k\sqrt{m} = -\sqrt{k^2 m} \quad (k < 0)`,
        text: String.raw`Ideal for comparing surds without a calculator: $3\sqrt{5} = \sqrt{45} < \sqrt{48} = 4\sqrt{3}$.`,
      },
      {
        title: 'Conjugate formula with minus sign',
        formula: String.raw`\frac{p}{\sqrt{a} - \sqrt{b}} = \frac{p(\sqrt{a} + \sqrt{b})}{a - b} \quad (a \neq b)`,
        text: String.raw`Flip the sign between the two terms in the denominator to trigger $(u - v)(u + v) = u^2 - v^2$.`,
      },
      {
        title: 'Telescoping radical sums',
        formula: String.raw`\frac{1}{\sqrt{n+1} + \sqrt{n}} = \sqrt{n+1} - \sqrt{n}`,
        text: String.raw`Since $(n+1) - n = 1$, sums like $\sum_{n=1}^{99}\frac{1}{\sqrt{n+1}+\sqrt{n}}$ collapse immediately to $\sqrt{100} - 1 = 9$.`,
      },
    ],
    examples: [
      String.raw`**Simplifying a radical expression**: $\sqrt{72} - \sqrt{18} + \sqrt{50} = \sqrt{36\cdot 2} - \sqrt{9\cdot 2} + \sqrt{25\cdot 2} = 6\sqrt{2} - 3\sqrt{2} + 5\sqrt{2} =$ **$8\sqrt{2}$**.`,
      String.raw`**Rationalizing $\frac{6}{\sqrt{5} - \sqrt{2}}$**: multiply numerator and denominator by the conjugate $\sqrt{5} + \sqrt{2}$: $\frac{6(\sqrt{5} + \sqrt{2})}{5 - 2} = \frac{6(\sqrt{5} + \sqrt{2})}{3} =$ **$2(\sqrt{5} + \sqrt{2})$**.`,
    ],
    exercises: [
      {
        question: String.raw`Simplify the expression $\sqrt{48} + 2\sqrt{27} - \sqrt{75}$.`,
        solution: String.raw`Extract square factors: $\sqrt{48} = 4\sqrt{3}$, $\sqrt{27} = 3\sqrt{3}$, $\sqrt{75} = 5\sqrt{3}$. Combining like terms gives $4\sqrt{3} + 6\sqrt{3} - 5\sqrt{3} =$ **$5\sqrt{3}$**.`,
      },
      {
        question: String.raw`Rationalize the denominator and simplify $\frac{4}{\sqrt{7} + \sqrt{3}} + \sqrt{3}$.`,
        solution: String.raw`Multiply the fraction by $\frac{\sqrt{7} - \sqrt{3}}{\sqrt{7} - \sqrt{3}}$: $\frac{4(\sqrt{7} - \sqrt{3})}{7 - 3} + \sqrt{3} = (\sqrt{7} - \sqrt{3}) + \sqrt{3} =$ **$\sqrt{7}$**.`,
      },
    ],
  },
  interactive: {
    type: 'radicals-lab',
    title: {
      bg: 'Лаборатория за квадратни корени: опростяване $\\sqrt{N} = k\\sqrt{m}$ и рационализиране',
      en: 'Square Roots Lab: Simplifying $\\sqrt{N} = k\\sqrt{m}$ & Conjugate Rationalization',
    },
    intro: {
      bg: String.raw`Превключвай между **опростяване на $\sqrt{N}$** (визуално изнасяне на най-големия точен квадрат $k^2$) и **рационализиране на $\frac{p}{\sqrt{a} \pm \sqrt{b}}$** стъпка по стъпка със спрегнатия множител.`,
      en: String.raw`Switch between **simplifying $\sqrt{N}$** (visually extracting the largest perfect square $k^2$) and **rationalizing $\frac{p}{\sqrt{a} \pm \sqrt{b}}$** step by step with its conjugate.`,
    },
  },
};
