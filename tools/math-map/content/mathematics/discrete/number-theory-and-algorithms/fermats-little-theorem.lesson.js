// Lesson: Fermat's Little Theorem and Modular Exponentiation (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'fermats-little-theorem',
    order: 2,
    year: 1640,
    yearLabel: { bg: '1640 г.', en: '1640' },
    figure: { bg: 'Пиер дьо Ферма', en: 'Pierre de Fermat' },
    timelineNote: {
      bg: 'Пиер дьо Ферма формулира своята Малка теорема за степените по прост модул, която по-късно става сърцето на съвременната криптография и тестовете за простота.',
      en: 'Pierre de Fermat states his Little Theorem on powers modulo a prime, later becoming the engine of modern cryptography and primality testing.',
    },
    historyImage: {
      wikiTitle: 'Pierre_de_Fermat',
      caption: {
        bg: 'Пиер дьо Ферма (1607 - 1665), съобщил Малката си теорема в писмо от 18 октомври 1640 г.',
        en: 'Pierre de Fermat (1607 - 1665), who announced his Little Theorem in a letter dated October 18, 1640',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/integers/primes-and-factorization',
      'mathematics/arithmetic/integers/modular-arithmetic',
      'mathematics/discrete/number-theory-and-algorithms/chinese-remainder-theorem',
    ],
    next: ['mathematics/discrete/number-theory-and-algorithms/algorithmic-complexity-and-binary-search'],
  },
  bg: {
    title: 'Малка теорема на Ферма и модулно степенуване',
    history: String.raw`На **$18$ октомври $1640$ г.** френският юрист и математик **Пиер дьо Ферма** пише в писмо до свой колега, че е открил изключително свойство на [[mathematics/arithmetic/integers/primes-and-factorization|простите числа]]: ако повдигнем цяло число на степен $p - 1$, където $p$ е просто число, остатъкът при деление на $p$ почти винаги се връща на **$1$**. Както често правил, Ферма не записал доказателството, и чак век по-късно **Леонард Ойлер** публикува първото пълно доказателство. Днес **Малката теорема на Ферма** позволява да пресмятаме гигантски степени като $2^{1000} \bmod 17$ за секунди и стои в основата на шифроването с публичен ключ (**RSA**), което пази онлайн банкирането и съобщенията ни.`,
    notation: [
      {
        symbol: String.raw`p`,
        meaning: String.raw`**Просто число**: естествено число, по-голямо от **$1$**, което има точно два положителни делителя, **$1$** и самото себе си (например $2, 3, 5, 7, 11, 13$).`,
      },
      {
        symbol: String.raw`p \nmid a`,
        meaning: String.raw`**$p$ не дели $a$**: остатъкът на $a$ при деление на $p$ не е нула, което за просто число $p$ е равносилно на $\gcd(a, p) = 1$.`,
      },
      {
        symbol: String.raw`a^{p-1} \equiv 1 \pmod{p}`,
        meaning: String.raw`**Малка теорема на Ферма**: за всяко просто $p$ и всяко $a$, което не се дели на $p$, $(p - 1)$-вата степен на $a$ дава остатък **$1$** при деление на $p$.`,
      },
      {
        symbol: String.raw`a^p \equiv a \pmod{p}`,
        meaning: String.raw`**Универсална форма на теоремата**: получена чрез умножение на двете страни по $a$. Тя важи за **всяко** цяло число $a$, включително когато $p$ дели $a$.`,
      },
      {
        symbol: String.raw`a^{-1} \equiv a^{p-2} \pmod{p}`,
        meaning: String.raw`**Модулно обратно по прост модул**: понеже $a \cdot a^{p-2} = a^{p-1} \equiv 1 \pmod{p}$, числото $a^{p-2} \bmod p$ дава директно обратното на $a$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За да разберем защо степените по прост модул $p$ винаги затварят цикъл при $p - 1$, разглеждаме ненулевите остатъци $\{1, 2, \dots, p - 1\}$ и как те се разместват, когато ги умножим по $a$:`,
    axiomsList: [
      String.raw`**Лема на Евклид за прости числа**: от урока за [[mathematics/arithmetic/integers/primes-and-factorization|простите числа]] знаем, че ако просто число $p$ дели произведение $x \cdot y$, то $p$ задължително дели поне единия множител ($p \mid x$ или $p \mid y$).`,
      String.raw`**Правило за съкращаване по прост модул**: ако $a \cdot x \equiv a \cdot y \pmod{p}$ и $p \nmid a$, тогава $p$ дели $a(x - y)$, следователно $p$ дели $x - y$, тоест **$x \equiv y \pmod{p}$**.`,
      String.raw`**Пермутация на остатъците**: когато умножим всички $p - 1$ ненулеви остатъка $1, 2, \dots, p - 1$ по числото $a$ ($p \nmid a$), получените $p - 1$ числа $a, 2a, \dots, (p-1)a$ дават **всички различни** ненулеви остатъци по модул $p$, само в нов ред.`,
      String.raw`**Взаимна простота на $(p - 1)!$ с $p$**: факториелът $(p - 1)! = 1 \cdot 2 \cdots (p - 1)$ е произведение на числа, по-малки от простото $p$, затова $p$ **не дели** $(p - 1)!$.`,
    ],
    theorem: String.raw`**Малка теорема на Ферма**: ако $p$ е **просто число**, а $a$ е цяло число, което **не се дели на $p$**, то **$a^{p-1} \equiv 1 \pmod{p}$**. В еквивалентен вид за всяко цяло число $a$ е изпълнено **$a^p \equiv a \pmod{p}$**.`,
    proof: [
      {
        step: String.raw`Разглеждаме множеството на всички **$p - 1$** ненулеви остатъка по модул $p$, а именно $S = \{1, 2, \dots, p - 1\}$, и умножаваме всеки елемент по $a$.`,
        formula: String.raw`a S = \{a \cdot 1,\ a \cdot 2,\ \dots,\ a \cdot (p - 1)\}`,
        reason: String.raw`Никое от числата $a \cdot k$ ($1 \le k \le p - 1$) не дава остатък **$0$**, защото простото $p$ не дели нито $a$, нито $k$.`,
      },
      {
        step: String.raw`Проверяваме, че всички $p - 1$ числа в $a S$ дават **различни** остатъци по модул $p$.`,
        formula: String.raw`a i \equiv a j \pmod{p} \implies p \mid a(i - j) \implies p \mid (i - j) \implies i = j`,
        reason: String.raw`Понеже $1 \le i, j \le p - 1$, разликата им по модул е по-малка от $p$, така че $p \mid (i - j)$ е възможно само при $i = j$.`,
      },
      {
        step: String.raw`Тъй като $a S$ съдържа **$p - 1$** различни ненулеви остатъка по модул $p$, то представлява **същите** числа $1, 2, \dots, p - 1$ в различен ред. Умножаваме всички елементи на двете множества.`,
        formula: String.raw`(a \cdot 1)(a \cdot 2) \cdots (a \cdot (p - 1)) \equiv 1 \cdot 2 \cdots (p - 1) \pmod{p}`,
        reason: String.raw`Произведението на едни и същи остатъци не зависи от реда на множителите (комутативност на умножението).`,
      },
      {
        step: String.raw`Изнасяме множителя $a$ пред произведението точно **$p - 1$** пъти и съкращаваме двете страни на $(p - 1)!$.`,
        formula: String.raw`a^{p-1} \cdot (p - 1)! \equiv (p - 1)! \pmod{p} \implies a^{p-1} \equiv 1 \pmod{p}`,
        reason: String.raw`Понеже $p$ е просто число, $p \nmid (p - 1)!$, затова съкращаването по модул $p$ е напълно законно и доказва теоремата.`,
      },
    ],
    keyProperties: [
      {
        title: 'Намаляване на големи степенни показатели',
        formula: String.raw`a^k \equiv a^{k \bmod (p - 1)} \pmod{p} \quad (p \nmid a)`,
        text: String.raw`Тъй като $a^{p-1} \equiv 1 \pmod{p}$, можем да заменим огромния показател $k$ с остатъка му при деление на **$p - 1$**.`,
      },
      {
        title: 'Бързо намиране на модулно обратно',
        formula: String.raw`a^{-1} \equiv a^{p-2} \pmod{p}`,
        text: String.raw`Например при $p = 7$ и $a = 3$ получаваме $3^{-1} \equiv 3^5 = 243 \equiv$ **$5 \pmod{7}$** (проверка: $3 \cdot 5 = 15 \equiv 1$).`,
      },
      {
        title: 'Проверка на съставни числа (тест на Ферма)',
        formula: String.raw`a^{n-1} \not\equiv 1 \pmod{n} \implies n \text{ е съставно}`,
        text: String.raw`Ако за някое $a$ с $\gcd(a, n) = 1$ получим $a^{n-1} \not\equiv 1 \pmod{n}$, то $n$ със сигурност **не е просто** (контрапозиция от [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|логиката]]).`,
      },
      {
        title: 'Бързо степенуване чрез повдигане на квадрат',
        formula: String.raw`a^{2k} = (a^k)^2,\qquad a^{2k+1} = a \cdot (a^k)^2`,
        text: String.raw`Вместо $k$ последователни умножения, методът на **двоичното степенуване** пресмята $a^k \bmod m$ само за около $\log_2 k$ стъпки.`,
      },
    ],
    examples: [
      String.raw`Търсим остатъка на **$2^{100}$** при деление на простото число **$11$**. По Малката теорема на Ферма $2^{10} \equiv 1 \pmod{11}$. Понеже $100 = 10 \cdot 10$, получаваме $2^{100} = (2^{10})^{10} \equiv 1^{10} =$ **$1 \pmod{11}$**.`,
      String.raw`Търсим остатъка на **$3^{50}$** при деление на **$7$**. Имаме $3^6 \equiv 1 \pmod{7}$, а $50 = 8 \cdot 6 + 2$. Следователно $3^{50} = (3^6)^8 \cdot 3^2 \equiv 1^8 \cdot 9 \equiv$ **$2 \pmod{7}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери остатъка при деление на **$5^{38}$** на простото число **$7$**, като използваш Малката теорема на Ферма.`,
        solution: String.raw`Понеже **$7$** е просто и $7 \nmid 5$, имаме $5^6 \equiv 1 \pmod{7}$. Делим показателя $38$ на $6$: $38 = 6 \cdot 6 + 2$. Тогава $5^{38} = (5^6)^6 \cdot 5^2 \equiv 1 \cdot 25 \equiv$ **$4 \pmod{7}$**.`,
      },
      {
        question: String.raw`Намери остатъка при деление на **$7^{121}$** на простото число **$13$**.`,
        solution: String.raw`Тъй като **$13$** е просто и $13 \nmid 7$, по Ферма имаме $7^{12} \equiv 1 \pmod{13}$. Записваме $121 = 10 \cdot 12 + 1$, откъдето $7^{121} = (7^{12})^{10} \cdot 7^1 \equiv 1 \cdot 7 =$ **$7 \pmod{13}$**.`,
      },
    ],
  },
  en: {
    title: 'Fermat’s Little Theorem and Modular Exponentiation',
    history: String.raw`On **October $18$, $1640$**, French jurist and mathematician **Pierre de Fermat** wrote to a colleague announcing a remarkable property of [[mathematics/arithmetic/integers/primes-and-factorization|prime numbers]]: raising an integer to the $(p - 1)$-st power modulo a prime $p$ almost always returns remainder **$1$**. Characteristically, Fermat omitted his proof, and nearly a century passed before **Leonhard Euler** published the first complete proof. Today **Fermat’s Little Theorem** lets us evaluate enormous powers such as $2^{1000} \bmod 17$ in seconds and powers public-key encryption (**RSA**), protecting online banking and private messaging.`,
    notation: [
      {
        symbol: String.raw`p`,
        meaning: String.raw`**Prime number**: an integer greater than **$1$** whose only positive divisors are **$1$** and itself (such as $2, 3, 5, 7, 11, 13$).`,
      },
      {
        symbol: String.raw`p \nmid a`,
        meaning: String.raw`**$p$ does not divide $a$**: the remainder of $a$ modulo $p$ is nonzero, which for prime $p$ is equivalent to $\gcd(a, p) = 1$.`,
      },
      {
        symbol: String.raw`a^{p-1} \equiv 1 \pmod{p}`,
        meaning: String.raw`**Fermat’s Little Theorem**: for every prime $p$ and every integer $a$ not divisible by $p$, the $(p - 1)$-st power of $a$ leaves remainder **$1$** modulo $p$.`,
      },
      {
        symbol: String.raw`a^p \equiv a \pmod{p}`,
        meaning: String.raw`**Unrestricted form**: obtained by multiplying both sides by $a$. It holds for **every** integer $a$, including multiples of $p$.`,
      },
      {
        symbol: String.raw`a^{-1} \equiv a^{p-2} \pmod{p}`,
        meaning: String.raw`**Modular inverse modulo a prime**: since $a \cdot a^{p-2} = a^{p-1} \equiv 1 \pmod{p}$, computing $a^{p-2} \bmod p$ directly yields the inverse of $a$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`To see why powers modulo a prime $p$ always return to $1$ at exponent $p - 1$, examine the nonzero remainders $\{1, 2, \dots, p - 1\}$ and how multiplying by $a$ rearranges them:`,
    axiomsList: [
      String.raw`**Euclid’s lemma for primes**: from [[mathematics/arithmetic/integers/primes-and-factorization|prime factorization]], whenever a prime $p$ divides a product $x \cdot y$, $p$ must divide at least one factor ($p \mid x$ or $p \mid y$).`,
      String.raw`**Cancellation modulo a prime**: if $a \cdot x \equiv a \cdot y \pmod{p}$ and $p \nmid a$, then $p$ divides $a(x - y)$, so $p$ divides $x - y$, meaning **$x \equiv y \pmod{p}$**.`,
      String.raw`**Permutation of remainders**: multiplying all $p - 1$ nonzero remainders $1, 2, \dots, p - 1$ by $a$ ($p \nmid a$) yields **all distinct** nonzero remainders modulo $p$, simply shuffled into a new order.`,
      String.raw`**Coprimality of $(p - 1)!$ with $p$**: the factorial $(p - 1)! = 1 \cdot 2 \cdots (p - 1)$ multiplies only integers smaller than the prime $p$, so $p$ **cannot divide** $(p - 1)!$.`,
    ],
    theorem: String.raw`**Fermat’s Little Theorem**: if $p$ is a **prime number** and $a$ is an integer **not divisible by $p$**, then **$a^{p-1} \equiv 1 \pmod{p}$**. Equivalently, for every integer $a$, **$a^p \equiv a \pmod{p}$**.`,
    proof: [
      {
        step: String.raw`Consider the set of all **$p - 1$** nonzero remainders modulo $p$, namely $S = \{1, 2, \dots, p - 1\}$, and multiply every element by $a$.`,
        formula: String.raw`a S = \{a \cdot 1,\ a \cdot 2,\ \dots,\ a \cdot (p - 1)\}`,
        reason: String.raw`No product $a \cdot k$ ($1 \le k \le p - 1$) can leave remainder **$0$**, because the prime $p$ divides neither $a$ nor $k$.`,
      },
      {
        step: String.raw`Verify that all $p - 1$ numbers in $a S$ have **distinct** remainders modulo $p$.`,
        formula: String.raw`a i \equiv a j \pmod{p} \implies p \mid a(i - j) \implies p \mid (i - j) \implies i = j`,
        reason: String.raw`Because $1 \le i, j \le p - 1$, their difference has magnitude less than $p$, so $p \mid (i - j)$ forces $i = j$.`,
      },
      {
        step: String.raw`Since $a S$ consists of **$p - 1$** distinct nonzero remainders modulo $p$, it is merely a rearrangement of $1, 2, \dots, p - 1$. Multiply all elements of both sets.`,
        formula: String.raw`(a \cdot 1)(a \cdot 2) \cdots (a \cdot (p - 1)) \equiv 1 \cdot 2 \cdots (p - 1) \pmod{p}`,
        reason: String.raw`The product of identical remainders does not depend on the order of multiplication.`,
      },
      {
        step: String.raw`Factor $a$ out of the product **$p - 1$** times and cancel $(p - 1)!$ from both sides.`,
        formula: String.raw`a^{p-1} \cdot (p - 1)! \equiv (p - 1)! \pmod{p} \implies a^{p-1} \equiv 1 \pmod{p}`,
        reason: String.raw`Since $p$ is prime, $p \nmid (p - 1)!$, so cancellation modulo $p$ is valid and completes the proof.`,
      },
    ],
    keyProperties: [
      {
        title: 'Reducing huge exponents',
        formula: String.raw`a^k \equiv a^{k \bmod (p - 1)} \pmod{p} \quad (p \nmid a)`,
        text: String.raw`Because $a^{p-1} \equiv 1 \pmod{p}$, any huge exponent $k$ can be replaced by its remainder upon division by **$p - 1$**.`,
      },
      {
        title: 'Direct modular inverse',
        formula: String.raw`a^{-1} \equiv a^{p-2} \pmod{p}`,
        text: String.raw`For example, with $p = 7$ and $a = 3$, we get $3^{-1} \equiv 3^5 = 243 \equiv$ **$5 \pmod{7}$** (check: $3 \cdot 5 = 15 \equiv 1$).`,
      },
      {
        title: 'Detecting composite numbers (Fermat test)',
        formula: String.raw`a^{n-1} \not\equiv 1 \pmod{n} \implies n \text{ is composite}`,
        text: String.raw`If $a^{n-1} \not\equiv 1 \pmod{n}$ for some $a$ with $\gcd(a, n) = 1$, then $n$ is guaranteed to be **composite** (by contrapositive from [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|logic]]).`,
      },
      {
        title: 'Fast exponentiation by squaring',
        formula: String.raw`a^{2k} = (a^k)^2,\qquad a^{2k+1} = a \cdot (a^k)^2`,
        text: String.raw`Instead of $k$ multiplications, **binary exponentiation** computes $a^k \bmod m$ in roughly $\log_2 k$ squarings and multiplications.`,
      },
    ],
    examples: [
      String.raw`Find the remainder of **$2^{100}$** divided by the prime **$11$**. By Fermat’s Little Theorem, $2^{10} \equiv 1 \pmod{11}$. Since $100 = 10 \cdot 10$, we get $2^{100} = (2^{10})^{10} \equiv 1^{10} =$ **$1 \pmod{11}$**.`,
      String.raw`Find the remainder of **$3^{50}$** divided by **$7$**. We know $3^6 \equiv 1 \pmod{7}$, and $50 = 8 \cdot 6 + 2$. Therefore $3^{50} = (3^6)^8 \cdot 3^2 \equiv 1^8 \cdot 9 \equiv$ **$2 \pmod{7}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the remainder when **$5^{38}$** is divided by the prime **$7$** using Fermat’s Little Theorem.`,
        solution: String.raw`Since **$7$** is prime and $7 \nmid 5$, we have $5^6 \equiv 1 \pmod{7}$. Divide $38$ by $6$: $38 = 6 \cdot 6 + 2$. Thus $5^{38} = (5^6)^6 \cdot 5^2 \equiv 1 \cdot 25 \equiv$ **$4 \pmod{7}$**.`,
      },
      {
        question: String.raw`Find the remainder when **$7^{121}$** is divided by the prime **$13$**.`,
        solution: String.raw`Since **$13$** is prime and $13 \nmid 7$, Fermat gives $7^{12} \equiv 1 \pmod{13}$. Writing $121 = 10 \cdot 12 + 1$ yields $7^{121} = (7^{12})^{10} \cdot 7^1 \equiv 1 \cdot 7 =$ **$7 \pmod{13}$**.`,
      },
    ],
  },
  interactive: {
    type: 'fermat-mod-lab',
    title: {
      bg: 'Цикли на степените по прост модул (Ферма)',
      en: 'Modular Power Cycles & Fermat’s Little Theorem',
    },
    intro: {
      bg: String.raw`Избери основа $a$ и просто число $p$, за да проследиш всички степени $a^1, a^2, \dots, a^{p-1} \bmod p$ и да видиш как цикълът винаги стига до $1$ при $p - 1$.`,
      en: String.raw`Choose a base $a$ and prime $p$ to trace $a^1, a^2, \dots, a^{p-1} \bmod p$ and watch the cycle land on $1$ at exponent $p - 1$.`,
    },
  },
};
