// Lesson: Rings and Ideals (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'rings-and-ideals',
    order: 1,
    year: 1921,
    yearLabel: { bg: '1921 г.', en: '1921' },
    figure: { bg: 'Еми Ньотер', en: 'Emmy Noether' },
    timelineNote: {
      bg: 'Еми Ньотер публикува основополагащия труд „Теория на идеалите в области на пръстени“, с който изгражда съвременната теория на пръстените.',
      en: 'Emmy Noether publishes Idealtheorie in Ringbereichen, establishing modern abstract ring and ideal theory.',
    },
    historyImage: {
      wikiTitle: 'Emmy_Noether',
      caption: {
        bg: 'Еми Ньотер (1882 - 1935), чийто труд от 1921 г. превръща пръстените и идеалите в единен език на висшата алгебра',
        en: 'Emmy Noether (1882 - 1935), whose 1921 paper unified ring and ideal theory into the foundation of modern algebra',
      },
    },
    prerequisites: [
      'mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry',
      'mathematics/arithmetic/integers/modular-arithmetic',
      'mathematics/algebra/elementary/polynomials-and-identities',
    ],
    next: ['mathematics/abstract-algebra/rings-and-fields/fields-and-finite-fields'],
  },
  bg: {
    title: 'Пръстени и идеали',
    history: String.raw`Целите числа $\mathbb{Z}$, многочлените $\mathbb{R}[x]$ и квадратните матрици имат нещо важно отвъд едната операция в групата: в тях можем едновременно да **събираме** и да **умножаваме**, но не винаги можем да делим. Например при целите числа можем да разделим **$6$** на **$3$**, но **$3$** няма цяло обратно число. През **$1921$ г.** немската математичка **Еми Ньотер** показва, че ако отделим най-важните правила за събиране, умножение и дистрибутивност, получаваме структурата **пръстен**, а нейните специални подмножества (**идеалите**) обясняват наведнъж делимостта при числата, многочлените и алгебричната геометрия.`,
    notation: [
      {
        symbol: String.raw`(R, +, \cdot)`,
        meaning: String.raw`**Пръстен**: множество $R$ с две операции, събиране $+$ и умножение $\cdot$, в което $(R, +)$ е [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|абелева група]], умножението е асоциативно и двете операции се свързват чрез дистрибутивния закон.`,
      },
      {
        symbol: String.raw`R^{\times}`,
        meaning: String.raw`**Множество на обратимите елементи (единиците)**: онези $u \in R$, за които съществува $v \in R$ с $u \cdot v = v \cdot u = 1$. В $\mathbb{Z}$ единствените обратими елементи са **$1$** и **$-1$**.`,
      },
      {
        symbol: String.raw`a \cdot b = 0\ (a, b \ne 0)`,
        meaning: String.raw`**Делители на нулата**: два ненулеви елемента, чието произведение е **$0$**. Например в $\mathbb{Z}_6$ важи **$2 \cdot 3 \equiv 0 \pmod{6}$**, въпреки че $2 \ne 0$ и $3 \ne 0$.`,
      },
      {
        symbol: String.raw`I \trianglelefteq R`,
        meaning: String.raw`**Идеал в комутативен пръстен $R$**: подгрупа на $(R, +)$, която „поглъща“ умножението с всеки елемент от целия пръстен: за всяко $r \in R$ и $a \in I$ важи **$r \cdot a \in I$**.`,
      },
      {
        symbol: String.raw`R / I`,
        meaning: String.raw`**Факторпръстен**: множеството на съседните класове $r + I$ с естествено събиране и умножение. Например $\mathbb{Z} / n\mathbb{Z}$ е точно пръстенът на остатъците $\mathbb{Z}_n$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Нека $R$ е непразно множество с операции събиране $+$ и умножение $\cdot$. Наричаме $(R, +, \cdot)$ **комутативен пръстен с единица $1 \ne 0$**, когато са изпълнени следните условия:`,
    axiomsList: [
      String.raw`**Абелева група по събиране**: $(R, +)$ е комутативна група с неутрален елемент **$0$** и противоположен елемент $-a$ за всяко $a \in R$.`,
      String.raw`**Асоциативно и комутативно умножение с единица**: за всички $a, b, c \in R$ важи $(a b) c = a (b c)$, $a b = b a$ и съществува $1 \in R$ с $1 \cdot a = a$.`,
      String.raw`**Дистрибутивен закон**: за всички $a, b, c \in R$ умножението се разкрива спрямо събирането: **$a(b + c) = a b + a c$**. От тук директно следва $0 \cdot a = 0$ за всяко $a \in R$.`,
      String.raw`**Област на цялост**: комутативен пръстен с единица, в който **няма делители на нулата** (ако $a b = 0$, то $a = 0$ или $b = 0$). Целите числа $\mathbb{Z}$ и [[mathematics/algebra/elementary/polynomials-and-identities|многочлените]] $\mathbb{R}[x]$ са области на цялост.`,
    ],
    theorem: String.raw`**Критерий за делители на нулата и обратими елементи в $\mathbb{Z}_n$**: в пръстена на остатъците $(\mathbb{Z}_n, +_n, \cdot_n)$ един ненулев елемент $a$ е **обратим** точно когато **$\gcd(a, n) = 1$**, и е **делител на нулата** точно когато **$\gcd(a, n) > 1$**. Следователно $\mathbb{Z}_n$ е област на цялост точно когато **$n$ е просто число**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Случай $\gcd(a, n) = 1$)**: по тъждеството на Безу от алгоритъма на Евклид съществуват цели числа $u$ и $v$ с $a u + n v = 1$.`,
        formula: String.raw`a u + n v = 1 \implies a \cdot u \equiv 1 \pmod{n}`,
        reason: String.raw`Остатъкът на $u$ по модул $n$ е обратното на $a$ в $\mathbb{Z}_n$. Освен това обратим елемент никога не може да е делител на нулата: ако $a b \equiv 0$, умножаваме с $u$ и получаваме $b \equiv u a b \equiv 0 \pmod{n}$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Случай $d = \gcd(a, n) > 1$)**: записваме $a = d \cdot a_1$ и разглеждаме числото $b = n / d$, което удовлетворява $1 \le b < n$.`,
        formula: String.raw`a \cdot b = (d \cdot a_1) \cdot \frac{n}{d} = a_1 \cdot n \equiv 0 \pmod{n}`,
        reason: String.raw`Тук нито $a$, нито $b$ са нула в $\mathbb{Z}_n$, но произведението им е нула. Следователно $a$ е делител на нулата и не може да има обратно.`,
      },
      {
        step: String.raw`**Стъпка 3 (Кога $\mathbb{Z}_n$ е област на цялост)**: $\mathbb{Z}_n$ няма делители на нулата точно когато за всяко $a \in \{1, 2, \dots, n - 1\}$ важи $\gcd(a, n) = 1$.`,
        formula: String.raw`\big(\forall a \in \{1, \dots, n - 1\}:\ \gcd(a, n) = 1\big) \iff n \text{ е просто число}`,
        reason: String.raw`Ако $n = p \cdot q$ е съставно ($1 < p, q < n$), то $p \cdot q \equiv 0 \pmod{n}$ дава делители на нулата. Ако $n$ е просто, всички ненулеви елементи са обратими.`,
      },
    ],
    keyProperties: [
      {
        title: 'Главни идеали в ℤ',
        formula: String.raw`n\mathbb{Z} = \{n k \mid k \in \mathbb{Z}\} \trianglelefteq \mathbb{Z}`,
        text: String.raw`Всички кратни на дадено число $n$ образуват идеал в $\mathbb{Z}$: сборът на две кратни на $n$ е кратен на $n$, а умножението с което и да е цяло число остава кратно на $n$.`,
      },
      {
        title: 'Пръстен на многочлените ℝ[x]',
        formula: String.raw`f(x) \cdot g(x) = 0 \implies f(x) = 0 \text{ или } g(x) = 0`,
        text: String.raw`В [[mathematics/algebra/elementary/polynomials-and-identities|пръстена на многочлените]] степента на произведението е сбор от степените, затова няма делители на нулата, а единствените обратими елементи са ненулевите константи.`,
      },
      {
        title: 'Некомутативен пръстен на матриците M₂(ℝ)',
        formula: String.raw`A \cdot B \ne B \cdot A,\qquad \begin{pmatrix}1 & 0\\ 0 & 0\end{pmatrix}\begin{pmatrix}0 & 0\\ 0 & 1\end{pmatrix} = \begin{pmatrix}0 & 0\\ 0 & 0\end{pmatrix}`,
        text: String.raw`Квадратните матрици $2 \times 2$ образуват некомутативен пръстен с делители на нулата, а обратимите елементи в него са точно матриците с $\det(A) \ne 0$.`,
      },
      {
        title: 'Закон за съкращаване в област на цялост',
        formula: String.raw`a \ne 0 \text{ и } a b = a c \implies a(b - c) = 0 \implies b = c`,
        text: String.raw`Липсата на делители на нулата е точно условието, което ни позволява да съкращаваме общ ненулев множител в уравнения.`,
      },
    ],
    examples: [
      String.raw`В пръстена $\mathbb{Z}_6 = \{0, 1, 2, 3, 4, 5\}$ проверяваме всеки ненулев елемент. Числата **$1$** и **$5$** са взаимно прости с **$6$**, затова са **обратими** ($1 \cdot 1 \equiv 1$ и $5 \cdot 5 = 25 \equiv 1 \pmod{6}$). Числата **$2, 3, 4$** имат общ делител с **$6$**, затова са **делители на нулата**: $2 \cdot 3 \equiv 0$ и $4 \cdot 3 \equiv 0 \pmod{6}$.`,
      String.raw`В пръстена $\mathbb{Z}_5 = \{0, 1, 2, 3, 4\}$ модулът **$5$** е прост, затова няма нито един делител на нулата, а всеки ненулев елемент има обратно: $1^{-1} = 1$, $2^{-1} = 3$, $3^{-1} = 2$, $4^{-1} = 4$.`,
    ],
    exercises: [
      {
        question: String.raw`В пръстена $\mathbb{Z}_8$ раздели ненулевите елементи $\{1, 2, 3, 4, 5, 6, 7\}$ на обратими елементи и делители на нулата.`,
        solution: String.raw`Нечетните числа **$\{1, 3, 5, 7\}$** са взаимно прости с **$8$**, затова са **обратими** (всяко е обратно на самото себе си: $3 \cdot 3 = 9 \equiv 1$, $5 \cdot 5 = 25 \equiv 1$, $7 \cdot 7 = 49 \equiv 1 \pmod{8}$). Четните числа **$\{2, 4, 6\}$** са **делители на нулата** ($2 \cdot 4 = 8 \equiv 0$, $4 \cdot 4 = 16 \equiv 0$, $6 \cdot 4 = 24 \equiv 0 \pmod{8}$).`,
      },
      {
        question: String.raw`Реши уравнението $2x \equiv 4 \pmod{6}$ в $\mathbb{Z}_6$ и обясни защо то има повече от едно решение.`,
        solution: String.raw`Проверяваме всички остатъци от $0$ до $5$: $2 \cdot 2 = 4$ и $2 \cdot 5 = 10 \equiv 4 \pmod{6}$, затова решенията са **$x = 2$** и **$x = 5$**. Получаваме две решения, защото **$2$** е делител на нулата в $\mathbb{Z}_6$ и не можем да съкратим на него.`,
      },
    ],
  },
  en: {
    title: 'Rings and Ideals',
    history: String.raw`The integers $\mathbb{Z}$, polynomials $\mathbb{R}[x]$, and square matrices go beyond a single group operation: we can both **add** and **multiply**, yet division is not always possible. Inside $\mathbb{Z}$, we can divide **$6$** by **$3$**, yet **$3$** has no integer reciprocal. In **$1921$**, German mathematician **Emmy Noether** distilled the essential laws of addition, multiplication, and distributivity into abstract **ring theory**, showing how special subsets called **ideals** unify divisibility across numbers, polynomials, and algebraic geometry.`,
    notation: [
      {
        symbol: String.raw`(R, +, \cdot)`,
        meaning: String.raw`**Ring**: a set $R$ with addition $+$ and multiplication $\cdot$ such that $(R, +)$ is an [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|abelian group]], multiplication is associative, and both operations obey the distributive law.`,
      },
      {
        symbol: String.raw`R^{\times}`,
        meaning: String.raw`**Group of units (invertible elements)**: all $u \in R$ for which there exists $v \in R$ with $u \cdot v = v \cdot u = 1$. In $\mathbb{Z}$, the only units are **$1$** and **$-1$**.`,
      },
      {
        symbol: String.raw`a \cdot b = 0\ (a, b \ne 0)`,
        meaning: String.raw`**Zero divisors**: two nonzero elements whose product equals **$0$**. For instance, in $\mathbb{Z}_6$ we have **$2 \cdot 3 \equiv 0 \pmod{6}$** even though $2 \ne 0$ and $3 \ne 0$.`,
      },
      {
        symbol: String.raw`I \trianglelefteq R`,
        meaning: String.raw`**Ideal in a commutative ring $R$**: an additive subgroup that absorbs multiplication from the whole ring, meaning **$r \cdot a \in I$** for every $r \in R$ and $a \in I$.`,
      },
      {
        symbol: String.raw`R / I`,
        meaning: String.raw`**Quotient ring**: the ring of cosets $r + I$ with coset addition and multiplication. For example, $\mathbb{Z} / n\mathbb{Z}$ is precisely the modular ring $\mathbb{Z}_n$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Let $R$ be a nonempty set with addition $+$ and multiplication $\cdot$. We call $(R, +, \cdot)$ a **commutative ring with unity $1 \ne 0$** when the following axioms hold:`,
    axiomsList: [
      String.raw`**Abelian group under addition**: $(R, +)$ is a commutative group with additive identity **$0$** and additive inverse $-a$ for every $a \in R$.`,
      String.raw`**Associative and commutative multiplication with $1$**: for all $a, b, c \in R$, $(a b) c = a (b c)$, $a b = b a$, and there exists $1 \in R$ with $1 \cdot a = a$.`,
      String.raw`**Distributive law**: multiplication distributes over addition, **$a(b + c) = a b + a c$**, for all $a, b, c \in R$. This directly forces $0 \cdot a = 0$ for every $a \in R$.`,
      String.raw`**Integral domain**: a commutative ring with unity that has **no zero divisors** ($a b = 0 \implies a = 0$ or $b = 0$). Both $\mathbb{Z}$ and [[mathematics/algebra/elementary/polynomials-and-identities|polynomials]] $\mathbb{R}[x]$ are integral domains.`,
    ],
    theorem: String.raw`**Criterion for Zero Divisors and Units in $\mathbb{Z}_n$**: in the modular ring $(\mathbb{Z}_n, +_n, \cdot_n)$, a nonzero element $a$ is a **unit** if and only if **$\gcd(a, n) = 1$**, and a **zero divisor** if and only if **$\gcd(a, n) > 1$**. Consequently, $\mathbb{Z}_n$ is an integral domain if and only if **$n$ is prime**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Case $\gcd(a, n) = 1$)**: by Bézout’s identity from the Euclidean algorithm, there exist integers $u$ and $v$ with $a u + n v = 1$.`,
        formula: String.raw`a u + n v = 1 \implies a \cdot u \equiv 1 \pmod{n}`,
        reason: String.raw`The remainder of $u$ modulo $n$ is the multiplicative inverse of $a$ in $\mathbb{Z}_n$. Moreover, a unit can never be a zero divisor: if $a b \equiv 0$, multiplying by $u$ forces $b \equiv u a b \equiv 0 \pmod{n}$.`,
      },
      {
        step: String.raw`**Step 2 (Case $d = \gcd(a, n) > 1$)**: write $a = d \cdot a_1$ and define $b = n / d$, so $1 \le b < n$.`,
        formula: String.raw`a \cdot b = (d \cdot a_1) \cdot \frac{n}{d} = a_1 \cdot n \equiv 0 \pmod{n}`,
        reason: String.raw`Neither $a$ nor $b$ is zero in $\mathbb{Z}_n$, yet their product is zero. Therefore $a$ is a zero divisor and cannot have an inverse.`,
      },
      {
        step: String.raw`**Step 3 (When $\mathbb{Z}_n$ is an integral domain)**: $\mathbb{Z}_n$ lacks zero divisors precisely when $\gcd(a, n) = 1$ for every $a \in \{1, 2, \dots, n - 1\}$.`,
        formula: String.raw`\big(\forall a \in \{1, \dots, n - 1\}:\ \gcd(a, n) = 1\big) \iff n \text{ is prime}`,
        reason: String.raw`If $n = p \cdot q$ is composite ($1 < p, q < n$), then $p \cdot q \equiv 0 \pmod{n}$ produces zero divisors. When $n$ is prime, every nonzero element is invertible.`,
      },
    ],
    keyProperties: [
      {
        title: 'Principal ideals in ℤ',
        formula: String.raw`n\mathbb{Z} = \{n k \mid k \in \mathbb{Z}\} \trianglelefteq \mathbb{Z}`,
        text: String.raw`All multiples of a fixed integer $n$ form an ideal in $\mathbb{Z}$: sums of multiples remain multiples, and multiplying by any integer keeps the product inside $n\mathbb{Z}$.`,
      },
      {
        title: 'Polynomial ring ℝ[x]',
        formula: String.raw`f(x) \cdot g(x) = 0 \implies f(x) = 0 \text{ or } g(x) = 0`,
        text: String.raw`In the [[mathematics/algebra/elementary/polynomials-and-identities|polynomial ring]], degrees add under multiplication, so there are no zero divisors and the only units are nonzero constants.`,
      },
      {
        title: 'Non-commutative matrix ring M₂(ℝ)',
        formula: String.raw`A \cdot B \ne B \cdot A,\qquad \begin{pmatrix}1 & 0\\ 0 & 0\end{pmatrix}\begin{pmatrix}0 & 0\\ 0 & 1\end{pmatrix} = \begin{pmatrix}0 & 0\\ 0 & 0\end{pmatrix}`,
        text: String.raw`Square $2 \times 2$ matrices form a non-commutative ring with zero divisors, whose units are precisely the matrices with $\det(A) \ne 0$.`,
      },
      {
        title: 'Cancellation in an integral domain',
        formula: String.raw`a \ne 0 \text{ and } a b = a c \implies a(b - c) = 0 \implies b = c`,
        text: String.raw`Having no zero divisors is the exact property that makes canceling a common nonzero factor valid.`,
      },
    ],
    examples: [
      String.raw`In $\mathbb{Z}_6 = \{0, 1, 2, 3, 4, 5\}$, test each nonzero element. Both **$1$** and **$5$** are coprime to **$6$**, so they are **units** ($1 \cdot 1 \equiv 1$ and $5 \cdot 5 = 25 \equiv 1 \pmod{6}$). Meanwhile **$2, 3, 4$** share factors with **$6$**, so they are **zero divisors**: $2 \cdot 3 \equiv 0$ and $4 \cdot 3 \equiv 0 \pmod{6}$.`,
      String.raw`In $\mathbb{Z}_5 = \{0, 1, 2, 3, 4\}$, the modulus **$5$** is prime, so zero divisors vanish and every nonzero element has an inverse: $1^{-1} = 1$, $2^{-1} = 3$, $3^{-1} = 2$, $4^{-1} = 4$.`,
    ],
    exercises: [
      {
        question: String.raw`In the ring $\mathbb{Z}_8$, partition the nonzero elements $\{1, 2, 3, 4, 5, 6, 7\}$ into units and zero divisors.`,
        solution: String.raw`The odd residues **$\{1, 3, 5, 7\}$** are coprime to **$8$**, so they are **units** (each is its own inverse: $3^2 = 9 \equiv 1$, $5^2 = 25 \equiv 1$, $7^2 = 49 \equiv 1 \pmod{8}$). The even residues **$\{2, 4, 6\}$** are **zero divisors** ($2 \cdot 4 \equiv 4 \cdot 4 \equiv 6 \cdot 4 \equiv 0 \pmod{8}$).`,
      },
      {
        question: String.raw`Solve $2x \equiv 4 \pmod{6}$ in $\mathbb{Z}_6$ and explain why it has more than one solution.`,
        solution: String.raw`Testing all residues from $0$ to $5$ gives $2 \cdot 2 = 4$ and $2 \cdot 5 = 10 \equiv 4 \pmod{6}$, so the solutions are **$x = 2$** and **$x = 5$**. Multiple solutions occur because **$2$** is a zero divisor in $\mathbb{Z}_6$ and cannot be canceled.`,
      },
    ],
  },
  interactive: {
    type: 'modular-ring-lab',
    title: {
      bg: 'Таблица на умножение в пръстена ℤₙ: единици и делители на нулата',
      en: 'Modular Ring ℤₙ Multiplication Table: Units vs Zero Divisors',
    },
    intro: {
      bg: String.raw`Избери модул $n$ от $4$ до $9$, за да видиш кои елементи на $\mathbb{Z}_n$ имат обратно (единици) и къде се появяват нули извън първия ред и стълб (делители на нулата).`,
      en: String.raw`Select a modulus $n$ from $4$ to $9$ to inspect which elements of $\mathbb{Z}_n$ are units and where nonzero products hit zero (zero divisors).`,
    },
  },
};
