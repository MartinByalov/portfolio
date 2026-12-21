// Lesson: Repeating Decimals and Exact Rational Conversions (BG + EN)
export default {
  meta: {
    id: 'repeating-decimals-and-rational-conversions',
    order: 2.5,
    year: 1685,
    yearLabel: { bg: '1685 г.', en: '1685' },
    figure: { bg: 'Джон Уолис', en: 'John Wallis' },
    timelineNote: {
      bg: 'Английският математик Джон Уолис изследва системно безкрайните периодични десетични дроби и доказва връзката им с обикновените дроби.',
      en: 'English mathematician John Wallis systematically analyzes repeating decimal expansions and their exact equivalence with fractions.',
    },
    historyImage: {
      wikiTitle: 'John_Wallis',
      caption: {
        bg: 'Джон Уолис (1616 - 1703), описал точно кога една обикновена дроб дава крайна и кога периодична десетична дроб.',
        en: 'John Wallis (1616 - 1703), who characterized terminating and repeating decimal expansions of rational numbers.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/rational/decimals-and-percentages',
      'mathematics/arithmetic/rational/decimal-operations-and-place-value-shifts',
    ],
    next: [
      'mathematics/arithmetic/real/irrational-numbers',
      'mathematics/algebra/elementary/sequences-and-progressions',
    ],
  },
  bg: {
    title: 'Периодични десетични дроби и превръщане в обикновени дроби',
    history: String.raw`Когато разделим **$1$ на $8$**, получаваме чистата крайна дроб **$0.125$**. Но когато разделим **$1$ на $3$**, калкулаторът показва $0.333333\dots$ без край, а **$1$ на $7$** дава повтарящия се шестцифрен цикъл $0.142857142857\dots$! През **$1685$ г.** английският математик **Джон Уолис** обяснява напълно това явление: всяка [[mathematics/arithmetic/rational/fractions|обикновена дроб]] или спира след краен брой знаци, или задължително започва да се **повтаря периодично**, и обратно, всяка периодична дроб може да се върне точно в обикновена дроб без никакво закръгляне.`,
    notation: [
      {
        symbol: String.raw`0.(3) = 0.\overline{3} = 0.333\dots`,
        meaning: String.raw`**Чисто периодична дроб**: цифрите в скоби (или под черта) образуват **периода**, който започва веднага след десетичната запетая и се повтаря до безкрай.`,
      },
      {
        symbol: String.raw`0.1(6) = 0.1\overline{6} = 0.1666\dots`,
        meaning: String.raw`**Смесено периодична дроб**: между запетаята и повтарящия се период ($6$) стои неповтаряща се част ($1$), наречена **предпериод**.`,
      },
      {
        symbol: String.raw`q = 2^a \cdot 5^b`,
        meaning: String.raw`**Критерий за крайна десетична дроб**: несъкратимата дроб $\frac{p}{q}$ е крайна точно когато знаменателят $q$ има само прости делители **$2$ и $5$**.`,
      },
      {
        symbol: String.raw`0.(9) = 1`,
        meaning: String.raw`**Равенство без пролука**: безкрайната дроб $0.999\dots$ не е „малко по-малка от $1$“, а е **точно равна** на $1$, защото $3 \cdot \frac{1}{3} = 3 \cdot 0.(3) = 0.(9) = 1$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За да превръщаме безпогрешно между обикновени и периодични десетични дроби, използваме четири основни правила:`,
    axiomsList: [
      String.raw`**Кога дробта е крайна**: съкрати $\frac{p}{q}$ до край и разложи знаменателя $q$ на прости множители. Ако се срещат **само $2$ и $5$**, десетичният запис е краен (например $\frac{3}{40} = \frac{3}{2^3 \cdot 5} = 0.075$).`,
      String.raw`**Кога дробта е периодична**: ако в несъкратимия знаменател $q$ има поне един друг прост делител ($3, 7, 11, \dots$), делението никога не спира и дава периодична дроб (чисто периодична при $\gcd(q, 10) = 1$ и смесено периодична, ако $q$ съдържа едновременно $2$ или $5$ и друг прост делител).`,
      String.raw`**Превръщане на чисто периодична дроб**: за период с $k$ цифри делим числото от периода на число от **$k$ деветки**: $0.(ab) = \frac{ab}{99}$.`,
      String.raw`**Превръщане на смесено периодична дроб**: в числителя изваждаме предпериода от цялата дробна част, а в знаменателя пишем толкова **деветки**, колкото са цифрите в периода, последвани от толкова **нули**, колкото са цифрите в предпериода.`,
    ],
    theorem: String.raw`**Теорема (Периодичност на рационалните числа и правило за превръщане)**: всяка обикновена дроб $\frac{p}{q}$ ($q \in \mathbb{N}$) има краен или безкраен периодичен десетичен запис с дължина на периода най-много $q - 1$. Обратно, всяка периодична дроб от вида $0.A(B)$ (с $m$ цифри в предпериода $A$ и $k$ цифри в периода $B$) е равна на рационалното число **$\frac{AB - A}{\underbrace{9\dots 9}_{k}\underbrace{0\dots 0}_{m}}$**.`,
    proof: [
      {
        step: String.raw`Извършваме деление с остатък на числителя $p$ на знаменателя $q$, като на всяка стъпка след запетаята сваляме по една нула.`,
        formula: String.raw`r_0 \in \{0, 1, \dots, q-1\}, \qquad 10 r_j = d_{j+1} \cdot q + r_{j+1}, \qquad 0 \le r_{j+1} \le q - 1`,
        reason: String.raw`Всяка следваща цифра $d_{j+1}$ и следващият остатък $r_{j+1}$ зависят единствено от текущия остатък $r_j$.`,
      },
      {
        step: String.raw`Ако на някоя стъпка получим остатък $r_j = 0$, делението завършва и дробта е крайна. Ако остатъкът никога не стане нула, всички остатъци попадат в множеството $\{1, 2, \dots, q - 1\}$ с точно $q - 1$ елемента.`,
        formula: String.raw`r_1, r_2, \dots, r_q \in \{1, 2, \dots, q - 1\} \implies \exists\, i < j \text{ с } r_i = r_j`,
        reason: String.raw`По [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|принципа на Дирихле]] след най-много $q$ стъпки някой остатък задължително се повтаря и цикълът на цифрите се затваря с период $j - i \le q - 1$.`,
      },
      {
        step: String.raw`За обратната посока означаваме смесено периодичната дроб с $x = 0.A(B)$, където $A$ има $m$ цифри, а периодът $B$ има $k$ цифри. Умножаваме последователно по $10^m$ и по $10^{m+k}$, за да подравним периодите след запетаята.`,
        formula: String.raw`10^m x = A.(B), \qquad 10^{m+k} x = AB.(B)`,
        reason: String.raw`След тези две умножения безкрайните „опашки“ $.(B)$ са напълно еднакви и стоят на точно същата позиция.`,
      },
      {
        step: String.raw`Изваждаме първото равенство от второто, при което безкрайните периоди се унищожават взаимно, и изразяваме $x$.`,
        formula: String.raw`(10^{m+k} - 10^m)x = AB - A \implies x = \frac{AB - A}{10^m(10^k - 1)} = \frac{AB - A}{\underbrace{9\dots 9}_{k}\underbrace{0\dots 0}_{m}}`,
        reason: String.raw`Тъй като $10^k - 1$ се записва с $k$ деветки, а умножението по $10^m$ дописва $m$ нули отзад, формулата е доказана за всяка периодична дроб.`,
      },
    ],
    keyProperties: [
      {
        title: 'Чисто периодични с деветки',
        formula: String.raw`0.(7) = \frac{7}{9}, \qquad 0.(27) = \frac{27}{99} = \frac{3}{11}`,
        text: String.raw`Броят на деветките в знаменателя винаги съвпада с броя на цифрите в периода, след което дробта се съкращава.`,
      },
      {
        title: 'Смесено периодични с деветки и нули',
        formula: String.raw`0.1(6) = \frac{16 - 1}{90} = \frac{15}{90} = \frac{1}{6}`,
        text: String.raw`Една цифра в периода дава една деветка, а една цифра в предпериода добавя една нула, затова знаменателят е $90$.`,
      },
      {
        title: 'Защо 0.(9) е точно 1',
        formula: String.raw`x = 0.(9) \implies 10x - x = 9 \implies 9x = 9 \implies x = 1`,
        text: String.raw`Между $0.(9)$ и $1$ няма никакво реално число, затова това са просто два различни записа на числото едно.`,
      },
      {
        title: 'Разлика с ирационалните числа',
        formula: String.raw`\sqrt{2} = 1.41421356\dots \quad (\text{без период})`,
        text: String.raw`Всяка периодична дроб е рационална, докато безкрайните непериодични дроби като $\sqrt{2}$ и $\pi$ са ирационални.`,
      },
    ],
    examples: [
      String.raw`**Чисто периодична дроб**: превърни $0.(36)$ в несъкратима обикновена дроб. Периодът има $2$ цифри, затова $0.(36) = \frac{36}{99}$. Делим числителя и знаменателя на $9$ и получаваме **$\frac{4}{11}$**.`,
      String.raw`**Смесено периодична дроб**: превърни $2.1(45)$ в обикновена дроб. Отделяме цялата част $2$, а за $0.1(45)$ имаме предпериод $1$ ($1$ цифра) и период $45$ ($2$ цифри): $0.1(45) = \frac{145 - 1}{990} = \frac{144}{990} = \frac{8}{55}$. Така $2.1(45) = 2\frac{8}{55} = \mathbf{\frac{118}{55}}$.`,
      String.raw`**Класификация без деление**: без да делиш, определи вида на $\frac{7}{20}$, $\frac{5}{11}$ и $\frac{5}{12}$. При $\frac{7}{20}$ знаменателят $20 = 2^2 \cdot 5$ съдържа само $2$ и $5$, затова дробта е **крайна** ($0.35$). При $\frac{5}{11}$ имаме $\gcd(11, 10) = 1$, затова е **чисто периодична** ($0.(45)$). При $\frac{5}{12}$ знаменателят $12 = 2^2 \cdot 3$ смесва $2$ и $3$, затова е **смесено периодична** ($0.41(6)$).`,
    ],
    exercises: [
      {
        question: String.raw`Превърни смесено периодичната дроб **$0.2(3)$** в несъкратима обикновена дроб и провери чрез деление.`,
        solution: String.raw`Означаваме $x = 0.2(3)$. Предпериодът е $2$ ($m = 1$ цифра), а периодът е $3$ ($k = 1$ цифра): $x = \frac{23 - 2}{90} = \frac{21}{90}$. Съкращаваме на $3$ и получаваме **$\frac{7}{30}$**. Проверка: $7 : 30 = 0.2333\dots = 0.2(3)$.`,
      },
      {
        question: String.raw`Колко е точната стойност на сбора **$0.(4) + 0.1(6)$** като несъкратима обикновена дроб?`,
        solution: String.raw`Превръщаме двете дроби поотделно: $0.(4) = \frac{4}{9}$ и $0.1(6) = \frac{16 - 1}{90} = \frac{15}{90} = \frac{1}{6}$. Привеждаме към общ знаменател $18$: $\frac{4}{9} + \frac{1}{6} = \frac{8}{18} + \frac{3}{18} = \mathbf{\frac{11}{18}} = 0.6(1)$.`,
      },
    ],
  },
  en: {
    title: 'Repeating Decimals and Exact Rational Conversions',
    history: String.raw`Dividing **$1$ by $8$** stops cleanly at **$0.125$**. Dividing **$1$ by $3$** runs forever as $0.333333\dots$, while **$1$ by $7$** locks into the six-digit loop $0.142857142857\dots$! In **$1685$**, English mathematician **John Wallis** explained the whole picture: every [[mathematics/arithmetic/rational/fractions|common fraction]] either terminates or eventually **repeats periodically**, and conversely every repeating decimal converts back into an exact fraction with zero rounding error.`,
    notation: [
      {
        symbol: String.raw`0.\overline{3} = 0.(3) = 0.333\dots`,
        meaning: String.raw`**Purely repeating decimal**: the digits under the bar (or in parentheses) form the **period**, starting right after the decimal point.`,
      },
      {
        symbol: String.raw`0.1\overline{6} = 0.1(6) = 0.1666\dots`,
        meaning: String.raw`**Mixed repeating decimal**: a non-repeating **pre-period** ($1$) sits between the decimal point and the repeating block ($6$).`,
      },
      {
        symbol: String.raw`q = 2^a \cdot 5^b`,
        meaning: String.raw`**Terminating criterion**: a reduced fraction $\frac{p}{q}$ terminates if and only if $q$ has only **$2$ and $5$** as prime factors.`,
      },
      {
        symbol: String.raw`0.\overline{9} = 1`,
        meaning: String.raw`**Exact equality**: $0.999\dots$ is not slightly below $1$, it is **strictly equal** to $1$, since $3 \cdot \frac{1}{3} = 3 \cdot 0.\overline{3} = 0.\overline{9} = 1$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four core rules govern the exact bridge between fractions and repeating decimals:`,
    axiomsList: [
      String.raw`**Terminating test**: reduce $\frac{p}{q}$ to lowest terms and factor $q$. If only primes **$2$ and $5$** appear, the decimal terminates (for example $\frac{3}{40} = \frac{3}{2^3 \cdot 5} = 0.075$).`,
      String.raw`**Repeating test**: if the reduced denominator $q$ contains any other prime ($3, 7, 11, \dots$), long division repeats forever (purely repeating if $\gcd(q, 10) = 1$, mixed repeating if $q$ mixes $2$ or $5$ with another prime).`,
      String.raw`**Pure repeating to fraction**: for a $k$-digit period, place the repeating block over **$k$ nines**: $0.\overline{ab} = \frac{ab}{99}$.`,
      String.raw`**Mixed repeating to fraction**: subtract the pre-period from the combined pre-period-and-period digits, and divide by **$k$ nines followed by $m$ zeros**.`,
    ],
    theorem: String.raw`**Theorem (Periodicity of Rationals and Conversion Formula)**: every fraction $\frac{p}{q}$ ($q \in \mathbb{N}$) has a terminating or repeating decimal with period length at most $q - 1$. Conversely, every repeating decimal $0.A\overline{B}$ ($m$ pre-period digits $A$, $k$ period digits $B$) equals **$\frac{AB - A}{\underbrace{9\dots 9}_{k}\underbrace{0\dots 0}_{m}}$**.`,
    proof: [
      {
        step: String.raw`Perform long division of $p$ by $q$, bringing down a zero at each decimal place.`,
        formula: String.raw`r_0 \in \{0, 1, \dots, q-1\}, \qquad 10 r_j = d_{j+1} \cdot q + r_{j+1}, \qquad 0 \le r_{j+1} \le q - 1`,
        reason: String.raw`Each next digit $d_{j+1}$ and remainder $r_{j+1}$ is completely determined by the current remainder $r_j$.`,
      },
      {
        step: String.raw`If some remainder reaches $r_j = 0$, the decimal terminates. Otherwise every remainder stays inside $\{1, 2, \dots, q - 1\}$, which has only $q - 1$ values.`,
        formula: String.raw`r_1, r_2, \dots, r_q \in \{1, 2, \dots, q - 1\} \implies \exists\, i < j \text{ with } r_i = r_j`,
        reason: String.raw`By the [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|Pigeonhole Principle]], a remainder must repeat within at most $q$ steps, locking the digits into a cycle of length $j - i \le q - 1$.`,
      },
      {
        step: String.raw`Conversely, let $x = 0.A\overline{B}$ have $m$ pre-period digits and $k$ repeating digits. Multiply by $10^m$ and by $10^{m+k}$ to align the infinite tails.`,
        formula: String.raw`10^m x = A.\overline{B}, \qquad 10^{m+k} x = AB.\overline{B}`,
        reason: String.raw`Both numbers now share the exact same infinite repeating tail $.\overline{B}$ after the decimal point.`,
      },
      {
        step: String.raw`Subtract the first equation from the second to cancel the repeating tail completely and solve for $x$.`,
        formula: String.raw`(10^{m+k} - 10^m)x = AB - A \implies x = \frac{AB - A}{10^m(10^k - 1)} = \frac{AB - A}{\underbrace{9\dots 9}_{k}\underbrace{0\dots 0}_{m}}`,
        reason: String.raw`Because $10^k - 1$ consists of $k$ nines and multiplying by $10^m$ appends $m$ zeros, the formula holds for every repeating decimal.`,
      },
    ],
    keyProperties: [
      {
        title: 'Pure repeating over nines',
        formula: String.raw`0.\overline{7} = \frac{7}{9}, \qquad 0.\overline{27} = \frac{27}{99} = \frac{3}{11}`,
        text: String.raw`The number of nines in the denominator always matches the period length, after which you reduce the fraction.`,
      },
      {
        title: 'Mixed repeating with nines and zeros',
        formula: String.raw`0.1\overline{6} = \frac{16 - 1}{90} = \frac{15}{90} = \frac{1}{6}`,
        text: String.raw`One repeating digit gives one nine and one pre-period digit appends one zero, producing denominator $90$.`,
      },
      {
        title: 'Why 0.999... equals 1',
        formula: String.raw`x = 0.\overline{9} \implies 10x - x = 9 \implies 9x = 9 \implies x = 1`,
        text: String.raw`There is no real number between $0.\overline{9}$ and $1$, so they are two decimal representations of the exact same number.`,
      },
      {
        title: 'Contrast with irrational numbers',
        formula: String.raw`\sqrt{2} = 1.41421356\dots \quad (\text{non-repeating})`,
        text: String.raw`Every repeating decimal is rational, whereas infinite non-repeating decimals such as $\sqrt{2}$ and $\pi$ are irrational.`,
      },
    ],
    examples: [
      String.raw`**Pure repeating**: convert $0.\overline{36}$ to a reduced fraction. Since the period has $2$ digits, $0.\overline{36} = \frac{36}{99} = \mathbf{\frac{4}{11}}$.`,
      String.raw`**Mixed repeating**: convert $2.1\overline{45}$ to a fraction. Keep the integer part $2$, and for $0.1\overline{45}$ use $1$ pre-period digit and $2$ period digits: $0.1\overline{45} = \frac{145 - 1}{990} = \frac{144}{990} = \frac{8}{55}$, giving $2\frac{8}{55} = \mathbf{\frac{118}{55}}$.`,
      String.raw`**Classify without dividing**: inspect $\frac{7}{20}$, $\frac{5}{11}$, and $\frac{5}{12}$. Since $20 = 2^2 \cdot 5$, $\frac{7}{20}$ **terminates** ($0.35$). Since $\gcd(11, 10) = 1$, $\frac{5}{11}$ is **purely repeating** ($0.\overline{45}$). Since $12 = 2^2 \cdot 3$ mixes $2$ and $3$, $\frac{5}{12}$ is **mixed repeating** ($0.41\overline{6}$).`,
    ],
    exercises: [
      {
        question: String.raw`Convert **$0.2\overline{3}$** to a reduced fraction and verify by long division.`,
        solution: String.raw`With pre-period $2$ ($m = 1$) and period $3$ ($k = 1$), $x = \frac{23 - 2}{90} = \frac{21}{90} = \mathbf{\frac{7}{30}}$. Check: $7 \div 30 = 0.2333\dots = 0.2\overline{3}$.`,
      },
      {
        question: String.raw`Compute the exact reduced fraction for **$0.\overline{4} + 0.1\overline{6}$**.`,
        solution: String.raw`Convert each term: $0.\overline{4} = \frac{4}{9}$ and $0.1\overline{6} = \frac{16 - 1}{90} = \frac{1}{6}$. Using LCD $18$: $\frac{8}{18} + \frac{3}{18} = \mathbf{\frac{11}{18}} = 0.6\overline{1}$.`,
      },
    ],
  },
  interactive: {
    type: 'repeating-decimals-lab',
    title: {
      bg: 'Лаборатория за периодични дроби и деление с остатък',
      en: 'Repeating Decimals & Remainder Cycle Lab',
    },
    intro: {
      bg: String.raw`Избери обикновена дроб $\frac{p}{q}$, за да проследиш цикъла от остатъци, вида на десетичния запис (крайна, чисто или смесено периодична) и обратната формула с деветки и нули.`,
      en: String.raw`Pick any fraction $\frac{p}{q}$ to trace its long-division remainder cycle, decimal type (terminating, pure, or mixed repeating), and exact nines-and-zeros conversion.`,
    },
  },
};
