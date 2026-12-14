// Lesson: Countable vs Uncountable Sets & Cantor's Diagonal Argument (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'countability-and-cantor-diagonal',
    order: 5,
    year: 1891,
    yearLabel: { bg: '1891 г.', en: '1891' },
    figure: { bg: 'Георг Кантор', en: 'Georg Cantor' },
    timelineNote: {
      bg: 'Георг Кантор публикува диагоналния си метод и доказва, че реалните числа образуват строго по-голяма безкрайност от естествените числа.',
      en: 'Georg Cantor publishes his diagonal argument, proving that the real numbers form a strictly larger infinity than the natural numbers.',
    },
    historyImage: {
      wikiTitle: 'Georg_Cantor',
      caption: {
        bg: 'Георг Кантор (1845 - 1918), доказал през 1891 г. с диагоналния си метод, че съществуват различни по големина безкрайности',
        en: 'Georg Cantor (1845 - 1918), who proved in 1891 via the diagonal argument that infinities come in strictly different sizes',
      },
    },
    prerequisites: [
      'mathematics/discrete/logic-and-sets/sets-relations-and-functions',
      'mathematics/discrete/logic-and-sets/proof-techniques-contradiction',
      'mathematics/arithmetic/rational/fractions',
    ],
    next: ['mathematics/discrete/graph-theory/graphs-and-handshaking-lemma'],
  },
  bg: {
    title: 'Изброими и неизброими множества и диагонален метод на Кантор',
    history: String.raw`Хилядолетия наред хората смятали, че „безкрайност“ означава само едно: нещо, което няма край. През втората половина на XIX век **Георг Кантор** задава радикален въпрос: имат ли всички безкрайни [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|множества]] еднакъв брой елементи? Първата му изненада е, че целите числа $\mathbb{Z}$ и дори всички дроби $\mathbb{Q}$ могат да се подредят в един списък $1, 2, 3, \dots$ без пропуски (тоест имат **същата** безкрайност като $\mathbb{N}$). Но през **$1891$ г.** Кантор публикува своя прочут **диагонален метод** от само няколко реда, с който доказва нещо революционно: реалните числа в интервала $[0, 1]$ **не могат** да се изброят в никакъв списък, тоест съществуват строго по-големи безкрайности.`,
    notation: [
      {
        symbol: String.raw`|A| = |B|`,
        meaning: String.raw`**Равномощност**: две множества $A$ и $B$ имат еднаква мощност, ако съществува **биекция** (взаимно еднозначно съответствие) $f: A \to B$, която сдвоява всеки елемент на $A$ с точно един елемент на $B$.`,
      },
      {
        symbol: String.raw`\aleph_0 = |\mathbb{N}|`,
        meaning: String.raw`**Алеф-нула**: мощността на естествените числа $\{1, 2, 3, \dots\}$, най-малката безкрайна мощност. Всяко множество с тази мощност се нарича **изброимо безкрайно**.`,
      },
      {
        symbol: String.raw`\mathfrak{c} = |\mathbb{R}| = 2^{\aleph_0}`,
        meaning: String.raw`**Мощност на континуума**: мощността на всички реални числа (или на интервала $[0, 1]$). Изпълнено е строго неравенство **$\aleph_0 < \mathfrak{c}$**.`,
      },
      {
        symbol: String.raw`\mathcal{P}(A)`,
        meaning: String.raw`**Степенно множество** на $A$: множеството от всички подмножества на $A$. За крайно множество с $n$ елемента $|\mathcal{P}(A)| = 2^n$.`,
      },
      {
        symbol: String.raw`d_k \ne s_{k,k}`,
        meaning: String.raw`**Диагонална промяна**: $k$-тата цифра на новопостроеното число $d$ се избира умишлено различна от $k$-тата цифра на $k$-тото число в списъка.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Как сравняваме размерите на две безкрайни множества, без да можем да ги „преброим до край“? Точно както проверяваме дали в кинозала столовете са колкото зрителите: сдвояваме всеки зрител с един стол (чрез **биекция**):`,
    axiomsList: [
      String.raw`**Изброимо множество**: множество $A$ е изброимо, ако е крайно или съществува биекция $f: \mathbb{N} \to A$, тоест елементите му могат да се номерират като безкраен списък $a_1, a_2, a_3, \dots$ без нито един пропуснат елемент.`,
      String.raw`**Целите числа $\mathbb{Z}$ са изброими**: подреждаме ги като **$0, 1, -1, 2, -2, 3, -3, \dots$**, така че всяко положително и отрицателно число получава точен номер.`,
      String.raw`**Рационалните числа $\mathbb{Q}$ са изброими**: подреждаме дробите $p/q$ в таблица по редове и стълбове и ги обхождаме **по диагонали** (прескачайки повторените съкратими дроби).`,
      String.raw`**Неизброимо множество**: безкрайно множество, чиито елементи **не могат** да бъдат обхванати от никакъв номериран списък $a_1, a_2, a_3, \dots$, колкото и хитро да го подреждаме.`,
    ],
    theorem: String.raw`**Теорема на Кантор (Неизброимост на реалните числа)**: множеството на всички безкрайни двоични редици $\{0, 1\}^{\mathbb{N}}$ (и следователно множеството на реалните числа в $[0, 1]$ и цялото $\mathbb{R}$) е **неизброимо**. По-общо, за всяко множество $A$ степенното множество $\mathcal{P}(A)$ има строго по-голяма мощност: **$|A| < |\mathcal{P}(A)|$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Допускане на противното)**: прилагаме [[mathematics/discrete/logic-and-sets/proof-techniques-contradiction|доказателство чрез противоречие]]. Допускаме, че всички безкрайни редици от нули и единици могат да се запишат в един пълен списък $s_1, s_2, s_3, \dots$.`,
        formula: String.raw`s_k = (s_{k,1},\ s_{k,2},\ s_{k,3},\ \dots),\qquad s_{k,j} \in \{0, 1\}`,
        reason: String.raw`Подреждаме списъка като безкрайна таблица, където $k$-тият ред е редицата $s_k$, а $s_{k,k}$ стои точно на главния диагонал.`,
      },
      {
        step: String.raw`**Стъпка 2 (Конструиране на антидиагоналната редица $d$)**: създаваме нова безкрайна двоична редица $d = (d_1, d_2, d_3, \dots)$, като обръщаме всяка цифра по главния диагонал.`,
        formula: String.raw`d_k = 1 - s_{k,k} = \begin{cases} 1, & \text{ако } s_{k,k} = 0 \\ 0, & \text{ако } s_{k,k} = 1 \end{cases}`,
        reason: String.raw`За реални десетични числа в $[0, 1]$ избираме например $d_k = 5$ при $s_{k,k} \ne 5$ и $d_k = 4$ при $s_{k,k} = 5$, за да избегнем напълно двойния запис $0.999\ldots = 1.000\ldots$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Проверка дали $d$ присъства в списъка)**: питаме се дали новата редица $d$ може да съвпада с някой ред $s_m$ от таблицата.`,
        formula: String.raw`d = s_m \implies d_m = s_{m,m} \quad \text{но по построение } d_m \ne s_{m,m}`,
        reason: String.raw`На $m$-та позиция редицата $d$ се различава от $s_m$, следователно $d \ne s_m$ за **всяко** $m \in \mathbb{N}$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Противоречие и извод)**: построихме напълно валиден елемент $d$, който липсва навсякъде в предполагаемия „пълен“ списък.`,
        formula: String.raw`d \notin \{s_1, s_2, s_3, \dots\} \implies \bot \implies |\mathbb{N}| < |\mathbb{R}|`,
        reason: String.raw`Допускането, че съществува списък на всички редици (или реални числа), е невярно. Така съществуват поне две (а чрез $\mathcal{P}(A)$ и безкрайно много) строго нарастващи безкрайности.`,
      },
    ],
    keyProperties: [
      {
        title: 'Парадоксът на хотела на Хилберт',
        formula: String.raw`n \mapsto n + 1 \quad \text{и} \quad n \mapsto 2n`,
        text: String.raw`В хотел с $\aleph_0$ заети стаи винаги може да се освободи място за един нов гост ($n \mapsto n + 1$) или дори за безкрайно много нови гости ($n \mapsto 2n$).`,
      },
      {
        title: 'Изброимо обединение на изброими множества',
        formula: String.raw`|\mathbb{N} \times \mathbb{N}| = |\mathbb{Q}| = \aleph_0`,
        text: String.raw`Обединението на изброимо много изброими множества остава изброимо, точно както дробите $\mathbb{Q}$ се обхождат зигзагообразно.`,
      },
      {
        title: 'Почти всички реални числа са ирационални',
        formula: String.raw`|\mathbb{Q}| = \aleph_0 < \mathfrak{c} = |\mathbb{R} \setminus \mathbb{Q}|`,
        text: String.raw`Макар между всеки две реални числа да има безкрайно много дроби, ирационалните числа са неизброимо повече от рационалните.`,
      },
      {
        title: 'Безкрайна стълба от безкрайности и връзка с информатиката',
        formula: String.raw`|\mathbb{N}| < |\mathcal{P}(\mathbb{N})| < |\mathcal{P}(\mathcal{P}(\mathbb{N}))| < \cdots`,
        text: String.raw`Алън Тюринг използва абсолютно същия диагонален аргумент на Кантор през **$1936$ г.**, за да докаже, че проблемът за спирането на алгоритмите е алгоритмично неразрешим.`,
      },
    ],
    examples: [
      String.raw`**Защо $\mathbb{Z}$ и $\mathbb{N}$ са равномощни**: дефинираме биекцията $f(1) = 0$, $f(2) = 1$, $f(3) = -1$, $f(4) = 2$, $f(5) = -2$, като общо $f(2k) = k$ и $f(2k + 1) = -k$. Всяко цяло число се появява точно веднъж, макар $\mathbb{N}$ да е собствена част от $\mathbb{Z}$.`,
      String.raw`**Диагонална конструкция върху четири реда**: нека списъкът започва със $s_1 = \mathbf{0}101\dots$, $s_2 = 1\mathbf{1}00\dots$, $s_3 = 00\mathbf{1}1\dots$, $s_4 = 101\mathbf{0}\dots$. Главният диагонал е $(0, 1, 1, 0)$. Обръщаме всяка цифра и получаваме началото на антидиагоналната редица: **$d = 1001\dots$**, която гарантирано се различава от $s_1$ на 1-во място, от $s_2$ на 2-ро, от $s_3$ на 3-то и от $s_4$ на 4-то.`,
    ],
    exercises: [
      {
        question: String.raw`Построй явна биекция между отворения интервал $(0, 1)$ и интервала $(0, 10)$, за да покажеш, че те имат еднаква мощност.`,
        solution: String.raw`Функцията **$f(x) = 10x$** изобразява взаимно еднозначно $(0, 1)$ върху $(0, 10)$, защото за всяко $y \in (0, 10)$ съществува единствено $x = y / 10 \in (0, 1)$ с $f(x) = y$. Следователно отсечка с дължина $1$ и отсечка с дължина $10$ съдържат еднаква безкрайност от точки.`,
      },
      {
        question: String.raw`Обясни защо за десетичния диагонален метод в $[0, 1]$ не е безопасно да променяме цифрата $8$ в $9$ и $9$ в $0$.`,
        solution: String.raw`Защото десетичните числа допускат двойно представяне с безкрайни деветки (например $0.5000\ldots = 0.4999\ldots$). Ако новото число $d$ завършва с безкрайна редица от $0$ или $9$, то би могло да е равно на друго число в списъка с различен десетичен запис. Изборът на цифри само измежду **$4$ и $5$** премахва напълно тази двусмисленост.`,
      },
    ],
  },
  en: {
    title: 'Countable vs Uncountable Sets & Cantor’s Diagonal Argument',
    history: String.raw`For millennia, “infinity” seemed to mean just one thing: something without end. In the late nineteenth century, **Georg Cantor** asked a radical question: do all infinite [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|sets]] have the exact same size? His first shock was that the integers $\mathbb{Z}$ and even all fractions $\mathbb{Q}$ can be listed in a single sequence $1, 2, 3, \dots$ with nothing left out (the **same** infinity as $\mathbb{N}$). Then in **$1891$**, Cantor published his famous **diagonal argument**: a handful of lines proving that the real numbers in $[0, 1]$ can **never** fit into any numbered list, revealing a whole hierarchy of strictly larger infinities.`,
    notation: [
      {
        symbol: String.raw`|A| = |B|`,
        meaning: String.raw`**Equal cardinality**: two sets $A$ and $B$ have the same size if there exists a **bijection** (one-to-one correspondence) $f: A \to B$ pairing every element of $A$ with exactly one element of $B$.`,
      },
      {
        symbol: String.raw`\aleph_0 = |\mathbb{N}|`,
        meaning: String.raw`**Aleph-null**: the cardinality of the natural numbers $\{1, 2, 3, \dots\}$, the smallest infinite size. Any set of this size is **countably infinite**.`,
      },
      {
        symbol: String.raw`\mathfrak{c} = |\mathbb{R}| = 2^{\aleph_0}`,
        meaning: String.raw`**Cardinality of the continuum**: the size of all real numbers (or the interval $[0, 1]$). It strictly exceeds aleph-null: **$\aleph_0 < \mathfrak{c}$**.`,
      },
      {
        symbol: String.raw`\mathcal{P}(A)`,
        meaning: String.raw`**Power set** of $A$: the collection of all subsets of $A$. For a finite set of $n$ elements, $|\mathcal{P}(A)| = 2^n$.`,
      },
      {
        symbol: String.raw`d_k \ne s_{k,k}`,
        meaning: String.raw`**Diagonal flip**: the $k$-th digit of the newly built sequence $d$ is deliberately chosen to differ from the $k$-th digit of the $k$-th listed sequence.`,
      },
    ],
    axiomsAndDefinitions: String.raw`How do we compare two infinite sets when we cannot finish counting either one? The same way you check if a theater has as many seats as guests: pair every guest with exactly one seat via a **bijection**:`,
    axiomsList: [
      String.raw`**Countable set**: a set $A$ is countable if it is finite or admits a bijection $f: \mathbb{N} \to A$, meaning its elements can be numbered as a complete list $a_1, a_2, a_3, \dots$ with no omissions.`,
      String.raw`**The integers $\mathbb{Z}$ are countable**: list them as **$0, 1, -1, 2, -2, 3, -3, \dots$**, assigning every positive and negative integer a unique position.`,
      String.raw`**The rationals $\mathbb{Q}$ are countable**: arrange all fractions $p/q$ in a 2D grid and traverse them **along diagonals** (skipping unreduced duplicates).`,
      String.raw`**Uncountable set**: an infinite set whose elements can **never** be captured by any numbered list $a_1, a_2, a_3, \dots$, no matter how cleverly ordered.`,
    ],
    theorem: String.raw`**Cantor’s Theorem (Uncountability of the Reals)**: the set of all infinite binary sequences $\{0, 1\}^{\mathbb{N}}$ (and therefore the real interval $[0, 1]$ and all of $\mathbb{R}$) is **uncountable**. More generally, for every set $A$, its power set $\mathcal{P}(A)$ has strictly larger cardinality: **$|A| < |\mathcal{P}(A)|$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Assume for contradiction)**: apply [[mathematics/discrete/logic-and-sets/proof-techniques-contradiction|proof by contradiction]]. Assume every infinite sequence of zeros and ones appears in one complete numbered list $s_1, s_2, s_3, \dots$.`,
        formula: String.raw`s_k = (s_{k,1},\ s_{k,2},\ s_{k,3},\ \dots),\qquad s_{k,j} \in \{0, 1\}`,
        reason: String.raw`Arrange the list as an infinite table where row $k$ is sequence $s_k$ and entry $s_{k,k}$ sits on the main diagonal.`,
      },
      {
        step: String.raw`**Step 2 (Build the anti-diagonal sequence $d$)**: construct a fresh infinite binary sequence $d = (d_1, d_2, d_3, \dots)$ by flipping every digit along the main diagonal.`,
        formula: String.raw`d_k = 1 - s_{k,k} = \begin{cases} 1, & \text{if } s_{k,k} = 0 \\ 0, & \text{if } s_{k,k} = 1 \end{cases}`,
        reason: String.raw`When working with decimal real numbers in $[0, 1]$, choose $d_k = 5$ if $s_{k,k} \ne 5$ and $d_k = 4$ if $s_{k,k} = 5$, avoiding any duplicate expansions like $0.999\ldots = 1.000\ldots$.`,
      },
      {
        step: String.raw`**Step 3 (Test whether $d$ appears anywhere in the list)**: ask if $d$ can equal any row $s_m$ in the table.`,
        formula: String.raw`d = s_m \implies d_m = s_{m,m} \quad \text{yet by construction } d_m \ne s_{m,m}`,
        reason: String.raw`At position $m$, sequence $d$ disagrees with $s_m$, so $d \ne s_m$ for **every** $m \in \mathbb{N}$.`,
      },
      {
        step: String.raw`**Step 4 (Contradiction and conclusion)**: we constructed a valid element $d$ completely missing from the supposedly complete list.`,
        formula: String.raw`d \notin \{s_1, s_2, s_3, \dots\} \implies \bot \implies |\mathbb{N}| < |\mathbb{R}|`,
        reason: String.raw`No numbered list can ever cover all binary sequences or real numbers, proving that infinities come in strictly larger sizes.`,
      },
    ],
    keyProperties: [
      {
        title: 'Hilbert’s Grand Hotel paradox',
        formula: String.raw`n \mapsto n + 1 \quad \text{and} \quad n \mapsto 2n`,
        text: String.raw`A fully booked hotel with $\aleph_0$ rooms can still accommodate one new guest ($n \mapsto n + 1$) or even infinitely many new guests ($n \mapsto 2n$).`,
      },
      {
        title: 'Countable union of countable sets',
        formula: String.raw`|\mathbb{N} \times \mathbb{N}| = |\mathbb{Q}| = \aleph_0`,
        text: String.raw`Combining countably many countable sets stays countable, just as all rational fractions $\mathbb{Q}$ can be traced along diagonals.`,
      },
      {
        title: 'Almost all real numbers are irrational',
        formula: String.raw`|\mathbb{Q}| = \aleph_0 < \mathfrak{c} = |\mathbb{R} \setminus \mathbb{Q}|`,
        text: String.raw`Although infinitely many fractions sit between any two real numbers, the irrationals outnumber the rationals uncountably.`,
      },
      {
        title: 'Endless hierarchy of infinities and computer science',
        formula: String.raw`|\mathbb{N}| < |\mathcal{P}(\mathbb{N})| < |\mathcal{P}(\mathcal{P}(\mathbb{N}))| < \cdots`,
        text: String.raw`Alan Turing adapted Cantor’s exact diagonal idea in **$1936$** to prove that the halting problem for computer programs is undecidable.`,
      },
    ],
    examples: [
      String.raw`**Why $\mathbb{Z}$ and $\mathbb{N}$ have equal cardinality**: define the bijection $f(1) = 0$, $f(2) = 1$, $f(3) = -1$, $f(4) = 2$, $f(5) = -2$, with $f(2k) = k$ and $f(2k + 1) = -k$. Every integer appears exactly once, even though $\mathbb{N}$ is a proper subset of $\mathbb{Z}$.`,
      String.raw`**Diagonal construction on four rows**: suppose a list begins with $s_1 = \mathbf{0}101\dots$, $s_2 = 1\mathbf{1}00\dots$, $s_3 = 00\mathbf{1}1\dots$, $s_4 = 101\mathbf{0}\dots$. The main diagonal is $(0, 1, 1, 0)$. Flipping each bit gives the anti-diagonal start **$d = 1001\dots$**, which differs from $s_1$ at spot 1, from $s_2$ at spot 2, from $s_3$ at spot 3, and from $s_4$ at spot 4.`,
    ],
    exercises: [
      {
        question: String.raw`Construct an explicit bijection between the open intervals $(0, 1)$ and $(0, 10)$ to prove they have equal cardinality.`,
        solution: String.raw`The linear map **$f(x) = 10x$** maps $(0, 1)$ bijectively onto $(0, 10)$, since every $y \in (0, 10)$ has the unique preimage $x = y / 10 \in (0, 1)$. Thus a segment of length $1$ and a segment of length $10$ contain the exact same infinity of points.`,
      },
      {
        question: String.raw`Explain why using digits $0$ and $9$ when flipping decimal digits in $[0, 1]$ can create a subtle flaw, and how choosing $4$ and $5$ fixes it.`,
        solution: String.raw`Decimal numbers have dual representations ending in repeating nines (such as $0.5000\ldots = 0.4999\ldots$). If $d$ ended in trailing $0$s or $9$s, it could numerically equal another row written differently. Restricting $d$ to digits **$4$ and $5$** eliminates dual representations completely.`,
      },
    ],
  },
  interactive: {
    type: 'cantor-diagonal-lab',
    title: {
      bg: 'Интерактивна диагонална таблица на Кантор',
      en: 'Interactive Cantor Diagonal Table Explorer',
    },
    intro: {
      bg: String.raw`Кликни върху който и да е диагонален бит $s_{k,k}$ (или смени примера), за да видиш как антидиагоналната редица $d$ мигновено се променя и гарантирано остава извън списъка.`,
      en: String.raw`Click any diagonal bit $s_{k,k}$ (or load a preset table) to watch the anti-diagonal sequence $d$ update live and stay guaranteed outside every row of the list.`,
    },
  },
};
