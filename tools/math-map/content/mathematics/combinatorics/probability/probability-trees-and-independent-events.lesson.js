// Lesson: Probability Trees, Independent Events, and Compound Experiments (BG + EN)
export default {
  meta: {
    id: 'probability-trees-and-independent-events',
    order: 1.5,
    year: 1657,
    yearLabel: { bg: '1657 г.', en: '1657' },
    figure: { bg: 'Християн Хюйгенс', en: 'Christiaan Huygens' },
    timelineNote: {
      bg: 'Християн Хюйгенс публикува първия учебник по теория на вероятностите и систематизира пресмятането на сложни многоетапни опити.',
      en: 'Christiaan Huygens publishes the first textbook on probability theory, formalizing multistage compound experiments.',
    },
    historyImage: {
      wikiTitle: 'Christiaan_Huygens',
      caption: {
        bg: 'Християн Хюйгенс (1629 - 1695), автор на първия учебник по вероятности (1657 г.) за сложни опити и игри на късмет.',
        en: 'Christiaan Huygens (1629 - 1695), author of the first textbook on probability (1657) for compound experiments.',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/probability/classical-probability',
      'mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles',
    ],
    next: [
      'mathematics/combinatorics/probability/conditional-probability-and-bayes',
      'mathematics/combinatorics/probability/random-variables-and-binomial-distribution',
    ],
  },
  bg: {
    title: 'Дървета на вероятностите, независими събития и сложни опити',
    history: String.raw`Хвърляме монета два пъти, теглим две топки от кутия или правим два опита на изпит. Как да не пропуснем нито един възможен изход и да не объркаме кога вероятностите се **умножават** и кога се **събират**? Още през **$1657$ г.** нидерландският учен **Християн Хюйгенс** публикува първия учебник по вероятности, за да подреди именно такива многоетапни опити. Днес в училище използваме най-нагледния инструмент за това: **дървото на вероятностите**, в което всеки етап се разклонява на нови клонове с ясни числови вероятности.`,
    notation: [
      {
        symbol: String.raw`P(A \cap B) = P(A) \cdot P(B)`,
        meaning: String.raw`**Независими събития**: изходът на първия опит не променя вероятностите на втория (например две хвърляния на зар или теглене **с връщане**).`,
      },
      {
        symbol: String.raw`P(\text{път}) = p_1 \cdot p_2 \cdots p_k`,
        meaning: String.raw`**Правило за умножение по клон**: вероятността на една пълна пътека от корена до листото е **произведението** на вероятностите по ребрата ѝ.`,
      },
      {
        symbol: String.raw`P(E) = P(\text{път}_1) + P(\text{път}_2) + \dots`,
        meaning: String.raw`**Правило за събиране на пътеки**: ако събитието $E$ се сбъдва по няколко различни (несъвместими) пътеки в дървото, **събираме** вероятностите им.`,
      },
      {
        symbol: String.raw`P(\text{поне веднъж}) = 1 - (1 - p)^n`,
        meaning: String.raw`**Трикът с противоположното събитие**: вместо да събираме много пътеки за „поне веднъж“, вадим от $1$ единствената пътека „нито веднъж“.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четири прости правила превръщат всяко дърво на вероятностите в безпогрешен калкулатор:`,
    axiomsList: [
      String.raw`**Сборът от всеки възел е $1$**: вероятностите по всички клони, излизащи от една и съща точка в дървото, винаги имат сбор точно **$1$**.`,
      String.raw`**С връщане (независими етапи)**: ако след първото теглене върнем топката в кутията, съставът на кутията не се променя и вероятностите на втория етап остават същите.`,
      String.raw`**Без връщане (зависими етапи)**: ако не върнем изтеглената топка, общият брой топки намалява с $1$ (а броят от изтегления цвят също намалява с $1$), затова вероятностите по второто ниво се променят!`,
      String.raw`**Проверка за пълнота**: сборът на вероятностите на **всички листа** в края на дървото винаги трябва да е точно **$1$**.`,
    ],
    theorem: String.raw`**Теорема (Правила на дървото на вероятностите и „поне веднъж“)**: в двуетапен опит вероятността на всяка пътека $(A_i, B_j)$ е **$P(A_i \cap B_j) = P(A_i)\cdot P(B_j \mid A_i)$**, сборът по всички листа е **$1$**, а при $n$ независими опита с вероятност за успех $p$ вероятността за поне един успех е **$1 - (1 - p)^n$**.`,
    proof: [
      {
        step: String.raw`Представяме си $N$ еднакво вероятни повторения на двуетапния опит (например $N$ пъти теглене на две топки). В първия етап дял $P(A_i)$ от случаите попадат в клона $A_i$.`,
        formula: String.raw`N(A_i) = N \cdot P(A_i)`,
        reason: String.raw`Класическата вероятност показва точно каква част от всички опити тръгват по клона $A_i$.`,
      },
      {
        step: String.raw`От тези $N(A_i)$ случая, които вече са в клона $A_i$, дял $P(B_j \mid A_i)$ продължават по подклона $B_j$ във втория етап.`,
        formula: String.raw`N(A_i \cap B_j) = N(A_i) \cdot P(B_j \mid A_i) = N \cdot P(A_i) \cdot P(B_j \mid A_i)`,
        reason: String.raw`Делейки на $N$, получаваме точно правилото за умножение по пътека: $P(A_i \cap B_j) = P(A_i) \cdot P(B_j \mid A_i)$.`,
      },
      {
        step: String.raw`Различните листа $(A_i, B_j)$ са взаимно несъвместими, а сборът по подклоните от всеки възел $A_i$ е $1$.`,
        formula: String.raw`\sum_i \sum_j P(A_i \cap B_j) = \sum_i P(A_i) \underbrace{\sum_j P(B_j \mid A_i)}_{= 1} = \sum_i P(A_i) = 1`,
        reason: String.raw`Това обяснява защо вероятностите на всички листа винаги се сумират до $1$ и защо за сложно събитие събираме благоприятните листа.`,
      },
      {
        step: String.raw`При $n$ независими опита с вероятност за успех $p$, неуспехът на един опит има вероятност $1 - p$. Единствената пътека „нито един успех“ умножава $1 - p$ по себе си $n$ пъти.`,
        formula: String.raw`P(\text{нито веднъж}) = (1 - p)^n \implies P(\text{поне веднъж}) = 1 - (1 - p)^n`,
        reason: String.raw`Събитията „поне веднъж“ и „нито веднъж“ са противоположни, затова сумата на вероятностите им е точно $1$.`,
      },
    ],
    keyProperties: [
      {
        title: 'С връщане срещу без връщане',
        formula: String.raw`\text{С връщане: } \frac{3}{5}\cdot\frac{3}{5} = \frac{9}{25}, \qquad \text{Без връщане: } \frac{3}{5}\cdot\frac{2}{4} = \frac{6}{20} = \frac{3}{10}`,
        text: String.raw`Една и съща кутия с $3$ червени и $2$ сини топки дава различни вероятности за две червени според това дали връщаме топката.`,
      },
      {
        title: 'Точно един успех (два клона!)',
        formula: String.raw`P(\text{1 Ч и 1 С}) = P(\text{ЧС}) + P(\text{СЧ})`,
        text: String.raw`Честа грешка е да се сметне само клонът ЧС и да се забрави симетричният клон СЧ!`,
      },
      {
        title: 'Четири хвърляния на зар за шестица',
        formula: String.raw`P(\text{поне една 6}) = 1 - \left(\frac{5}{6}\right)^4 = 1 - \frac{625}{1296} \approx 51.8\%`,
        text: String.raw`Трикът с противоположното събитие спестява броенето на $671$ благоприятни комбинации от общо $1296$.`,
      },
      {
        title: 'Независимостта не е несъвместимост',
        formula: String.raw`\text{Несъвместими: } P(A \cap B) = 0, \qquad \text{Независими: } P(A \cap B) = P(A)P(B)`,
        text: String.raw`Две събития с положителни вероятности не могат да бъдат едновременно несъвместими и независими!`,
      },
    ],
    examples: [
      String.raw`**Теглене без връщане**: в кутия има $4$ червени и $2$ сини топки. Теглим $2$ топки една след друга без връщане. Вероятността двете да са червени е $P(\text{ЧЧ}) = \frac{4}{6} \cdot \frac{3}{5} = \frac{12}{30} = \mathbf{\frac{2}{5}}$.`,
      String.raw`**Различни цветове (два клона)**: при същата кутия ($4$ червени, $2$ сини, без връщане) търсим вероятността топките да са с различен цвят. Имаме две пътеки: $P(\text{ЧС}) = \frac{4}{6}\cdot\frac{2}{5} = \frac{8}{30}$ и $P(\text{СЧ}) = \frac{2}{6}\cdot\frac{4}{5} = \frac{8}{30}$. Събираме ги: $\frac{8}{30} + \frac{8}{30} = \mathbf{\frac{8}{15}}$.`,
      String.raw`**Поне едно ези при 3 монети**: при $3$ независими хвърляния на честна монета $P(\text{нито едно ези}) = P(\text{ТТТ}) = \left(\frac{1}{2}\right)^3 = \frac{1}{8}$. Следователно $P(\text{поне едно ези}) = 1 - \frac{1}{8} = \mathbf{\frac{7}{8}} = 87.5\%$.`,
    ],
    exercises: [
      {
        question: String.raw`В кутия има **$3$ бели** и **$5$ черни** топки. Теглим $2$ топки **без връщане**. Каква е вероятността и двете да са бели?`,
        solution: String.raw`По клона ББ умножаваме вероятностите: първата е бяла с $\frac{3}{8}$, а при останали $2$ бели от $7$ топки втората е бяла с $\frac{2}{7}$. Така $P(\text{ББ}) = \frac{3}{8} \cdot \frac{2}{7} = \frac{6}{56} = \mathbf{\frac{3}{28}}$.`,
      },
      {
        question: String.raw`Стрелец улучва мишената с вероятност **$0.7$** при всеки независим изстрел. Каква е вероятността при **$2$ изстрела** да улучи мишената **поне веднъж**?`,
        solution: String.raw`Вероятността да пропусне един изстрел е $1 - 0.7 = 0.3$. Вероятността да пропусне и двата е $0.3 \cdot 0.3 = 0.09$. Затова $P(\text{поне веднъж}) = 1 - 0.09 = \mathbf{0.91}$ ($91\%$).`,
      },
    ],
  },
  en: {
    title: 'Probability Trees, Independent Events, and Compound Experiments',
    history: String.raw`Toss a coin twice, draw two balls from a bag, or take two shots on goal. How do you track every outcome without mixing up when to **multiply** and when to **add** probabilities? In **$1657$**, Dutch scientist **Christiaan Huygens** published the first textbook on probability to organize multistage experiments. Today the clearest school tool is the **probability tree**, where each stage branches out with exact edge probabilities.`,
    notation: [
      {
        symbol: String.raw`P(A \cap B) = P(A) \cdot P(B)`,
        meaning: String.raw`**Independent events**: the outcome of stage one does not alter stage two (such as rolling two dice or drawing **with replacement**).`,
      },
      {
        symbol: String.raw`P(\text{path}) = p_1 \cdot p_2 \cdots p_k`,
        meaning: String.raw`**Multiply along a branch**: the probability of any complete root-to-leaf path is the **product** of its edge probabilities.`,
      },
      {
        symbol: String.raw`P(E) = P(\text{path}_1) + P(\text{path}_2) + \dots`,
        meaning: String.raw`**Add across branches**: when an event $E$ matches multiple disjoint leaf paths, **sum** their path probabilities.`,
      },
      {
        symbol: String.raw`P(\text{at least one}) = 1 - (1 - p)^n`,
        meaning: String.raw`**Complement shortcut**: instead of summing many paths for “at least once”, subtract the single “none” path from $1$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four simple rules turn any probability tree into a reliable calculator:`,
    axiomsList: [
      String.raw`**Every node sums to $1$**: the probabilities on all branches leaving any single node always add up to **$1$**.`,
      String.raw`**With replacement (independent stages)**: returning the drawn ball keeps the urn unchanged, so stage-two probabilities stay identical.`,
      String.raw`**Without replacement (dependent stages)**: keeping the ball out reduces the total by $1$ (and the drawn color by $1$), updating every second-stage branch.`,
      String.raw`**Total check**: the probabilities of **all leaves** across the entire tree must always sum to **$1$**.`,
    ],
    theorem: String.raw`**Theorem (Probability Tree Rules & Complement Law)**: in a two-stage experiment, every path $(A_i, B_j)$ has probability **$P(A_i \cap B_j) = P(A_i)\cdot P(B_j \mid A_i)$**, all leaf probabilities sum to **$1$**, and in $n$ independent trials with success probability $p$, the chance of at least one success is **$1 - (1 - p)^n$**.`,
    proof: [
      {
        step: String.raw`Imagine repeating the two-stage experiment $N$ times. In stage one, a fraction $P(A_i)$ of runs enter branch $A_i$.`,
        formula: String.raw`N(A_i) = N \cdot P(A_i)`,
        reason: String.raw`Classical probability measures the exact share of runs taking branch $A_i$.`,
      },
      {
        step: String.raw`Among those $N(A_i)$ runs already in branch $A_i$, a fraction $P(B_j \mid A_i)$ continue along sub-branch $B_j$.`,
        formula: String.raw`N(A_i \cap B_j) = N(A_i) \cdot P(B_j \mid A_i) = N \cdot P(A_i) \cdot P(B_j \mid A_i)`,
        reason: String.raw`Dividing by $N$ yields the branch-multiplication rule $P(A_i \cap B_j) = P(A_i)\cdot P(B_j \mid A_i)$.`,
      },
      {
        step: String.raw`All leaves $(A_i, B_j)$ are mutually exclusive, and the sub-branches from each node $A_i$ sum to $1$.`,
        formula: String.raw`\sum_i \sum_j P(A_i \cap B_j) = \sum_i P(A_i) \underbrace{\sum_j P(B_j \mid A_i)}_{= 1} = \sum_i P(A_i) = 1`,
        reason: String.raw`Thus leaf probabilities always total $1$, and any compound event equals the sum of its favorable leaves.`,
      },
      {
        step: String.raw`In $n$ independent trials with success chance $p$, each failure has probability $1 - p$. Multiplying along the single all-failure path gives $(1 - p)^n$.`,
        formula: String.raw`P(\text{zero successes}) = (1 - p)^n \implies P(\text{at least one}) = 1 - (1 - p)^n`,
        reason: String.raw`“At least one” and “zero” are complementary events, so their probabilities sum to $1$.`,
      },
    ],
    keyProperties: [
      {
        title: 'With vs without replacement',
        formula: String.raw`\text{With: } \frac{3}{5}\cdot\frac{3}{5} = \frac{9}{25}, \qquad \text{Without: } \frac{3}{5}\cdot\frac{2}{4} = \frac{3}{10}`,
        text: String.raw`The same urn ($3$ red, $2$ blue) produces different probabilities for two reds depending on whether you replace the first ball.`,
      },
      {
        title: 'Exactly one red means two paths',
        formula: String.raw`P(\text{1 R and 1 B}) = P(\text{RB}) + P(\text{BR})`,
        text: String.raw`A classic error is computing only RB and forgetting the symmetric path BR.`,
      },
      {
        title: 'Rolling at least one 6 in four rolls',
        formula: String.raw`P(\text{at least one 6}) = 1 - \left(\frac{5}{6}\right)^4 = 1 - \frac{625}{1296} \approx 51.8\%`,
        text: String.raw`The complement trick avoids counting $671$ winning outcomes out of $1296$.`,
      },
      {
        title: 'Independent is not mutually exclusive',
        formula: String.raw`\text{Disjoint: } P(A \cap B) = 0, \qquad \text{Independent: } P(A \cap B) = P(A)P(B)`,
        text: String.raw`Two events with positive probability cannot be both mutually exclusive and independent.`,
      },
    ],
    examples: [
      String.raw`**Without replacement**: an urn holds $4$ red and $2$ blue balls. Draw $2$ without replacement: $P(\text{RR}) = \frac{4}{6} \cdot \frac{3}{5} = \mathbf{\frac{2}{5}}$.`,
      String.raw`**Different colors (two paths)**: in the same urn ($4$ red, $2$ blue, without replacement), $P(\text{RB}) = \frac{4}{6}\cdot\frac{2}{5} = \frac{8}{30}$ and $P(\text{BR}) = \frac{2}{6}\cdot\frac{4}{5} = \frac{8}{30}$, giving $\frac{16}{30} = \mathbf{\frac{8}{15}}$.`,
      String.raw`**At least one heads in 3 flips**: $P(\text{TTT}) = \left(\frac{1}{2}\right)^3 = \frac{1}{8}$, so $P(\text{at least one H}) = 1 - \frac{1}{8} = \mathbf{\frac{7}{8}} = 87.5\%$.`,
    ],
    exercises: [
      {
        question: String.raw`A box contains **$3$ white** and **$5$ black** balls. Draw $2$ **without replacement**. What is the probability both are white?`,
        solution: String.raw`Multiply along branch WW: $P(\text{WW}) = \frac{3}{8} \cdot \frac{2}{7} = \frac{6}{56} = \mathbf{\frac{3}{28}}$.`,
      },
      {
        question: String.raw`An archer hits the target with probability **$0.7$** on each independent shot. What is the probability of hitting **at least once** in **$2$ shots**?`,
        solution: String.raw`Each miss has probability $0.3$, so two misses occur with $0.3^2 = 0.09$. Thus $P(\text{at least one hit}) = 1 - 0.09 = \mathbf{0.91}$ ($91\%$).`,
      },
    ],
  },
  interactive: {
    type: 'prob-tree-lab',
    title: {
      bg: 'Лаборатория за дърво на вероятностите (с и без връщане)',
      en: 'Probability Tree Lab (With & Without Replacement)',
    },
    intro: {
      bg: String.raw`Задай броя на червените и сините топки в кутията и превключвай между **с връщане** и **без връщане**, за да видиш на живо цялото дърво с 4-те пътеки и вероятностите им.`,
      en: String.raw`Set the red and blue ball counts and toggle **with / without replacement** to inspect the full 4-path probability tree and live totals.`,
    },
  },
};
