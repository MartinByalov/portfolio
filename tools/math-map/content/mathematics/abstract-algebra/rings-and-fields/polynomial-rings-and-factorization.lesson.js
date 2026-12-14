// Lesson: Polynomial Rings and Factorization (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'polynomial-rings-and-factorization',
    order: 4,
    year: 1882,
    yearLabel: { bg: '1882 г.', en: '1882' },
    figure: { bg: 'Леополд Кронекер', en: 'Leopold Kronecker' },
    timelineNote: {
      bg: 'Леополд Кронекер показва как факторпръстенът F[x]/(p(x)) по неразложим полином построява ново поле, в което p(x) има корен.',
      en: 'Leopold Kronecker proves that taking the quotient ring F[x]/(p(x)) modulo an irreducible polynomial builds a field where p(x) acquires a root.',
    },
    historyImage: {
      wikiTitle: 'Leopold_Kronecker',
      caption: {
        bg: 'Леополд Кронекер (1823 - 1891), създател на конструкцията F[x]/(p(x)) за разширения на полета чрез полиноми (1882)',
        en: 'Leopold Kronecker (1823 - 1891), creator of the polynomial quotient construction F[x]/(p(x)) for field extensions (1882)',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/polynomial-roots-bezout-and-horner',
      'mathematics/abstract-algebra/rings-and-fields/rings-and-ideals',
      'mathematics/abstract-algebra/rings-and-fields/fields-and-finite-fields',
    ],
    next: ['mathematics/abstract-algebra/rings-and-fields/galois-theory-and-solvability'],
  },
  bg: {
    title: 'Пръстени от многочлени и разлагане',
    history: String.raw`Полиномите с коефициенти от едно [[mathematics/abstract-algebra/rings-and-fields/fields-and-finite-fields|поле]] $F$ (като $\mathbb{Q}$, $\mathbb{R}$ или $\mathbb{F}_2$) се държат поразително подобно на целите числа $\mathbb{Z}$: имат деление с остатък, алгоритъм на Евклид и еднозначно разлагане на „прости“ (неразложими) множители. През **$1882$ г.** немският математик **Леополд Кронекер** използва тази аналогия за един от най-красивите фокуси в алгебрата: ако един неразложим полином $p(x)$ няма корен в полето $F$ (например $x^2 + 1$ в $\mathbb{R}$), просто работим **по модул $p(x)$** във факторпръстена $F[x] / (p(x))$ и така **построяваме ново поле**, в което $p(x)$ вече има корен. Точно така от реалните числа се раждат [[mathematics/algebra/elementary/complex-numbers|комплексните числа]], а от $\mathbb{F}_2$ се раждат крайните полета в съвременната криптография.`,
    notation: [
      {
        symbol: String.raw`F[x]`,
        meaning: String.raw`**Пръстен на многочлените** с коефициенти от полето $F$: всички крайни суми $a_0 + a_1 x + \dots + a_n x^n$ с $a_i \in F$.`,
      },
      {
        symbol: String.raw`\deg(f)`,
        meaning: String.raw`**Степен на ненулев многочлен**: най-високата степен на $x$ с ненулев коефициент. За произведение важи **$\deg(f \cdot g) = \deg(f) + \deg(g)$**.`,
      },
      {
        symbol: String.raw`f(x) = q(x) g(x) + r(x)`,
        meaning: String.raw`**Евклидово деление на многочлени**: за всяко ненулево $g \in F[x]$ съществуват единствени частно $q$ и остатък $r$ с $r = 0$ или **$\deg(r) < \deg(g)$**.`,
      },
      {
        symbol: String.raw`p(x) \text{ неразложим}`,
        meaning: String.raw`**Неразложим многочлен над $F$**: многочлен от степен $\ge 1$, който не може да се запише като произведение на два многочлена от по-малка степен с коефициенти в $F$.`,
      },
      {
        symbol: String.raw`F[x] / (p(x))`,
        meaning: String.raw`**Факторпръстен по модул $p(x)$**: остатъците при деление на $p(x)$ (многочлени от степен $< \deg(p)$), събирани и умножавани по модул $p(x)$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Аналогията между целите числа $\mathbb{Z}$ и полиномния [[mathematics/abstract-algebra/rings-and-fields/rings-and-ideals|пръстен]] $F[x]$ е пълна, когато коефициентите идват от поле $F$ (защото тогава можем да делим на всеки ненулев старши коефициент):`,
    axiomsList: [
      String.raw`**Зависимост на разложимостта от полето $F$**: един и същи многочлен може да е неразложим над едно поле и разложим над по-голямо. Например $x^2 - 2$ е неразложим над $\mathbb{Q}$, но над $\mathbb{R}$ се разлага на $(x - \sqrt{2})(x + \sqrt{2})$, а $x^2 + 1$ е неразложим над $\mathbb{R}$, но над $\mathbb{C}$ е $(x - i)(x + i)$.`,
      String.raw`**Критерий за корени при степен 2 и 3**: полином от степен **$2$** или **$3$** е неразложим над $F$ **точно когато няма корен в $F$**, защото всяко негово разлагане трябва да съдържа линеен множител $(x - r)$ по [[mathematics/algebra/elementary/polynomial-roots-bezout-and-horner|теоремата на Безу]].`,
      String.raw`**Алгоритъм на Евклид за полиноми**: точно както при [[mathematics/arithmetic/integers/euclidean-algorithm|целите числа]], многократното деление с остатък намира най-големия общ делител $\gcd(f, g)$ и тъждеството на Безу $u f + v g = \gcd(f, g)$.`,
      String.raw`**Еднозначно разлагане**: всеки неконстантен многочлен в $F[x]$ се разлага еднозначно (с точност до константен множител) на произведение от неразложими многочлени.`,
    ],
    theorem: String.raw`**Теорема на Кронекер за полиномните факторпръстени**: нека $F$ е поле и $p(x) \in F[x]$ е многочлен от степен $d \ge 1$. Факторпръстенът **$F[x] / (p(x))$** е **поле точно когато $p(x)$ е неразложим над $F$**. В това ново поле класът $\alpha = x + (p(x))$ е **корен на $p$** ($p(\alpha) = 0$).`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Елементите на $F[x] / (p(x))$ са остатъците)**: по Евклидовото деление всеки многочлен $f(x)$ е сравним по модул $p(x)$ с единствен остатък $r(x)$ от степен $< d$.`,
        formula: String.raw`f(x) \equiv r(x) = c_0 + c_1 x + \dots + c_{d-1} x^{d-1} \pmod{p(x)}`,
        reason: String.raw`Ако $F = \mathbb{F}_q$ е крайно поле с $q$ елемента, всеки от $d$-те коефициента има $q$ избора, затова $F[x] / (p(x))$ има точно **$q^d$** елемента.`,
      },
      {
        step: String.raw`**Стъпка 2 (Ако $p$ е разложим, факторпръстенът има делители на нулата)**: допускаме $p(x) = a(x) b(x)$ с $1 \le \deg(a), \deg(b) < d$.`,
        formula: String.raw`\bar{a} \ne 0,\quad \bar{b} \ne 0,\quad \bar{a} \cdot \bar{b} = \overline{p} = 0`,
        reason: String.raw`Нито $a$, нито $b$ се дели на $p$, затова класовете им са ненулеви, но произведението им е $0$, което изключва $F[x] / (p(x))$ да е поле.`,
      },
      {
        step: String.raw`**Стъпка 3 (Ако $p$ е неразложим, всеки ненулев остатък е обратим)**: вземаме ненулев остатък $r(x)$ ($\deg(r) < d$). Понеже $p$ е неразложим и не дели $r$, имаме $\gcd(r, p) = 1$.`,
        formula: String.raw`u(x) r(x) + v(x) p(x) = 1 \implies \bar{u} \cdot \bar{r} = 1 \text{ в } F[x] / (p(x))`,
        reason: String.raw`Разширеният алгоритъм на Евклид в $F[x]$ дава конкретен многочлен $u(x)$, чийто клас е точният мултипликативен обратен на $\bar{r}$. Затова $F[x] / (p(x))$ е поле.`,
      },
      {
        step: String.raw`**Стъпка 4 (Новият елемент $\alpha = \bar{x}$ е корен на $p$)**: заместваме $\alpha = x + (p(x))$ в полинома $p$.`,
        formula: String.raw`p(\alpha) = p(x) + (p(x)) = 0 + (p(x)) = 0`,
        reason: String.raw`Понеже в $F[x] / (p(x))$ всяко кратно на $p(x)$ е нула, самото $\alpha = \bar{x}$ анулира $p$, без да има нужда да „измисляме“ числа от нищото.`,
      },
    ],
    keyProperties: [
      {
        title: 'Комплексните числа като факторпръстен',
        formula: String.raw`\mathbb{R}[x] / (x^2 + 1) \cong \mathbb{C},\qquad \bar{x}^2 = -1`,
        text: String.raw`[[mathematics/algebra/elementary/complex-numbers|Имагинерната единица $i$]] не е загадка: тя е просто остатъкът $x$ при делене на полиноми по модул неразложимия полином $x^2 + 1$.`,
      },
      {
        title: 'Конструиране на крайни полета $\mathbb{F}_{p^d}$',
        formula: String.raw`\mathbb{F}_2[x] / (x^2 + x + 1) \cong \mathbb{F}_4`,
        text: String.raw`Над $\mathbb{F}_2$ полиномът $x^2 + x + 1$ няма корени ($0^2+0+1=1$, $1^2+1+1=1$), затова е неразложим и поражда 4-елементното поле $\mathbb{F}_4 = \{0, 1, \alpha, \alpha + 1\}$.`,
      },
      {
        title: 'Полето $\mathbb{F}_{2^8}$ в стандарта AES',
        formula: String.raw`\mathbb{F}_{256} = \mathbb{F}_2[x] / (x^8 + x^4 + x^3 + x + 1)`,
        text: String.raw`Съвременното шифроване AES представя всеки байт (8 бита) като полином от степен $\le 7$ над $\mathbb{F}_2$ и умножава байтовете по модул този неразложим полином.`,
      },
      {
        title: 'Критерий на Айзенщайн над $\mathbb{Q}$',
        formula: String.raw`p \nmid a_n,\quad p \mid a_i\ (i < n),\quad p^2 \nmid a_0 \implies f \text{ неразложим над } \mathbb{Q}`,
        text: String.raw`Бърз аритметичен тест за неразложимост: например за $x^4 + 2x + 2$ с $p = 2$ критерият веднага гарантира, че полиномът не се разлага над $\mathbb{Q}$.`,
      },
    ],
    examples: [
      String.raw`Умножаваме $(2x + 3)$ и $(x - 1)$ в $\mathbb{R}[x] / (x^2 + 1)$. Обикновеното произведение е $2x^2 + x - 3$. Заместваме **$x^2 \equiv -1 \pmod{x^2 + 1}$** и получаваме $2(-1) + x - 3 =$ **$x - 5$**. Сравни с комплексните числа: $(3 + 2i)(-1 + i) = -3 + 3i - 2i + 2i^2 =$ **$-5 + i$**, абсолютно същият резултат.`,
      String.raw`Проверяваме неразложимостта на $p(x) = x^3 + x + 1$ над $\mathbb{F}_2 = \{0, 1\}$. Понеже степента е **$3$**, достатъчно е да проверим за корени: $p(0) = 1 \ne 0$ и $p(1) = 1 + 1 + 1 = 1 \ne 0$. Няма корени в $\mathbb{F}_2$, затова $p(x)$ е неразложим и $\mathbb{F}_2[x] / (x^3 + x + 1)$ е крайното поле **$\mathbb{F}_8$** с $2^3 = 8$ елемента.`,
    ],
    exercises: [
      {
        question: String.raw`В полето $\mathbb{F}_4 = \mathbb{F}_2[x] / (x^2 + x + 1)$ (където $\alpha^2 = \alpha + 1$ и $1 + 1 = 0$) намери произведението $\alpha \cdot (\alpha + 1)$ и обратния елемент на $\alpha$.`,
        solution: String.raw`Пресмятаме $\alpha(\alpha + 1) = \alpha^2 + \alpha$. Понеже $\alpha^2 = \alpha + 1$ в $\mathbb{F}_4$, имаме $(\alpha + 1) + \alpha = 2\alpha + 1 =$ **$1$** (защото $2 = 0$ в $\mathbb{F}_2$). Следователно произведението е **$1$**, а обратният елемент на $\alpha$ е **$\alpha^{-1} = \alpha + 1$**.`,
      },
      {
        question: String.raw`Провери дали полиномът $f(x) = x^2 + 1$ е неразложим над $\mathbb{F}_5 = \{0, 1, 2, 3, 4\}$.`,
        solution: String.raw`Заместваме елементите на $\mathbb{F}_5$: $f(2) = 2^2 + 1 = 5 \equiv 0 \pmod{5}$ и $f(3) = 3^2 + 1 = 10 \equiv 0 \pmod{5}$. Следователно $x^2 + 1 \equiv (x - 2)(x - 3) \pmod{5}$ е **разложим** над $\mathbb{F}_5$.`,
      },
    ],
  },
  en: {
    title: 'Polynomial Rings and Factorization',
    history: String.raw`Polynomials with coefficients from a [[mathematics/abstract-algebra/rings-and-fields/fields-and-finite-fields|field]] $F$ (such as $\mathbb{Q}$, $\mathbb{R}$, or $\mathbb{F}_2$) mirror the integers $\mathbb{Z}$ with uncanny precision: they support division with remainder, the Euclidean algorithm, and unique factorization into irreducible “prime” polynomials. In **$1882$**, German mathematician **Leopold Kronecker** turned this parallel into one of algebra’s signature constructions: whenever an irreducible polynomial $p(x)$ has no root in $F$ (like $x^2 + 1$ over $\mathbb{R}$), working **modulo $p(x)$** in the quotient ring $F[x] / (p(x))$ **builds a brand-new field** where $p(x)$ gains a root. That exact mechanism constructs the [[mathematics/algebra/elementary/complex-numbers|complex numbers]] from $\mathbb{R}$ and the finite fields powering modern cryptography from $\mathbb{F}_2$.`,
    notation: [
      {
        symbol: String.raw`F[x]`,
        meaning: String.raw`**Polynomial ring** over a field $F$: all finite sums $a_0 + a_1 x + \dots + a_n x^n$ with coefficients $a_i \in F$.`,
      },
      {
        symbol: String.raw`\deg(f)`,
        meaning: String.raw`**Degree of a nonzero polynomial**: the highest exponent of $x$ with a nonzero coefficient, obeying **$\deg(f \cdot g) = \deg(f) + \deg(g)$**.`,
      },
      {
        symbol: String.raw`f(x) = q(x) g(x) + r(x)`,
        meaning: String.raw`**Polynomial Euclidean division**: for any nonzero $g \in F[x]$, there exist unique quotient $q$ and remainder $r$ with $r = 0$ or **$\deg(r) < \deg(g)$**.`,
      },
      {
        symbol: String.raw`p(x) \text{ irreducible}`,
        meaning: String.raw`**Irreducible polynomial over $F$**: a polynomial of degree $\ge 1$ that cannot be factored into two lower-degree polynomials with coefficients in $F$.`,
      },
      {
        symbol: String.raw`F[x] / (p(x))`,
        meaning: String.raw`**Quotient ring modulo $p(x)$**: the remainders upon division by $p(x)$ (polynomials of degree $< \deg(p)$), added and multiplied modulo $p(x)$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The parallel between the integers $\mathbb{Z}$ and the polynomial [[mathematics/abstract-algebra/rings-and-fields/rings-and-ideals|ring]] $F[x]$ holds completely whenever coefficients come from a field $F$ (allowing division by any nonzero leading coefficient):`,
    axiomsList: [
      String.raw`**Irreducibility depends on the base field $F$**: the same polynomial can be irreducible over one field and factor over a larger one. For example, $x^2 - 2$ is irreducible over $\mathbb{Q}$ yet splits as $(x - \sqrt{2})(x + \sqrt{2})$ over $\mathbb{R}$, while $x^2 + 1$ is irreducible over $\mathbb{R}$ yet splits as $(x - i)(x + i)$ over $\mathbb{C}$.`,
      String.raw`**Root test for degrees 2 and 3**: a polynomial of degree **$2$** or **$3$** is irreducible over $F$ **if and only if it has no root in $F$**, because any factorization must include a linear factor $(x - r)$ by [[mathematics/algebra/elementary/polynomial-roots-bezout-and-horner|Bézout’s Remainder Theorem]].`,
      String.raw`**Euclidean algorithm for polynomials**: just as for [[mathematics/arithmetic/integers/euclidean-algorithm|integers]], repeated polynomial division computes $\gcd(f, g)$ and yields Bézout’s identity $u f + v g = \gcd(f, g)$.`,
      String.raw`**Unique factorization**: every nonconstant polynomial in $F[x]$ factors uniquely (up to nonzero scalar factors) into irreducible polynomials.`,
    ],
    theorem: String.raw`**Kronecker’s Quotient Field Theorem**: let $F$ be a field and $p(x) \in F[x]$ have degree $d \ge 1$. The quotient ring **$F[x] / (p(x))$** is a **field if and only if $p(x)$ is irreducible over $F$**. Inside this new field, the coset $\alpha = x + (p(x))$ is a **root of $p$** ($p(\alpha) = 0$).`,
    proof: [
      {
        step: String.raw`**Step 1 (Elements of $F[x] / (p(x))$ are remainders)**: by polynomial Euclidean division, every $f(x)$ reduces modulo $p(x)$ to a unique remainder $r(x)$ of degree $< d$.`,
        formula: String.raw`f(x) \equiv r(x) = c_0 + c_1 x + \dots + c_{d-1} x^{d-1} \pmod{p(x)}`,
        reason: String.raw`When $F = \mathbb{F}_q$ has $q$ elements, each of the $d$ coefficients has $q$ choices, giving exactly **$q^d$** elements in $F[x] / (p(x))$.`,
      },
      {
        step: String.raw`**Step 2 (Reducible $p$ creates zero divisors)**: suppose $p(x) = a(x) b(x)$ with $1 \le \deg(a), \deg(b) < d$.`,
        formula: String.raw`\bar{a} \ne 0,\quad \bar{b} \ne 0,\quad \bar{a} \cdot \bar{b} = \overline{p} = 0`,
        reason: String.raw`Neither $a$ nor $b$ is divisible by $p$, so both cosets are nonzero yet their product is $0$, preventing $F[x] / (p(x))$ from being a field.`,
      },
      {
        step: String.raw`**Step 3 (Irreducible $p$ makes every nonzero remainder invertible)**: let $r(x)$ be a nonzero remainder ($\deg(r) < d$). Since $p$ is irreducible and does not divide $r$, we have $\gcd(r, p) = 1$.`,
        formula: String.raw`u(x) r(x) + v(x) p(x) = 1 \implies \bar{u} \cdot \bar{r} = 1 \text{ in } F[x] / (p(x))`,
        reason: String.raw`The extended Euclidean algorithm in $F[x]$ explicitly produces $u(x)$ whose coset is the multiplicative inverse of $\bar{r}$. Therefore $F[x] / (p(x))$ is a field.`,
      },
      {
        step: String.raw`**Step 4 (The new element $\alpha = \bar{x}$ satisfies $p(\alpha) = 0$)**: evaluate $p$ at $\alpha = x + (p(x))$.`,
        formula: String.raw`p(\alpha) = p(x) + (p(x)) = 0 + (p(x)) = 0`,
        reason: String.raw`Because every multiple of $p(x)$ vanishes in $F[x] / (p(x))$, the coset $\alpha = \bar{x}$ is automatically a root of $p$, built rigorously from polynomials alone.`,
      },
    ],
    keyProperties: [
      {
        title: 'Complex numbers as a polynomial quotient',
        formula: String.raw`\mathbb{R}[x] / (x^2 + 1) \cong \mathbb{C},\qquad \bar{x}^2 = -1`,
        text: String.raw`The [[mathematics/algebra/elementary/complex-numbers|imaginary unit $i$]] is no mystery: it is simply the remainder $x$ when polynomials are computed modulo the irreducible polynomial $x^2 + 1$.`,
      },
      {
        title: 'Building finite fields $\mathbb{F}_{p^d}$',
        formula: String.raw`\mathbb{F}_2[x] / (x^2 + x + 1) \cong \mathbb{F}_4`,
        text: String.raw`Over $\mathbb{F}_2$, the polynomial $x^2 + x + 1$ has no roots ($0^2+0+1=1$, $1^2+1+1=1$), so it is irreducible and constructs the $4$-element field $\mathbb{F}_4 = \{0, 1, \alpha, \alpha + 1\}$.`,
      },
      {
        title: 'The field $\mathbb{F}_{2^8}$ inside AES encryption',
        formula: String.raw`\mathbb{F}_{256} = \mathbb{F}_2[x] / (x^8 + x^4 + x^3 + x + 1)`,
        text: String.raw`Modern AES encryption encodes each byte ($8$ bits) as a degree-$\le 7$ polynomial over $\mathbb{F}_2$ and multiplies bytes modulo this irreducible polynomial.`,
      },
      {
        title: 'Eisenstein’s irreducibility criterion over $\mathbb{Q}$',
        formula: String.raw`p \nmid a_n,\quad p \mid a_i\ (i < n),\quad p^2 \nmid a_0 \implies f \text{ irreducible over } \mathbb{Q}`,
        text: String.raw`A fast arithmetic test: for $x^4 + 2x + 2$ with prime $p = 2$, Eisenstein’s criterion immediately certifies irreducibility over $\mathbb{Q}$.`,
      },
    ],
    examples: [
      String.raw`Multiply $(2x + 3)$ and $(x - 1)$ inside $\mathbb{R}[x] / (x^2 + 1)$. The raw product is $2x^2 + x - 3$. Substituting **$x^2 \equiv -1 \pmod{x^2 + 1}$** gives $2(-1) + x - 3 =$ **$x - 5$**. Compare with complex numbers: $(3 + 2i)(-1 + i) = -3 + 3i - 2i + 2i^2 =$ **$-5 + i$**, the exact same result.`,
      String.raw`Test irreducibility of $p(x) = x^3 + x + 1$ over $\mathbb{F}_2 = \{0, 1\}$. Since the degree is **$3$**, checking for roots suffices: $p(0) = 1 \ne 0$ and $p(1) = 1 + 1 + 1 = 1 \ne 0$. With no roots in $\mathbb{F}_2$, $p(x)$ is irreducible and $\mathbb{F}_2[x] / (x^3 + x + 1)$ builds the finite field **$\mathbb{F}_8$** of $2^3 = 8$ elements.`,
    ],
    exercises: [
      {
        question: String.raw`Inside the finite field $\mathbb{F}_4 = \mathbb{F}_2[x] / (x^2 + x + 1)$ (where $\alpha^2 = \alpha + 1$ and $1 + 1 = 0$), compute $\alpha \cdot (\alpha + 1)$ and find $\alpha^{-1}$.`,
        solution: String.raw`Expand $\alpha(\alpha + 1) = \alpha^2 + \alpha$. Replacing $\alpha^2$ by $\alpha + 1$ gives $(\alpha + 1) + \alpha = 2\alpha + 1 =$ **$1$** (since $2 = 0$ in $\mathbb{F}_2$). Therefore the product equals **$1$**, and the inverse of $\alpha$ is **$\alpha^{-1} = \alpha + 1$**.`,
      },
      {
        question: String.raw`Determine whether $f(x) = x^2 + 1$ is irreducible over $\mathbb{F}_5 = \{0, 1, 2, 3, 4\}$.`,
        solution: String.raw`Evaluate over $\mathbb{F}_5$: $f(2) = 2^2 + 1 = 5 \equiv 0 \pmod{5}$ and $f(3) = 3^2 + 1 = 10 \equiv 0 \pmod{5}$. Hence $x^2 + 1 \equiv (x - 2)(x - 3) \pmod{5}$ is **reducible** over $\mathbb{F}_5$.`,
      },
    ],
  },
  interactive: {
    type: 'poly-mod-lab',
    title: {
      bg: 'Лаборатория за умножение в ℝ[x]/(x² + 1) и 𝔽₂[x]/(x² + x + 1)',
      en: 'Polynomial Quotient Ring & Field Builder Lab',
    },
    intro: {
      bg: String.raw`Задай линейни полиноми $(a x + b)$ и $(c x + d)$ и виж как делението по модул неразложим полином $x^2 + 1$ възпроизвежда точно умножението на комплексни числа (или превключи към крайното поле $\mathbb{F}_4$).`,
      en: String.raw`Set linear polynomials $(a x + b)$ and $(c x + d)$ to see how reduction modulo $x^2 + 1$ reproduces complex multiplication identically, or switch to the finite field $\mathbb{F}_4 = \mathbb{F}_2[x]/(x^2 + x + 1)$.`,
    },
  },
};
