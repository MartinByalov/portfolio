export default {
  meta: {
    id: 'gaussian-integers-and-ufd',
    order: 5,
    year: 1832,
    mathematician: { bg: 'Карл Фридрих Гаус', en: 'Carl Friedrich Gauss' },
    historyImage: {
      wikiTitle: 'Carl_Friedrich_Gauss',
      caption: {
        bg: 'Карл Фридрих Гаус (1777 - 1855), въвел пръстена на гаусовите цели числа ℤ[i] през 1832 г.',
        en: 'Carl Friedrich Gauss (1777 - 1855), who introduced the ring of Gaussian integers ℤ[i] in 1832.',
      },
    },
    prerequisites: [
      'mathematics/abstract-algebra/rings-and-fields/rings-and-ideals',
      'mathematics/algebra/elementary/complex-numbers',
    ],
    next: [],
  },
  bg: {
    title: 'Гаусови цели числа ℤ[i] и единствено разлагане (UFD)',
    history: String.raw`В обикновените цели числа $\mathbb{Z}$ числото $5$ е просто и не се разлага повече. Но ако позволим комплексни целочислени координати $a + bi$, изведнъж откриваме **$5 = (2 + i)(2 - i)$**, докато $3$ остава неразложимо! През **$1832$ г.** **Карл Фридрих Гаус** въвежда пръстена на **гаусовите цели числа** $\mathbb{Z}[i] = \{a + bi \mid a, b \in \mathbb{Z}\}$ и доказва, че в него важи деление с остатък и **единствено разлагане на прости множители** (факториален пръстен, UFD). Това геометрично откритие дава кристално ясно доказателство на теоремата на Ферма за сума от два квадрата ($p = a^2 + b^2 \iff p \equiv 1 \pmod 4$) и поставя основите на алгебричната теория на числата.`,
    notation: [
      {
        symbol: String.raw`\mathbb{Z}[i] = \{a + bi \mid a, b \in \mathbb{Z}\}`,
        meaning: String.raw`**Пръстен на гаусовите цели числа**: квадратната целочислена решетка в комплексната равнина.`,
      },
      {
        symbol: String.raw`N(a + bi) = a^2 + b^2`,
        meaning: String.raw`**Норма (квадрат на модула)**: мултипликативна функция $N(\alpha \beta) = N(\alpha)N(\beta)$ със стойности в $\mathbb{Z}_{\ge 0}$.`,
      },
      {
        symbol: String.raw`U(\mathbb{Z}[i]) = \{1, -1, i, -i\}`,
        meaning: String.raw`**Обратими елементи (единици)**: точно четирите елемента с норма $N(u) = 1$, съответстващи на ротации на $90^\circ$.`,
      },
      {
        symbol: String.raw`\alpha = \beta q + r, \quad N(r) < N(\beta)`,
        meaning: String.raw`**Евклидово деление в $\mathbb{Z}[i]$**: избираме $q$ като най-близката точка от решетката до частното $\alpha / \beta$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Пръстенът $\mathbb{Z}[i]$ е най-нагледният пример за **Евклидов пръстен**, който обобщава [[mathematics/arithmetic/integers/euclidean-algorithm|алгоритъма на Евклид]] от [[mathematics/abstract-algebra/rings-and-fields/rings-and-ideals|теорията на пръстените]]:`,
    axiomsList: [
      String.raw`**Мултипликативност на нормата**: за всички $\alpha, \beta \in \mathbb{Z}[i]$ важи **$N(\alpha \beta) = |\alpha \beta|^2 = |\alpha|^2 |\beta|^2 = N(\alpha)N(\beta)$**.`,
      String.raw`**Асоциирани елементи**: $\alpha$ и $u\alpha$ (където $u \in \{1, -1, i, -i\}$) делят едни и същи елементи, точно както $5$ и $-5$ в $\mathbb{Z}$.`,
      String.raw`**Гаусово просто число**: ненулев необратим елемент $\pi \in \mathbb{Z}[i]$, който не може да се запише като произведение на два необратими елемента. Ако $N(\pi)$ е обикновено просто число, то $\pi$ е гарантирано гаусово просто.`,
      String.raw`**Верига от структури**: всеки Евклидов пръстен е пръстен на главните идеали (PID), а всеки PID е **факториален пръстен (UFD)** с единствено разлагане до ред и умножение с единици.`,
    ],
    theorem: String.raw`**Теорема на Гаус (Евклидовост и единствено разлагане в $\mathbb{Z}[i]$)**: за всеки $\alpha, \beta \in \mathbb{Z}[i]$ с $\beta \neq 0$ съществуват $q, r \in \mathbb{Z}[i]$ с **$\alpha = \beta q + r$** и **$N(r) \le \frac{1}{2}N(\beta) < N(\beta)$**. Следователно $\mathbb{Z}[i]$ е Евклидов пръстен и притежава **единствено разлагане на гаусови прости множители** (до наредба и асоциираност).`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Преход към комплексното частно)**: разделяме $\alpha$ на $\beta$ в полето $\mathbb{C}$ и получаваме точка $z = x + yi$ с $x, y \in \mathbb{Q}$.`,
        formula: String.raw`\frac{\alpha}{\beta} = \frac{\alpha \bar{\beta}}{N(\beta)} = x + yi \in \mathbb{Q}(i)`,
        reason: String.raw`Умножаването на числителя и знаменателя по спрегнатото $\bar{\beta}$ прави знаменателя положителното цяло число $N(\beta)$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Закръгляне до най-близкия възел на решетката)**: избираме цели числа $m, n \in \mathbb{Z}$, най-близки до $x$ и $y$, и полагаме $q = m + ni \in \mathbb{Z}[i]$.`,
        formula: String.raw`|x - m| \le \frac{1}{2}, \quad |y - n| \le \frac{1}{2}`,
        reason: String.raw`Всяко реално число е на разстояние най-много $\frac{1}{2}$ от най-близкото цяло число.`,
      },
      {
        step: String.raw`**Стъпка 3 (Геометрична оценка на остатъка $r = \alpha - \beta q$)**: пресмятаме нормата на разликата $\frac{\alpha}{\beta} - q = (x - m) + (y - n)i$.`,
        formula: String.raw`N\!\left(\frac{\alpha}{\beta} - q\right) = (x - m)^2 + (y - n)^2 \le \frac{1}{4} + \frac{1}{4} = \frac{1}{2}`,
        reason: String.raw`Най-голямото разстояние от точка в единичен квадрат до най-близкия му връх е половината диагонал $\frac{\sqrt{2}}{2}$, чийто квадрат е $\frac{1}{2}$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Умножаване по $N(\beta)$ и следствие за UFD)**: умножаваме неравенството по $N(\beta) > 0$ и използваме мултипликативността на нормата.`,
        formula: String.raw`N(r) = N(\beta) \cdot N\!\left(\frac{\alpha}{\beta} - q\right) \le \frac{1}{2} N(\beta) < N(\beta)`,
        reason: String.raw`Тъй като нормата намалява строго, алгоритъмът на Евклид винаги завършва, което дава тъждеството на Безу, лемата на Евклид и единственото разлагане в $\mathbb{Z}[i]$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Класификация на обикновените прости числа в ℤ[i]',
        formula: String.raw`2 = -i(1 + i)^2, \quad p \equiv 1 \pmod 4 \implies p = \pi\bar{\pi}, \quad p \equiv 3 \pmod 4 \implies p \text{ остава просто}`,
        text: String.raw`Простите числа от вида $4k + 1$ се разлагат на две спрегнати гаусови прости (сума от два квадрата), а тези от вида $4k + 3$ остават прости.`,
      },
      {
        title: 'Контрапример за неединствено разлагане в ℤ[√−5]',
        formula: String.raw`6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})`,
        text: String.raw`Не всеки числов пръстен е UFD: в $\mathbb{Z}[\sqrt{-5}]$ числото $6$ има две съществено различни разлагания на неразложими множители.`,
      },
      {
        title: 'Теорема на Ферма за сума от два квадрата',
        formula: String.raw`p = a^2 + b^2 \iff p = 2 \text{ или } p \equiv 1 \pmod 4`,
        text: String.raw`Равенството $p = a^2 + b^2$ е точно $p = N(a + bi) = (a + bi)(a - bi)$ в $\mathbb{Z}[i]$.`,
      },
      {
        title: 'Брой начини за представяне като a² + b²',
        formula: String.raw`5 \cdot 13 = 65 = 8^2 + 1^2 = 7^2 + 4^2`,
        text: String.raw`Умножаването на гаусови прости генерира всички представяния на съставно число като сума от два квадрата.`,
      },
    ],
    examples: [
      String.raw`**Разлагане на $13$ и $3$ в $\mathbb{Z}[i]$**: понеже $13 \equiv 1 \pmod 4$, имаме **$13 = 3^2 + 2^2 = (3 + 2i)(3 - 2i)$** с $N(3 \pm 2i) = 13$. За $3 \equiv 3 \pmod 4$ няма цели $a, b$ с $a^2 + b^2 = 3$, затова **$3$ е гаусово просто число**.`,
      String.raw`**Деление с остатък на $\alpha = 11 + 3i$ на $\beta = 1 + 2i$**: $\frac{11 + 3i}{1 + 2i} = \frac{(11 + 3i)(1 - 2i)}{5} = \frac{17 - 19i}{5} = 3.4 - 3.8i$, закръгляме до **$q = 3 - 4i$**, а остатъкът е $r = (11 + 3i) - (1 + 2i)(3 - 4i) = 0 + i$ с $N(r) = 1 < N(\beta) = 5$.`,
    ],
    exercises: [
      {
        question: String.raw`Разложи числото $10$ на гаусови прости множители в $\mathbb{Z}[i]$.`,
        solution: String.raw`Имаме $10 = 2 \cdot 5 = -i(1 + i)^2 (2 + i)(2 - i)$. Всеки от множителите $1 + i$, $2 + i$, $2 - i$ има проста норма ($2$ и $5$), затова разлагането е пълно.`,
      },
      {
        question: String.raw`Използвай гаусови цели числа, за да представиш $85 = 5 \cdot 17$ като сума от два квадрата по два различни начина.`,
        solution: String.raw`Записваме $5 = (2 + i)(2 - i)$ и $17 = (4 + i)(4 - i)$. Първо умножаваме $(2 + i)(4 + i) = 7 + 6i \implies$ **$85 = 7^2 + 6^2$**. Второ умножаваме $(2 + i)(4 - i) = 9 + 2i \implies$ **$85 = 9^2 + 2^2$**.`,
      },
    ],
  },
  en: {
    title: 'Gaussian Integers ℤ[i] & Unique Factorization (UFD)',
    history: String.raw`In the ordinary integers $\mathbb{Z}$, the number $5$ is prime and cannot be factored further. Yet once we allow complex integer coordinates $a + bi$, we immediately discover **$5 = (2 + i)(2 - i)$**, while $3$ stays irreducible! In **$1832$**, **Carl Friedrich Gauss** introduced the ring of **Gaussian integers** $\mathbb{Z}[i] = \{a + bi \mid a, b \in \mathbb{Z}\}$ and proved it supports division with remainder and **unique prime factorization** (making it a UFD). This geometric breakthrough yields an illuminating proof of Fermat’s two-square theorem ($p = a^2 + b^2 \iff p \equiv 1 \pmod 4$) and launched algebraic number theory.`,
    notation: [
      {
        symbol: String.raw`\mathbb{Z}[i] = \{a + bi \mid a, b \in \mathbb{Z}\}`,
        meaning: String.raw`**Ring of Gaussian integers**: the square integer lattice inside the complex plane.`,
      },
      {
        symbol: String.raw`N(a + bi) = a^2 + b^2`,
        meaning: String.raw`**Norm (squared modulus)**: multiplicative map $N(\alpha \beta) = N(\alpha)N(\beta)$ into $\mathbb{Z}_{\ge 0}$.`,
      },
      {
        symbol: String.raw`U(\mathbb{Z}[i]) = \{1, -1, i, -i\}`,
        meaning: String.raw`**Units**: the four invertible elements with norm $N(u) = 1$, corresponding to $90^\circ$ rotations.`,
      },
      {
        symbol: String.raw`\alpha = \beta q + r, \quad N(r) < N(\beta)`,
        meaning: String.raw`**Euclidean division in $\mathbb{Z}[i]$**: choose $q$ as the lattice point closest to the complex quotient $\alpha / \beta$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The ring $\mathbb{Z}[i]$ is the most geometric example of a **Euclidean domain**, extending the [[mathematics/arithmetic/integers/euclidean-algorithm|Euclidean algorithm]] inside [[mathematics/abstract-algebra/rings-and-fields/rings-and-ideals|ring theory]]:`,
    axiomsList: [
      String.raw`**Multiplicative norm**: for all $\alpha, \beta \in \mathbb{Z}[i]$, **$N(\alpha \beta) = |\alpha \beta|^2 = N(\alpha)N(\beta)$**.`,
      String.raw`**Associates**: $\alpha$ and $u\alpha$ (for $u \in \{1, -1, i, -i\}$) divide the same elements, just like $5$ and $-5$ in $\mathbb{Z}$.`,
      String.raw`**Gaussian prime**: a nonzero non-unit $\pi \in \mathbb{Z}[i]$ that cannot factor into two non-units. Whenever $N(\pi)$ is an ordinary prime, $\pi$ is guaranteed to be a Gaussian prime.`,
      String.raw`**Domain hierarchy**: every Euclidean domain is a principal ideal domain (PID), and every PID is a **unique factorization domain (UFD)** up to order and unit multiples.`,
    ],
    theorem: String.raw`**Gauss’s Theorem (Euclidean Division & UFD in $\mathbb{Z}[i]$)**: for any $\alpha, \beta \in \mathbb{Z}[i]$ with $\beta \neq 0$, there exist $q, r \in \mathbb{Z}[i]$ such that **$\alpha = \beta q + r$** and **$N(r) \le \frac{1}{2}N(\beta) < N(\beta)$**. Consequently, $\mathbb{Z}[i]$ is a Euclidean domain and enjoys **unique factorization into Gaussian primes** (up to order and units).`,
    proof: [
      {
        step: String.raw`**Step 1 (Form the complex quotient)**: divide $\alpha$ by $\beta$ in $\mathbb{C}$ to obtain a rational complex point $z = x + yi$.`,
        formula: String.raw`\frac{\alpha}{\beta} = \frac{\alpha \bar{\beta}}{N(\beta)} = x + yi \in \mathbb{Q}(i)`,
        reason: String.raw`Multiplying numerator and denominator by the conjugate $\bar{\beta}$ makes the denominator the positive integer $N(\beta)$.`,
      },
      {
        step: String.raw`**Step 2 (Round to the nearest lattice point)**: pick integers $m, n \in \mathbb{Z}$ closest to $x$ and $y$, and set $q = m + ni \in \mathbb{Z}[i]$.`,
        formula: String.raw`|x - m| \le \frac{1}{2}, \quad |y - n| \le \frac{1}{2}`,
        reason: String.raw`Every real coordinate lies within distance $\frac{1}{2}$ of its nearest integer.`,
      },
      {
        step: String.raw`**Step 3 (Geometric bound on the remainder $r = \alpha - \beta q$)**: compute the norm of $\frac{\alpha}{\beta} - q = (x - m) + (y - n)i$.`,
        formula: String.raw`N\!\left(\frac{\alpha}{\beta} - q\right) = (x - m)^2 + (y - n)^2 \le \frac{1}{4} + \frac{1}{4} = \frac{1}{2}`,
        reason: String.raw`The farthest point inside a unit square from its nearest corner is the square center, at squared distance $\frac{1}{2}$.`,
      },
      {
        step: String.raw`**Step 4 (Multiply by $N(\beta)$ and deduce UFD)**: multiply by $N(\beta) > 0$ using norm multiplicativity.`,
        formula: String.raw`N(r) = N(\beta) \cdot N\!\left(\frac{\alpha}{\beta} - q\right) \le \frac{1}{2} N(\beta) < N(\beta)`,
        reason: String.raw`Strictly decreasing norms ensure the Euclidean algorithm terminates, yielding Bézout’s identity, Euclid’s lemma, and unique factorization in $\mathbb{Z}[i]$.`,
      },
    ],
    keyProperties: [
      {
        title: 'How ordinary primes behave in ℤ[i]',
        formula: String.raw`2 = -i(1 + i)^2, \quad p \equiv 1 \pmod 4 \implies p = \pi\bar{\pi}, \quad p \equiv 3 \pmod 4 \implies p \text{ stays prime}`,
        text: String.raw`Primes of the form $4k + 1$ split into conjugate Gaussian primes (sums of two squares), while $4k + 3$ primes remain inert.`,
      },
      {
        title: 'Non-UFD counterexample in ℤ[√−5]',
        formula: String.raw`6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})`,
        text: String.raw`Not every number ring has unique factorization: in $\mathbb{Z}[\sqrt{-5}]$, $6$ factors into irreducibles in two genuinely distinct ways.`,
      },
      {
        title: 'Fermat’s Two-Square Theorem',
        formula: String.raw`p = a^2 + b^2 \iff p = 2 \text{ or } p \equiv 1 \pmod 4`,
        text: String.raw`Writing $p = a^2 + b^2$ is literally factoring $p = (a + bi)(a - bi)$ inside $\mathbb{Z}[i]$.`,
      },
      {
        title: 'Composing sums of two squares',
        formula: String.raw`5 \cdot 13 = 65 = 8^2 + 1^2 = 7^2 + 4^2`,
        text: String.raw`Multiplying Gaussian primes generates all representations of composite numbers as sums of two squares.`,
      },
    ],
    examples: [
      String.raw`**Factoring $13$ vs. $3$ in $\mathbb{Z}[i]$**: since $13 \equiv 1 \pmod 4$, **$13 = (3 + 2i)(3 - 2i)$** with $N(3 \pm 2i) = 13$. For $3 \equiv 3 \pmod 4$, no integers satisfy $a^2 + b^2 = 3$, so **$3$ remains a Gaussian prime**.`,
      String.raw`**Euclidean division of $\alpha = 11 + 3i$ by $\beta = 1 + 2i$**: $\frac{11 + 3i}{1 + 2i} = 3.4 - 3.8i$ rounds to **$q = 3 - 4i$**, leaving $r = i$ with $N(r) = 1 < N(\beta) = 5$.`,
    ],
    exercises: [
      {
        question: String.raw`Factor $10$ completely into Gaussian primes in $\mathbb{Z}[i]$.`,
        solution: String.raw`We write $10 = 2 \cdot 5 = -i(1 + i)^2 (2 + i)(2 - i)$. Each factor $1 + i$, $2 + i$, and $2 - i$ has prime norm ($2$ or $5$), so the factorization is complete.`,
      },
      {
        question: String.raw`Use Gaussian integers to express $85 = 5 \cdot 17$ as a sum of two squares in two distinct ways.`,
        solution: String.raw`Factor $5 = (2 + i)(2 - i)$ and $17 = (4 + i)(4 - i)$. Taking $(2 + i)(4 + i) = 7 + 6i$ gives **$85 = 7^2 + 6^2$**, while $(2 + i)(4 - i) = 9 + 2i$ gives **$85 = 9^2 + 2^2$**.`,
      },
    ],
  },
  interactive: {
    type: 'gaussian-integers-lab',
    title: {
      bg: 'Лаборатория за гаусови цели числа $\\mathbb{Z}[i]$ и евклидово деление',
      en: 'Gaussian Integers $\\mathbb{Z}[i]$ & Euclidean Division Lab',
    },
    intro: {
      bg: String.raw`Избери гаусово число $a + bi$, разгледай неговата норма $N(a + bi) = a^2 + b^2$, провери дали е гаусово просто или как се разлага в решетката $\mathbb{Z}[i]$, и тествай деление с остатък.`,
      en: String.raw`Pick a Gaussian integer $a + bi$, inspect its norm $N(a + bi) = a^2 + b^2$, test whether it is a Gaussian prime or splits on the lattice $\mathbb{Z}[i]$, and explore Euclidean division.`,
    },
  },
};
