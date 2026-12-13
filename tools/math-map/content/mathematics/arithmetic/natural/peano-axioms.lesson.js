// Lesson: Peano Axioms (BG + EN, rigorous mathematics in clear literary prose)
export default {
  meta: {
    id: 'peano-axioms',
    order: 4,
    year: 1889,
    yearLabel: { bg: '1889 г.', en: '1889' },
    figure: { bg: 'Джузепе Пеано', en: 'Giuseppe Peano' },
    timelineNote: {
      bg: 'Джузепе Пеано описва броенето с пет прости правила и дава здрава логическа основа на аритметиката.',
      en: 'Giuseppe Peano captured counting in five simple rules, giving arithmetic a clear logical foundation.',
    },
    historyImage: {
      wikiTitle: 'Giuseppe_Peano',
      caption: {
        bg: 'Джузепе Пеано (1858 - 1932), италиански математик',
        en: 'Giuseppe Peano (1858 - 1932), Italian mathematician',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/counting',
      'mathematics/arithmetic/natural/zero-and-place-value',
    ],
    next: ['mathematics/arithmetic/integers/divisibility'],
  },
  bg: {
    title: 'Аксиоми на Пеано',
    history: String.raw`През **1889 г.** италианският математик Джузепе Пеано записва **пет кратки правила (аксиоми)**, които описват естествените числа $\mathbb{N}$ от [[mathematics/arithmetic/natural/zero-and-place-value|нулата]] нататък. Така той поставя цялото [[mathematics/arithmetic/natural/counting|броене]] и аритметиката върху ясна и напълно проверима логическа основа.`,
    notation: [
      {
        symbol: String.raw`\mathbb{N}`,
        meaning: String.raw`Множеството на всички **естествени числа**: **$0, 1, 2, 3, \dots$** и така нататък до безкрайност.`,
      },
      {
        symbol: String.raw`S : \mathbb{N} \to \mathbb{N}`,
        meaning: String.raw`Действието „**следващо число**“: за всяко естествено число $n$ записът $S(n)$ дава точно следващото число след $n$.`,
      },
      {
        symbol: String.raw`n \in \mathbb{N},\ S(n) \neq 0`,
        meaning: String.raw`Знакът $\in$ се чете „принадлежи на“ (част е от множеството), а $\neq$ се чете „не е равно на“ (от [[mathematics/arithmetic/natural/counting|първия урок]]).`,
      },
      {
        symbol: String.raw`M \subseteq \mathbb{N}`,
        meaning: String.raw`Чете се „$M$ е **подмножество** на $\mathbb{N}$“ и означава, че всеки елемент в $M$ е и естествено число.`,
      },
      {
        symbol: String.raw`\{ n \in \mathbb{N} \mid \dots \}`,
        meaning: String.raw`Чете се „множеството от всички $n$ в $\mathbb{N}$, за които важи условието след вертикалната черта“.`,
      },
      {
        symbol: String.raw`\exists \text{ и } \forall`,
        meaning: String.raw`Знакът $\exists$ се чете „**съществува поне един**“, а обърнатото $\forall$ се чете „**за всяко**“.`,
      },
      {
        symbol: String.raw`\implies \text{ и } \iff`,
        meaning: String.raw`Знакът $\implies$ се чете „**следователно**“, а двойната стрелка $\iff$ се чете „**тогава и само тогава**“.`,
      },
      {
        symbol: String.raw`\emptyset \text{ и } \le`,
        meaning: String.raw`Знакът $\emptyset$ е [[mathematics/arithmetic/natural/zero-and-place-value|празното множество]] (без елементи), а $\le$ означава „по-малко или равно“.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Започваме от числото **$0$** и действието за следващо число $S : \mathbb{N} \to \mathbb{N}$. Естествените числа се определят от **пет аксиоми** (основни правила, които приемаме за отправна точка):`,
    axiomsList: [
      String.raw`**$0 \in \mathbb{N}$** (нулата е естествено число).`,
      String.raw`За всяко $n \in \mathbb{N}$ има **точно едно следващо число** $S(n) \in \mathbb{N}$.`,
      String.raw`За всяко $n \in \mathbb{N}$ важи **$S(n) \neq 0$** (нулата не идва след никое естествено число).`,
      String.raw`Ако **$S(a) = S(b)$**, то **$a = b$** (различните числа имат различни следващи числа).`,
      String.raw`**Правило на математическата индукция**: ако множество $M \subseteq \mathbb{N}$ съдържа **$0$** и за всяко $n \in M$ съдържа и **$S(n)$**, то **$M = \mathbb{N}$** (щом едно свойство важи в началото и винаги се предава на следващото число, то обхваща всички естествени числа).`,
    ],
    theorem: String.raw`Всяко естествено число $n \neq 0$ има **точно едно предходно число** $k \in \mathbb{N}$, за което $n = S(k)$.`,
    proof: [
      {
        step: String.raw`Събираме в множество $M$ всички естествени числа, които са равни на **$0$** или имат предходно число в $\mathbb{N}$.`,
        formula: String.raw`M = \{ n \in \mathbb{N} \mid n = 0 \text{ или } \exists k \in \mathbb{N} : n = S(k) \}`,
        reason: String.raw`За да покажем, че твърдението важи за всички числа, ще докажем $M = \mathbb{N}$ с помощта на **петата аксиома** (индукцията).`,
      },
      {
        step: String.raw`Проверяваме началото: числото **$0$** принадлежи на $M$.`,
        formula: String.raw`0 \in \mathbb{N} \text{ и } 0 = 0 \implies 0 \in M`,
        reason: String.raw`Числото $0$ изпълнява първото условие в описанието на $M$.`,
      },
      {
        step: String.raw`Проверяваме прехода към следващото число: допускаме, че $n \in M$, и показваме, че и $S(n) \in M$.`,
        formula: String.raw`n \in M \subseteq \mathbb{N} \implies \exists k \in \mathbb{N} \text{ (} k = n \text{)} : S(n) = S(k) \implies S(n) \in M`,
        reason: String.raw`Като вземем $k = n$, числото $S(n)$ веднага има предходно число и затова попада в $M$.`,
      },
      {
        step: String.raw`Прилагаме **петата аксиома** за съществуването и **четвъртата аксиома**, за да покажем, че предходното число е **само едно**.`,
        formula: String.raw`M = \mathbb{N}, \qquad S(k_1) = n = S(k_2) \implies k_1 = k_2`,
        reason: String.raw`От $M = \mathbb{N}$ следва, че всяко $n \neq 0$ има поне едно предходно число $k$ с $n = S(k)$. Ако $k_1$ и $k_2$ са две такива числа, четвъртата аксиома гарантира $k_1 = k_2$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Определение на събирането',
        formula: String.raw`a + 0 = a, \qquad a + S(b) = S(a + b)`,
        text: String.raw`[[mathematics/arithmetic/natural/addition-and-multiplication|Събирането]] се изгражда стъпка по стъпка чрез $S$. От тези две равенства се доказва, че редът на събираемите ($a + b = b + a$) и групирането им не променят сбора.`,
      },
      {
        title: 'Определение на умножението',
        formula: String.raw`a \cdot 0 = 0, \qquad a \cdot S(b) = a \cdot b + a`,
        text: String.raw`След като имаме събиране, определяме [[mathematics/arithmetic/natural/addition-and-multiplication|умножението]] като многократно събиране. От него пряко следват разкриването на скоби $a \cdot (b + c) = a \cdot b + a \cdot c$ и свойствата на **$1 = S(0)$**.`,
      },
      {
        title: 'Подредба на естествените числа',
        formula: String.raw`a \le b \iff \exists k \in \mathbb{N} : a + k = b`,
        text: String.raw`Естествените числа се подреждат едно след друго чрез събирането: всяко число $n$ е по-малко от $S(n)$, и между $n$ и $S(n)$ няма друго естествено число.`,
      },
      {
        title: 'Принцип на най-малкия елемент',
        formula: String.raw`\emptyset \neq A \subseteq \mathbb{N} \implies \exists m \in A : \forall a \in A,\, m \le a`,
        text: String.raw`Всяко непразно множество от естествени числа има **най-малък елемент**. Това свойство следва от петата аксиома и служи за доказване на [[mathematics/arithmetic/natural/division-with-remainder|делението с остатък]] и [[mathematics/arithmetic/integers/divisibility|делимостта]].`,
      },
    ],
    examples: [
      String.raw`Числото **$1$** е запис за **$S(0)$**, следователно единственото му предходно число е **$0$**.`,
      String.raw`Числото **$3 = S(S(S(0)))$** се получава след **три** последователни прилагания на $S$ от **$0$**.`,
    ],
    exercises: [
      {
        question: String.raw`Запиши числото **$4$** само с помощта на **$0$** и действието $S$.`,
        solution: String.raw`**$4 = S(S(S(S(0))))$**, тоест **четири** последователни стъпки от **$0$**.`,
      },
      {
        question: String.raw`Коя аксиома на Пеано не позволява броенето да се завърти обратно към **$0$**?`,
        solution: String.raw`**Третата аксиома**: **$S(n) \neq 0$** за всяко $n \in \mathbb{N}$.`,
      },
    ],
  },
  en: {
    title: 'Peano Axioms',
    history: String.raw`In **1889**, Italian mathematician Giuseppe Peano wrote down **five short rules (axioms)** defining the natural numbers $\mathbb{N}$ starting from [[mathematics/arithmetic/natural/zero-and-place-value|zero]]. His goal was to place all of [[mathematics/arithmetic/natural/counting|counting]] and arithmetic on a clear, fully checkable logical foundation.`,
    notation: [
      {
        symbol: String.raw`\mathbb{N}`,
        meaning: String.raw`The set of all **natural numbers**: **$0, 1, 2, 3, \dots$** continuing without end.`,
      },
      {
        symbol: String.raw`S : \mathbb{N} \to \mathbb{N}`,
        meaning: String.raw`The "**next number**" (successor) rule: for every natural number $n$, the expression $S(n)$ gives the very next natural number.`,
      },
      {
        symbol: String.raw`n \in \mathbb{N},\ S(n) \neq 0`,
        meaning: String.raw`The symbol $\in$ reads "belongs to" (is a member of the set), and $\neq$ reads "is not equal to" (from [[mathematics/arithmetic/natural/counting|Counting and Matching]]).`,
      },
      {
        symbol: String.raw`M \subseteq \mathbb{N}`,
        meaning: String.raw`Read as "$M$ is a **subset** of $\mathbb{N}$", meaning every element inside $M$ is also a natural number.`,
      },
      {
        symbol: String.raw`\{ n \in \mathbb{N} \mid \dots \}`,
        meaning: String.raw`Read as "the set of all $n$ in $\mathbb{N}$ such that the condition after the vertical bar holds".`,
      },
      {
        symbol: String.raw`\exists \text{ and } \forall`,
        meaning: String.raw`The symbol $\exists$ reads "**there exists at least one**", and the upside-down $\forall$ reads "**for every**".`,
      },
      {
        symbol: String.raw`\implies \text{ and } \iff`,
        meaning: String.raw`The arrow $\implies$ reads "**therefore**", and the double arrow $\iff$ reads "**if and only if**".`,
      },
      {
        symbol: String.raw`\emptyset \text{ and } \le`,
        meaning: String.raw`The symbol $\emptyset$ is the [[mathematics/arithmetic/natural/zero-and-place-value|empty set]] (with no members), and $\le$ means "less than or equal to".`,
      },
    ],
    axiomsAndDefinitions: String.raw`We begin with **$0$** and the successor step $S : \mathbb{N} \to \mathbb{N}$. The natural numbers are defined by **five axioms** (foundational starting rules):`,
    axiomsList: [
      String.raw`**$0 \in \mathbb{N}$** (zero is a natural number).`,
      String.raw`For every $n \in \mathbb{N}$, there is **one exact next number** $S(n) \in \mathbb{N}$.`,
      String.raw`For every $n \in \mathbb{N}$, **$S(n) \neq 0$** (zero does not follow any natural number).`,
      String.raw`If **$S(a) = S(b)$**, then **$a = b$** (different numbers have different next numbers).`,
      String.raw`**Rule of mathematical induction**: if a set $M \subseteq \mathbb{N}$ contains **$0$** and contains **$S(n)$** whenever $n \in M$, then **$M = \mathbb{N}$** (when a property holds at the start and always passes to the next number, it covers all natural numbers).`,
    ],
    theorem: String.raw`Every natural number $n \neq 0$ has **exactly one previous natural number** $k \in \mathbb{N}$ such that $n = S(k)$.`,
    proof: [
      {
        step: String.raw`Collect into a set $M$ all natural numbers that are either **$0$** or have a previous number in $\mathbb{N}$.`,
        formula: String.raw`M = \{ n \in \mathbb{N} \mid n = 0 \text{ or } \exists k \in \mathbb{N} : n = S(k) \}`,
        reason: String.raw`To prove the claim for all natural numbers, we will show that $M = \mathbb{N}$ using the **fifth axiom** (induction).`,
      },
      {
        step: String.raw`Check the starting point: show that **$0 \in M$**.`,
        formula: String.raw`0 \in \mathbb{N} \text{ and } 0 = 0 \implies 0 \in M`,
        reason: String.raw`Zero meets the first condition in the description of $M$.`,
      },
      {
        step: String.raw`Check the step forward: assume $n \in M$ and show that $S(n) \in M$.`,
        formula: String.raw`n \in M \subseteq \mathbb{N} \implies \exists k \in \mathbb{N} \text{ (} k = n \text{)} : S(n) = S(k) \implies S(n) \in M`,
        reason: String.raw`Choosing $k = n$ immediately gives a previous number for $S(n)$, so $S(n)$ belongs to $M$.`,
      },
      {
        step: String.raw`Use the **fifth axiom** to cover all of $\mathbb{N}$ and the **fourth axiom** to show the previous number is **unique**.`,
        formula: String.raw`M = \mathbb{N}, \qquad S(k_1) = n = S(k_2) \implies k_1 = k_2`,
        reason: String.raw`From $M = \mathbb{N}$, every $n \neq 0$ has at least one previous number $k$ with $n = S(k)$. If $k_1$ and $k_2$ both work, the fourth axiom forces $k_1 = k_2$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Building addition step by step',
        formula: String.raw`a + 0 = a, \qquad a + S(b) = S(a + b)`,
        text: String.raw`[[mathematics/arithmetic/natural/addition-and-multiplication|Addition]] is built directly from the successor rule $S$. From these two equations, we prove that changing the order ($a + b = b + a$) or grouping of terms never changes the sum.`,
      },
      {
        title: 'Building multiplication from addition',
        formula: String.raw`a \cdot 0 = 0, \qquad a \cdot S(b) = a \cdot b + a`,
        text: String.raw`Once addition exists, [[mathematics/arithmetic/natural/addition-and-multiplication|multiplication]] is defined as repeated addition. Expanding parentheses $a \cdot (b + c) = a \cdot b + a \cdot c$ and the rules for **$1 = S(0)$** follow directly.`,
      },
      {
        title: 'Ordering the natural numbers',
        formula: String.raw`a \le b \iff \exists k \in \mathbb{N} : a + k = b`,
        text: String.raw`Addition lines up all natural numbers in order: every $n$ is smaller than $S(n)$, with no natural number strictly between them.`,
      },
      {
        title: 'Least-element principle',
        formula: String.raw`\emptyset \neq A \subseteq \mathbb{N} \implies \exists m \in A : \forall a \in A,\, m \le a`,
        text: String.raw`Every nonempty set of natural numbers has a **smallest element**. This follows from the fifth axiom and unlocks [[mathematics/arithmetic/natural/division-with-remainder|division with remainder]] and [[mathematics/arithmetic/integers/divisibility|divisibility]].`,
      },
    ],
    examples: [
      String.raw`The number **$1$** is shorthand for **$S(0)$**, so its unique previous number is **$0$**.`,
      String.raw`The number **$3 = S(S(S(0)))$** is reached by applying $S$ **three** times starting from **$0$**.`,
    ],
    exercises: [
      {
        question: String.raw`Write the number **$4$** using only **$0$** and the successor rule $S$.`,
        solution: String.raw`**$4 = S(S(S(S(0))))$**, **four** successive steps from **$0$**.`,
      },
      {
        question: String.raw`Which Peano axiom prevents counting from looping back to **$0$**?`,
        solution: String.raw`The **third axiom**: **$S(n) \neq 0$** for every $n \in \mathbb{N}$.`,
      },
    ],
  },
  interactive: {
    type: 'peano-stepper',
    title: {
      bg: String.raw`Изграждане на естествено число чрез правилото $S$`,
      en: String.raw`Constructing a natural number with the rule $S$`,
    },
    intro: {
      bg: String.raw`Всяко естествено число се получава, като започнем от $0$ и прилагаме последователно правилото $S$. Използвай бутоните, за да проследиш формулата и веригата от стъпки.`,
      en: String.raw`Every natural number is built by starting at $0$ and repeatedly applying the rule $S$. Use the controls to observe the formula and the chain of steps.`,
    },
  },
};
