// Lesson: Arithmetic and Geometric Progressions (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'sequences-and-progressions',
    order: 4,
    year: 1785,
    yearLabel: { bg: 'ок. 1785 г.', en: 'c. 1785' },
    figure: { bg: 'Карл Фридрих Гаус', en: 'Carl Friedrich Gauss' },
    timelineNote: {
      bg: 'Младият Гаус сумира числата от 1 до 100 за секунди чрез сдвояване на крайните членове, илюстрирайки формулата за аритметична прогресия.',
      en: 'Young Gauss sums 1 through 100 in seconds by pairing opposite ends, crystallizing the arithmetic progression sum formula.',
    },
    historyImage: {
      wikiTitle: 'Carl_Friedrich_Gauss',
      caption: {
        bg: 'Карл Фридрих Гаус (1777 - 1855), прославил метода за сумиране на аритметична прогресия',
        en: 'Carl Friedrich Gauss (1777 - 1855), famous for the pairing method for arithmetic sums',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/linear-equations',
      'mathematics/arithmetic/real/powers-and-roots',
    ],
    next: ['mathematics/analysis/functions/limits-and-continuity'],
  },
  bg: {
    title: 'Аритметична и геометрична прогресия',
    history: String.raw`Когато спестяваме по **$20$** лева всяка седмица, сумата расте равномерно чрез събиране, когато една бактерия се дели на две на всеки час, броят расте лавинообразно чрез умножение. В математиката тези две подредени редици от числа се наричат **аритметична** и **геометрична прогресия**. Около **$1785$ г.** учителят на деветгодишния Карл Фридрих Гаус дал на класа задача да събере всички цели числа от **$1$** до **$100$**. Вместо да смята едно по едно, Гаус сдвоил краищата: **$1 + 100 = 101$**, **$2 + 99 = 101$**, ..., **$50 + 51 = 101$**. Получил **$50$** еднакви двойки по **$101$** и веднага записал $50 \cdot 101 = \mathbf{5050}$.`,
    notation: [
      {
        symbol: String.raw`n`,
        meaning: String.raw`**Пореден номер (индекс)** в редицата: естествено число **$1, 2, 3, \dots$**, което казва на кое място стои дадено число.`,
      },
      {
        symbol: String.raw`a_1, a_2, \dots, a_n`,
        meaning: String.raw`**Членове на числовата редица**: $a_1$ е първото число в редицата, $a_2$ е второто, а $a_n$ е числото на позиция **$n$**.`,
      },
      {
        symbol: String.raw`d`,
        meaning: String.raw`**Разлика** на аритметична прогресия: постоянното число, което **прибавяме** на всяка стъпка ($d = a_{k+1} - a_k$).`,
      },
      {
        symbol: String.raw`q`,
        meaning: String.raw`**Частно** на геометрична прогресия: постоянното число, по което **умножаваме** на всяка стъпка ($q = \frac{a_{k+1}}{a_k}$).`,
      },
      {
        symbol: String.raw`S_n = a_1 + a_2 + \dots + a_n`,
        meaning: String.raw`**Сума (сбор)** на първите **$n$** члена от прогресията.`,
      },
      {
        symbol: String.raw`\sum_{k=1}^{n} a_k`,
        meaning: String.raw`**Знак за сумиране (главната гръцка буква сигма $\Sigma$)**: кратък запис за сбора $a_1 + a_2 + \dots + a_n$, докато индексът $k$ пробягва целите числа от **$1$** до **$n$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Числова редица** е просто подреден списък от числа $a_1, a_2, a_3, \dots$, в който всяко място $n$ си има точно определена стойност. Когато преходът от всеки член към следващия следва едно постоянно действие, получаваме прогресия:`,
    axiomsList: [
      String.raw`**Аритметична прогресия**: всеки следващ член се получава от предходния чрез **прибавяне** на постоянно число $d$, тоест $a_{k+1} = a_k + d$.`,
      String.raw`**Общ член на аритметична прогресия**: за да стигнем от първия член $a_1$ до $n$-тия член $a_n$, правим точно **$n - 1$** стъпки, всяка от които добавя $d$. Затова **$a_n = a_1 + (n - 1)d$**.`,
      String.raw`**Геометрична прогресия**: при $a_1 \neq 0$ всеки следващ член се получава чрез **умножение** по постоянно ненулево число $q$, тоест $a_{k+1} = a_k \cdot q$ (по-подробно за степените вижте [[mathematics/arithmetic/real/powers-and-roots|степени и корени]]).`,
      String.raw`**Общ член на геометрична прогресия**: от $a_1$ до $a_n$ умножаваме по $q$ точно **$n - 1$** пъти, затова **$a_n = a_1 \cdot q^{n-1}$**.`,
    ],
    theorem: String.raw`Сумата $S_n = a_1 + a_2 + \dots + a_n$ на първите **$n$** члена на **аритметична прогресия** е $S_n = \frac{a_1 + a_n}{2} \cdot n$, а за **геометрична прогресия** с частно **$q \neq 1$** е $S_n = a_1 \cdot \frac{q^n - 1}{q - 1}$.`,
    proof: [
      {
        step: String.raw`За **аритметичната прогресия** записваме сумата $S_n$ веднъж отпред назад и втори път в обратен ред, точно както прави Гаус.`,
        formula: String.raw`S_n = a_1 + (a_1 + d) + \dots + a_n, \qquad S_n = a_n + (a_n - d) + \dots + a_1`,
        reason: String.raw`Редът на събираемите не променя сбора, затова двете равенства имат еднаква стойност $S_n$.`,
      },
      {
        step: String.raw`Събираме двете равенства едно под друго. Във всяка двойка на една и съща позиция $+d$ и $-d$ се съкращават и остава все $a_1 + a_n$.`,
        formula: String.raw`2 S_n = \underbrace{(a_1 + a_n) + (a_1 + a_n) + \dots + (a_1 + a_n)}_{n \text{ равни двойки}} = n(a_1 + a_n) \implies S_n = \frac{a_1 + a_n}{2} \cdot n`,
        reason: String.raw`След делене на **$2$** виждаме, че сборът е равен на средното аритметично на първия и последния член, умножено по броя на членовете **$n$**.`,
      },
      {
        step: String.raw`За **геометричната прогресия** записваме $S_n$ и умножаваме двете страни по частното $q$.`,
        formula: String.raw`S_n = a_1 + a_1 q + \dots + a_1 q^{n-1}, \qquad q S_n = a_1 q + a_1 q^2 + \dots + a_1 q^n`,
        reason: String.raw`Умножаването по $q$ вдига степента на $q$ с **$1$** навсякъде, така че почти всички събираеми в $q S_n$ съвпадат с тези в $S_n$.`,
      },
      {
        step: String.raw`Изваждаме първото равенство от второто: всички вътрешни членове $a_1 q, a_1 q^2, \dots, a_1 q^{n-1}$ се унищожават взаимно.`,
        formula: String.raw`(q - 1) S_n = a_1 q^n - a_1 = a_1 (q^n - 1) \implies S_n = a_1 \cdot \frac{q^n - 1}{q - 1}`,
        reason: String.raw`Тъй като **$q \neq 1$**, делим на $q - 1$. (В тривиалния случай **$q = 1$** всички $n$ члена са равни на $a_1$ и сумата е просто $S_n = n \cdot a_1$.)`,
      },
    ],
    keyProperties: [
      {
        title: 'Свойство на съседните членове (аритметична)',
        formula: String.raw`a_k = \frac{a_{k-1} + a_{k+1}}{2}`,
        text: String.raw`Всеки вътрешен член е точно **средното аритметично** на съседите си отляво и отдясно.`,
      },
      {
        title: 'Свойство на съседните членове (геометрична)',
        formula: String.raw`a_k^2 = a_{k-1} \cdot a_{k+1}`,
        text: String.raw`При положителни числа всеки вътрешен член е **средното геометрично** $\sqrt{a_{k-1} a_{k+1}}$ на двата си съседа.`,
      },
      {
        title: 'Аритметична сума без да знаем последния член',
        formula: String.raw`S_n = \frac{2a_1 + (n - 1)d}{2} \cdot n`,
        text: String.raw`Заместваме $a_n = a_1 + (n - 1)d$ във формулата на Гаус и смятаме $S_n$ направо от $a_1$, $d$ и $n$.`,
      },
      {
        title: 'Безкрайна сума при |q| < 1',
        formula: String.raw`S = \frac{a_1}{1 - q} \quad (|q| < 1)`,
        text: String.raw`Когато **$0 < |q| < 1$**, степените $q^n$ стават все по-близки до **$0$**, затова сборът на безкрайно много членове клони към крайно число (например $1 + \frac{1}{2} + \frac{1}{4} + \dots = \mathbf{2}$), идея, която води към [[mathematics/analysis/functions/infinite-series-and-convergence|безкрайните редове]].`,
      },
    ],
    examples: [
      String.raw`Намираме сумата на първите **$20$** нечетни числа ($a_1 = 1$, $d = 2$): $a_{20} = 1 + 19 \cdot 2 = \mathbf{39}$, затова $S_{20} = \frac{1 + 39}{2} \cdot 20 = 20 \cdot 20 = \mathbf{400}$.`,
      String.raw`В геометричната прогресия $a_1 = 3$, $q = 2$, $n = 6$ имаме $a_6 = 3 \cdot 2^5 = \mathbf{96}$ и сума $S_6 = 3 \cdot \frac{2^6 - 1}{2 - 1} = 3 \cdot 63 = \mathbf{189}$.`,
    ],
    exercises: [
      {
        question: String.raw`В аритметична прогресия $a_1 = 5$ и $d = 3$. Намери **$a_{12}$** и сумата **$S_{12}$**.`,
        solution: String.raw`Пресмятаме $a_{12} = 5 + (12 - 1) \cdot 3 = 5 + 33 = \mathbf{38}$. След това $S_{12} = \frac{5 + 38}{2} \cdot 12 = 43 \cdot 6 = \mathbf{258}$.`,
      },
      {
        question: String.raw`Намери сбора на безкрайната намаляваща геометрична прогресия $4 + 2 + 1 + \frac{1}{2} + \dots$.`,
        solution: String.raw`Първият член е **$a_1 = 4$**, а частното е **$q = \frac{2}{4} = \frac{1}{2}$**. Понеже $|q| < 1$, сборът клони към $S = \frac{4}{1 - 1/2} = \frac{4}{1/2} = \mathbf{8}$.`,
      },
    ],
  },
  en: {
    title: 'Arithmetic and Geometric Progressions',
    history: String.raw`Saving **$20$ dollars** every week produces steady growth by **addition**, while a cell splitting into two every hour produces rapid growth by **multiplication**. In mathematics, those two ordered lists of numbers are **arithmetic** and **geometric progressions**. Around **$1785$**, nine-year-old Carl Friedrich Gauss was told to sum all integers from **$1$** to **$100$**. Rather than adding slowly from left to right, he paired opposite ends, **$1 + 100 = 101$**, **$2 + 99 = 101$**, ..., **$50 + 51 = 101$**, giving **$50$** identical pairs of **$101$** and the instant total $50 \cdot 101 = \mathbf{5050}$.`,
    notation: [
      {
        symbol: String.raw`n`,
        meaning: String.raw`**Index (position)** in the sequence: a natural number **$1, 2, 3, \dots$** telling which slot a term occupies.`,
      },
      {
        symbol: String.raw`a_1, a_2, \dots, a_n`,
        meaning: String.raw`**Terms of a sequence**: $a_1$ is the first term, $a_2$ the second, and $a_n$ the term at position **$n$**.`,
      },
      {
        symbol: String.raw`d`,
        meaning: String.raw`**Common difference** of an arithmetic progression: the fixed number **added** at every step ($d = a_{k+1} - a_k$).`,
      },
      {
        symbol: String.raw`q`,
        meaning: String.raw`**Common ratio** of a geometric progression: the fixed number **multiplied** at every step ($q = \frac{a_{k+1}}{a_k}$).`,
      },
      {
        symbol: String.raw`S_n = a_1 + a_2 + \dots + a_n`,
        meaning: String.raw`**Partial sum** of the first **$n$** terms of the progression.`,
      },
      {
        symbol: String.raw`\sum_{k=1}^{n} a_k`,
        meaning: String.raw`**Summation notation (capital Greek sigma $\Sigma$)**: compact shorthand for $a_1 + a_2 + \dots + a_n$ as index $k$ runs from **$1$** to **$n$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A **numerical sequence** is simply an ordered list $a_1, a_2, a_3, \dots$ assigning one value to each index $n \ge 1$. When the move from each term to the next repeats one constant operation, we obtain a progression:`,
    axiomsList: [
      String.raw`**Arithmetic progression**: each new term comes from **adding** a fixed difference $d$: $a_{k+1} = a_k + d$.`,
      String.raw`**General arithmetic term**: reaching $a_n$ from $a_1$ takes exactly **$n - 1$** steps, each adding $d$, so **$a_n = a_1 + (n - 1)d$**.`,
      String.raw`**Geometric progression**: starting from $a_1 \neq 0$, each step **multiplies** by a fixed nonzero ratio $q$: $a_{k+1} = a_k \cdot q$ (see [[mathematics/arithmetic/real/powers-and-roots|powers and roots]]).`,
      String.raw`**General geometric term**: moving from $a_1$ to $a_n$ multiplies by $q$ exactly **$n - 1$** times, so **$a_n = a_1 \cdot q^{n-1}$**.`,
    ],
    theorem: String.raw`The sum $S_n = a_1 + a_2 + \dots + a_n$ of the first **$n$** terms equals $S_n = \frac{a_1 + a_n}{2} \cdot n$ for an **arithmetic progression**, and $S_n = a_1 \cdot \frac{q^n - 1}{q - 1}$ for a **geometric progression** with **$q \neq 1$**.`,
    proof: [
      {
        step: String.raw`For an **arithmetic progression**, write $S_n$ once forwards and once backwards, matching Gauss’s pairing method.`,
        formula: String.raw`S_n = a_1 + (a_1 + d) + \dots + a_n, \qquad S_n = a_n + (a_n - d) + \dots + a_1`,
        reason: String.raw`Reversing the order of addition does not change the total $S_n$.`,
      },
      {
        step: String.raw`Add the two equations term by term: in every vertical column $+d$ and $-d$ cancel, leaving $a_1 + a_n$.`,
        formula: String.raw`2 S_n = \underbrace{(a_1 + a_n) + (a_1 + a_n) + \dots + (a_1 + a_n)}_{n \text{ equal pairs}} = n(a_1 + a_n) \implies S_n = \frac{a_1 + a_n}{2} \cdot n`,
        reason: String.raw`Dividing by **$2$** reveals that the sum equals the average of the first and last terms multiplied by the count **$n$**.`,
      },
      {
        step: String.raw`For a **geometric progression**, write $S_n$ and multiply both sides by the common ratio $q$.`,
        formula: String.raw`S_n = a_1 + a_1 q + \dots + a_1 q^{n-1}, \qquad q S_n = a_1 q + a_1 q^2 + \dots + a_1 q^n`,
        reason: String.raw`Multiplying by $q$ shifts every power up by **$1$**, aligning almost all middle terms between $q S_n$ and $S_n$.`,
      },
      {
        step: String.raw`Subtract the first equation from the second so all interior terms $a_1 q, a_1 q^2, \dots, a_1 q^{n-1}$ cancel out.`,
        formula: String.raw`(q - 1) S_n = a_1 q^n - a_1 = a_1 (q^n - 1) \implies S_n = a_1 \cdot \frac{q^n - 1}{q - 1}`,
        reason: String.raw`Since **$q \neq 1$**, divide by $q - 1$. (When **$q = 1$**, every term equals $a_1$ and $S_n = n \cdot a_1$.)`,
      },
    ],
    keyProperties: [
      {
        title: 'Neighbor property (arithmetic)',
        formula: String.raw`a_k = \frac{a_{k-1} + a_{k+1}}{2}`,
        text: String.raw`Every interior term is the exact **arithmetic mean** of its two neighbors.`,
      },
      {
        title: 'Neighbor property (geometric)',
        formula: String.raw`a_k^2 = a_{k-1} \cdot a_{k+1}`,
        text: String.raw`For positive terms, every interior term equals the **geometric mean** $\sqrt{a_{k-1} a_{k+1}}$ of its two neighbors.`,
      },
      {
        title: 'Arithmetic sum without the last term',
        formula: String.raw`S_n = \frac{2a_1 + (n - 1)d}{2} \cdot n`,
        text: String.raw`Substituting $a_n = a_1 + (n - 1)d$ computes $S_n$ straight from $a_1$, $d$, and $n$.`,
      },
      {
        title: 'Infinite geometric sum when |q| < 1',
        formula: String.raw`S = \frac{a_1}{1 - q} \quad (|q| < 1)`,
        text: String.raw`When **$0 < |q| < 1$**, $q^n$ shrinks toward **$0$**, so summing infinitely many terms converges to a finite value (e.g. $1 + \frac{1}{2} + \frac{1}{4} + \dots = \mathbf{2}$), the gateway to [[mathematics/analysis/functions/infinite-series-and-convergence|infinite series]].`,
      },
    ],
    examples: [
      String.raw`Sum of the first **$20$** odd integers ($a_1 = 1$, $d = 2$): $a_{20} = 1 + 19 \cdot 2 = \mathbf{39}$, so $S_{20} = \frac{1 + 39}{2} \cdot 20 = \mathbf{400}$.`,
      String.raw`For the geometric progression $a_1 = 3$, $q = 2$, $n = 6$: $a_6 = 3 \cdot 2^5 = \mathbf{96}$ and $S_6 = 3 \cdot \frac{2^6 - 1}{2 - 1} = 3 \cdot 63 = \mathbf{189}$.`,
    ],
    exercises: [
      {
        question: String.raw`In an arithmetic progression, $a_1 = 5$ and $d = 3$. Find **$a_{12}$** and **$S_{12}$**.`,
        solution: String.raw`Compute $a_{12} = 5 + 11 \cdot 3 = \mathbf{38}$. Then $S_{12} = \frac{5 + 38}{2} \cdot 12 = 43 \cdot 6 = \mathbf{258}$.`,
      },
      {
        question: String.raw`Find the infinite sum $4 + 2 + 1 + \frac{1}{2} + \dots$.`,
        solution: String.raw`Here **$a_1 = 4$** and **$q = \frac{1}{2}$**. Because $|q| < 1$, the sum converges to $S = \frac{4}{1 - 1/2} = \mathbf{8}$.`,
      },
    ],
  },
  interactive: {
    type: 'progressions-lab',
    title: {
      bg: 'Сравнение на аритметична и геометрична прогресия',
      en: 'Arithmetic vs. Geometric Progression Explorer',
    },
    intro: {
      bg: String.raw`Избери вида на прогресията, първия член $a_1$, стъпката ($d$ или $q$) и броя членове $n$, за да наблюдаваш растежа на стълбовете и точната сума $S_n$.`,
      en: String.raw`Choose arithmetic or geometric mode, set $a_1$, the step ($d$ or $q$), and count $n$ to visualize term growth and the exact sum $S_n$.`,
    },
  },
};
