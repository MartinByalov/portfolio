// Lesson: Number Sequences, Bolzano-Weierstrass & Cauchy Criterion (BG + EN)
export default {
  meta: {
    id: 'sequences-bolzano-weierstrass-and-cauchy',
    order: 1.5,
    year: 1865,
    yearLabel: { bg: '1865 г.', en: '1865' },
    figure: { bg: 'Бернард Болцано, Огюстен Коши и Карл Вайерщрас', en: 'Bernard Bolzano, Augustin-Louis Cauchy & Karl Weierstrass' },
    timelineNote: {
      bg: 'Карл Вайерщрас систематизира теорията на числовите редици, подредиците (Болцано-Вайерщрас) и вътрешния критерий за сходимост на Коши.',
      en: 'Karl Weierstrass systematizes real sequences, convergent subsequences (Bolzano-Weierstrass), and Cauchy’s intrinsic convergence criterion.',
    },
    historyImage: {
      wikiTitle: 'Karl_Weierstrass',
      caption: {
        bg: 'Карл Вайерщрас (1815 - 1897), който поставя анализа върху строгите основи на числовите редици и теоремата на Болцано-Вайерщрас.',
        en: 'Karl Weierstrass (1815 - 1897), who anchored real analysis on convergent sequences and the Bolzano-Weierstrass theorem.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/real/completeness-and-supremum',
      'mathematics/algebra/elementary/sequences-and-progressions',
      'mathematics/analysis/functions/functions-and-graphs',
    ],
    next: [
      'mathematics/analysis/functions/limits-and-continuity',
      'mathematics/analysis/functions/infinite-series-and-convergence',
    ],
  },
  bg: {
    title: 'Числови редици, Болцано-Вайерщрас и критерий на Коши',
    history: String.raw`Как можем да сме сигурни, че една безкрайна числова редица $a_1, a_2, a_3, \dots$ има граница, **дори когато не знаем стойността на самата граница**? През XIX век **Огюстен Коши**, **Бернард Болцано** и **Карл Вайерщрас** превръщат [[mathematics/arithmetic/real/completeness-and-supremum|пълнотата на реалните числа]] в три мощни инструмента на университетския анализ: теоремата за **монотонна и ограничена редица**, теоремата на **Болцано-Вайерщрас** за сходяща подредица и **критерия на Коши** за фундаментални редици.`,
    notation: [
      {
        symbol: String.raw`\lim_{n \to \infty} a_n = L`,
        meaning: String.raw`**Граница на редица**: за всяко $\varepsilon > 0$ съществува $N$, такова че $|a_n - L| < \varepsilon$ за всички $n \ge N$.`,
      },
      {
        symbol: String.raw`|a_n - a_m| < \varepsilon \quad (n, m \ge N)`,
        meaning: String.raw`**Фундаментална редица (редица на Коши)**: членовете се сближават произволно много един до друг, без да се споменава $L$.`,
      },
      {
        symbol: String.raw`(a_{n_k})_{k=1}^{\infty}`,
        meaning: String.raw`**Подредица** със строго растящи индекси $n_1 < n_2 < n_3 < \dots$.`,
      },
      {
        symbol: String.raw`e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n`,
        meaning: String.raw`**Неперовото число $e \approx 2.71828$**: класически пример за растяща и ограничена отгоре редица.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Една реална числова редица $(a_n)$ е функция $a: \mathbb{N} \to \mathbb{R}$. Тя е **ограничена**, ако съществува константа $M > 0$ с $|a_n| \le M$ за всяко $n$, и **монотонно растяща**, ако $a_n \le a_{n+1}$ за всяко $n$.`,
    axiomsList: [
      String.raw`**Теорема на Вайерщрас за монотонни редици**: всяка монотонно растяща и ограничена отгоре редица клони към точната си горна граница $L = \sup \{a_n\}$.`,
      String.raw`**Теорема на Болцано-Вайерщрас**: всяка ограничена редица $(a_n)$ в $\mathbb{R}$ притежава поне една сходяща подредица $(a_{n_k})$.`,
      String.raw`**Критерий на Коши**: една редица в $\mathbb{R}$ е сходяща тогава и само тогава, когато е фундаментална (редица на Коши).`,
      String.raw`**Принцип за свитите отсечки (Кантор)**: редица от вложени затворени интервали $[u_k, v_k]$ с дължина $v_k - u_k \to 0$ има точно една обща точка.`,
    ],
    theorem: String.raw`**Теорема на Болцано-Вайерщрас и критерий на Коши**: Всяка ограничена реална редица има сходяща подредица. Следователно една реална редица $(a_n)$ е сходяща тогава и само тогава, когато за всяко $\varepsilon > 0$ съществува $N \in \mathbb{N}$ с $|a_n - a_m| < \varepsilon$ за всички $n, m \ge N$.`,
    proof: [
      {
        step: String.raw`Поставяме ограничената редица $(a_n)$ в начален затворен интервал $[u_0, v_0] = [-M, M]$ и го разполовяваме в средата $c_0 = \frac{u_0 + v_0}{2}$.`,
        formula: String.raw`a_n \in [u_0, v_0] \quad \forall n \in \mathbb{N},\qquad v_0 - u_0 = 2M`,
        reason: String.raw`Поне едната от двете половини $[u_0, c_0]$ и $[c_0, v_0]$ съдържа безкрайно много членове на редицата.`,
      },
      {
        step: String.raw`Избираме половината $[u_1, v_1]$ с безкрайно много членове, взимаме елемент $a_{n_1} \in [u_1, v_1]$ и повтаряме разполовяването индуктивно, избирайки $n_k > n_{k-1}$ и $a_{n_k} \in [u_k, v_k]$.`,
        formula: String.raw`[u_0, v_0] \supseteq [u_1, v_1] \supseteq \cdots \supseteq [u_k, v_k],\qquad v_k - u_k = \frac{2M}{2^k} \to 0`,
        reason: String.raw`На всяка стъпка дължината на интервала намалява наполовина, а индексите растат строго.`,
      },
      {
        step: String.raw`По принципа за свитите отсечки съществува единствена обща точка $L \in \bigcap_{k=0}^{\infty} [u_k, v_k]$. Тъй като и $a_{n_k}$, и $L$ лежат в $[u_k, v_k]$, имаме $|a_{n_k} - L| \le \frac{2M}{2^k} \to 0$.`,
        formula: String.raw`\lim_{k \to \infty} a_{n_k} = L`,
        reason: String.raw`Така построихме сходяща подредица и доказахме теоремата на Болцано-Вайерщрас.`,
      },
      {
        step: String.raw`Ако $(a_n)$ е редица на Коши, тя е ограничена и има подредица $a_{n_k} \to L$. Чрез неравенството на триъгълника цялата редица се притегля към същата граница $L$.`,
        formula: String.raw`|a_n - L| \le |a_n - a_{n_k}| + |a_{n_k} - L| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon`,
        reason: String.raw`Когато една редица на Коши има сходяща подредица, цялата редица клони към същата граница $L$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сходимостта гарантира ограниченост',
        text: String.raw`Всяка сходяща редица е ограничена, но обратното не е вярно: $a_n = (-1)^n$ е ограничена, но има две различни граници на сгъстяване $-1$ и $+1$.`,
        formula: String.raw`\lim_{k\to\infty} a_{2k} = 1 \ne -1 = \lim_{k\to\infty} a_{2k+1}`,
      },
      {
        title: 'Свиващо изображение (Банах в 1D)',
        text: String.raw`Ако $|a_{n+1} - a_n| \le q\,|a_n - a_{n-1}|$ за някое $0 < q < 1$, редицата е автоматично на Коши и следователно сходяща.`,
        formula: String.raw`|a_{n+p} - a_n| \le \frac{q^n}{1 - q}|a_1 - a_0| \to 0`,
      },
      {
        title: 'Критерий за разходимост на хармоничните суми',
        text: String.raw`За $H_n = \sum_{k=1}^n \frac{1}{k}$ имаме $H_{2n} - H_n = \frac{1}{n+1} + \cdots + \frac{1}{2n} \ge \frac{n}{2n} = \frac{1}{2}$, затова $(H_n)$ не е редица на Коши и е разходяща.`,
        formula: String.raw`H_{2n} - H_n \ge \frac{1}{2} \quad \forall n \in \mathbb{N}`,
      },
    ],
    examples: [
      String.raw`**Монотонност на $a_n = \frac{2n - 1}{n + 3}$**: Записваме $a_n = 2 - \frac{7}{n + 3}$. С нарастване на $n$ дробта $\frac{7}{n+3}$ намалява, така че $a_n$ расте строго и е ограничена отгоре от $2$. По теоремата на Вайерщрас тя е сходяща с граница **$\lim_{n\to\infty} a_n = 2$**.`,
      String.raw`**Рекурентна редица (Вавилонски метод за $\sqrt{2}$)**: За $a_1 = 2$ и $a_{n+1} = \frac{1}{2}\left(a_n + \frac{2}{a_n}\right)$ от неравенството AM-GM имаме $a_n \ge \sqrt{2}$ и $a_{n+1} \le a_n$. Редицата е намаляваща и ограничена отдолу, следователно клони към $L$ с $L = \frac{1}{2}(L + \frac{2}{L})$, тоест **$L = \sqrt{2}$**.`,
    ],
    exercises: [
      {
        question: String.raw`За редицата $a_n = \frac{3n}{n + 2}$ намерете най-малкото естествено число $N$, така че за всички $n \ge N$ да е изпълнено $|a_n - 3| < 0.05$.`,
        solution: String.raw`Пресмятаме разстоянието до границата $3$: $$\left|\frac{3n}{n + 2} - 3\right| = \frac{6}{n + 2} < 0.05 = \frac{1}{20}.$$ Умножаваме на кръст: $n + 2 > 120 \implies n > 118$. Следователно най-малкото такова естествено число е **$N = 119$**.`,
      },
      {
        question: String.raw`Дадена е ограничената редица $a_n = (-1)^n \frac{n}{n + 1}$. Намерете границите на двете ѝ сходящи подредици (четни и нечетни индекси) и проверете дали $(a_n)$ е редица на Коши.`,
        solution: String.raw`За четни индекси $n = 2k$ получаваме $a_{2k} = \frac{2k}{2k+1} \to \mathbf{1}$. За нечетни индекси $n = 2k-1$ получаваме $a_{2k-1} = -\frac{2k-1}{2k} \to \mathbf{-1}$. Тъй като $|a_{2k} - a_{2k-1}| \to 2 > 0$, редицата **не е на Коши** и е разходяща.`,
      },
    ],
  },
  en: {
    title: 'Sequences, Bolzano-Weierstrass & Cauchy Criterion',
    history: String.raw`How can we guarantee an infinite sequence $a_1, a_2, a_3, \dots$ converges **even when we do not know its limit in advance**? In the 19th century, **Augustin-Louis Cauchy**, **Bernard Bolzano**, and **Karl Weierstrass** turned [[mathematics/arithmetic/real/completeness-and-supremum|real completeness]] into three pillars of university analysis: the **Monotone Convergence Theorem**, the **Bolzano-Weierstrass Theorem** on convergent subsequences, and the **Cauchy Criterion**.`,
    notation: [
      {
        symbol: String.raw`\lim_{n \to \infty} a_n = L`,
        meaning: String.raw`**Limit of a sequence**: for every $\varepsilon > 0$, there exists $N$ such that $|a_n - L| < \varepsilon$ for all $n \ge N$.`,
      },
      {
        symbol: String.raw`|a_n - a_m| < \varepsilon \quad (n, m \ge N)`,
        meaning: String.raw`**Cauchy sequence**: terms grow arbitrarily close to each other without ever naming a limit $L$.`,
      },
      {
        symbol: String.raw`(a_{n_k})_{k=1}^{\infty}`,
        meaning: String.raw`**Subsequence** chosen along strictly increasing indices $n_1 < n_2 < n_3 < \dots$.`,
      },
      {
        symbol: String.raw`e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n`,
        meaning: String.raw`**Euler’s number $e \approx 2.71828$**: the classic monotone increasing sequence bounded above.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A real sequence $(a_n)$ is a map $a: \mathbb{N} \to \mathbb{R}$. It is **bounded** if some $M > 0$ satisfies $|a_n| \le M$ for all $n$, and **monotone increasing** if $a_n \le a_{n+1}$ for all $n$.`,
    axiomsList: [
      String.raw`**Monotone Convergence Theorem**: every bounded monotone increasing sequence converges to its supremum $L = \sup \{a_n\}$.`,
      String.raw`**Bolzano-Weierstrass Theorem**: every bounded sequence $(a_n)$ in $\mathbb{R}$ contains at least one convergent subsequence $(a_{n_k})$.`,
      String.raw`**Cauchy Criterion**: a real sequence converges if and only if it is a Cauchy sequence.`,
      String.raw`**Nested Intervals Principle (Cantor)**: nested closed intervals $[u_k, v_k]$ with lengths $v_k - u_k \to 0$ share a unique point.`,
    ],
    theorem: String.raw`**Bolzano-Weierstrass & Cauchy Criterion**: Every bounded real sequence has a convergent subsequence. Consequently, a real sequence $(a_n)$ converges if and only if for every $\varepsilon > 0$ there exists $N \in \mathbb{N}$ such that $|a_n - a_m| < \varepsilon$ for all $n, m \ge N$.`,
    proof: [
      {
        step: String.raw`Enclose the bounded sequence $(a_n)$ inside an initial closed interval $[u_0, v_0] = [-M, M]$ and bisect it at its midpoint $c_0 = \frac{u_0 + v_0}{2}$.`,
        formula: String.raw`a_n \in [u_0, v_0] \quad \forall n \in \mathbb{N},\qquad v_0 - u_0 = 2M`,
        reason: String.raw`At least one half $[u_0, c_0]$ or $[c_0, v_0]$ must hold infinitely many terms of the sequence.`,
      },
      {
        step: String.raw`Keep the half $[u_1, v_1]$ with infinitely many terms, pick $a_{n_1} \in [u_1, v_1]$, and repeat inductively with $n_k > n_{k-1}$ and $a_{n_k} \in [u_k, v_k]$.`,
        formula: String.raw`[u_0, v_0] \supseteq [u_1, v_1] \supseteq \cdots \supseteq [u_k, v_k],\qquad v_k - u_k = \frac{2M}{2^k} \to 0`,
        reason: String.raw`Each bisection cuts the interval width in half while the chosen indices strictly increase.`,
      },
      {
        step: String.raw`By Cantor’s Nested Intervals Principle there is a unique point $L \in \bigcap_{k=0}^{\infty} [u_k, v_k]$. Since both $a_{n_k}$ and $L$ lie in $[u_k, v_k]$, we have $|a_{n_k} - L| \le \frac{2M}{2^k} \to 0$.`,
        formula: String.raw`\lim_{k \to \infty} a_{n_k} = L`,
        reason: String.raw`This constructs an explicit convergent subsequence, proving the Bolzano-Weierstrass Theorem.`,
      },
      {
        step: String.raw`If $(a_n)$ is Cauchy, it is bounded and thus has a subsequence $a_{n_k} \to L$. By the triangle inequality, the entire sequence is pulled to the same limit $L$.`,
        formula: String.raw`|a_n - L| \le |a_n - a_{n_k}| + |a_{n_k} - L| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon`,
        reason: String.raw`Whenever a Cauchy sequence has one convergent subsequence, the whole sequence converges to $L$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Convergence implies boundedness, not conversely',
        text: String.raw`Every convergent sequence is bounded, whereas $a_n = (-1)^n$ is bounded yet splits into two accumulation points $-1$ and $+1$.`,
        formula: String.raw`\lim_{k\to\infty} a_{2k} = 1 \ne -1 = \lim_{k\to\infty} a_{2k+1}`,
      },
      {
        title: 'Contractive sequences are always Cauchy',
        text: String.raw`If $|a_{n+1} - a_n| \le q\,|a_n - a_{n-1}|$ for some $0 < q < 1$, then $(a_n)$ is Cauchy and guaranteed to converge.`,
        formula: String.raw`|a_{n+p} - a_n| \le \frac{q^n}{1 - q}|a_1 - a_0| \to 0`,
      },
      {
        title: 'Divergence of harmonic partial sums via Cauchy',
        text: String.raw`For $H_n = \sum_{k=1}^n \frac{1}{k}$, the block difference satisfies $H_{2n} - H_n \ge \frac{n}{2n} = \frac{1}{2}$, so $(H_n)$ fails the Cauchy test and diverges.`,
        formula: String.raw`H_{2n} - H_n \ge \frac{1}{2} \quad \forall n \in \mathbb{N}`,
      },
    ],
    examples: [
      String.raw`**Monotone limit of $a_n = \frac{2n - 1}{n + 3}$**: Rewrite $a_n = 2 - \frac{7}{n + 3}$. As $n$ grows, $\frac{7}{n+3}$ shrinks, so $(a_n)$ is strictly increasing and bounded above by $2$. By Monotone Convergence, **$\lim_{n\to\infty} a_n = 2$**.`,
      String.raw`**Recursive sequence (Babylonian $\sqrt{2}$)**: With $a_1 = 2$ and $a_{n+1} = \frac{1}{2}\left(a_n + \frac{2}{a_n}\right)$, AM-GM gives $a_n \ge \sqrt{2}$ and $a_{n+1} \le a_n$. Being decreasing and bounded below, it converges to $L = \frac{1}{2}(L + \frac{2}{L})$, yielding **$L = \sqrt{2}$**.`,
    ],
    exercises: [
      {
        question: String.raw`For $a_n = \frac{3n}{n + 2}$, find the smallest natural number $N$ such that $|a_n - 3| < 0.05$ for all $n \ge N$.`,
        solution: String.raw`Compute the error from $3$: $$\left|\frac{3n}{n + 2} - 3\right| = \frac{6}{n + 2} < 0.05 = \frac{1}{20}.$$ Cross-multiplying gives $n + 2 > 120 \implies n > 118$, so the smallest threshold is **$N = 119$**.`,
      },
      {
        question: String.raw`Given the bounded sequence $a_n = (-1)^n \frac{n}{n + 1}$, find the limits of its even and odd subsequences and decide whether $(a_n)$ is Cauchy.`,
        solution: String.raw`For even indices $n = 2k$, $a_{2k} = \frac{2k}{2k+1} \to \mathbf{1}$. For odd indices $n = 2k - 1$, $a_{2k-1} = -\frac{2k-1}{2k} \to \mathbf{-1}$. Since $|a_{2k} - a_{2k-1}| \to 2 > 0$, $(a_n)$ is **not Cauchy** and diverges.`,
      },
    ],
  },
  interactive: {
    type: 'sequences-cauchy-lab',
    title: {
      bg: 'Интерактивна лаборатория: ε-коридор, подредици и критерий на Коши',
      en: 'Interactive Lab: ε-Band, Subsequences & Cauchy Criterion',
    },
    intro: {
      bg: 'Изберете редица (монотонна, осцилираща или хармонична), стеснете коридора ε и вижте индекса N, от който членовете остават вътре, или двете сходящи подредици при Болцано-Вайерщрас.',
      en: 'Pick a sequence (monotone, oscillating, or harmonic), tighten the ε-band, and inspect the threshold index N or the twin convergent subsequences guaranteed by Bolzano-Weierstrass.',
    },
  },
};
