// Lesson: Linear Diophantine Equations, Arithmetic Functions & Mobius Inversion (BG + EN)
export default {
  meta: {
    id: 'linear-diophantine-equations-and-mobius-inversion',
    order: 2.8,
    year: 1832,
    yearLabel: { bg: '1832 г.', en: '1832' },
    figure: { bg: 'Август Фердинанд Мьобиус', en: 'August Ferdinand Möbius' },
    timelineNote: {
      bg: 'Август Мьобиус въвежда функцията μ(n) и формулата за обръщане на суми по делители, превръщайки аритметичните функции в мощна алгебра на теорията на числата.',
      en: 'August Ferdinand Möbius introduces the Möbius function μ(n) and divisor-sum inversion formula, uniting arithmetic functions into a clean algebraic calculus.',
    },
    historyImage: {
      wikiTitle: 'August_Ferdinand_Möbius',
      caption: {
        bg: 'Август Фердинанд Мьобиус (1790 - 1868), автор на функцията на Мьобиус и формулата за обръщане',
        en: 'August Ferdinand Möbius (1790 - 1868), creator of the Möbius function and inversion formula',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/integers/euclidean-algorithm',
      'mathematics/arithmetic/integers/primes-and-factorization',
      'mathematics/discrete/number-theory-and-algorithms/wilson-theorem-and-quadratic-residues',
    ],
    next: [
      'mathematics/discrete/number-theory-and-algorithms/euler-totient-and-rsa',
    ],
  },
  bg: {
    title: 'Линейни диофантови уравнения, аритметични функции и обръщане на Мьобиус',
    history: String.raw`Още Диофант Александрийски търси целочислени решения на уравнения като $ax + by = c$, чието пълно решение стъпва върху [[mathematics/arithmetic/integers/euclidean-algorithm|разширения алгоритъм на Евклид]]. В съвременната теория на числата редом с диофантовите уравнения стоят **мултипликативните аритметични функции**: броят на делителите $\tau(n)$, сумата на делителите $\sigma(n)$ и [[mathematics/discrete/number-theory-and-algorithms/euler-totient-and-rsa|функцията на Ойлер $\varphi(n)$]]. През **$1832$ г.** **Август Мьобиус** открива ключовата функция $\mu(n)$ и **формулата за обръщане на Мьобиус**, която позволява от сумата $F(n) = \sum_{d \mid n} f(d)$ да възстановим обратно $f(n)$.`,
    notation: [
      {
        symbol: String.raw`ax + by = c\quad (x, y \in \mathbb{Z})`,
        meaning: String.raw`**Линейно диофантово уравнение**: има целочислени решения точно когато $d = \gcd(a, b)$ дели $c$.`,
      },
      {
        symbol: String.raw`\tau(n),\quad \sigma(n)`,
        meaning: String.raw`**Аритметични функции на делителите**: $\tau(n) = \sum_{d\mid n} 1$ (брой делители) и $\sigma(n) = \sum_{d\mid n} d$ (сума на делителите).`,
      },
      {
        symbol: String.raw`\mu(n) \in \{-1, 0, 1\}`,
        meaning: String.raw`**Функция на Мьобиус**: $\mu(1)=1$, $\mu(n)=(-1)^k$ за произведение от $k$ различни прости числа, и $\mu(n)=0$, ако $p^2 \mid n$.`,
      },
      {
        symbol: String.raw`(f * g)(n) = \sum_{d \mid n} f(d)\,g\!\left(\frac{n}{d}\right)`,
        meaning: String.raw`**Конволюция на Дирихле**: комутативно и асоциативно умножение върху аритметични функции.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Двата стълба на елементарната теория на числата (диофантовите уравнения и мултипликативните функции) се управляват от разлагането на прости множители:`,
    axiomsList: [
      String.raw`**Общо решение на $ax + by = c$**: при $d = \gcd(a,b) \mid c$ и едно частно решение $(x_0, y_0)$ всички целочислени решения са $x = x_0 + k\frac{b}{d}$, $y = y_0 - k\frac{a}{d}$ ($k \in \mathbb{Z}$).`,
      String.raw`**Мултипликативна функция**: $f(mn) = f(m)f(n)$ за всички взаимно прости $\gcd(m, n) = 1$, така че $f(n)$ се определя изцяло от стойностите си върху прости степени $p^\alpha$.`,
      String.raw`**Формули за $\tau$ и $\sigma$**: за $n = \prod p_i^{\alpha_i}$ важат $\tau(n) = \prod (\alpha_i + 1)$ и $\sigma(n) = \prod \frac{p_i^{\alpha_i + 1} - 1}{p_i - 1}$.`,
      String.raw`**Ключово свойство на $\mu$**: $\sum_{d \mid n} \mu(d) = \begin{cases} 1 & \text{при } n = 1 \\ 0 & \text{при } n > 1 \end{cases}$.`,
    ],
    theorem: String.raw`**Формула за обръщане на Мьобиус**: Ако две аритметични функции $f$ и $F$ са свързани с $F(n) = \sum_{d \mid n} f(d)$ за всяко $n \ge 1$, то обратно $f(n) = \sum_{d \mid n} \mu(d)\,F\!\left(\frac{n}{d}\right)$.`,
    proof: [
      {
        step: String.raw`Първо доказваме фундаменталното тъждество $\sum_{d\mid n} \mu(d) = [n = 1]$ за $n = p_1^{\alpha_1}\cdots p_k^{\alpha_k} > 1$.`,
        formula: String.raw`\sum_{d \mid n} \mu(d) = \sum_{j=0}^{k} \binom{k}{j}(-1)^j = (1 - 1)^k = 0`,
        reason: String.raw`Всички делители, съдържащи квадрат на просто число, имат $\mu(d) = 0$, затова оцеляват само свободните от квадрати делители, избиращи $j$ от $k$-те прости множители.`,
      },
      {
        step: String.raw`Заместваме дефиницията $F(n/d) = \sum_{e \mid (n/d)} f(e)$ в дясната страна на формулата за обръщане.`,
        formula: String.raw`\sum_{d \mid n} \mu(d)\,F\!\left(\frac{n}{d}\right) = \sum_{d \mid n} \mu(d) \sum_{e \mid (n/d)} f(e)`,
        reason: String.raw`Всяка двойка $(d, e)$ удовлетворява условието $d \cdot e \mid n$.`,
      },
      {
        step: String.raw`Разменяме реда на сумиране по $e \mid n$ и $d \mid (n/e)$.`,
        formula: String.raw`\sum_{e \mid n} f(e) \sum_{d \mid (n/e)} \mu(d)`,
        reason: String.raw`Условието $d \mid n$ и $e \mid (n/d)$ е напълно еквивалентно на $e \mid n$ и $d \mid (n/e)$.`,
      },
      {
        step: String.raw`Прилагаме тъждеството от стъпка 1 към вътрешната сума $\sum_{d \mid (n/e)} \mu(d)$.`,
        formula: String.raw`\sum_{d \mid (n/e)} \mu(d) = \begin{cases} 1 & \text{при } n/e = 1 \iff e = n \\ 0 & \text{при } e < n \end{cases} \implies \text{сумата е } f(n)`,
        reason: String.raw`Всеки член с $e < n$ изчезва, и остава единствено $f(n) \cdot 1 = f(n)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Обръщане на тъждеството на Гаус за $\varphi(n)$',
        formula: String.raw`\sum_{d \mid n} \varphi(d) = n \implies \varphi(n) = \sum_{d \mid n} \mu(d)\frac{n}{d}`,
        text: String.raw`Формулата на Мьобиус моментално извежда произведението на Ойлер $\varphi(n) = n \prod_{p\mid n}(1 - 1/p)$.`,
      },
      {
        title: 'Езиков превод чрез Дирихле конволюция',
        formula: String.raw`F = f * \mathbf{1} \iff f = F * \mu,\qquad \mu * \mathbf{1} = \varepsilon`,
        text: String.raw`В алгебрата на Дирихле функцията $\mu$ е точният обратен елемент на константната функция $\mathbf{1}(n) = 1$.`,
      },
      {
        title: 'Линейни сравнения и диофантови уравнения',
        formula: String.raw`ax \equiv c \pmod b \iff ax + by = c`,
        text: String.raw`Линейното сравнение има решение точно когато $d = \gcd(a,b) \mid c$, и тогава има точно $d$ неконгруентни решения по модул $b$.`,
      },
      {
        title: 'Съвършени числа и $\sigma(n)$',
        formula: String.raw`\sigma(n) = 2n \quad (\text{напр. } 6,\ 28,\ 496)`,
        text: String.raw`Четно число е съвършено точно когато има вида $2^{p-1}(2^p - 1)$ с просто число на Мерсен $2^p - 1$ (теорема на Евклид-Ойлер).`,
      },
    ],
    examples: [
      String.raw`**Диофантово уравнение $15x + 21y = 12$**: Имаме $d = \gcd(15, 21) = 3$ и $3 \mid 12$, затова има решения. Делим на $3$: $5x + 7y = 4$. От $5 \cdot 3 + 7 \cdot (-2) = 1$ умножаваме по $4$: частно решение $(x_0, y_0) = (12, -8)$ (или еквивалентно $(-2, 2)$). Общото решение е **$x = -2 + 7k,\ y = 2 - 5k$** ($k \in \mathbb{Z}$).`,
      String.raw`**Обръщане на Мьобиус за $\varphi(12)$**: Делителите на $12$ са $1, 2, 3, 4, 6, 12$, със стойности $\mu(1)=1, \mu(2)=-1, \mu(3)=-1, \mu(4)=0, \mu(6)=1, \mu(12)=0$. Тогава $\varphi(12) = 1\cdot 12 - 1\cdot 6 - 1\cdot 4 + 0\cdot 3 + 1\cdot 2 + 0\cdot 1 =$ **$4$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери всички целочислени решения на $6x + 10y = 14$ и провери дали $6x + 10y = 15$ има целочислени решения.`,
        solution: String.raw`$\gcd(6, 10) = 2$. Понеже $2 \nmid 15$, уравнението $6x + 10y = 15$ **няма целочислени решения** (лявата страна е винаги четна). За $6x + 10y = 14$ делим на $2$: $3x + 5y = 7$. Частно решение е $(x_0, y_0) = (-1, 2)$, затова общото решение е **$x = -1 + 5k,\ y = 2 - 3k$** ($k \in \mathbb{Z}$).`,
      },
      {
        question: String.raw`Изчисли $\tau(360)$, $\sigma(360)$ и $\mu(360)$ чрез разлагането на прости множители.`,
        solution: String.raw`Разлагаме $360 = 2^3 \cdot 3^2 \cdot 5^1$. Получаваме **$\tau(360) = (3+1)(2+1)(1+1) = 24$**, **$\sigma(360) = \frac{2^4-1}{1}\cdot\frac{3^3-1}{2}\cdot\frac{5^2-1}{4} = 15 \cdot 13 \cdot 6 = 1170$**, и **$\mu(360) = 0$** (понеже $2^2 \mid 360$).`,
      },
    ],
  },
  en: {
    title: 'Linear Diophantine Equations, Arithmetic Functions & Möbius Inversion',
    history: String.raw`Since Diophantus of Alexandria, mathematicians have sought integer solutions to equations like $ax + by = c$, completely resolved by the [[mathematics/arithmetic/integers/euclidean-algorithm|extended Euclidean algorithm]]. Alongside Diophantine equations sit the **multiplicative arithmetic functions**: divisor count $\tau(n)$, divisor sum $\sigma(n)$, and [[mathematics/discrete/number-theory-and-algorithms/euler-totient-and-rsa|Euler’s totient $\varphi(n)$]]. In **$1832$**, **August Ferdinand Möbius** discovered the function $\mu(n)$ and the **Möbius Inversion Formula**, recovering any $f(n)$ from its divisor sum $F(n) = \sum_{d\mid n} f(d)$.`,
    notation: [
      {
        symbol: String.raw`ax + by = c\quad (x, y \in \mathbb{Z})`,
        meaning: String.raw`**Linear Diophantine equation**: solvable in integers if and only if $d = \gcd(a, b)$ divides $c$.`,
      },
      {
        symbol: String.raw`\tau(n),\quad \sigma(n)`,
        meaning: String.raw`**Divisor functions**: $\tau(n) = \sum_{d\mid n} 1$ (number of divisors) and $\sigma(n) = \sum_{d\mid n} d$ (sum of divisors).`,
      },
      {
        symbol: String.raw`\mu(n) \in \{-1, 0, 1\}`,
        meaning: String.raw`**Möbius function**: $\mu(1)=1$, $\mu(n)=(-1)^k$ for a product of $k$ distinct primes, and $\mu(n)=0$ if $p^2 \mid n$.`,
      },
      {
        symbol: String.raw`(f * g)(n) = \sum_{d \mid n} f(d)\,g\!\left(\frac{n}{d}\right)`,
        meaning: String.raw`**Dirichlet convolution**: commutative, associative product on arithmetic functions.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Both linear Diophantine equations and multiplicative arithmetic functions are governed directly by prime factorization:`,
    axiomsList: [
      String.raw`**General solution of $ax + by = c$**: given $d = \gcd(a,b) \mid c$ and one particular solution $(x_0, y_0)$, all integer solutions are $x = x_0 + k\frac{b}{d}$, $y = y_0 - k\frac{a}{d}$ ($k \in \mathbb{Z}$).`,
      String.raw`**Multiplicativity**: $f(mn) = f(m)f(n)$ whenever $\gcd(m, n) = 1$, so values on prime powers $p^\alpha$ determine $f$ everywhere.`,
      String.raw`**Closed forms for $\tau$ and $\sigma$**: for $n = \prod p_i^{\alpha_i}$, $\tau(n) = \prod (\alpha_i + 1)$ and $\sigma(n) = \prod \frac{p_i^{\alpha_i + 1} - 1}{p_i - 1}$.`,
      String.raw`**Fundamental $\mu$-identity**: $\sum_{d \mid n} \mu(d) = \begin{cases} 1 & \text{if } n = 1 \\ 0 & \text{if } n > 1 \end{cases}$.`,
    ],
    theorem: String.raw`**Möbius Inversion Formula**: If arithmetic functions $f$ and $F$ satisfy $F(n) = \sum_{d \mid n} f(d)$ for all $n \ge 1$, then conversely $f(n) = \sum_{d \mid n} \mu(d)\,F\!\left(\frac{n}{d}\right)$.`,
    proof: [
      {
        step: String.raw`First prove the core identity $\sum_{d\mid n} \mu(d) = [n = 1]$ for $n = p_1^{\alpha_1}\cdots p_k^{\alpha_k} > 1$.`,
        formula: String.raw`\sum_{d \mid n} \mu(d) = \sum_{j=0}^{k} \binom{k}{j}(-1)^j = (1 - 1)^k = 0`,
        reason: String.raw`Every divisor divisible by a prime square has $\mu(d) = 0$, leaving only square-free divisors built by choosing $j$ of the $k$ distinct primes.`,
      },
      {
        step: String.raw`Substitute $F(n/d) = \sum_{e \mid (n/d)} f(e)$ into the right-hand side of the inversion formula.`,
        formula: String.raw`\sum_{d \mid n} \mu(d)\,F\!\left(\frac{n}{d}\right) = \sum_{d \mid n} \mu(d) \sum_{e \mid (n/d)} f(e)`,
        reason: String.raw`Each pair $(d, e)$ satisfies $d \cdot e \mid n$.`,
      },
      {
        step: String.raw`Swap the order of summation to group terms by $e \mid n$ and $d \mid (n/e)$.`,
        formula: String.raw`\sum_{e \mid n} f(e) \sum_{d \mid (n/e)} \mu(d)`,
        reason: String.raw`Summing over $d \mid n$ and $e \mid (n/d)$ visits the exact same pairs as $e \mid n$ and $d \mid (n/e)$.`,
      },
      {
        step: String.raw`Apply Step 1 to the inner sum $\sum_{d \mid (n/e)} \mu(d)$.`,
        formula: String.raw`\sum_{d \mid (n/e)} \mu(d) = \begin{cases} 1 & \text{if } n/e = 1 \iff e = n \\ 0 & \text{if } e < n \end{cases} \implies \text{sum equals } f(n)`,
        reason: String.raw`Every term with $e < n$ cancels to zero, isolating $f(n) \cdot 1 = f(n)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Inverting Gauss’s Identity for $\varphi(n)$',
        formula: String.raw`\sum_{d \mid n} \varphi(d) = n \implies \varphi(n) = \sum_{d \mid n} \mu(d)\frac{n}{d}`,
        text: String.raw`Möbius inversion immediately recovers Euler’s product formula $\varphi(n) = n \prod_{p\mid n}(1 - 1/p)$.`,
      },
      {
        title: 'Dirichlet Convolution Algebra',
        formula: String.raw`F = f * \mathbf{1} \iff f = F * \mu,\qquad \mu * \mathbf{1} = \varepsilon`,
        text: String.raw`In the Dirichlet ring, $\mu$ is the exact multiplicative inverse of the constant function $\mathbf{1}(n) = 1$.`,
      },
      {
        title: 'Linear Congruences & Diophantine Equivalence',
        formula: String.raw`ax \equiv c \pmod b \iff ax + by = c`,
        text: String.raw`A linear congruence has solutions precisely when $d = \gcd(a,b) \mid c$, yielding exactly $d$ distinct solutions modulo $b$.`,
      },
      {
        title: 'Perfect Numbers via $\sigma(n)$',
        formula: String.raw`\sigma(n) = 2n \quad (\text{e.g., } 6,\ 28,\ 496)`,
        text: String.raw`An even integer is perfect if and only if it equals $2^{p-1}(2^p - 1)$ for a Mersenne prime $2^p - 1$ (Euclid-Euler theorem).`,
      },
    ],
    examples: [
      String.raw`**Diophantine equation $15x + 21y = 12$**: Here $d = \gcd(15, 21) = 3 \mid 12$. Dividing by $3$ gives $5x + 7y = 4$. Since $5(3) + 7(-2) = 1$, scaling by $4$ gives $(12, -8)$ (or equivalently $(-2, 2)$). All integer solutions are **$x = -2 + 7k,\ y = 2 - 5k$** ($k \in \mathbb{Z}$).`,
      String.raw`**Möbius inversion for $\varphi(12)$**: The divisors of $12$ are $1, 2, 3, 4, 6, 12$ with $\mu = 1, -1, -1, 0, 1, 0$. Hence $\varphi(12) = 1(12) - 1(6) - 1(4) + 0(3) + 1(2) + 0(1) =$ **$4$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find all integer solutions of $6x + 10y = 14$, and check whether $6x + 10y = 15$ has any integer solutions.`,
        solution: String.raw`$\gcd(6, 10) = 2$. Because $2 \nmid 15$, $6x + 10y = 15$ has **no integer solutions** (left side is always even). Dividing $6x + 10y = 14$ by $2$ gives $3x + 5y = 7$ with particular solution $(-1, 2)$, so **$x = -1 + 5k,\ y = 2 - 3k$** ($k \in \mathbb{Z}$).`,
      },
      {
        question: String.raw`Compute $\tau(360)$, $\sigma(360)$, and $\mu(360)$ from prime factorization.`,
        solution: String.raw`Factor $360 = 2^3 \cdot 3^2 \cdot 5^1$. Then **$\tau(360) = (3+1)(2+1)(1+1) = 24$**, **$\sigma(360) = \frac{2^4-1}{1}\cdot\frac{3^3-1}{2}\cdot\frac{5^2-1}{4} = 15 \cdot 13 \cdot 6 = 1170$**, and **$\mu(360) = 0$** (since $2^2 \mid 360$).`,
      },
    ],
  },
  interactive: {
    type: 'diophantine-mobius-lab',
    title: {
      bg: 'Интерактивна лаборатория: диофантови уравнения и функция на Мьобиус',
      en: 'Interactive Lab: Linear Diophantine Solver & Arithmetic Functions',
    },
    intro: {
      bg: 'Изследвайте целочислените точки по правата ax + by = c и проверете на живо стойностите на τ(n), σ(n), φ(n), μ(n) и сумата ∑μ(d) върху делителите на n.',
      en: 'Inspect integer lattice points along ax + by = c and explore live values of τ(n), σ(n), φ(n), μ(n), and the divisor cancellation sum ∑μ(d).',
    },
  },
};
