// Lesson: Euler's Totient Function & RSA Public-Key Cryptography (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'euler-totient-and-rsa',
    order: 4,
    year: 1977,
    yearLabel: { bg: '1977 г.', en: '1977' },
    figure: { bg: 'Рон Ривест, Ади Шамир и Леонард Адлеман', en: 'Ron Rivest, Adi Shamir & Leonard Adleman' },
    timelineNote: {
      bg: 'Ривест, Шамир и Адлеман превръщат теоремата на Ойлер в криптосистемата RSA, позволяваща сигурно шифроване в интернет без предварителна среща.',
      en: 'Rivest, Shamir, and Adleman turn Euler’s totient theorem into RSA, enabling secure public-key encryption across the internet.',
    },
    historyImage: {
      wikiTitle: 'Ron_Rivest',
      caption: {
        bg: 'Рон Ривест (род. 1947 г.), съавтор заедно с Ади Шамир и Леонард Адлеман на криптосистемата RSA (1977 г.)',
        en: 'Ron Rivest (b. 1947), co-creator with Adi Shamir and Leonard Adleman of the RSA cryptosystem (1977)',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/integers/euclidean-algorithm',
      'mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem',
      'mathematics/discrete/number-theory-and-algorithms/chinese-remainder-theorem',
    ],
    next: ['mathematics/discrete/number-theory-and-algorithms/dynamic-programming-and-divide-and-conquer'],
  },
  bg: {
    title: 'Функция на Ойлер и криптография с публичен ключ (RSA)',
    history: String.raw`Векове наред за тайно съобщение двете страни трябвало предварително да си разменят един и същ секретен ключ. Но как браузърът ти днес изпраща сигурно парола или номер на карта до банка на другия край на света, без някога да сте се срещали? Отговорът идва от чистата [[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|теория на числата]]. През XVIII век **Леонард Ойлер** обобщава Малката теорема на Ферма за произволен модул $n$ чрез своята функция $\varphi(n)$, а през **$1977$ г.** **Рон Ривест, Ади Шамир и Леонард Адлеман** използват точно тази теорема, за да създадат **RSA**: алгоритъм с **отворен ключ за заключване** (видим за всички) и **таен ключ за отключване** (известен само на получателя).`,
    notation: [
      {
        symbol: String.raw`\varphi(n)`,
        meaning: String.raw`**Функция на Ойлер** (тотиент): броят на целите числа от $1$ до $n$, които са **взаимно прости** с $n$, тоест $\gcd(k, n) = 1$.`,
      },
      {
        symbol: String.raw`\varphi(p q) = (p - 1)(q - 1)`,
        meaning: String.raw`**Формула за произведение на две различни прости числа**: точно това е тайното число, което управлява ключовете в алгоритъма RSA.`,
      },
      {
        symbol: String.raw`n = p \cdot q`,
        meaning: String.raw`**Публичен модул** в RSA: произведение на две тайни прости числа $p$ и $q$. Умножаването им е мигновено, но обратното разлагане на огромно $n$ е практически невъзможно.`,
      },
      {
        symbol: String.raw`e \cdot d \equiv 1 \pmod{\varphi(n)}`,
        meaning: String.raw`**Публичен показател $e$ и таен показател $d$**: двата показателя са модулно обратни един на друг по модул $\varphi(n)$, изчислени чрез [[mathematics/arithmetic/integers/euclidean-algorithm|разширения алгоритъм на Евклид]].`,
      },
      {
        symbol: String.raw`c \equiv m^e \pmod{n},\quad m \equiv c^d \pmod{n}`,
        meaning: String.raw`**Шифроване и дешифроване**: съобщението $m$ се повдига на степен $e$ по модул $n$ до шифротекст $c$, а повдигането на $c$ на степен $d$ връща точно $m$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`В [[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|Малката теорема на Ферма]] модулът $p$ е просто число и всички $p - 1$ ненулеви остатъци са обратими. При съставен модул $n$ обратими са само остатъците с $\gcd(a, n) = 1$, чийто брой е точно **$\varphi(n)$**:`,
    axiomsList: [
      String.raw`**Стойност на $\varphi(p)$ за просто $p$**: всяко число от $1$ до $p - 1$ е взаимно просто с $p$, затова **$\varphi(p) = p - 1$**.`,
      String.raw`**Мултипликативност на $\varphi$**: ако $\gcd(m, n) = 1$, то **$\varphi(m n) = \varphi(m)\varphi(n)$**. За две различни прости числа това веднага дава **$\varphi(p q) = (p - 1)(q - 1)$**.`,
      String.raw`**Обща формула по прости делители**: ако $n$ има различни прости делители $p_1, \dots, p_k$, то **$\varphi(n) = n \prod_{i=1}^{k}\left(1 - \frac{1}{p_i}\right)$**.`,
      String.raw`**Асиметрия на RSA**: всеки може да знае публичния ключ $(n, e)$ и да шифрова $c = m^e \bmod n$, но за да намериш $d = e^{-1} \bmod \varphi(n)$, ти трябва $\varphi(n) = (p - 1)(q - 1)$, а за него трябва да разложиш $n = p q$.`,
    ],
    theorem: String.raw`**Теорема на Ойлер и коректност на RSA**: за всяко естествено число $n \ge 2$ и всяко цяло $a$ с $\gcd(a, n) = 1$ е вярно **$a^{\varphi(n)} \equiv 1 \pmod{n}$**. В частност, ако $n = p q$ ($p \ne q$ прости) и $e d \equiv 1 \pmod{(p - 1)(q - 1)}$, то за **всяко** съобщение $0 \le m < n$ важи **$(m^e)^d \equiv m \pmod{n}$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Множество на обратимите остатъци $\mathbb{Z}_n^{\times}$)**: нека $R = \{r_1, r_2, \dots, r_{\varphi(n)}\}$ е множеството на всички остатъци по модул $n$, взаимно прости с $n$.`,
        formula: String.raw`|R| = \varphi(n),\qquad \gcd(r_i, n) = 1`,
        reason: String.raw`Под умножение по модул $n$ множеството $R$ образува крайна [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|група]] с точно $\varphi(n)$ елемента.`,
      },
      {
        step: String.raw`**Стъпка 2 (Умножаването с $a$ само пренарежда $R$)**: умножаваме всеки елемент на $R$ по фиксираното число $a$ ($\gcd(a, n) = 1$).`,
        formula: String.raw`a r_i \equiv a r_j \pmod{n} \implies r_i \equiv r_j \pmod{n}`,
        reason: String.raw`Понеже $a$ е обратимо по модул $n$, произведенията $a r_1, \dots, a r_{\varphi(n)}$ са взаимно прости с $n$ и всички са различни, затова съвпадат с $R$ като множество.`,
      },
      {
        step: String.raw`**Стъпка 3 (Доказателство на теоремата на Ойлер)**: умножаваме всички елементи на двете множества по модул $n$.`,
        formula: String.raw`\prod_{i=1}^{\varphi(n)} (a r_i) \equiv \prod_{i=1}^{\varphi(n)} r_i \pmod{n} \implies a^{\varphi(n)} \equiv 1 \pmod{n}`,
        reason: String.raw`Изнасяме $a^{\varphi(n)}$ пред произведението $P = \prod r_i$. Тъй като $\gcd(P, n) = 1$, съкращаваме $P$ от двете страни и получаваме теоремата на Ойлер (тя следва и директно от [[mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem|теоремата на Лагранж]]).`,
      },
      {
        step: String.raw`**Стъпка 4 (Дешифроване на RSA)**: от $e d \equiv 1 \pmod{\varphi(n)}$ записваме $e d = 1 + k \varphi(n)$ за някое цяло $k \ge 0$.`,
        formula: String.raw`c^d \equiv (m^e)^d = m^{1 + k\varphi(n)} = m \cdot \left(m^{\varphi(n)}\right)^k \equiv m \cdot 1^k = m \pmod{n}`,
        reason: String.raw`При $\gcd(m, n) = 1$ теоремата на Ойлер веднага дава $m^{\varphi(n)} \equiv 1 \pmod{n}$. Дори ако $p \mid m$ или $q \mid m$, по [[mathematics/discrete/number-theory-and-algorithms/chinese-remainder-theorem|Китайската теорема за остатъците]] равенството $m^{ed} \equiv m$ остава вярно по модул $p$ и по модул $q$, следователно и по модул $n = p q$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Стойност за степен на просто число',
        formula: String.raw`\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1)`,
        text: String.raw`От всички $p^k$ числа до $p^k$ точно $p^{k-1}$ се делят на $p$, а всички останали са взаимно прости с $p^k$.`,
      },
      {
        title: 'Теорема на Ойлер обобщава Ферма',
        formula: String.raw`n = p \text{ просто} \implies \varphi(p) = p - 1 \implies a^{p-1} \equiv 1 \pmod{p}`,
        text: String.raw`Малката теорема на Ферма е просто частният случай на теоремата на Ойлер, когато модулът е просто число.`,
      },
      {
        title: 'Цифрови подписи с RSA',
        formula: String.raw`s \equiv h^d \pmod{n},\qquad \text{проверка: } s^e \equiv h \pmod{n}`,
        text: String.raw`Ако размениш ролите на $d$ и $e$, подписваш документа с тайния ключ $d$, а всеки може да провери автентичността му с публичния ключ $e$.`,
      },
      {
        title: 'Сигурност на съвременните ключове',
        formula: String.raw`n \approx 2^{2048} \quad (\text{над } 600 \text{ десетични цифри})`,
        text: String.raw`Намирането на $p$ и $q$ от 2048-битово число $n$ би отнело на класическите компютри милиони години, докато шифроването отнема части от милисекундата.`,
      },
    ],
    examples: [
      String.raw`Изчисляваме **$\varphi(12)$** и **$\varphi(35)$**. За $12 = 2^2 \cdot 3$ имаме $\varphi(12) = 12\left(1 - \frac{1}{2}\right)\left(1 - \frac{1}{3}\right) =$ **$4$** (взаимно простите с $12$ са точно $\{1, 5, 7, 11\}$). За $35 = 5 \cdot 7$ имаме $\varphi(35) = (5 - 1)(7 - 1) =$ **$24$**.`,
      String.raw`**Пълен мини-RSA пример**: избираме $p = 5$, $q = 11$, откъдето $n = 55$ и $\varphi(55) = 4 \cdot 10 = 40$. Вземаме публичен ключ $e = 3$ (тъй като $\gcd(3, 40) = 1$). Намираме тайния ключ $d = 27$, защото $3 \cdot 27 = 81 \equiv 1 \pmod{40}$. За да шифроваме съобщението **$m = 9$**, пресмятаме $c = 9^3 \bmod 55 = 729 \bmod 55 =$ **$14$**. Получателят дешифрова $14^{27} \bmod 55 =$ **$9$** и възстановява точно оригинала.`,
    ],
    exercises: [
      {
        question: String.raw`Намери последните две цифри на числото $7^{82}$ (тоест изчисли $7^{82} \bmod 100$) с помощта на теоремата на Ойлер.`,
        solution: String.raw`Разлагаме $100 = 2^2 \cdot 5^2$, затова $\varphi(100) = 100\left(1 - \frac{1}{2}\right)\left(1 - \frac{1}{5}\right) =$ **$40$**. Понеже $\gcd(7, 100) = 1$, теоремата на Ойлер дава $7^{40} \equiv 1 \pmod{100}$. Записваме $82 = 2 \cdot 40 + 2$, откъдето $7^{82} = (7^{40})^2 \cdot 7^2 \equiv 1^2 \cdot 49 =$ **$49 \pmod{100}$**.`,
      },
      {
        question: String.raw`В мини-RSA система с $p = 3$, $q = 11$ ($n = 33$) и публичен ключ $e = 7$, намери тайния ключ $d$ и шифровай съобщението $m = 4$.`,
        solution: String.raw`Пресмятаме $\varphi(33) = (3 - 1)(11 - 1) = 20$. Търсим $d$ с $7 d \equiv 1 \pmod{20}$. Понеже $7 \cdot 3 = 21 \equiv 1 \pmod{20}$, тайният ключ е **$d = 3$**. Шифроваме $m = 4$: $c = 4^7 \bmod 33$. Тъй като $4^3 = 64 \equiv -2 \pmod{33}$, имаме $4^7 = (4^3)^2 \cdot 4 \equiv (-2)^2 \cdot 4 = 16 \pmod{33}$, тоест **$c = 16$**. Проверка: $16^3 = 4096 = 124 \cdot 33 + 4 \equiv 4 \pmod{33}$.`,
      },
    ],
  },
  en: {
    title: 'Euler’s Totient Function & RSA Public-Key Cryptography',
    history: String.raw`For centuries, sending a secret message meant both parties had to meet beforehand and share an identical private key. How, then, can your browser safely send a password or card number to a bank across the globe without ever meeting first? The answer comes straight from pure [[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|number theory]]. In the eighteenth century, **Leonhard Euler** generalized Fermat’s Little Theorem to any modulus $n$ via his totient function $\varphi(n)$, and in **$1977$**, **Ron Rivest, Adi Shamir, and Leonard Adleman** turned Euler’s theorem into **RSA**: a system with a **public key for locking** (shared with everyone) and a **private key for unlocking** (held only by the recipient).`,
    notation: [
      {
        symbol: String.raw`\varphi(n)`,
        meaning: String.raw`**Euler’s totient function**: the count of integers from $1$ to $n$ that are **coprime** to $n$, meaning $\gcd(k, n) = 1$.`,
      },
      {
        symbol: String.raw`\varphi(p q) = (p - 1)(q - 1)`,
        meaning: String.raw`**Product of two distinct primes**: the exact hidden number governing key inversion in RSA cryptography.`,
      },
      {
        symbol: String.raw`n = p \cdot q`,
        meaning: String.raw`**RSA public modulus**: the product of two secret primes $p$ and $q$. Multiplying them is instant, whereas factoring a massive $n$ back into $p$ and $q$ is computationally infeasible.`,
      },
      {
        symbol: String.raw`e \cdot d \equiv 1 \pmod{\varphi(n)}`,
        meaning: String.raw`**Public exponent $e$ and private exponent $d$**: modular inverses modulo $\varphi(n)$, computed efficiently via the [[mathematics/arithmetic/integers/euclidean-algorithm|extended Euclidean algorithm]].`,
      },
      {
        symbol: String.raw`c \equiv m^e \pmod{n},\quad m \equiv c^d \pmod{n}`,
        meaning: String.raw`**Encryption and decryption**: raising message $m$ to power $e$ mod $n$ produces ciphertext $c$, and raising $c$ to power $d$ mod $n$ recovers $m$ exactly.`,
      },
    ],
    axiomsAndDefinitions: String.raw`In [[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|Fermat’s Little Theorem]], the modulus $p$ is prime and all $p - 1$ nonzero remainders are invertible. For a composite modulus $n$, only remainders with $\gcd(a, n) = 1$ have multiplicative inverses, and there are exactly **$\varphi(n)$** of them:`,
    axiomsList: [
      String.raw`**Prime value $\varphi(p)$**: every integer from $1$ to $p - 1$ is coprime to prime $p$, so **$\varphi(p) = p - 1$**.`,
      String.raw`**Multiplicativity of $\varphi$**: whenever $\gcd(m, n) = 1$, we have **$\varphi(m n) = \varphi(m)\varphi(n)$**. For distinct primes $p, q$ this gives **$\varphi(p q) = (p - 1)(q - 1)$**.`,
      String.raw`**General prime-factor formula**: if the distinct prime factors of $n$ are $p_1, \dots, p_k$, then **$\varphi(n) = n \prod_{i=1}^{k}\left(1 - \frac{1}{p_i}\right)$**.`,
      String.raw`**RSA trapdoor asymmetry**: anyone can know $(n, e)$ and compute $c = m^e \bmod n$, yet finding $d = e^{-1} \bmod \varphi(n)$ requires knowing $\varphi(n) = (p - 1)(q - 1)$, which is as hard as factoring $n$.`,
    ],
    theorem: String.raw`**Euler’s Theorem & RSA Correctness**: for every integer $n \ge 2$ and every integer $a$ with $\gcd(a, n) = 1$, **$a^{\varphi(n)} \equiv 1 \pmod{n}$**. In particular, if $n = p q$ ($p \ne q$ prime) and $e d \equiv 1 \pmod{(p - 1)(q - 1)}$, then for **every** message $0 \le m < n$, **$(m^e)^d \equiv m \pmod{n}$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (The set of invertible residues $\mathbb{Z}_n^{\times}$)**: let $R = \{r_1, r_2, \dots, r_{\varphi(n)}\}$ be the set of all remainders modulo $n$ coprime to $n$.`,
        formula: String.raw`|R| = \varphi(n),\qquad \gcd(r_i, n) = 1`,
        reason: String.raw`Under multiplication modulo $n$, $R$ forms a finite [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|group]] of order $\varphi(n)$.`,
      },
      {
        step: String.raw`**Step 2 (Multiplying by $a$ permutes $R$)**: multiply every element of $R$ by the fixed integer $a$ ($\gcd(a, n) = 1$).`,
        formula: String.raw`a r_i \equiv a r_j \pmod{n} \implies r_i \equiv r_j \pmod{n}`,
        reason: String.raw`Because $a$ is invertible modulo $n$, the products $a r_1, \dots, a r_{\varphi(n)}$ are all coprime to $n$ and pairwise distinct, so they are simply a reordering of $R$.`,
      },
      {
        step: String.raw`**Step 3 (Proving Euler’s Theorem)**: multiply all elements on both sides modulo $n$.`,
        formula: String.raw`\prod_{i=1}^{\varphi(n)} (a r_i) \equiv \prod_{i=1}^{\varphi(n)} r_i \pmod{n} \implies a^{\varphi(n)} \equiv 1 \pmod{n}`,
        reason: String.raw`Factor out $a^{\varphi(n)}$ from $P = \prod r_i$. Since $\gcd(P, n) = 1$, cancel $P$ modulo $n$ to prove Euler’s theorem (which also follows directly from [[mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem|Lagrange’s theorem]]).`,
      },
      {
        step: String.raw`**Step 4 (RSA decryption)**: from $e d \equiv 1 \pmod{\varphi(n)}$, write $e d = 1 + k \varphi(n)$ for some integer $k \ge 0$.`,
        formula: String.raw`c^d \equiv (m^e)^d = m^{1 + k\varphi(n)} = m \cdot \left(m^{\varphi(n)}\right)^k \equiv m \cdot 1^k = m \pmod{n}`,
        reason: String.raw`Whenever $\gcd(m, n) = 1$, Euler’s theorem yields $m^{\varphi(n)} \equiv 1 \pmod{n}$. Even if $p \mid m$ or $q \mid m$, the [[mathematics/discrete/number-theory-and-algorithms/chinese-remainder-theorem|Chinese Remainder Theorem]] confirms $m^{ed} \equiv m$ both mod $p$ and mod $q$, hence mod $n = p q$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Totient of a prime power',
        formula: String.raw`\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1)`,
        text: String.raw`Among the $p^k$ integers up to $p^k$, exactly $p^{k-1}$ are multiples of $p$, leaving $p^k - p^{k-1}$ coprime integers.`,
      },
      {
        title: 'Euler generalizes Fermat',
        formula: String.raw`n = p \text{ prime} \implies \varphi(p) = p - 1 \implies a^{p-1} \equiv 1 \pmod{p}`,
        text: String.raw`Fermat’s Little Theorem is simply Euler’s theorem specialized to a prime modulus $p$.`,
      },
      {
        title: 'Digital signatures with RSA',
        formula: String.raw`s \equiv h^d \pmod{n},\qquad \text{verify: } s^e \equiv h \pmod{n}`,
        text: String.raw`Swapping the roles of $d$ and $e$ lets the owner sign a document with private key $d$, while anyone verifies authenticity using public key $e$.`,
      },
      {
        title: 'Modern key strength',
        formula: String.raw`n \approx 2^{2048} \quad (\text{over } 600 \text{ decimal digits})`,
        text: String.raw`Factoring a 2048-bit modulus $n$ on classical hardware would take millions of years, whereas modular exponentiation runs in a fraction of a millisecond.`,
      },
    ],
    examples: [
      String.raw`Compute **$\varphi(12)$** and **$\varphi(35)$**. For $12 = 2^2 \cdot 3$, $\varphi(12) = 12\left(1 - \frac{1}{2}\right)\left(1 - \frac{1}{3}\right) =$ **$4$** (the coprime numbers are $\{1, 5, 7, 11\}$). For $35 = 5 \cdot 7$, $\varphi(35) = (5 - 1)(7 - 1) =$ **$24$**.`,
      String.raw`**Complete mini-RSA walkthrough**: choose $p = 5$, $q = 11$, giving $n = 55$ and $\varphi(55) = 4 \cdot 10 = 40$. Pick public exponent $e = 3$ ($\gcd(3, 40) = 1$). Its inverse is $d = 27$ since $3 \cdot 27 = 81 \equiv 1 \pmod{40}$. To encrypt message **$m = 9$**, compute $c = 9^3 \bmod 55 = 729 \bmod 55 =$ **$14$**. Decryption computes $14^{27} \bmod 55 =$ **$9$**, recovering the original message identically.`,
    ],
    exercises: [
      {
        question: String.raw`Find the last two digits of $7^{82}$ (that is, compute $7^{82} \bmod 100$) using Euler’s theorem.`,
        solution: String.raw`Factor $100 = 2^2 \cdot 5^2$, so $\varphi(100) = 100\left(1 - \frac{1}{2}\right)\left(1 - \frac{1}{5}\right) =$ **$40$**. Since $\gcd(7, 100) = 1$, Euler’s theorem gives $7^{40} \equiv 1 \pmod{100}$. Write $82 = 2 \cdot 40 + 2$, so $7^{82} = (7^{40})^2 \cdot 7^2 \equiv 1^2 \cdot 49 =$ **$49 \pmod{100}$**.`,
      },
      {
        question: String.raw`In a mini-RSA system with $p = 3$, $q = 11$ ($n = 33$) and public key $e = 7$, find the private key $d$ and encrypt $m = 4$.`,
        solution: String.raw`Compute $\varphi(33) = (3 - 1)(11 - 1) = 20$. Solve $7 d \equiv 1 \pmod{20}$: since $7 \cdot 3 = 21 \equiv 1 \pmod{20}$, the private key is **$d = 3$**. Encrypt $m = 4$: $4^3 = 64 \equiv -2 \pmod{33}$, so $c = 4^7 = (4^3)^2 \cdot 4 \equiv (-2)^2 \cdot 4 =$ **$16 \pmod{33}$**. Check: $16^3 = 4096 \equiv 4 \pmod{33}$.`,
      },
    ],
  },
  interactive: {
    type: 'rsa-totient-lab',
    title: {
      bg: 'Лаборатория за функция на Ойлер и RSA шифроване',
      en: 'Euler Totient & RSA Public-Key Encryption Lab',
    },
    intro: {
      bg: String.raw`Избери двойка прости числа $(p, q)$ и числово съобщение $m$, за да видиш изчислението на $n = p q$, $\varphi(n)$, публичния ключ $e$, тайния ключ $d$ и пълния цикъл $m \to c \to m$.`,
      en: String.raw`Choose a prime pair $(p, q)$ and numeric message $m$ to trace $n = p q$, $\varphi(n)$, public key $e$, private key $d$, and the full encryption-decryption round trip $m \to c \to m$.`,
    },
  },
};
