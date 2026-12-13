// Lesson: Infinite Series and Convergence (BG + EN, clear human explanations and complete step-by-step proofs)
export default {
  meta: {
    id: 'infinite-series-and-convergence',
    order: 4,
    year: 1350,
    yearLabel: { bg: 'ок. 1350 г.', en: 'c. 1350' },
    figure: { bg: 'Николай Орем', en: 'Nicole Oresme' },
    timelineNote: {
      bg: 'Около 1350 г. Николай Орем доказва разходимостта на хармоничния ред чрез елегантно групиране на събираемите.',
      en: 'Around 1350, Nicole Oresme proves that the harmonic series diverges using a timeless grouping argument.',
    },
    historyImage: {
      wikiTitle: 'Nicole_Oresme',
      caption: {
        bg: 'Николай Орем (ок. 1320 - 1382), френски математик, доказал пръв разходимостта на хармоничния ред',
        en: 'Nicole Oresme (c. 1320 - 1382), French mathematician who gave the first proof that the harmonic series diverges',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/sequences-and-progressions',
      'mathematics/analysis/functions/asymptotes-and-limits-at-infinity',
    ],
    next: ['mathematics/analysis/differential/taylor-series-and-approximations'],
  },
  bg: {
    title: 'Безкрайни редове и сходимост',
    history: String.raw`Може ли сборът от безкрайно много положителни числа да остане крайно число? Ако изминем половината път до една врата ($\frac{1}{2}$), после половината от остатъка ($\frac{1}{4}$), после $\frac{1}{8}$ и така безкрайно, общият изминат път се доближава точно до **$1$**. Човек лесно би си помислил, че щом събираемите стават все по-малки и клонят към нула, сборът им винаги е краен. Около **1350 г.** френският учен Николай Орем доказва, че това не е така: в **хармоничния ред** **$1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \cdots$** дробите стават все по-малки, но сборът им все пак надминава всяко крайно число.`,
    notation: [
      {
        symbol: String.raw`a_n`,
        meaning: String.raw`Общият ($n$-тият) член на реда, конкретното число на позиция $n$ в [[mathematics/algebra/elementary/sequences-and-progressions|редицата]] (например при $a_n = \frac{1}{n}$ имаме $a_1 = 1$, $a_2 = \frac{1}{2}$, $a_3 = \frac{1}{3}$).`,
      },
      {
        symbol: String.raw`\sum_{n=1}^{\infty} a_n`,
        meaning: String.raw`Знакът $\Sigma$ (главна гръцка буква „сигма“) означава **събиране**. Записът обозначава **безкрайния ред** $a_1 + a_2 + a_3 + \cdots$, в който индексът $n$ пробягва $1, 2, 3$ и нататък без край.`,
      },
      {
        symbol: String.raw`S_N`,
        meaning: String.raw`**$N$-та частична сума**: сборът само на първите $N$ члена ($S_N = a_1 + a_2 + \cdots + a_N$). С нея проверяваме накъде върви сборът, докато добавяме все повече членове.`,
      },
      {
        symbol: String.raw`S`,
        meaning: String.raw`**Сумата на сходящ безкраен ред**: крайното число, към което частичните суми $S_N$ се приближават, когато $N$ расте неограничено ($\lim_{N \to \infty} S_N = S$).`,
      },
      {
        symbol: String.raw`q`,
        meaning: String.raw`**Частното (множителят)** в геометричен ред $1 + q + q^2 + q^3 + \cdots$, където всеки следващ член се получава, като умножим предишния по $q$.`,
      },
      {
        symbol: String.raw`p`,
        meaning: String.raw`**Степенният показател** в обобщения хармоничен ред ($p$-ред) $\sum_{n=1}^{\infty} \frac{1}{n^p}$, който определя колко бързо намаляват дробите $\frac{1}{n^p}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Понеже никой не може да събере безкрайно много числа едно по едно, в математиката определяме безкрайния сбор чрез [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|границата]] на крайните **частични суми** $S_1, S_2, S_3, \dots$`,
    axiomsList: [
      String.raw`**Сходящ и разходящ ред**: казваме, че редът $\sum_{n=1}^{\infty} a_n$ е **сходящ** със сума $S$, ако частичните суми $S_N$ се приближават към крайно число $S$ при $N \to \infty$. Ако $S_N$ расте неограничено (като $1 + 1 + 1 + \cdots$) или се колебае без да се установи на едно число (като $1 - 1 + 1 - 1 + \cdots$), редът е **разходящ**.`,
      String.raw`**Необходимо условие за сходимост**: за да може сборът да се стабилизира около крайно число, добавяните членове $a_n$ задължително трябва да клонят към **$0$** (**$\lim_{n \to \infty} a_n = 0$**). Ако не клонят към $0$, редът със сигурност е разходящ. Обратното обаче не е достатъчно, членовете може да клонят към $0$, но твърде бавно.`,
      String.raw`**Сравнителен критерий**: ако два реда имат неотрицателни членове и за всяко $n$ е вярно **$a_n \le b_n$**, то ако по-големият ред $\sum b_n$ има крайна сума, по-малкият $\sum a_n$ също има крайна сума. Обратно, ако по-малкият ред расте до безкрайност, по-големият също расте до безкрайност.`,
      String.raw`**Абсолютна сходимост**: когато редът съдържа и положителни, и отрицателни числа, ако дори сборът от техните [[mathematics/arithmetic/integers/absolute-value|абсолютни стойности (модули)]] $\sum |a_n|$ е краен, тогава и оригиналният ред $\sum a_n$ е сходящ.`,
    ],
    theorem: String.raw`**Теорема на Орем**: **хармоничният ред** **$\sum_{n=1}^{\infty} \frac{1}{n} = 1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \cdots$** е **разходящ**, колкото и голямо число да изберем, след достатъчно много членове сборът ще го надмине.`,
    proof: [
      {
        step: String.raw`Идеята на Орем е да разделим събираемите на все по-дълги групи (блокове), така че сборът на всяка група да бъде поне **$\frac{1}{2}$**. Записваме първите групи явно:`,
        formula: String.raw`1 + \frac{1}{2} + \underbrace{\left(\frac{1}{3} + \frac{1}{4}\right)}_{2 \text{ члена}} + \underbrace{\left(\frac{1}{5} + \frac{1}{6} + \frac{1}{7} + \frac{1}{8}\right)}_{4 \text{ члена}} + \underbrace{\left(\frac{1}{9} + \cdots + \frac{1}{16}\right)}_{8 \text{ члена}} + \cdots`,
        reason: String.raw`Всеки нов блок започва веднага след предходната степен на **$2$** и завършва на следващата степен $2^k$. Така $k$-тият блок съдържа точно **$2^k - 2^{k-1} = 2^{k-1}$** дроби.`,
      },
      {
        step: String.raw`Във всеки блок оценяваме сбора отдолу, като заменим всяка дроб с последната (най-малката) дроб в същия блок.`,
        formula: String.raw`\frac{1}{3} + \frac{1}{4} > \frac{1}{4} + \frac{1}{4} = \frac{1}{2}, \qquad \frac{1}{5} + \frac{1}{6} + \frac{1}{7} + \frac{1}{8} > \frac{1}{8} + \frac{1}{8} + \frac{1}{8} + \frac{1}{8} = \frac{4}{8} = \frac{1}{2}`,
        reason: String.raw`Понеже по-малкият знаменател дава по-голяма дроб (например $\frac{1}{3} > \frac{1}{4}$ и $\frac{1}{5} > \frac{1}{8}$), замяната с последната дроб намалява сбора, но прави пресмятането непосредствено.`,
      },
      {
        step: String.raw`Записваме същата оценка за произволен $k$-ти блок, който има $2^{k-1}$ дроби и завършва с най-малката дроб $\frac{1}{2^k}$.`,
        formula: String.raw`\frac{1}{2^{k-1} + 1} + \frac{1}{2^{k-1} + 2} + \cdots + \frac{1}{2^k} \ge \underbrace{\frac{1}{2^k} + \cdots + \frac{1}{2^k}}_{2^{k-1} \text{ пъти}} = 2^{k-1} \cdot \frac{1}{2^k} = \frac{1}{2}`,
        reason: String.raw`В произведението $\frac{2^{k-1}}{2^k}$ степените на $2$ се съкращават и винаги остава точно **$\frac{1}{2}$**, без значение колко голям е номерът $k$.`,
      },
      {
        step: String.raw`Събираме оценките за началната единица плюс първите $m$ блока, което обхваща всички членове до $\frac{1}{2^m}$ (частичната сума $S_{2^m}$).`,
        formula: String.raw`S_{2^m} = 1 + \frac{1}{2} + \left(\frac{1}{3} + \frac{1}{4}\right) + \cdots + \left(\frac{1}{2^{m-1}+1} + \cdots + \frac{1}{2^m}\right) \ge 1 + m \cdot \frac{1}{2}`,
        reason: String.raw`С всеки нов блок към частичната сума се добавя поне още **$\frac{1}{2}$**.`,
      },
      {
        step: String.raw`Когато броят на блоковете $m$ расте неограничено, дясната страна $1 + \frac{m}{2}$ надминава всяко предварително избрано число.`,
        formula: String.raw`\lim_{m \to \infty} S_{2^m} \ge \lim_{m \to \infty} \left(1 + \frac{m}{2}\right) = +\infty`,
        reason: String.raw`Следователно частичните суми на хармоничния ред нямат крайна граница и редът е **разходящ**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Геометричен ред',
        formula: String.raw`\sum_{n=0}^{\infty} q^n = 1 + q + q^2 + \cdots = \frac{1}{1 - q} \quad (|q| < 1)`,
        text: String.raw`Когато множителят $q$ удовлетворява **$|q| < 1$**, степените $q^n$ намаляват достатъчно бързо и сумата е равна точно на **$\frac{1}{1 - q}$**. При **$|q| \ge 1$** редът е разходящ.`,
      },
      {
        title: 'Правило за p-редовете',
        formula: String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p} \text{ е сходящ} \iff p > 1`,
        text: String.raw`Показателят **$p = 1$** е точната граница: при **$p \le 1$** сумата расте до безкрайност, а при всяко **$p > 1$** (например $\frac{1}{n^2}$) сумата е крайна. За $p = 2$ Ойлер доказва, че $1 + \frac{1}{4} + \frac{1}{9} + \frac{1}{16} + \cdots =$ **$\frac{\pi^2}{6}$**.`,
      },
      {
        title: 'Критерий на Даламбер (чрез отношение на съседни членове)',
        formula: String.raw`L = \lim_{n \to \infty} \left|\frac{a_{n+1}}{a_n}\right| < 1 \implies \text{сходящ}, \qquad L > 1 \implies \text{разходящ}`,
        text: String.raw`Проверяваме с колко се свива всеки следващ член спрямо предишния. Ако отношението клони към число **под $1$**, редът се държи като сходящ геометричен ред. Този тест е особено удобен при [[mathematics/combinatorics/counting-methods/permutations-and-combinations|факториели $n!$]] и [[mathematics/arithmetic/real/powers-and-roots|степени]].`,
      },
      {
        title: 'Редуващи знака си редове (критерий на Лайбниц)',
        formula: String.raw`1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots = \ln 2`,
        text: String.raw`Ако знаците се редуват ($+, -, +, -$), а големината на членовете намалява към **$0$**, редът е **сходящ**, защото всяко следващо събираемо частично компенсира предишното. Така хармоничният ред с редуващи се знаци вече има крайна сума **$\ln 2$** ([[mathematics/arithmetic/real/logarithms|натуралния логаритъм]] от $2$).`,
      },
    ],
    examples: [
      String.raw`Геометричният ред $\sum_{n=0}^{\infty} \left(\frac{2}{3}\right)^n = 1 + \frac{2}{3} + \frac{4}{9} + \cdots$ има множител **$q = \frac{2}{3}$**. Понеже $|q| = \frac{2}{3} < 1$, редът е сходящ със сума $\frac{1}{1 - 2/3} = \frac{1}{1/3} =$ **$3$**.`,
      String.raw`Проверяваме реда $\sum_{n=1}^{\infty} \frac{n}{2n + 1}$. Делим числителя и знаменателя на $n$: $\lim_{n \to \infty} \frac{1}{2 + 1/n} =$ **$\frac{1}{2} \neq 0$**. Тъй като членовете не клонят към $0$, редът веднага е **разходящ**.`,
    ],
    exercises: [
      {
        question: String.raw`Изследвай дали редът **$\sum_{n=1}^{\infty} \frac{3^n}{n!}$** е **сходящ**, като използваш **критерия на Даламбер** (тук $n! = 1 \cdot 2 \cdots n$).`,
        solution: String.raw`Записваме отношението на два съседни члена: $\frac{a_{n+1}}{a_n} = \frac{3^{n+1}}{(n+1)!} \cdot \frac{n!}{3^n} = \frac{3}{n + 1}$, понеже $(n+1)! = (n+1) \cdot n!$. При $n \to \infty$ границата е $L = \lim_{n \to \infty} \frac{3}{n + 1} =$ **$0 < 1$**, затова редът е **сходящ** (точната му сума е **$e^3 - 1$**).`,
      },
      {
        question: String.raw`Намери точната сума на реда **$\sum_{n=1}^{\infty} \frac{1}{(n+1)(n+2)}$**, като разложиш общия член на разлика от две дроби.`,
        solution: String.raw`Проверяваме, че $\frac{1}{n+1} - \frac{1}{n+2} = \frac{(n+2) - (n+1)}{(n+1)(n+2)} = \frac{1}{(n+1)(n+2)}$. В частичната сума $S_N = \left(\frac{1}{2} - \frac{1}{3}\right) + \left(\frac{1}{3} - \frac{1}{4}\right) + \cdots + \left(\frac{1}{N+1} - \frac{1}{N+2}\right)$ всички междинни дроби се унищожават и остава $S_N = \frac{1}{2} - \frac{1}{N+2}$. При $N \to \infty$ получаваме сума **$\frac{1}{2}$**.`,
      },
    ],
  },
  en: {
    title: 'Infinite Series and Convergence',
    history: String.raw`Can adding infinitely many positive numbers produce a finite total? If you walk half the distance to a door ($\frac{1}{2}$), then half of what remains ($\frac{1}{4}$), then $\frac{1}{8}$, and keep going forever, the total distance approaches exactly **$1$**. It is tempting to guess that whenever the added terms shrink to zero, their sum must stay finite. Around **1350**, the French scholar Nicole Oresme proved otherwise: in the **harmonic series** **$1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \cdots$**, the fractions grow arbitrarily small, yet their sum still surpasses every finite number.`,
    notation: [
      {
        symbol: String.raw`a_n`,
        meaning: String.raw`The general ($n$-th) term of a series, the specific number at position $n$ in the [[mathematics/algebra/elementary/sequences-and-progressions|sequence]] (for $a_n = \frac{1}{n}$, we have $a_1 = 1$, $a_2 = \frac{1}{2}$, $a_3 = \frac{1}{3}$).`,
      },
      {
        symbol: String.raw`\sum_{n=1}^{\infty} a_n`,
        meaning: String.raw`The Greek capital sigma $\Sigma$ means **summation**. This symbol denotes the **infinite series** $a_1 + a_2 + a_3 + \cdots$ as $n$ runs through $1, 2, 3, \dots$ without end.`,
      },
      {
        symbol: String.raw`S_N`,
        meaning: String.raw`The **$N$-th partial sum**: the ordinary finite sum of the first $N$ terms ($S_N = a_1 + a_2 + \cdots + a_N$). It tracks how the running total behaves as more terms are added.`,
      },
      {
        symbol: String.raw`S`,
        meaning: String.raw`The **sum of a convergent series**: the finite limit approached by the partial sums $S_N$ as $N$ grows without bound ($\lim_{N \to \infty} S_N = S$).`,
      },
      {
        symbol: String.raw`q`,
        meaning: String.raw`The **constant ratio** in a geometric series $1 + q + q^2 + q^3 + \cdots$, where each term is obtained by multiplying the previous term by $q$.`,
      },
      {
        symbol: String.raw`p`,
        meaning: String.raw`The **exponent** in a $p$-series $\sum_{n=1}^{\infty} \frac{1}{n^p}$, which controls how rapidly the fractions $\frac{1}{n^p}$ shrink.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Since no one can add infinitely many terms one by one, mathematics defines an infinite sum as the [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|limit]] of its finite **partial sums** $S_1, S_2, S_3, \dots$`,
    axiomsList: [
      String.raw`**Convergent vs. divergent series**: $\sum_{n=1}^{\infty} a_n$ **converges** to $S$ if its partial sums $S_N$ approach a finite limit $S$ as $N \to \infty$. If $S_N$ grows without bound (like $1 + 1 + 1 + \cdots$) or oscillates without settling (like $1 - 1 + 1 - 1 + \cdots$), the series **diverges**.`,
      String.raw`**Necessary condition for convergence**: for a running total to settle near a finite limit, the terms being added must approach **$0$** (**$\lim_{n \to \infty} a_n = 0$**). If they do not, the series definitely diverges. However, approaching $0$ alone is not enough, the terms may shrink too slowly.`,
      String.raw`**Comparison test**: if two series have nonnegative terms with **$a_n \le b_n$** for every $n$, then convergence of the larger series $\sum b_n$ guarantees convergence of $\sum a_n$, while divergence of $\sum a_n$ guarantees divergence of $\sum b_n$.`,
      String.raw`**Absolute convergence**: when a series has both positive and negative terms, if even the sum of [[mathematics/arithmetic/integers/absolute-value|absolute values]] $\sum |a_n|$ is finite, then the original series $\sum a_n$ also converges.`,
    ],
    theorem: String.raw`**Oresme’s Theorem**: the **harmonic series** **$\sum_{n=1}^{\infty} \frac{1}{n} = 1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \cdots$** **diverges**, no matter how large a target number you choose, adding enough terms will eventually exceed it.`,
    proof: [
      {
        step: String.raw`Oresme’s idea is to split the terms into steadily longer blocks so that each block adds up to at least **$\frac{1}{2}$**. Write out the first few blocks explicitly:`,
        formula: String.raw`1 + \frac{1}{2} + \underbrace{\left(\frac{1}{3} + \frac{1}{4}\right)}_{2 \text{ terms}} + \underbrace{\left(\frac{1}{5} + \frac{1}{6} + \frac{1}{7} + \frac{1}{8}\right)}_{4 \text{ terms}} + \underbrace{\left(\frac{1}{9} + \cdots + \frac{1}{16}\right)}_{8 \text{ terms}} + \cdots`,
        reason: String.raw`Each block starts right after one power of **$2$** and ends at the next power $2^k$, so the $k$-th block contains exactly **$2^k - 2^{k-1} = 2^{k-1}$** fractions.`,
      },
      {
        step: String.raw`Bound each block from below by replacing every fraction in it with the last (smallest) fraction of that block.`,
        formula: String.raw`\frac{1}{3} + \frac{1}{4} > \frac{1}{4} + \frac{1}{4} = \frac{1}{2}, \qquad \frac{1}{5} + \frac{1}{6} + \frac{1}{7} + \frac{1}{8} > \frac{1}{8} + \frac{1}{8} + \frac{1}{8} + \frac{1}{8} = \frac{4}{8} = \frac{1}{2}`,
        reason: String.raw`Because a smaller denominator yields a larger fraction (for example $\frac{1}{3} > \frac{1}{4}$ and $\frac{1}{5} > \frac{1}{8}$), replacing each fraction by the smallest one reduces the sum while making it easy to compute.`,
      },
      {
        step: String.raw`Apply the same lower bound to an arbitrary $k$-th block of $2^{k-1}$ fractions ending at $\frac{1}{2^k}$.`,
        formula: String.raw`\frac{1}{2^{k-1} + 1} + \frac{1}{2^{k-1} + 2} + \cdots + \frac{1}{2^k} \ge \underbrace{\frac{1}{2^k} + \cdots + \frac{1}{2^k}}_{2^{k-1} \text{ terms}} = 2^{k-1} \cdot \frac{1}{2^k} = \frac{1}{2}`,
        reason: String.raw`In the ratio $\frac{2^{k-1}}{2^k}$, the powers of $2$ cancel to give **$\frac{1}{2}$** for every single block $k$.`,
      },
      {
        step: String.raw`Add the initial $1$ and the first $m$ blocks, which accounts for every term up to $\frac{1}{2^m}$ (the partial sum $S_{2^m}$).`,
        formula: String.raw`S_{2^m} = 1 + \frac{1}{2} + \left(\frac{1}{3} + \frac{1}{4}\right) + \cdots + \left(\frac{1}{2^{m-1}+1} + \cdots + \frac{1}{2^m}\right) \ge 1 + m \cdot \frac{1}{2}`,
        reason: String.raw`Every additional block raises the partial sum by at least another **$\frac{1}{2}$**.`,
      },
      {
        step: String.raw`Let the number of blocks $m$ grow without bound: the right-hand side $1 + \frac{m}{2}$ exceeds every finite number.`,
        formula: String.raw`\lim_{m \to \infty} S_{2^m} \ge \lim_{m \to \infty} \left(1 + \frac{m}{2}\right) = +\infty`,
        reason: String.raw`Hence the partial sums of the harmonic series have no finite limit, proving that the series **diverges**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Geometric series',
        formula: String.raw`\sum_{n=0}^{\infty} q^n = 1 + q + q^2 + \cdots = \frac{1}{1 - q} \quad (|q| < 1)`,
        text: String.raw`When the ratio satisfies **$|q| < 1$**, the powers $q^n$ shrink fast enough to produce the exact finite sum **$\frac{1}{1 - q}$**. When **$|q| \ge 1$**, the series diverges.`,
      },
      {
        title: 'Convergence of p-series',
        formula: String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p} \text{ converges } \iff p > 1`,
        text: String.raw`The exponent **$p = 1$** is the exact threshold: for **$p \le 1$** the sum diverges, whereas for any **$p > 1$** it converges. For $p = 2$, Euler proved that $1 + \frac{1}{4} + \frac{1}{9} + \frac{1}{16} + \cdots =$ **$\frac{\pi^2}{6}$**.`,
      },
      {
        title: 'Ratio test (d’Alembert)',
        formula: String.raw`L = \lim_{n \to \infty} \left|\frac{a_{n+1}}{a_n}\right| < 1 \implies \text{converges}, \qquad L > 1 \implies \text{diverges}`,
        text: String.raw`Measures the shrinking factor from one term to the next. If that ratio settles **below $1$**, the series behaves like a convergent geometric series. Especially useful for [[mathematics/combinatorics/counting-methods/permutations-and-combinations|factorials $n!$]] and [[mathematics/arithmetic/real/powers-and-roots|exponentials]].`,
      },
      {
        title: 'Alternating series test (Leibniz)',
        formula: String.raw`1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots = \ln 2`,
        text: String.raw`When signs alternate ($+, -, +, -$) and the term sizes decrease toward **$0$**, each term partially cancels the previous one and the series **converges**. Thus the alternating harmonic series converges to **$\ln 2$** (the [[mathematics/arithmetic/real/logarithms|natural logarithm]] of $2$).`,
      },
    ],
    examples: [
      String.raw`The geometric series $\sum_{n=0}^{\infty} \left(\frac{2}{3}\right)^n = 1 + \frac{2}{3} + \frac{4}{9} + \cdots$ has ratio **$q = \frac{2}{3}$**. Since $|q| < 1$, it converges to $\frac{1}{1 - 2/3} = \frac{1}{1/3} =$ **$3$**.`,
      String.raw`Test $\sum_{n=1}^{\infty} \frac{n}{2n + 1}$. Dividing top and bottom by $n$ gives $\lim_{n \to \infty} \frac{1}{2 + 1/n} =$ **$\frac{1}{2} \neq 0$**. Because the terms do not approach $0$, the series **diverges** immediately.`,
    ],
    exercises: [
      {
        question: String.raw`Test whether **$\sum_{n=1}^{\infty} \frac{3^n}{n!}$** **converges** using the **ratio test** (where $n! = 1 \cdot 2 \cdots n$).`,
        solution: String.raw`Form the ratio of consecutive terms: $\frac{a_{n+1}}{a_n} = \frac{3^{n+1}}{(n+1)!} \cdot \frac{n!}{3^n} = \frac{3}{n + 1}$, since $(n+1)! = (n+1) \cdot n!$. As $n \to \infty$, $L = \lim_{n \to \infty} \frac{3}{n + 1} =$ **$0 < 1$**, so the series **converges** (its exact sum is **$e^3 - 1$**).`,
      },
      {
        question: String.raw`Find the exact sum of **$\sum_{n=1}^{\infty} \frac{1}{(n+1)(n+2)}$** by splitting the general term into a difference of two fractions.`,
        solution: String.raw`Verify that $\frac{1}{n+1} - \frac{1}{n+2} = \frac{(n+2) - (n+1)}{(n+1)(n+2)} = \frac{1}{(n+1)(n+2)}$. In the partial sum $S_N = \left(\frac{1}{2} - \frac{1}{3}\right) + \left(\frac{1}{3} - \frac{1}{4}\right) + \cdots + \left(\frac{1}{N+1} - \frac{1}{N+2}\right)$, all middle terms cancel, leaving $S_N = \frac{1}{2} - \frac{1}{N+2} \to$ **$\frac{1}{2}$** as $N \to \infty$.`,
      },
    ],
  },
  interactive: {
    type: 'series-lab',
    title: {
      bg: 'Частични суми на p-ред Σ 1/nᵖ и геометричен ред',
      en: 'Partial sums of p-series Σ 1/nᵖ and geometric series',
    },
    intro: {
      bg: String.raw`Избери показателя $p$ и броя членове $N$, за да сравниш как частичните суми $S_N$ на $p$-реда се стабилизират при $p > 1$, но пълзят нагоре без граница при $p \le 1$.`,
      en: String.raw`Adjust the exponent $p$ and term count $N$ to watch partial sums $S_N$ level off toward a finite ceiling for $p > 1$ while climbing without bound for $p \le 1$.`,
    },
  },
};
