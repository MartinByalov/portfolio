// Lesson: Wilson's Theorem, Quadratic Residues & Legendre Symbol (BG + EN)
export default {
  meta: {
    id: 'wilson-theorem-and-quadratic-residues',
    order: 2.5,
    year: 1798,
    yearLabel: { bg: '1798 г.', en: '1798' },
    figure: { bg: 'Джон Уилсън, Жозеф-Луи Лагранж и Адриен-Мари Льожандър', en: 'John Wilson, Joseph-Louis Lagrange & Adrien-Marie Legendre' },
    timelineNote: {
      bg: 'Адриен-Мари Льожандър въвежда символа на Льожандър за квадратични остатъци, допълвайки теоремата на Уилсън и критерия на Ойлер.',
      en: 'Adrien-Marie Legendre introduces the Legendre symbol for quadratic residues, building on Wilson’s theorem and Euler’s criterion.',
    },
    historyImage: {
      wikiTitle: 'Adrien-Marie_Legendre',
      caption: {
        bg: 'Адриен-Мари Льожандър (1752 - 1833), въвел символа за квадратични остатъци в теорията на числата.',
        en: 'Adrien-Marie Legendre (1752 - 1833), who introduced the Legendre symbol in number theory.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/integers/modular-arithmetic',
      'mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem',
      'mathematics/discrete/number-theory-and-algorithms/chinese-remainder-theorem',
    ],
    next: [
      'mathematics/discrete/number-theory-and-algorithms/euler-totient-and-rsa',
      'mathematics/abstract-algebra/rings-and-fields/fields-and-finite-fields',
    ],
  },
  bg: {
    title: 'Теорема на Уилсън, квадратични остатъци и символ на Льожандър',
    history: String.raw`Кога едно сравнение от втора степен $x^2 \equiv a \pmod{p}$ има решение по прост модул $p$? И съществува ли чисто аритметичен критерий, който отличава всяко просто число от съставните? През **$1770$ г.** **Джон Уилсън** формулира, а **Жозеф-Луи Лагранж** доказва критерия $(p - 1)! \equiv -1 \pmod{p}$. Малко по-късно, през **$1798$ г.**, **Адриен-Мари Льожандър** въвежда символа $\left(\frac{a}{p}\right)$, който заедно с **критерия на Ойлер** и **закона за квадратичната взаимност** на Гаус превръща теорията на квадратичните остатъци в сърцето на университетския курс по теория на числата.`,
    notation: [
      {
        symbol: String.raw`(p - 1)! \equiv -1 \pmod{p}`,
        meaning: String.raw`**Теорема на Уилсън**: необходимо и достатъчно условие цялото число $p > 1$ да бъде просто.`,
      },
      {
        symbol: String.raw`\left(\frac{a}{p}\right) \in \{+1,\, -1,\, 0\}`,
        meaning: String.raw`**Символ на Льожандър** (за нечетно просто $p$): $+1$, ако $a$ е квадратичен остатък ($x^2 \equiv a$ има решение), $-1$, ако е неостатък, и $0$, ако $p \mid a$.`,
      },
      {
        symbol: String.raw`\left(\frac{a}{p}\right) \equiv a^{(p-1)/2} \pmod{p}`,
        meaning: String.raw`**Критерий на Ойлер**: директна степенна формула за изчисляване на символа на Льожандър.`,
      },
      {
        symbol: String.raw`\left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}`,
        meaning: String.raw`**Закон за квадратичната взаимност (Гаус)**: обръща числителя и знаменателя за две различни нечетни прости числа $p$ и $q$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За нечетно просто число $p$ множеството на ненулевите остатъци $\{1, 2, \dots, p - 1\}$ образува мултипликативна група: всеки елемент $k$ има единствен обратен $k^{-1} \pmod{p}$. Остатъкът $a$ ($p \nmid a$) се нарича **квадратичен остатък** по модул $p$, ако съществува $x$ с $x^2 \equiv a \pmod{p}$.`,
    axiomsList: [
      String.raw`**Сдвояване на обратните (Уилсън)**: единствените самообратни остатъци по прост модул $p$ са $1$ и $p - 1 \equiv -1$, а останалите $p - 3$ се групират по двойки с произведение $1$.`,
      String.raw`**Равно разпределение**: сред $\{1, 2, \dots, p - 1\}$ има точно $\frac{p - 1}{2}$ квадратични остатъка и точно $\frac{p - 1}{2}$ квадратични неостатъка.`,
      String.raw`**Мултипликативност на Льожандър**: $\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$ за всички цели $a, b$.`,
      String.raw`**Първи допълнителен закон**: $\left(\frac{-1}{p}\right) = (-1)^{(p-1)/2}$, тоест $-1$ е квадрат по модул $p$ точно когато $p \equiv 1 \pmod{4}$.`,
    ],
    theorem: String.raw`**Теорема на Уилсън и критерий на Ойлер**: (1) Естественото число $p > 1$ е просто тогава и само тогава, когато $(p - 1)! \equiv -1 \pmod{p}$. (2) За нечетно просто $p$ и $p \nmid a$ е в сила $\left(\frac{a}{p}\right) \equiv a^{(p-1)/2} \pmod{p}$.`,
    proof: [
      {
        step: String.raw`За нечетно просто $p$ разглеждаме всички ненулеви остатъци $\{1, 2, \dots, p - 1\}$. По [[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|Малката теорема на Ферма]] всеки от тях е корен на $x^{p-1} - 1 \equiv 0 \pmod{p}$.`,
        formula: String.raw`x^{p-1} - 1 \equiv (x - 1)(x - 2)\cdots(x - (p - 1)) \pmod{p}`,
        reason: String.raw`По теоремата на Лагранж полином от степен $p - 1$ над полето $\mathbb{Z}_p$ с $p - 1$ различни корена се разлага напълно на линейни множители.`,
      },
      {
        step: String.raw`Заместваме $x = 0$ в полиномното сравнение (или сдвояваме всеки $k \in \{2, \dots, p - 2\}$ с неговия обратен $k^{-1} \ne k$).`,
        formula: String.raw`-1 \equiv (-1)^{p-1}(p - 1)! = (p - 1)! \pmod{p}`,
        reason: String.raw`Тъй като $p - 1$ е четно, $(-1)^{p-1} = 1$, откъдето директно следва $(p - 1)! \equiv -1 \pmod{p}$.`,
      },
      {
        step: String.raw`За обратната посока на Уилсън: ако $d \mid p$ и $1 < d < p$, то $d$ дели $(p - 1)!$. Ако и $(p - 1)! + 1 \equiv 0 \pmod{p}$, то $d \mid 1$, противоречие.`,
        formula: String.raw`d \mid p \ \text{и}\ d \mid (p - 1)! \implies d \nmid ((p - 1)! + 1)`,
        reason: String.raw`Никое съставно число $n > 1$ не може да удовлетворява сравнението на Уилсън.`,
      },
      {
        step: String.raw`За критерия на Ойлер разлагаме $a^{p-1} - 1 = \left(a^{(p-1)/2} - 1\right)\left(a^{(p-1)/2} + 1\right) \equiv 0 \pmod{p}$. Ако $a \equiv x^2$, то $a^{(p-1)/2} \equiv x^{p-1} \equiv 1 \pmod{p}$, а останалите $\frac{p-1}{2}$ неостатъка дават $-1$.`,
        formula: String.raw`\left(\frac{a}{p}\right) \equiv a^{\frac{p-1}{2}} \pmod{p}`,
        reason: String.raw`Уравнението $a^{(p-1)/2} \equiv 1$ има най-много $\frac{p-1}{2}$ решения по теоремата на Лагранж, така че те са точно всичките $\frac{p-1}{2}$ квадратични остатъка.`,
      },
    ],
    keyProperties: [
      {
        title: 'Символът за -1 и сума от два квадрата',
        text: String.raw`Сравнението $x^2 \equiv -1 \pmod{p}$ има решение точно при $p = 2$ или $p \equiv 1 \pmod{4}$ (напр. $2^2 \equiv -1 \pmod{5}$ и $5^2 \equiv -1 \pmod{13}$).`,
        formula: String.raw`\left(\frac{-1}{p}\right) = \begin{cases} +1, & p \equiv 1 \pmod{4} \\ -1, & p \equiv 3 \pmod{4} \end{cases}`,
      },
      {
        title: 'Остатъкът на (p - 2)! по модул p',
        text: String.raw`Тъй като $p - 1 \equiv -1 \pmod{p}$, деленето на сравнението на Уилсън на $-1$ дава веднага $(p - 2)! \equiv 1 \pmod{p}$.`,
        formula: String.raw`(p - 2)! \equiv 1 \pmod{p}`,
      },
      {
        title: 'Симетрия на квадратите',
        text: String.raw`Понеже $(p - x)^2 \equiv x^2 \pmod{p}$, достатъчно е да повдигнем на квадрат само първата половина $1^2, 2^2, \dots, \left(\frac{p-1}{2}\right)^2$ по модул $p$, за да получим всички квадратични остатъци.`,
        formula: String.raw`\mathrm{QR}_p = \left\{k^2 \bmod p : 1 \le k \le \frac{p - 1}{2}\right\}`,
      },
    ],
    examples: [
      String.raw`**Приложение на Уилсън (задача от ФМИ)**: Намерете остатъка на $15!$ при деление на $17$. По теоремата на Уилсън $16! \equiv -1 \pmod{17}$, тоест $16 \cdot 15! \equiv -1 \pmod{17}$. Тъй като $16 \equiv -1 \pmod{17}$, получаваме $-15! \equiv -1 \pmod{17}$, следователно **$15! \equiv 1 \pmod{17}$**.`,
      String.raw`**Символ на Льожандър и взаимност**: Има ли решение $x^2 \equiv 3 \pmod{11}$? По критерия на Ойлер: $3^{(11-1)/2} = 3^5 = 243 = 22 \cdot 11 + 1 \equiv +1 \pmod{11}$, следователно **$\left(\frac{3}{11}\right) = +1$** (действително $5^2 = 25 \equiv 3 \pmod{11}$).`,
    ],
    exercises: [
      {
        question: String.raw`Използвайки теоремата на Уилсън, намерете остатъка от делението на $10!$ с $13$.`,
        solution: String.raw`По Уилсън $12! \equiv -1 \pmod{13}$. Записваме $12 \cdot 11 \cdot 10! \equiv (-1)(-2)\cdot 10! = 2 \cdot 10! \equiv -1 \equiv 12 \pmod{13}$. Делим на $2$ (тъй като $\gcd(2, 13) = 1$) и получаваме **$10! \equiv 6 \pmod{13}$**.`,
      },
      {
        question: String.raw`Изчислете символа на Льожандър $\left(\frac{5}{11}\right)$ и определете дали $x^2 \equiv 5 \pmod{11}$ има решение.`,
        solution: String.raw`По критерия на Ойлер: $$5^{(11-1)/2} = 5^5 = 25^2 \cdot 5 \equiv 3^2 \cdot 5 = 45 \equiv 1 \pmod{11}.$$ Следователно **$\left(\frac{5}{11}\right) = +1$** и сравнението има две решения: **$x \equiv \pm 4 \pmod{11}$** (проверка: $4^2 = 16 \equiv 5 \pmod{11}$).`,
      },
    ],
  },
  en: {
    title: 'Wilson’s Theorem, Quadratic Residues & Legendre Symbol',
    history: String.raw`When does a quadratic congruence $x^2 \equiv a \pmod{p}$ have a solution modulo a prime $p$? And is there a purely arithmetic congruence characterizing every prime? In **$1770$**, **John Wilson** stated and **Joseph-Louis Lagrange** proved the primality criterion $(p - 1)! \equiv -1 \pmod{p}$. Soon after, in **$1798$**, **Adrien-Marie Legendre** introduced the symbol $\left(\frac{a}{p}\right)$, which together with **Euler’s criterion** and Gauss’s **Quadratic Reciprocity** forms the core of undergraduate number theory.`,
    notation: [
      {
        symbol: String.raw`(p - 1)! \equiv -1 \pmod{p}`,
        meaning: String.raw`**Wilson’s Theorem**: a necessary and sufficient arithmetic condition for an integer $p > 1$ to be prime.`,
      },
      {
        symbol: String.raw`\left(\frac{a}{p}\right) \in \{+1,\, -1,\, 0\}`,
        meaning: String.raw`**Legendre symbol** (for odd prime $p$): $+1$ if $a$ is a quadratic residue ($x^2 \equiv a$ solvable), $-1$ if non-residue, and $0$ if $p \mid a$.`,
      },
      {
        symbol: String.raw`\left(\frac{a}{p}\right) \equiv a^{(p-1)/2} \pmod{p}`,
        meaning: String.raw`**Euler’s criterion**: direct modular power formula computing the Legendre symbol.`,
      },
      {
        symbol: String.raw`\left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}`,
        meaning: String.raw`**Law of Quadratic Reciprocity (Gauss)**: flips numerator and denominator for distinct odd primes $p$ and $q$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`For an odd prime $p$, the nonzero residues $\{1, 2, \dots, p - 1\}$ form a multiplicative group in which every element $k$ has a unique inverse $k^{-1} \pmod{p}$. An integer $a$ ($p \nmid a$) is a **quadratic residue** mod $p$ if $x^2 \equiv a \pmod{p}$ is solvable.`,
    axiomsList: [
      String.raw`**Inverse pairing (Wilson)**: only $1$ and $p - 1 \equiv -1$ are their own inverses mod $p$, while the other $p - 3$ residues pair up to multiply to $1$.`,
      String.raw`**Exact 50/50 split**: among $\{1, 2, \dots, p - 1\}$, exactly $\frac{p - 1}{2}$ are quadratic residues and $\frac{p - 1}{2}$ are non-residues.`,
      String.raw`**Completely multiplicative**: $\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$ for all integers $a, b$.`,
      String.raw`**First supplement**: $\left(\frac{-1}{p}\right) = (-1)^{(p-1)/2}$, so $-1$ is a square mod $p$ precisely when $p \equiv 1 \pmod{4}$.`,
    ],
    theorem: String.raw`**Wilson’s Theorem & Euler’s Criterion**: (1) An integer $p > 1$ is prime if and only if $(p - 1)! \equiv -1 \pmod{p}$. (2) For any odd prime $p$ and $p \nmid a$, $\left(\frac{a}{p}\right) \equiv a^{(p-1)/2} \pmod{p}$.`,
    proof: [
      {
        step: String.raw`For an odd prime $p$, take all nonzero residues $\{1, 2, \dots, p - 1\}$. By [[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|Fermat’s Little Theorem]], each is a root of $x^{p-1} - 1 \equiv 0 \pmod{p}$.`,
        formula: String.raw`x^{p-1} - 1 \equiv (x - 1)(x - 2)\cdots(x - (p - 1)) \pmod{p}`,
        reason: String.raw`By Lagrange’s theorem over the field $\mathbb{Z}_p$, a monic degree $p - 1$ polynomial with $p - 1$ distinct roots factors completely.`,
      },
      {
        step: String.raw`Set $x = 0$ in the polynomial congruence (equivalently, pair every $k \in \{2, \dots, p - 2\}$ with its distinct inverse $k^{-1}$).`,
        formula: String.raw`-1 \equiv (-1)^{p-1}(p - 1)! = (p - 1)! \pmod{p}`,
        reason: String.raw`Since $p - 1$ is even, $(-1)^{p-1} = 1$, immediately giving $(p - 1)! \equiv -1 \pmod{p}$.`,
      },
      {
        step: String.raw`For the converse of Wilson: if $d \mid p$ with $1 < d < p$, then $d$ divides $(p - 1)!$. If also $(p - 1)! + 1 \equiv 0 \pmod{p}$, then $d \mid 1$, contradiction.`,
        formula: String.raw`d \mid p \ \text{and}\ d \mid (p - 1)! \implies d \nmid ((p - 1)! + 1)`,
        reason: String.raw`No composite number $n > 1$ can satisfy Wilson’s congruence.`,
      },
      {
        step: String.raw`For Euler’s criterion, factor $a^{p-1} - 1 = \left(a^{(p-1)/2} - 1\right)\left(a^{(p-1)/2} + 1\right) \equiv 0 \pmod{p}$. If $a \equiv x^2$, then $a^{(p-1)/2} \equiv x^{p-1} \equiv 1 \pmod{p}$, while the remaining $\frac{p-1}{2}$ non-residues give $-1$.`,
        formula: String.raw`\left(\frac{a}{p}\right) \equiv a^{\frac{p-1}{2}} \pmod{p}`,
        reason: String.raw`Lagrange’s theorem limits $a^{(p-1)/2} \equiv 1$ to at most $\frac{p-1}{2}$ roots, so those roots are precisely the $\frac{p-1}{2}$ quadratic residues.`,
      },
    ],
    keyProperties: [
      {
        title: 'Legendre symbol of -1 and sums of two squares',
        text: String.raw`The congruence $x^2 \equiv -1 \pmod{p}$ is solvable precisely when $p = 2$ or $p \equiv 1 \pmod{4}$ (e.g. $2^2 \equiv -1 \pmod{5}$ and $5^2 \equiv -1 \pmod{13}$).`,
        formula: String.raw`\left(\frac{-1}{p}\right) = \begin{cases} +1, & p \equiv 1 \pmod{4} \\ -1, & p \equiv 3 \pmod{4} \end{cases}`,
      },
      {
        title: 'Immediate corollary for (p - 2)!',
        text: String.raw`Since $p - 1 \equiv -1 \pmod{p}$, canceling $-1$ from Wilson’s congruence gives $(p - 2)! \equiv 1 \pmod{p}$.`,
        formula: String.raw`(p - 2)! \equiv 1 \pmod{p}`,
      },
      {
        title: 'Symmetry of modular squares',
        text: String.raw`Because $(p - x)^2 \equiv x^2 \pmod{p}$, squaring just the first half $1^2, 2^2, \dots, \left(\frac{p-1}{2}\right)^2 \pmod{p}$ lists all quadratic residues.`,
        formula: String.raw`\mathrm{QR}_p = \left\{k^2 \bmod p : 1 \le k \le \frac{p - 1}{2}\right\}`,
      },
    ],
    examples: [
      String.raw`**Wilson’s theorem in action**: Find the remainder of $15!$ modulo $17$. By Wilson’s theorem $16! \equiv -1 \pmod{17}$, so $16 \cdot 15! \equiv -1 \pmod{17}$. Since $16 \equiv -1 \pmod{17}$, we get $-15! \equiv -1$, hence **$15! \equiv 1 \pmod{17}$**.`,
      String.raw`**Legendre symbol via Euler’s criterion**: Does $x^2 \equiv 3 \pmod{11}$ have a solution? Compute $3^{(11-1)/2} = 3^5 = 243 = 22 \cdot 11 + 1 \equiv +1 \pmod{11}$, so **$\left(\frac{3}{11}\right) = +1$** (indeed $5^2 = 25 \equiv 3 \pmod{11}$).`,
    ],
    exercises: [
      {
        question: String.raw`Using Wilson’s theorem, find the remainder when $10!$ is divided by $13$.`,
        solution: String.raw`By Wilson, $12! \equiv -1 \pmod{13}$. Write $12 \cdot 11 \cdot 10! \equiv (-1)(-2)\cdot 10! = 2 \cdot 10! \equiv -1 \equiv 12 \pmod{13}$. Dividing by $2$ (since $\gcd(2, 13) = 1$) gives **$10! \equiv 6 \pmod{13}$**.`,
      },
      {
        question: String.raw`Evaluate the Legendre symbol $\left(\frac{5}{11}\right)$ and decide whether $x^2 \equiv 5 \pmod{11}$ has solutions.`,
        solution: String.raw`By Euler’s criterion: $$5^{(11-1)/2} = 5^5 = 25^2 \cdot 5 \equiv 3^2 \cdot 5 = 45 \equiv 1 \pmod{11}.$$ Hence **$\left(\frac{5}{11}\right) = +1$**, with two solutions **$x \equiv \pm 4 \pmod{11}$** (check: $4^2 = 16 \equiv 5 \pmod{11}$).`,
      },
    ],
  },
  interactive: {
    type: 'quadratic-residue-lab',
    title: {
      bg: 'Интерактивна лаборатория: Уилсън, квадратични остатъци и Льожандър',
      en: 'Interactive Lab: Wilson Pairing & Quadratic Residues Mod p',
    },
    intro: {
      bg: 'Изберете прост модул p и число a, за да видите всички квадратични остатъци и неостатъци, двойките обратни елементи по Уилсън и точната стойност на символа на Льожандър (a/p).',
      en: 'Pick a prime modulus p and integer a to inspect all quadratic residues vs. non-residues, Wilson inverse pairs, and the exact Legendre symbol (a/p).',
    },
  },
};
