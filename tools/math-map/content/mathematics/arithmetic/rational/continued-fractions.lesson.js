// Lesson: Continued Fractions & Best Rational Approximations (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'continued-fractions',
    order: 5,
    year: 1737,
    yearLabel: { bg: '1737 г.', en: '1737' },
    figure: { bg: 'Леонард Ойлер', en: 'Leonhard Euler' },
    timelineNote: {
      bg: 'Леонард Ойлер публикува първата систематична теория на верижните дроби и доказва ирационалността на числото e чрез безкрайното му разложение.',
      en: 'Leonhard Euler publishes the first systematic theory of continued fractions and proves the irrationality of e via its infinite expansion.',
    },
    historyImage: {
      wikiTitle: 'Leonhard_Euler',
      caption: {
        bg: 'Леонард Ойлер (1707 - 1783), автор на основополагащия труд De fractionibus continuis (1737)',
        en: 'Leonhard Euler (1707 - 1783), author of the foundational treatise De fractionibus continuis (1737)',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/rational/fractions',
      'mathematics/arithmetic/integers/euclidean-algorithm',
      'mathematics/arithmetic/real/irrational-numbers',
    ],
    next: [
      'mathematics/arithmetic/real/irrational-numbers',
      'mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions',
    ],
  },
  bg: {
    title: 'Верижни дроби и най-добри рационални приближения',
    history: String.raw`Как древните астрономи са открили, че **$\frac{22}{7}$** и удивително точното **$\frac{355}{113}$** приближават $\pi$ с грешка под една тримилионна, а календарната година се описва с високосни цикли? Тайната се крие във **верижните дроби**: вложени [[mathematics/arithmetic/rational/fractions|дроби]] от вида $a_0 + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \dots}}$. За разлика от десетичния запис, който зависи от основата $10$, верижната дроб е **напълно естествен портрет на самото число**, построен директно от [[mathematics/arithmetic/integers/euclidean-algorithm|алгоритъма на Евклид]]. През **$1737$ г.** **Леонард Ойлер** публикува първата системна теория на верижните дроби и с тяхна помощ доказва, че числото $e$ е ирационално, защото неговата верижна дроб никога не свършва.`,
    notation: [
      {
        symbol: String.raw`[a_0, a_1, a_2, \dots, a_n]`,
        meaning: String.raw`**Крайна проста верижна дроб**: кратък запис за $a_0 + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \ddots + \cfrac{1}{a_n}}}$, където $a_0 \in \mathbb{Z}$ и $a_1, \dots, a_n \in \mathbb{N}$ са **непълните частни**.`,
      },
      {
        symbol: String.raw`\frac{p_k}{q_k} = [a_0, a_1, \dots, a_k]`,
        meaning: String.raw`**$k$-та подходяща дроб (конвергента)**: обикновената дроб, получена като прекъснем верижната дроб на $k$-тото стъпало.`,
      },
      {
        symbol: String.raw`p_k = a_k p_{k-1} + p_{k-2},\quad q_k = a_k q_{k-1} + q_{k-2}`,
        meaning: String.raw`**Рекурентни формули на Ойлер**: позволяват да пресмятаме числителите $p_k$ и знаменателите $q_k$ стъпка по стъпка отпред назад, с начални условия $p_{-1} = 1, p_{-2} = 0$ и $q_{-1} = 0, q_{-2} = 1$.`,
      },
      {
        symbol: String.raw`p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}`,
        meaning: String.raw`**Тъждество на детерминантата**: показва, че всяка подходяща дроб $\frac{p_k}{q_k}$ е **несъкратима** ($\gcd(p_k, q_k) = 1$) и че съседните приближения ограждат числото ту отдолу, ту отгоре.`,
      },
      {
        symbol: String.raw`\varphi = [1, 1, 1, 1, \dots]`,
        meaning: String.raw`**Златното сечение $\varphi = \frac{1 + \sqrt{5}}{2}$**: най-бавно приближаваното ирационално число, чиито подходящи дроби са отношенията на съседни числа на Фибоначи $F_{k+1} / F_k$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всяко реално число $x$ се превръща във верижна дроб чрез съвсем проста повтаряща се процедура: отделяш цялата част, обръщаш остатъка и повтаряш:`,
    axiomsList: [
      String.raw`**Алгоритъм за разлагане**: полагаме $x_0 = x$ и на всяка стъпка вземаме цялата част $a_k = \lfloor x_k \rfloor$. Ако дробната част $x_k - a_k = 0$, процесът спира. Иначе полагаме **$x_{k+1} = \frac{1}{x_k - a_k}$** и продължаваме.`,
      String.raw`**Връзка с алгоритъма на Евклид**: когато $x = \frac{m}{n}$ е рационално число, непълните частни $a_0, a_1, \dots, a_k$ са **точно частните от [[mathematics/arithmetic/integers/euclidean-algorithm|алгоритъма на Евклид]]** при намирането на $\gcd(m, n)$.`,
      String.raw`**Критерий за рационалност**: едно реално число е **рационално** точно когато неговата проста верижна дроб е **крайна**, и е [[mathematics/arithmetic/real/irrational-numbers|ирационално]] точно когато верижната дроб е **безкрайна**.`,
      String.raw`**Периодичност (Теорема на Лагранж)**: безкрайната верижна дроб на едно число е периодична (повтаря един и същи блок от числа) точно когато то е квадратична ирационалност, като $\sqrt{2} = [1, 2, 2, 2, \dots]$ или $\varphi = [1, 1, 1, \dots]$.`,
    ],
    theorem: String.raw`**Основна теорема за подходящите дроби**: за всяка верижна дроб $[a_0, a_1, a_2, \dots]$ числителите $p_k$ и знаменателите $q_k$ удовлетворяват рекурентните зависимости **$p_k = a_k p_{k-1} + p_{k-2}$** и **$q_k = a_k q_{k-1} + q_{k-2}$**, както и тъждеството **$p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$**. Всяка подходяща дроб е несъкратима и приближава числото $x$ с грешка **$\left|x - \frac{p_k}{q_k}\right| < \frac{1}{q_k q_{k+1}} < \frac{1}{q_k^2}$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (База на индукцията при $k = 0$ и $k = 1$)**: проверяваме началните подходящи дроби с $p_{-2} = 0, p_{-1} = 1, q_{-2} = 1, q_{-1} = 0$.`,
        formula: String.raw`\frac{p_0}{q_0} = \frac{a_0}{1},\qquad \frac{p_1}{q_1} = a_0 + \frac{1}{a_1} = \frac{a_1 a_0 + 1}{a_1} = \frac{a_1 p_0 + p_{-1}}{a_1 q_0 + q_{-1}}`,
        reason: String.raw`Формулата съвпада точно за $k = 0$ и $k = 1$, като за $k = 0$ детерминантата е $p_0 q_{-1} - p_{-1} q_0 = a_0 \cdot 0 - 1 \cdot 1 = -1 = (-1)^{-1}$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Индукционна стъпка за $p_k$ и $q_k$)**: в дробта $[a_0, \dots, a_{k-1}, a_k]$ последното число $a_{k-1}$ е заменено с $a_{k-1} + \frac{1}{a_k}$.`,
        formula: String.raw`\frac{p_k}{q_k} = \frac{\left(a_{k-1} + \frac{1}{a_k}\right) p_{k-2} + p_{k-3}}{\left(a_{k-1} + \frac{1}{a_k}\right) q_{k-2} + q_{k-3}} = \frac{a_k p_{k-1} + p_{k-2}}{a_k q_{k-1} + q_{k-2}}`,
        reason: String.raw`По [[mathematics/discrete/logic-and-sets/mathematical-induction|математическа индукция]] умножаваме числителя и знаменателя по $a_k$ и заместваме $a_{k-1} p_{k-2} + p_{k-3} = p_{k-1}$, с което доказваме рекурентните формули.`,
      },
      {
        step: String.raw`**Стъпка 3 (Доказателство на тъждеството на детерминантата)**: заместваме $p_k$ и $q_k$ в израза $D_k = p_k q_{k-1} - p_{k-1} q_k$.`,
        formula: String.raw`D_k = (a_k p_{k-1} + p_{k-2}) q_{k-1} - p_{k-1}(a_k q_{k-1} + q_{k-2}) = -(p_{k-1} q_{k-2} - p_{k-2} q_{k-1}) = -D_{k-1}`,
        reason: String.raw`На всяка стъпка $D_k$ просто сменя знака си, затова $D_k = (-1)^{k-1}$. Тъй като $\pm 1$ е линейна комбинация на $p_k$ и $q_k$, всеки техен общ делител дели $1$, следователно **$\gcd(p_k, q_k) = 1$**.`,
      },
      {
        step: String.raw`**Стъпка 4 (Редуване и оценка на грешката)**: разделяме $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$ на $q_k q_{k-1}$.`,
        formula: String.raw`\frac{p_k}{q_k} - \frac{p_{k-1}}{q_{k-1}} = \frac{(-1)^{k-1}}{q_k q_{k-1}} \implies \left|x - \frac{p_k}{q_k}\right| < \left|\frac{p_{k+1}}{q_{k+1}} - \frac{p_k}{q_k}\right| = \frac{1}{q_k q_{k+1}}`,
        reason: String.raw`Четните подходящи дроби растат под $x$, а нечетните намаляват над $x$, така че истинската стойност $x$ винаги е хваната в клещи между $\frac{p_k}{q_k}$ и $\frac{p_{k+1}}{q_{k+1}}$ на разстояние най-много $\frac{1}{q_k q_{k+1}}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Знаменитите приближения на $\pi$',
        formula: String.raw`\pi = [3, 7, 15, 1, 292, \dots] \implies \frac{3}{1},\ \frac{22}{7},\ \frac{333}{106},\ \frac{355}{113}`,
        text: String.raw`Огромното непълно частно **$292$** след $\frac{355}{113}$ обяснява защо $\frac{355}{113} \approx 3.1415929$ дава цели **$6$** верни десетични знака с трицифрен знаменател.`,
      },
      {
        title: 'Най-добро приближение (свойство на оптималност)',
        formula: String.raw`0 < q < q_k \implies |q x - p| > |q_k x - p_k|`,
        text: String.raw`Нито една дроб с по-малък знаменател не може да се доближи по-плътно до $x$ от подходящата дроб $\frac{p_k}{q_k}$.`,
      },
      {
        title: 'Златното сечение и Фибоначи',
        formula: String.raw`\varphi = [1, 1, 1, \dots] \implies \frac{1}{1},\ \frac{2}{1},\ \frac{3}{2},\ \frac{5}{3},\ \frac{8}{5},\ \frac{13}{8}, \dots`,
        text: String.raw`Когато всички $a_k = 1$, рекурентните формули стават точно [[mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions|редицата на Фибоначи]] $F_k = F_{k-1} + F_{k-2}$.`,
      },
      {
        title: 'Уравнение на Пел и $\sqrt{2}$',
        formula: String.raw`\sqrt{2} = [1, 2, 2, 2, \dots] \implies p_k^2 - 2 q_k^2 = (-1)^{k+1}`,
        text: String.raw`Подходящите дроби на $\sqrt{2}$ ($\frac{1}{1}, \frac{3}{2}, \frac{7}{5}, \frac{17}{12}, \dots$) дават всички целочислени решения на диофантовото уравнение $x^2 - 2y^2 = \pm 1$.`,
      },
    ],
    examples: [
      String.raw`Да намерим верижната дроб на **$\frac{43}{19}$** чрез алгоритъма на Евклид: $43 = 2 \cdot 19 + 5$, $19 = 3 \cdot 5 + 4$, $5 = 1 \cdot 4 + 1$, $4 = 4 \cdot 1 + 0$. Частните са $2, 3, 1, 4$, затова **$\frac{43}{19} = [2, 3, 1, 4]$**. Подходящите дроби са $\frac{2}{1} = 2$, $\frac{7}{3} \approx 2.333$, $\frac{9}{4} = 2.25$ и точната стойност **$\frac{43}{19} \approx 2.263$**.`,
      String.raw`За **$\sqrt{2} \approx 1.41421$** отделяме цялата част $a_0 = 1$, остатък $\sqrt{2} - 1$. Обръщаме: $\frac{1}{\sqrt{2} - 1} = \sqrt{2} + 1 = 2 + (\sqrt{2} - 1)$. Остатъкът се повтаря дословно, затова **$a_k = 2$** за всяко $k \ge 1$, тоест $\sqrt{2} = [1, 2, 2, 2, \dots]$, а подходящите дроби са $\frac{1}{1}, \frac{3}{2}, \frac{7}{5}, \frac{17}{12}, \frac{41}{29}$.`,
    ],
    exercises: [
      {
        question: String.raw`Разложи рационалното число $\frac{67}{24}$ във верижна дроб и изпиши всичките му подходящи дроби.`,
        solution: String.raw`Прилагаме деление с остатък: $67 = 2 \cdot 24 + 19$, $24 = 1 \cdot 19 + 5$, $19 = 3 \cdot 5 + 4$, $5 = 1 \cdot 4 + 1$, $4 = 4 \cdot 1 + 0$. Верижната дроб е **$[2, 1, 3, 1, 4]$**. Подходящите дроби са: $\frac{2}{1}$, $\frac{3}{1}$, $\frac{11}{4}$, $\frac{14}{5}$ и **$\frac{67}{24}$**.`,
      },
      {
        question: String.raw`Пресметни рационалното число, зададено с верижната дроб $[3, 7, 15]$, и го сравни с $\pi \approx 3.14159265$.`,
        solution: String.raw`Отвътре навън: $7 + \frac{1}{15} = \frac{106}{15}$, после $3 + \frac{15}{106} =$ **$\frac{333}{106} \approx 3.1415094$**. Грешката спрямо $\pi$ е под **$0.000084$** (много по-малка от $1 / 106^2 \approx 0.000089$).`,
      },
    ],
  },
  en: {
    title: 'Continued Fractions & Best Rational Approximations',
    history: String.raw`How did ancient astronomers discover that **$\frac{22}{7}$** and the uncannily accurate **$\frac{355}{113}$** approximate $\pi$ to within one part in three million, or design leap-year calendars? The secret lies in **continued fractions**: nested [[mathematics/arithmetic/rational/fractions|fractions]] of the form $a_0 + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \dots}}$. Unlike decimal expansions, which depend on base $10$, a continued fraction is an **intrinsic fingerprint of the number itself**, generated directly by the [[mathematics/arithmetic/integers/euclidean-algorithm|Euclidean algorithm]]. In **$1737$**, **Leonhard Euler** published the first systematic theory of continued fractions and used their infinite expansion to prove that $e$ is irrational.`,
    notation: [
      {
        symbol: String.raw`[a_0, a_1, a_2, \dots, a_n]`,
        meaning: String.raw`**Finite simple continued fraction**: shorthand for $a_0 + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \ddots + \cfrac{1}{a_n}}}$, where $a_0 \in \mathbb{Z}$ and $a_1, \dots, a_n \in \mathbb{N}$ are the **partial quotients**.`,
      },
      {
        symbol: String.raw`\frac{p_k}{q_k} = [a_0, a_1, \dots, a_k]`,
        meaning: String.raw`**$k$-th convergent**: the ordinary fraction obtained by truncating the continued fraction at step $k$.`,
      },
      {
        symbol: String.raw`p_k = a_k p_{k-1} + p_{k-2},\quad q_k = a_k q_{k-1} + q_{k-2}`,
        meaning: String.raw`**Euler’s recurrences**: compute numerators $p_k$ and denominators $q_k$ forward step by step from initial seeds $p_{-1} = 1, p_{-2} = 0$ and $q_{-1} = 0, q_{-2} = 1$.`,
      },
      {
        symbol: String.raw`p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}`,
        meaning: String.raw`**Determinant identity**: proves that every convergent $\frac{p_k}{q_k}$ is **already in lowest terms** ($\gcd(p_k, q_k) = 1$) and that consecutive convergents bracket $x$ from below and above.`,
      },
      {
        symbol: String.raw`\varphi = [1, 1, 1, 1, \dots]`,
        meaning: String.raw`**Golden ratio $\varphi = \frac{1 + \sqrt{5}}{2}$**: the slowest-approximated irrational number, whose convergents are ratios of consecutive Fibonacci numbers $F_{k+1} / F_k$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Any real number $x$ expands into a continued fraction by one simple repeating loop: peel off the integer part, invert the leftover fractional part, and repeat:`,
    axiomsList: [
      String.raw`**Expansion algorithm**: start with $x_0 = x$ and take $a_k = \lfloor x_k \rfloor$. If the remainder $x_k - a_k = 0$, terminate. Otherwise set **$x_{k+1} = \frac{1}{x_k - a_k}$** and continue.`,
      String.raw`**Equivalence to Euclid’s algorithm**: when $x = \frac{m}{n}$ is rational, the partial quotients $a_0, a_1, \dots, a_k$ are **identically the quotients produced by the [[mathematics/arithmetic/integers/euclidean-algorithm|Euclidean algorithm]]** computing $\gcd(m, n)$.`,
      String.raw`**Rationality criterion**: a real number is **rational** if and only if its simple continued fraction is **finite**, and [[mathematics/arithmetic/real/irrational-numbers|irrational]] if and only if its continued fraction is **infinite**.`,
      String.raw`**Periodicity (Lagrange’s Theorem)**: an infinite continued fraction repeats periodically if and only if the number is a quadratic irrational, such as $\sqrt{2} = [1, 2, 2, 2, \dots]$ or $\varphi = [1, 1, 1, \dots]$.`,
    ],
    theorem: String.raw`**Fundamental Theorem of Convergents**: for every continued fraction $[a_0, a_1, a_2, \dots]$, the numerators $p_k$ and denominators $q_k$ satisfy **$p_k = a_k p_{k-1} + p_{k-2}$** and **$q_k = a_k q_{k-1} + q_{k-2}$**, together with **$p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$**. Every convergent is reduced and approximates $x$ within **$\left|x - \frac{p_k}{q_k}\right| < \frac{1}{q_k q_{k+1}} < \frac{1}{q_k^2}$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Base cases $k = 0$ and $k = 1$)**: verify the first two convergents using $p_{-2} = 0, p_{-1} = 1, q_{-2} = 1, q_{-1} = 0$.`,
        formula: String.raw`\frac{p_0}{q_0} = \frac{a_0}{1},\qquad \frac{p_1}{q_1} = a_0 + \frac{1}{a_1} = \frac{a_1 a_0 + 1}{a_1} = \frac{a_1 p_0 + p_{-1}}{a_1 q_0 + q_{-1}}`,
        reason: String.raw`Both formulas match directly, and for $k = 0$ the determinant is $p_0 q_{-1} - p_{-1} q_0 = a_0 \cdot 0 - 1 \cdot 1 = -1 = (-1)^{-1}$.`,
      },
      {
        step: String.raw`**Step 2 (Inductive step for $p_k$ and $q_k$)**: in $[a_0, \dots, a_{k-1}, a_k]$, the final entry $a_{k-1}$ is replaced by $a_{k-1} + \frac{1}{a_k}$.`,
        formula: String.raw`\frac{p_k}{q_k} = \frac{\left(a_{k-1} + \frac{1}{a_k}\right) p_{k-2} + p_{k-3}}{\left(a_{k-1} + \frac{1}{a_k}\right) q_{k-2} + q_{k-3}} = \frac{a_k p_{k-1} + p_{k-2}}{a_k q_{k-1} + q_{k-2}}`,
        reason: String.raw`By [[mathematics/discrete/logic-and-sets/mathematical-induction|mathematical induction]], multiplying numerator and denominator by $a_k$ and substituting $a_{k-1} p_{k-2} + p_{k-3} = p_{k-1}$ proves both recurrences.`,
      },
      {
        step: String.raw`**Step 3 (Proving the determinant identity)**: substitute the recurrences into $D_k = p_k q_{k-1} - p_{k-1} q_k$.`,
        formula: String.raw`D_k = (a_k p_{k-1} + p_{k-2}) q_{k-1} - p_{k-1}(a_k q_{k-1} + q_{k-2}) = -(p_{k-1} q_{k-2} - p_{k-2} q_{k-1}) = -D_{k-1}`,
        reason: String.raw`Each step negates $D_k$, so $D_k = (-1)^{k-1}$. Because $\pm 1$ is an integer combination of $p_k$ and $q_k$, any common divisor divides $1$, forcing **$\gcd(p_k, q_k) = 1$**.`,
      },
      {
        step: String.raw`**Step 4 (Alternating brackets and error bound)**: divide $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$ by $q_k q_{k-1}$.`,
        formula: String.raw`\frac{p_k}{q_k} - \frac{p_{k-1}}{q_{k-1}} = \frac{(-1)^{k-1}}{q_k q_{k-1}} \implies \left|x - \frac{p_k}{q_k}\right| < \left|\frac{p_{k+1}}{q_{k+1}} - \frac{p_k}{q_k}\right| = \frac{1}{q_k q_{k+1}}`,
        reason: String.raw`Even convergents climb from below $x$ while odd convergents descend from above $x$, trapping $x$ strictly between $\frac{p_k}{q_k}$ and $\frac{p_{k+1}}{q_{k+1}}$ at distance at most $\frac{1}{q_k q_{k+1}}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Famous rational approximations of $\pi$',
        formula: String.raw`\pi = [3, 7, 15, 1, 292, \dots] \implies \frac{3}{1},\ \frac{22}{7},\ \frac{333}{106},\ \frac{355}{113}`,
        text: String.raw`The huge partial quotient **$292$** right after $\frac{355}{113}$ explains why $\frac{355}{113} \approx 3.1415929$ matches **$6$** decimal digits with only a three-digit denominator.`,
      },
      {
        title: 'Best-approximation optimality',
        formula: String.raw`0 < q < q_k \implies |q x - p| > |q_k x - p_k|`,
        text: String.raw`No fraction with a smaller denominator can beat a convergent $\frac{p_k}{q_k}$ in closeness to $x$.`,
      },
      {
        title: 'Golden ratio and Fibonacci numbers',
        formula: String.raw`\varphi = [1, 1, 1, \dots] \implies \frac{1}{1},\ \frac{2}{1},\ \frac{3}{2},\ \frac{5}{3},\ \frac{8}{5},\ \frac{13}{8}, \dots`,
        text: String.raw`Setting every $a_k = 1$ turns Euler’s recurrences directly into the [[mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions|Fibonacci sequence]] $F_k = F_{k-1} + F_{k-2}$.`,
      },
      {
        title: 'Pell’s equation and $\sqrt{2}$',
        formula: String.raw`\sqrt{2} = [1, 2, 2, 2, \dots] \implies p_k^2 - 2 q_k^2 = (-1)^{k+1}`,
        text: String.raw`The convergents of $\sqrt{2}$ ($\frac{1}{1}, \frac{3}{2}, \frac{7}{5}, \frac{17}{12}, \dots$) generate every integer solution to Pell’s Diophantine equation $x^2 - 2y^2 = \pm 1$.`,
      },
    ],
    examples: [
      String.raw`Expand **$\frac{43}{19}$** using Euclid’s algorithm: $43 = 2 \cdot 19 + 5$, $19 = 3 \cdot 5 + 4$, $5 = 1 \cdot 4 + 1$, $4 = 4 \cdot 1 + 0$. Reading off the quotients $2, 3, 1, 4$ yields **$\frac{43}{19} = [2, 3, 1, 4]$**. Its convergents are $\frac{2}{1} = 2$, $\frac{7}{3} \approx 2.333$, $\frac{9}{4} = 2.25$, and the exact value **$\frac{43}{19} \approx 2.263$**.`,
      String.raw`For **$\sqrt{2} \approx 1.41421$**, peel off $a_0 = 1$, leaving $\sqrt{2} - 1$. Inverting gives $\frac{1}{\sqrt{2} - 1} = \sqrt{2} + 1 = 2 + (\sqrt{2} - 1)$. The exact same remainder returns forever, so **$a_k = 2$** for all $k \ge 1$, yielding $\sqrt{2} = [1, 2, 2, 2, \dots]$ with convergents $\frac{1}{1}, \frac{3}{2}, \frac{7}{5}, \frac{17}{12}, \frac{41}{29}$.`,
    ],
    exercises: [
      {
        question: String.raw`Expand the rational number $\frac{67}{24}$ as a simple continued fraction and list all of its convergents.`,
        solution: String.raw`Run division with remainder: $67 = 2 \cdot 24 + 19$, $24 = 1 \cdot 19 + 5$, $19 = 3 \cdot 5 + 4$, $5 = 1 \cdot 4 + 1$, $4 = 4 \cdot 1 + 0$. The expansion is **$[2, 1, 3, 1, 4]$**. The convergents are $\frac{2}{1}$, $\frac{3}{1}$, $\frac{11}{4}$, $\frac{14}{5}$, and **$\frac{67}{24}$**.`,
      },
      {
        question: String.raw`Evaluate the rational number represented by $[3, 7, 15]$ and compare it with $\pi \approx 3.14159265$.`,
        solution: String.raw`Compute from bottom up: $7 + \frac{1}{15} = \frac{106}{15}$, then $3 + \frac{15}{106} =$ **$\frac{333}{106} \approx 3.1415094$**. Its error relative to $\pi$ is under **$0.000084$** (well below $1 / 106^2 \approx 0.000089$).`,
      },
    ],
  },
  interactive: {
    type: 'continued-fraction-lab',
    title: {
      bg: 'Лаборатория за верижни дроби и подходящи дроби',
      en: 'Continued Fractions & Convergents Explorer',
    },
    intro: {
      bg: String.raw`Въведи дроб $\frac{m}{n}$ или избери класическо число ($\pi$, $\sqrt{2}$, $\varphi$, $43/19$), за да видиш непълните частни $[a_0, a_1, \dots]$, подходящите дроби $\frac{p_k}{q_k}$ и как те ограждат точната стойност.`,
      en: String.raw`Enter a fraction $\frac{m}{n}$ or choose a classic constant ($\pi$, $\sqrt{2}$, $\varphi$, $43/19$) to watch the partial quotients $[a_0, a_1, \dots]$ and alternating convergents $\frac{p_k}{q_k}$ close in on the target.`,
    },
  },
};
