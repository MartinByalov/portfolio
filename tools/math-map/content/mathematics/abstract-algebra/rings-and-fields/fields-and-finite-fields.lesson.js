// Lesson: Fields and Finite Fields (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'fields-and-finite-fields',
    order: 2,
    year: 1830,
    yearLabel: { bg: '1830 г.', en: '1830' },
    figure: { bg: 'Еварист Галоа', en: 'Évariste Galois' },
    timelineNote: {
      bg: 'Еварист Галоа въвежда крайните полета 𝔽_q (полета на Галоа), които днес стоят в основата на кодовете за корекция на грешки и съвременната криптография.',
      en: 'Évariste Galois introduces finite fields 𝔽_q (Galois fields), today powering error-correcting codes and modern cryptography.',
    },
    historyImage: {
      wikiTitle: 'Finite_field',
      caption: {
        bg: 'Крайните полета на Галоа (1830) позволяват пълноценно събиране, изваждане, умножение и деление върху краен брой елементи',
        en: 'Galois’s finite fields (1830) support full addition, subtraction, multiplication, and division on a finite set of elements',
      },
    },
    prerequisites: [
      'mathematics/abstract-algebra/rings-and-fields/rings-and-ideals',
      'mathematics/arithmetic/integers/primes-and-factorization',
      'mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem',
    ],
    next: ['mathematics/abstract-algebra/rings-and-fields/galois-theory-and-solvability'],
  },
  bg: {
    title: 'Полета и крайни полета',
    history: String.raw`В рационалните $\mathbb{Q}$, реалните $\mathbb{R}$ и комплексните числа $\mathbb{C}$ можем свободно да извършваме и четирите аритметични действия, включително **деление** на всяко ненулево число. Съществуват ли обаче числови светове с **краен брой елементи**, в които делението също работи безотказно? През **$1830$ г.** **Еварист Галоа** открива пълния отговор: краен свят с четирите операции (наречен **крайно поле**) съществува точно когато броят на елементите е **степен на просто число** $q = p^n$. Днес точно тези **полета на Галоа** възстановяват надраскани дискове, четат QR кодове и защитават банковите транзакции чрез AES и елиптични криви.`,
    notation: [
      {
        symbol: String.raw`(F, +, \cdot)`,
        meaning: String.raw`**Поле**: комутативен [[mathematics/abstract-algebra/rings-and-fields/rings-and-ideals|пръстен]] с $1 \ne 0$, в който всеки ненулев елемент $a \in F \setminus \{0\}$ има мултипликативно обратно $a^{-1} \in F$.`,
      },
      {
        symbol: String.raw`\mathbb{F}_p = \mathbb{Z}_p`,
        meaning: String.raw`**Просто крайно поле**: полето от остатъците $\{0, 1, \dots, p - 1\}$ по модул [[mathematics/arithmetic/integers/primes-and-factorization|просто число]] $p$, в което всяко уравнение $a x = b$ ($a \ne 0$) има единствено решение.`,
      },
      {
        symbol: String.raw`\operatorname{char}(F)`,
        meaning: String.raw`**Характеристика на полето**: най-малкото положително цяло число $p$, за което сумата на $p$ единици дава нула ($\underbrace{1 + \cdots + 1}_{p} = 0$). Ако това никога не се случва (като в $\mathbb{Q}$ и $\mathbb{R}$), казваме $\operatorname{char}(F) = 0$.`,
      },
      {
        symbol: String.raw`\mathbb{F}_{p^n}`,
        meaning: String.raw`**Поле на Галоа от ред $p^n$**: единственото (с точност до изоморфизъм) крайно поле с $p^n$ елемента. Например $\mathbb{F}_4$ и $\mathbb{F}_8$ се строят чрез многочлени над $\mathbb{F}_2$.`,
      },
      {
        symbol: String.raw`F^{\times} = F \setminus \{0\}`,
        meaning: String.raw`**Мултипликативна група на полето**: всички ненулеви елементи с операцията умножение. За всяко крайно поле $\mathbb{F}_q$ тя е циклична група с **$q - 1$** елемента.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Едно **поле** обединява две абелеви групи, свързани с дистрибутивния закон, така че линейната алгебра и уравненията работят без изключения:`,
    axiomsList: [
      String.raw`**Две абелеви групи**: $(F, +)$ е абелева група с неутрален елемент **$0$**, а $(F \setminus \{0\}, \cdot)$ е абелева група с неутрален елемент **$1 \ne 0$**.`,
      String.raw`**Дистрибутивност**: за всички $a, b, c \in F$ важи $a(b + c) = a b + a c$.`,
      String.raw`**Всяка крайна област на цялост е поле**: ако комутативен пръстен $R$ е краен и няма делители на нулата, то умножението с фиксирано $a \ne 0$ е инективно изображение от крайното множество $R$ в себе си, следователно е и сюрективно, така че съществува $b$ с $a b = 1$.`,
      String.raw`**Проста характеристика**: характеристиката на всяко крайно поле е **просто число $p$**, защото ако $m \cdot n = 0$ за $m, n < \operatorname{char}(F)$, това би създало делители на нулата.`,
    ],
    theorem: String.raw`**Теорема за реда на крайните полета**: броят на елементите във всяко крайно поле $F$ винаги е **степен на просто число**, тоест **$|F| = p^n$** за някое просто число $p = \operatorname{char}(F)$ и цяло $n \ge 1$. В простото поле $\mathbb{F}_p$ обратното на всяко $a \ne 0$ се дава директно от $a^{-1} = a^{p-2} \bmod p$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Намиране на характеристиката $p$)**: разглеждаме сумите на единицата $1, 1 + 1, 1 + 1 + 1, \dots$ в крайното поле $F$.`,
        formula: String.raw`\exists k < m:\ \underbrace{1 + \cdots + 1}_{k} = \underbrace{1 + \cdots + 1}_{m} \implies \underbrace{1 + \cdots + 1}_{m - k} = 0`,
        reason: String.raw`По принципа на Дирихле в крайното множество $F$ две такива суми трябва да съвпаднат. Нека $p$ е най-малкото положително число с $p \cdot 1 = 0$. Ако $p = r s$ ($1 < r, s < p$), то $(r \cdot 1)(s \cdot 1) = p \cdot 1 = 0$, противоречие с липсата на делители на нулата. Следователно $p$ е **просто число**.`,
      },
      {
        step: String.raw`**Стъпка 2 (Влагане на простото подполе $\mathbb{F}_p$)**: елементите $\{0, 1, 2 \cdot 1, \dots, (p - 1) \cdot 1\}$ образуват подполе вътре в $F$, изоморфно на $\mathbb{F}_p$.`,
        formula: String.raw`\mathbb{F}_p \subseteq F`,
        reason: String.raw`Всички аритметични действия между тези $p$ елемента се подчиняват на аритметиката по модул простото $p$.`,
      },
      {
        step: String.raw`**Стъпка 3 ($F$ като векторно пространство над $\mathbb{F}_p$)**: разглеждаме елементите на $F$ като вектори, а елементите на $\mathbb{F}_p$ като скалари.`,
        formula: String.raw`v = c_1 e_1 + c_2 e_2 + \cdots + c_n e_n,\qquad c_i \in \mathbb{F}_p`,
        reason: String.raw`Понеже $F$ е крайно, то има крайна размерност $n = \dim_{\mathbb{F}_p}(F)$ и базис $\{e_1, \dots, e_n\}$ (както в урока за [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|векторните пространства]]).`,
      },
      {
        step: String.raw`**Стъпка 4 (Преброяване на елементите)**: всеки елемент на $F$ се представя по единствен начин чрез $n$ координати $(c_1, \dots, c_n)$, всяка от които има $p$ възможни стойности.`,
        formula: String.raw`|F| = \underbrace{p \cdot p \cdots p}_{n \text{ пъти}} = p^n`,
        reason: String.raw`По правилото за умножение броят на всички елементи е точно $p^n$. Например има крайни полета с **$2, 3, 4, 5, 7, 8, 9$** елемента, но не съществува поле с **$6$** или **$10$** елемента.`,
      },
    ],
    keyProperties: [
      {
        title: 'Списък на малките възможни редове',
        formula: String.raw`q \in \{2, 3, 4, 5, 7, 8, 9, 11, 13, 16, \dots\},\quad q \notin \{6, 10, 12, 14, 15\}`,
        text: String.raw`Поле с **$6$** елемента не съществува, защото $6 = 2 \cdot 3$ не е степен на едно просто число, докато поле с **$4 = 2^2$** елемента съществува ($\mathbb{F}_4$).`,
      },
      {
        title: 'Деление в простото поле 𝔽_p',
        formula: String.raw`\frac{b}{a} = b \cdot a^{-1} \equiv b \cdot a^{p-2} \pmod{p}`,
        text: String.raw`Благодарение на [[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|малката теорема на Ферма]] делението в $\mathbb{F}_p$ се свежда до умножение по модулното обратно $a^{-1}$.`,
      },
      {
        title: 'Свежата мечта на първокурсника в характеристика p',
        formula: String.raw`(x + y)^p = x^p + y^p \quad \text{в } \mathbb{F}_{p^n}`,
        text: String.raw`Всяко биномно число $\binom{p}{k}$ за $1 \le k \le p - 1$ се дели на простото $p$, затова средните членове изчезват (ендоморфизъм на Фробениус).`,
      },
      {
        title: 'Кодове на Рийд-Соломон и AES',
        formula: String.raw`\mathbb{F}_{2^8} = \mathbb{F}_{256} \text{ (1 байт = 1 елемент от полето)}`,
        text: String.raw`Полето $\mathbb{F}_{256}$ представя всеки **$8$**-битов байт като един елемент, което позволява бързо шифроване в AES и корекция на грешки в QR кодовете.`,
      },
    ],
    examples: [
      String.raw`В полето $\mathbb{F}_7 = \{0, 1, 2, 3, 4, 5, 6\}$ искаме да разделим **$5$** на **$3$**, тоест да решим $3x \equiv 5 \pmod{7}$. Първо намираме обратното на **$3$**: понеже $3 \cdot 5 = 15 \equiv 1 \pmod{7}$, имаме $3^{-1} = 5$. Тогава $5 / 3 = 5 \cdot 3^{-1} = 5 \cdot 5 = 25 \equiv$ **$4 \pmod{7}$**. Проверка: $3 \cdot 4 = 12 \equiv 5 \pmod{7}$.`,
      String.raw`Защо $\mathbb{Z}_4$ не е поле, но $\mathbb{F}_4$ съществува? В $\mathbb{Z}_4$ имаме $2 \cdot 2 \equiv 0 \pmod{4}$, тоест **$2$** е делител на нулата. Полето $\mathbb{F}_4 = \{0, 1, \alpha, \alpha + 1\}$ се построява с нови правила: $1 + 1 = 0$ и $\alpha^2 = \alpha + 1$, при което $\alpha \cdot (\alpha + 1) = \alpha^2 + \alpha = 1$, така че всеки ненулев елемент е обратим.`,
    ],
    exercises: [
      {
        question: String.raw`Изчисли стойността на дробта $\frac{4}{5}$ в крайното поле $\mathbb{F}_{11}$.`,
        solution: String.raw`Търсим обратното $5^{-1}$ в $\mathbb{F}_{11}$: понеже $5 \cdot 9 = 45 = 4 \cdot 11 + 1 \equiv 1 \pmod{11}$, имаме $5^{-1} = 9$. Умножаваме: $4 \cdot 9 = 36 = 3 \cdot 11 + 3 \equiv$ **$3 \pmod{11}$**. Проверка: $5 \cdot 3 = 15 \equiv 4 \pmod{11}$.`,
      },
      {
        question: String.raw`Кои от числата $6, 8, 9, 12, 16$ могат да бъдат брой елементи на крайно поле?`,
        solution: String.raw`Броят на елементите трябва да е степен на просто число $p^n$. Имаме $8 = 2^3$, $9 = 3^2$ и $16 = 2^4$, затова съществуват полета с **$8, 9$** и **$16$** елемента. Числата **$6 = 2 \cdot 3$** и **$12 = 2^2 \cdot 3$** имат два различни прости делителя, затова крайни полета с такъв размер не съществуват.`,
      },
    ],
  },
  en: {
    title: 'Fields and Finite Fields',
    history: String.raw`Inside the rational $\mathbb{Q}$, real $\mathbb{R}$, and complex numbers $\mathbb{C}$, all four arithmetic operations work freely, including **division** by any nonzero number. Can a number system with only **finitely many elements** also allow flawless division? In **$1830$**, **Évariste Galois** proved the complete answer: a finite world supporting all four operations (a **finite field**) exists if and only if its size is a **prime power** $q = p^n$. Today these **Galois fields** repair scratched disks, decode QR codes, and secure modern banking via AES and elliptic-curve cryptography.`,
    notation: [
      {
        symbol: String.raw`(F, +, \cdot)`,
        meaning: String.raw`**Field**: a commutative [[mathematics/abstract-algebra/rings-and-fields/rings-and-ideals|ring]] with $1 \ne 0$ in which every nonzero element $a \in F \setminus \{0\}$ has a multiplicative inverse $a^{-1} \in F$.`,
      },
      {
        symbol: String.raw`\mathbb{F}_p = \mathbb{Z}_p`,
        meaning: String.raw`**Prime finite field**: the remainders $\{0, 1, \dots, p - 1\}$ modulo a [[mathematics/arithmetic/integers/primes-and-factorization|prime]] $p$, where every equation $a x = b$ ($a \ne 0$) has a unique solution.`,
      },
      {
        symbol: String.raw`\operatorname{char}(F)`,
        meaning: String.raw`**Characteristic of a field**: the smallest positive integer $p$ such that adding $1$ to itself $p$ times yields $0$. If that never happens (as in $\mathbb{Q}$ and $\mathbb{R}$), we write $\operatorname{char}(F) = 0$.`,
      },
      {
        symbol: String.raw`\mathbb{F}_{p^n}`,
        meaning: String.raw`**Galois field of order $p^n$**: the unique (up to isomorphism) finite field with $p^n$ elements. For instance, $\mathbb{F}_4$ and $\mathbb{F}_8$ are built using polynomials over $\mathbb{F}_2$.`,
      },
      {
        symbol: String.raw`F^{\times} = F \setminus \{0\}`,
        meaning: String.raw`**Multiplicative group of a field**: all nonzero elements under multiplication. For every finite field $\mathbb{F}_q$, it is a cyclic group of order **$q - 1$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A **field** merges two abelian groups linked by distributivity so that linear algebra and equations work without exception:`,
    axiomsList: [
      String.raw`**Two abelian groups**: $(F, +)$ is an abelian group with identity **$0$**, and $(F \setminus \{0\}, \cdot)$ is an abelian group with identity **$1 \ne 0$**.`,
      String.raw`**Distributivity**: $a(b + c) = a b + a c$ for all $a, b, c \in F$.`,
      String.raw`**Every finite integral domain is a field**: if a finite commutative ring $R$ has no zero divisors, multiplying by any fixed $a \ne 0$ is an injective map from the finite set $R$ to itself, hence surjective, guaranteeing some $b$ with $a b = 1$.`,
      String.raw`**Prime characteristic**: the characteristic of any finite field must be a **prime number $p$**, because a composite relation $m \cdot n = 0$ with $m, n < \operatorname{char}(F)$ would create zero divisors.`,
    ],
    theorem: String.raw`**Finite Field Order Theorem**: the number of elements in every finite field $F$ is always a **prime power**, meaning **$|F| = p^n$** for some prime $p = \operatorname{char}(F)$ and integer $n \ge 1$. In the prime field $\mathbb{F}_p$, the inverse of any $a \ne 0$ is given explicitly by $a^{-1} = a^{p-2} \bmod p$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Finding the characteristic $p$)**: consider the repeated sums $1, 1 + 1, 1 + 1 + 1, \dots$ inside the finite field $F$.`,
        formula: String.raw`\exists k < m:\ \underbrace{1 + \cdots + 1}_{k} = \underbrace{1 + \cdots + 1}_{m} \implies \underbrace{1 + \cdots + 1}_{m - k} = 0`,
        reason: String.raw`By the pigeonhole principle, two sums must collide in the finite set $F$. Let $p$ be the smallest positive integer with $p \cdot 1 = 0$. If $p = r s$ ($1 < r, s < p$), then $(r \cdot 1)(s \cdot 1) = p \cdot 1 = 0$, contradicting the absence of zero divisors. Thus $p$ is **prime**.`,
      },
      {
        step: String.raw`**Step 2 (Embedding the prime subfield $\mathbb{F}_p$)**: the elements $\{0, 1, 2 \cdot 1, \dots, (p - 1) \cdot 1\}$ form a subfield inside $F$ isomorphic to $\mathbb{F}_p$.`,
        formula: String.raw`\mathbb{F}_p \subseteq F`,
        reason: String.raw`All arithmetic among these $p$ elements matches addition and multiplication modulo the prime $p$.`,
      },
      {
        step: String.raw`**Step 3 (Viewing $F$ as a vector space over $\mathbb{F}_p$)**: treat elements of $F$ as vectors and elements of $\mathbb{F}_p$ as scalars.`,
        formula: String.raw`v = c_1 e_1 + c_2 e_2 + \cdots + c_n e_n,\qquad c_i \in \mathbb{F}_p`,
        reason: String.raw`Because $F$ is finite, it has a finite dimension $n = \dim_{\mathbb{F}_p}(F)$ and a basis $\{e_1, \dots, e_n\}$ (just as in [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|vector spaces]]).`,
      },
      {
        step: String.raw`**Step 4 (Counting all elements)**: each element of $F$ corresponds uniquely to an $n$-tuple of coordinates $(c_1, \dots, c_n)$ with $p$ choices per coordinate.`,
        formula: String.raw`|F| = \underbrace{p \cdot p \cdots p}_{n \text{ factors}} = p^n`,
        reason: String.raw`By the multiplication principle, the total size is exactly $p^n$. Hence finite fields exist for sizes **$2, 3, 4, 5, 7, 8, 9$**, while no field of size **$6$** or **$10$** can exist.`,
      },
    ],
    keyProperties: [
      {
        title: 'Allowed vs impossible small orders',
        formula: String.raw`q \in \{2, 3, 4, 5, 7, 8, 9, 11, 13, 16, \dots\},\quad q \notin \{6, 10, 12, 14, 15\}`,
        text: String.raw`No field of size **$6$** exists because $6 = 2 \cdot 3$ is not a prime power, whereas a field of size **$4 = 2^2$** does exist ($\mathbb{F}_4$).`,
      },
      {
        title: 'Division in the prime field 𝔽_p',
        formula: String.raw`\frac{b}{a} = b \cdot a^{-1} \equiv b \cdot a^{p-2} \pmod{p}`,
        text: String.raw`Thanks to [[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|Fermat’s Little Theorem]], division in $\mathbb{F}_p$ reduces to multiplying by the modular inverse $a^{-1}$.`,
      },
      {
        title: 'Freshman’s dream in characteristic p',
        formula: String.raw`(x + y)^p = x^p + y^p \quad \text{in } \mathbb{F}_{p^n}`,
        text: String.raw`Every intermediate binomial coefficient $\binom{p}{k}$ ($1 \le k \le p - 1$) is divisible by the prime $p$, so all cross terms vanish (the Frobenius map).`,
      },
      {
        title: 'Reed-Solomon codes and AES',
        formula: String.raw`\mathbb{F}_{2^8} = \mathbb{F}_{256} \text{ (1 byte = 1 field element)}`,
        text: String.raw`The field $\mathbb{F}_{256}$ encodes every **$8$**-bit byte as a single field element, enabling fast AES encryption and QR error correction.`,
      },
    ],
    examples: [
      String.raw`In $\mathbb{F}_7 = \{0, 1, 2, 3, 4, 5, 6\}$, compute **$5 / 3$**, meaning solve $3x \equiv 5 \pmod{7}$. First find $3^{-1}$: since $3 \cdot 5 = 15 \equiv 1 \pmod{7}$, we have $3^{-1} = 5$. Then $5 / 3 = 5 \cdot 3^{-1} = 25 \equiv$ **$4 \pmod{7}$**. Check: $3 \cdot 4 = 12 \equiv 5 \pmod{7}$.`,
      String.raw`Why is $\mathbb{Z}_4$ not a field while $\mathbb{F}_4$ exists? In $\mathbb{Z}_4$, $2 \cdot 2 \equiv 0 \pmod{4}$, so **$2$** is a zero divisor. The field $\mathbb{F}_4 = \{0, 1, \alpha, \alpha + 1\}$ defines $1 + 1 = 0$ and $\alpha^2 = \alpha + 1$, giving $\alpha(\alpha + 1) = \alpha^2 + \alpha = 1$ so every nonzero element is invertible.`,
    ],
    exercises: [
      {
        question: String.raw`Compute the quotient $\frac{4}{5}$ in the finite field $\mathbb{F}_{11}$.`,
        solution: String.raw`Find $5^{-1}$ in $\mathbb{F}_{11}$: since $5 \cdot 9 = 45 = 4 \cdot 11 + 1 \equiv 1 \pmod{11}$, we get $5^{-1} = 9$. Multiply: $4 \cdot 9 = 36 = 3 \cdot 11 + 3 \equiv$ **$3 \pmod{11}$**. Check: $5 \cdot 3 = 15 \equiv 4 \pmod{11}$.`,
      },
      {
        question: String.raw`Which of the numbers $6, 8, 9, 12, 16$ can be the order of a finite field?`,
        solution: String.raw`A finite field order must be a prime power $p^n$. Since $8 = 2^3$, $9 = 3^2$, and $16 = 2^4$, finite fields of sizes **$8, 9$**, and **$16$** exist. Because **$6 = 2 \cdot 3$** and **$12 = 2^2 \cdot 3$** have two distinct prime factors, no finite fields of those sizes exist.`,
      },
    ],
  },
  interactive: {
    type: 'finite-field-lab',
    title: {
      bg: 'Аритметика и деление в крайното поле 𝔽_p',
      en: 'Finite Field 𝔽_p Arithmetic & Inversion Explorer',
    },
    intro: {
      bg: String.raw`Избери просто число $p$ и два елемента $a, b \in \mathbb{F}_p$, за да видиш пълната карта на обратните елементи $x^{-1}$ и точното частно $b / a$ в полето.`,
      en: String.raw`Pick a prime $p$ and elements $a, b \in \mathbb{F}_p$ to explore the complete inverse map $x^{-1}$ and exact field division $b / a$.`,
    },
  },
};
