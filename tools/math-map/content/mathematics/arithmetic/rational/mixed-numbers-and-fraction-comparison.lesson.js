// Lesson: Mixed Numbers, Comparing & Ordering Fractions — BG + EN
export default {
  meta: {
    id: 'mixed-numbers-and-fraction-comparison',
    order: 1.5,
    year: 1202,
    yearLabel: { bg: '1202 г.', en: '1202' },
    figure: { bg: 'Леонардо Фибоначи', en: 'Leonardo Fibonacci' },
    timelineNote: {
      bg: 'В „Книга за абака“ (1202) Фибоначи систематизира дробната черта, смесените числа и методите за сравняване на дроби в Европа.',
      en: 'In Liber Abaci (1202), Fibonacci popularizes the horizontal fraction bar, mixed numbers, and systematic fraction comparison across Europe.',
    },
    historyImage: {
      wikiTitle: 'Fibonacci',
      caption: {
        bg: 'Леонардо Фибоначи (ок. 1170 - 1250), автор на „Книга за абака“ (1202 г.).',
        en: 'Leonardo Fibonacci (c. 1170 - 1250), author of Liber Abaci (1202).',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/rational/fractions',
      'mathematics/arithmetic/natural/division-with-remainder',
      'mathematics/arithmetic/integers/euclidean-algorithm',
    ],
    next: [
      'mathematics/arithmetic/rational/decimals-and-percentages',
      'mathematics/arithmetic/rational/ratios-and-proportions',
    ],
  },
  bg: {
    title: 'Смесени числа, сравняване и подреждане на дроби',
    history: String.raw`Кое е по-голямо: $\frac{5}{7}$ или $\frac{7}{10}$? И колко цели торти и парчета представлява неправилната дроб $\frac{17}{4}$? В ежедневието постоянно сравняваме дялове и превръщаме големи дроби в по-разбираемия вид на **смесено число** като $4\frac{1}{4}$. През **$1202$ г.** италианският математик **Леонардо Фибоначи** въвежда в Европа хоризонталната дробна черта и стройните правила за смесени числа и сравняване на [[mathematics/arithmetic/rational/fractions|дроби]] в своята „Книга за абака“. Тези три прости стратегии (общ знаменател, общ числител и умножение на кръст) подреждат безгрешно всякакви рационални числа върху числовата ос.`,
    notation: [
      {
        symbol: String.raw`q\frac{r}{b} = q + \frac{r}{b}`,
        meaning: String.raw`**Смесено число**: сбор от цяла част $q \in \mathbb{N}$ и правилна дроб $\frac{r}{b}$ ($0 < r < b$). Внимание: между $q$ и $\frac{r}{b}$ стои скрит знак $+$, а не умножение.`,
      },
      {
        symbol: String.raw`\frac{a}{b} < 1 \iff a < b`,
        meaning: String.raw`**Правилна дроб**: числителят е по-малък от знаменателя ($0 < a < b$). При $a \ge b$ дробта е **неправилна** ($\ge 1$).`,
      },
      {
        symbol: String.raw`\operatorname{lcm}(b, d)`,
        meaning: String.raw`**Най-малък общ знаменател (НОЗ)**: най-малкото общо кратно на знаменателите $b$ и $d$, равно на $\frac{b \cdot d}{\gcd(b, d)}$.`,
      },
      {
        symbol: String.raw`\frac{a + c}{b + d}`,
        meaning: String.raw`**Медианта** на две положителни дроби $\frac{a}{b}$ и $\frac{c}{d}$: винаги лежи строго между тях, когато $\frac{a}{b} < \frac{c}{d}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Смесените числа и сравняването на дроби стъпват на [[mathematics/arithmetic/natural/division-with-remainder|делението с остатък]] и основното свойство на [[mathematics/arithmetic/rational/fractions|дробите]]:`,
    axiomsList: [
      String.raw`**От неправилна дроб към смесено число**: делим $a$ на $b$ с остатък ($a = b q + r$, $0 \le r < b$) и записваме **$\frac{a}{b} = q\frac{r}{b}$**.`,
      String.raw`**От смесено число към неправилна дроб**: умножаваме цялата част по знаменателя и прибавяме числителя: **$q\frac{r}{b} = \frac{q \cdot b + r}{b}$**.`,
      String.raw`**Еднакви знаменатели**: при $b > 0$ по-голяма е дробта с **по-голям числител**: $\frac{a}{b} < \frac{c}{b} \iff a < c$.`,
      String.raw`**Еднакви числители**: при положителни $a, b, d$ по-голяма е дробта с **по-малък знаменател** (защото цялото е рязано на по-едри парчета): $\frac{a}{b} > \frac{a}{d} \iff b < d$.`,
    ],
    theorem: String.raw`**Теорема за сравняване на дроби (правило на кръст) и медианта**: за всеки положителни цели числа $a, b, c, d$ важи $\frac{a}{b} < \frac{c}{d} \iff a \cdot d < b \cdot c$. Освен това, ако $\frac{a}{b} < \frac{c}{d}$, то тяхната медианта лежи строго между тях: $\frac{a}{b} < \frac{a + c}{b + d} < \frac{c}{d}$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Привеждане към общ знаменател $bd$)**: разширяваме първата дроб с $d > 0$, а втората с $b > 0$.`,
        formula: String.raw`\frac{a}{b} = \frac{a \cdot d}{b \cdot d}, \qquad \frac{c}{d} = \frac{b \cdot c}{b \cdot d}`,
        reason: String.raw`Умножаването на числителя и знаменателя по едно и също положително число не променя стойността на дробта.`,
      },
      {
        step: String.raw`**Стъпка 2 (Сравняване на числителите)**: тъй като $b \cdot d > 0$, сравняваме направо числителите.`,
        formula: String.raw`\frac{a}{b} < \frac{c}{d} \iff \frac{ad}{bd} < \frac{bc}{bd} \iff ad < bc`,
        reason: String.raw`Това е правилото за умножение на кръст, което превръща сравняването на дроби в сравняване на две цели числа.`,
      },
      {
        step: String.raw`**Стъпка 3 (Доказателство за лявата страна на медиантата)**: при $ad < bc$ прибавяме $ab$ към двете страни.`,
        formula: String.raw`ab + ad < ab + bc \implies a(b + d) < b(a + c) \implies \frac{a}{b} < \frac{a + c}{b + d}`,
        reason: String.raw`Приложихме правилото на кръст обратно, понеже $b > 0$ и $b + d > 0$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Доказателство за дясната страна на медиантата)**: при $ad < bc$ прибавяме $cd$ към двете страни.`,
        formula: String.raw`ad + cd < bc + cd \implies (a + c) d < c(b + d) \implies \frac{a + c}{b + d} < \frac{c}{d}`,
        reason: String.raw`Така между всеки две различни дроби винаги можем да вмъкнем нова дроб (медиантата), което показва гъстотата на рационалните числа.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сравняване чрез еталон 1/2 или 1',
        formula: String.raw`\frac{3}{7} < \frac{1}{2} < \frac{5}{9} \implies \frac{3}{7} < \frac{5}{9}`,
        text: String.raw`Преди да търсиш общ знаменател, провери дали едната дроб е под $\frac{1}{2}$ (или $1$), а другата над него: сравнението става мигновено наум.`,
      },
      {
        title: 'Сравняване чрез допълнение до 1',
        formula: String.raw`\frac{8}{9} = 1 - \frac{1}{9}, \quad \frac{11}{12} = 1 - \frac{1}{12} \implies \frac{8}{9} < \frac{11}{12}`,
        text: String.raw`Когато на две дроби им липсва по едно парче до $1$, по-голяма е тази, на която липсва по-малкото парче ($\frac{1}{12} < \frac{1}{9}$).`,
      },
      {
        title: 'Събиране и изваждане на смесени числа',
        formula: String.raw`2\frac{3}{4} + 1\frac{2}{4} = 3\frac{5}{4} = 4\frac{1}{4}`,
        text: String.raw`Събираме отделно целите части и отделно дробните части, а ако дробната част стане неправилна, прехвърляме цяло напред.`,
      },
      {
        title: 'Умножение и деление на смесени числа',
        formula: String.raw`1\frac{1}{2} \cdot 2\frac{1}{3} = \frac{3}{2} \cdot \frac{7}{3} = \frac{7}{2} = 3\frac{1}{2}`,
        text: String.raw`При умножение и деление винаги първо превръщаме смесените числа в неправилни дроби, за да избегнем загубата на кръстосаните произведения.`,
      },
    ],
    examples: [
      String.raw`**Подреждане на $\frac{5}{7}$, $\frac{7}{10}$ и $\frac{3}{4}$**: сравняваме $\frac{5}{7}$ и $\frac{7}{10}$ на кръст: $5 \cdot 10 = 50 > 7 \cdot 7 = 49$, затова $\frac{5}{7} > \frac{7}{10}$. Сравняваме $\frac{5}{7}$ и $\frac{3}{4}$: $5 \cdot 4 = 20 < 7 \cdot 3 = 21$, затова $\frac{5}{7} < \frac{3}{4}$. Редът е **$\frac{7}{10} < \frac{5}{7} < \frac{3}{4}$**.`,
      String.raw`**Превръщане на $\frac{23}{6}$ в смесено число**: делим $23$ на $6$: $23 = 3 \cdot 6 + 5$, следователно **$\frac{23}{6} = 3\frac{5}{6}$** (точно на $\frac{1}{6}$ преди $4$).`,
    ],
    exercises: [
      {
        question: String.raw`Превърни $\frac{29}{6}$ в смесено число и сравни $\frac{29}{6}$ с $4\frac{4}{5}$.`,
        solution: String.raw`Имаме $29 = 4 \cdot 6 + 5$, затова $\frac{29}{6} = 4\frac{5}{6}$. Целите части са равни ($4 = 4$), а дробните части сравняваме на кръст: $5 \cdot 5 = 25 > 6 \cdot 4 = 24$, затова $\frac{5}{6} > \frac{4}{5}$ и **$\frac{29}{6} > 4\frac{4}{5}$**.`,
      },
      {
        question: String.raw`Намери дроб, която лежи строго между $\frac{3}{5}$ и $\frac{2}{3}$, използвайки медиантата.`,
        solution: String.raw`Проверяваме $\frac{3}{5} < \frac{2}{3}$ ($3 \cdot 3 = 9 < 10 = 5 \cdot 2$). Медиантата е $\frac{3 + 2}{5 + 3} = \mathbf{\frac{5}{8}}$. Проверка: $\frac{3}{5} = 0.60 < \frac{5}{8} = 0.625 < \frac{2}{3} \approx 0.667$.`,
      },
    ],
  },
  en: {
    title: 'Mixed Numbers, Comparing & Ordering Fractions',
    history: String.raw`Which is larger: $\frac{5}{7}$ or $\frac{7}{10}$? And how many whole cakes and leftover slices does the improper fraction $\frac{17}{4}$ represent? Everyday measurement constantly asks us to compare shares and rewrite top-heavy fractions as readable **mixed numbers** like $4\frac{1}{4}$. In **$1202$**, Italian mathematician **Leonardo Fibonacci** popularized the horizontal fraction bar, mixed numbers, and systematic rules for comparing [[mathematics/arithmetic/rational/fractions|fractions]] across Europe in “Liber Abaci”. Three clean strategies (common denominator, common numerator, and cross-multiplication) order any rational numbers along the number line.`,
    notation: [
      {
        symbol: String.raw`q\frac{r}{b} = q + \frac{r}{b}`,
        meaning: String.raw`**Mixed number**: the sum of a whole part $q \in \mathbb{N}$ and a proper fraction $\frac{r}{b}$ ($0 < r < b$). Note the hidden $+$ sign, not multiplication.`,
      },
      {
        symbol: String.raw`\frac{a}{b} < 1 \iff a < b`,
        meaning: String.raw`**Proper fraction**: numerator smaller than denominator ($0 < a < b$). When $a \ge b$, the fraction is **improper** ($\ge 1$).`,
      },
      {
        symbol: String.raw`\operatorname{lcm}(b, d)`,
        meaning: String.raw`**Least common denominator (LCD)**: the least common multiple of $b$ and $d$, equal to $\frac{b \cdot d}{\gcd(b, d)}$.`,
      },
      {
        symbol: String.raw`\frac{a + c}{b + d}`,
        meaning: String.raw`**Mediant** of two positive fractions $\frac{a}{b}$ and $\frac{c}{d}$: always lies strictly between them whenever $\frac{a}{b} < \frac{c}{d}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Mixed numbers and fraction ordering rely on [[mathematics/arithmetic/natural/division-with-remainder|division with remainder]] and equivalent [[mathematics/arithmetic/rational/fractions|fractions]]:`,
    axiomsList: [
      String.raw`**Improper fraction to mixed number**: divide $a$ by $b$ ($a = b q + r$, $0 \le r < b$) and write **$\frac{a}{b} = q\frac{r}{b}$**.`,
      String.raw`**Mixed number to improper fraction**: multiply the whole part by the denominator and add the numerator: **$q\frac{r}{b} = \frac{q \cdot b + r}{b}$**.`,
      String.raw`**Same denominators**: for $b > 0$, the larger numerator wins: $\frac{a}{b} < \frac{c}{b} \iff a < c$.`,
      String.raw`**Same numerators**: for positive $a, b, d$, the smaller denominator wins (fewer cuts mean larger pieces): $\frac{a}{b} > \frac{a}{d} \iff b < d$.`,
    ],
    theorem: String.raw`**Cross-Multiplication & Mediant Theorem**: for all positive integers $a, b, c, d$, we have $\frac{a}{b} < \frac{c}{d} \iff a \cdot d < b \cdot c$. Moreover, whenever $\frac{a}{b} < \frac{c}{d}$, their mediant lies strictly between them: $\frac{a}{b} < \frac{a + c}{b + d} < \frac{c}{d}$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Scale to common denominator $bd$)**: multiply top and bottom of the first fraction by $d > 0$ and the second by $b > 0$.`,
        formula: String.raw`\frac{a}{b} = \frac{a \cdot d}{b \cdot d}, \qquad \frac{c}{d} = \frac{b \cdot c}{b \cdot d}`,
        reason: String.raw`Scaling numerator and denominator by the same positive factor preserves a fraction’s value.`,
      },
      {
        step: String.raw`**Step 2 (Compare numerators)**: since $b \cdot d > 0$, compare the numerators directly.`,
        formula: String.raw`\frac{a}{b} < \frac{c}{d} \iff \frac{ad}{bd} < \frac{bc}{bd} \iff ad < bc`,
        reason: String.raw`Cross-multiplication turns any fraction comparison into an integer comparison.`,
      },
      {
        step: String.raw`**Step 3 (Left inequality for the mediant)**: add $ab$ to both sides of $ad < bc$.`,
        formula: String.raw`ab + ad < ab + bc \implies a(b + d) < b(a + c) \implies \frac{a}{b} < \frac{a + c}{b + d}`,
        reason: String.raw`Applying cross-multiplication in reverse is valid because $b > 0$ and $b + d > 0$.`,
      },
      {
        step: String.raw`**Step 4 (Right inequality for the mediant)**: add $cd$ to both sides of $ad < bc$.`,
        formula: String.raw`ad + cd < bc + cd \implies (a + c) d < c(b + d) \implies \frac{a + c}{b + d} < \frac{c}{d}`,
        reason: String.raw`Thus between any two distinct fractions we can always construct a new fraction, demonstrating the density of rationals.`,
      },
    ],
    keyProperties: [
      {
        title: 'Benchmarking against 1/2 or 1',
        formula: String.raw`\frac{3}{7} < \frac{1}{2} < \frac{5}{9} \implies \frac{3}{7} < \frac{5}{9}`,
        text: String.raw`Before computing common denominators, check whether one fraction lies below $\frac{1}{2}$ (or $1$) and the other above it for an instant mental comparison.`,
      },
      {
        title: 'Comparing complements to 1',
        formula: String.raw`\frac{8}{9} = 1 - \frac{1}{9}, \quad \frac{11}{12} = 1 - \frac{1}{12} \implies \frac{8}{9} < \frac{11}{12}`,
        text: String.raw`When both fractions are one slice shy of $1$, the one missing the smaller slice ($\frac{1}{12} < \frac{1}{9}$) is larger.`,
      },
      {
        title: 'Adding mixed numbers',
        formula: String.raw`2\frac{3}{4} + 1\frac{2}{4} = 3\frac{5}{4} = 4\frac{1}{4}`,
        text: String.raw`Add whole parts and fractional parts separately, carrying any improper remainder into the whole part.`,
      },
      {
        title: 'Multiplying and dividing mixed numbers',
        formula: String.raw`1\frac{1}{2} \cdot 2\frac{1}{3} = \frac{3}{2} \cdot \frac{7}{3} = \frac{7}{2} = 3\frac{1}{2}`,
        text: String.raw`Always convert mixed numbers to improper fractions before multiplying or dividing so cross-terms are never missed.`,
      },
    ],
    examples: [
      String.raw`**Ordering $\frac{5}{7}$, $\frac{7}{10}$, and $\frac{3}{4}$**: cross-multiply $\frac{5}{7}$ vs $\frac{7}{10}$: $50 > 49 \implies \frac{5}{7} > \frac{7}{10}$. Cross-multiply $\frac{5}{7}$ vs $\frac{3}{4}$: $20 < 21 \implies \frac{5}{7} < \frac{3}{4}$. Order: **$\frac{7}{10} < \frac{5}{7} < \frac{3}{4}$**.`,
      String.raw`**Rewriting $\frac{23}{6}$ as a mixed number**: divide $23$ by $6$: $23 = 3 \cdot 6 + 5$, giving **$\frac{23}{6} = 3\frac{5}{6}$** (just $\frac{1}{6}$ below $4$).`,
    ],
    exercises: [
      {
        question: String.raw`Convert $\frac{29}{6}$ to a mixed number and compare it with $4\frac{4}{5}$.`,
        solution: String.raw`Since $29 = 4 \cdot 6 + 5$, we get $\frac{29}{6} = 4\frac{5}{6}$. Whole parts match ($4 = 4$), and cross-multiplying the fractional parts gives $5 \cdot 5 = 25 > 6 \cdot 4 = 24$, so **$\frac{29}{6} > 4\frac{4}{5}$**.`,
      },
      {
        question: String.raw`Use the mediant to find a fraction strictly between $\frac{3}{5}$ and $\frac{2}{3}$.`,
        solution: String.raw`Verify $\frac{3}{5} < \frac{2}{3}$ ($9 < 10$). The mediant is $\frac{3 + 2}{5 + 3} = \mathbf{\frac{5}{8}}$. Check: $0.60 < 0.625 < 0.667$.`,
      },
    ],
  },
  interactive: {
    type: 'fraction-compare-lab',
    title: {
      bg: 'Лаборатория за сравняване на дроби, смесени числа и медианта',
      en: 'Fraction Comparison, Mixed Numbers & Mediant Lab',
    },
    intro: {
      bg: String.raw`Настрой двете дроби $\frac{a}{b}$ и $\frac{c}{d}$, за да ги видиш като ленти и смесени числа, да сравниш кръстосаните произведения $a d$ и $b c$, общия знаменател и медиантата им върху числовата ос.`,
      en: String.raw`Adjust two fractions $\frac{a}{b}$ and $\frac{c}{d}$ to compare their fraction bars, mixed-number forms, cross-products $ad$ vs $bc$, least common denominator, and mediant on the number line.`,
    },
  },
};
