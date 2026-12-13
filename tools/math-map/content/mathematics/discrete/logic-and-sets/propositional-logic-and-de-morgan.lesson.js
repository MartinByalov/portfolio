// Lesson: Propositional Logic and De Morgan's Laws (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'propositional-logic-and-de-morgan',
    order: 1,
    year: 1847,
    yearLabel: { bg: '1847 г.', en: '1847' },
    figure: { bg: 'Джордж Бул и Огъстъс де Морган', en: 'George Boole & Augustus De Morgan' },
    timelineNote: {
      bg: 'Джордж Бул и Огъстъс де Морган превръщат логическите разсъждения в точна алгебра на истинността и формулират законите за отрицание.',
      en: 'George Boole and Augustus De Morgan turn logical reasoning into an exact algebra of truth values and formulate the laws of negation.',
    },
    historyImage: {
      wikiTitle: 'George_Boole',
      caption: {
        bg: 'Джордж Бул (1815 - 1864), създател на булевата алгебра, залегнала в основата на съвременните компютри',
        en: 'George Boole (1815 - 1864), creator of Boolean algebra, the foundation of modern digital computers',
      },
    },
    prerequisites: ['mathematics/arithmetic/natural/counting'],
    next: ['mathematics/discrete/logic-and-sets/sets-relations-and-functions'],
  },
  bg: {
    title: 'Съждения, логически операции и закони на Де Морган',
    history: String.raw`Всяко математическо доказателство стъпва върху твърдения, за които можем точно да кажем дали са **истина** или **лъжа**. В продължение на две хилядолетия логиката се описва с думи по правилата на Аристотел, но през **$1847$ г.** двама британски математици, **Джордж Бул** и **Огъстъс де Морган**, публикуват независимо книги, в които превръщат логическите връзки „и“, „или“ и „не“ в точни символи и уравнения. Тази **булева алгебра** не само поставя основите на строгите математически доказателства, но почти век по-късно става езикът на всички електронни схеми, процесори и компютърни програми.`,
    notation: [
      {
        symbol: String.raw`P,\, Q`,
        meaning: String.raw`**Съждения**: изречения, които имат точно една от **две** стойности на истинност, **истина** ($1$ или $\text{И}$) или **лъжа** ($0$ или $\text{Л}$). Например „$7 > 3$“ е истина, а „$2 + 2 = 5$“ е лъжа.`,
      },
      {
        symbol: String.raw`\neg P`,
        meaning: String.raw`**Отрицание** („не $P$“): обръща стойността на $P$. Ако $P$ е истина, $\neg P$ е лъжа, и обратно.`,
      },
      {
        symbol: String.raw`P \land Q`,
        meaning: String.raw`**Конюнкция** („$P$ и $Q$“): вярно е **единствено** когато **и двете** съждения $P$ и $Q$ са истина едновременно.`,
      },
      {
        symbol: String.raw`P \lor Q`,
        meaning: String.raw`**Дизюнкция** („$P$ или $Q$“): вярно е, когато **поне едно** от двете съждения $P$ и $Q$ е истина (включително когато и двете са истина).`,
      },
      {
        symbol: String.raw`P \implies Q`,
        meaning: String.raw`**Импликация** („ако $P$, то $Q$“): обещание, че щом $P$ е истина, задължително и $Q$ е истина. Тя е **лъжа** само когато $P$ е истина, а $Q$ е лъжа.`,
      },
      {
        symbol: String.raw`P \equiv Q`,
        meaning: String.raw`**Логическа равносилност**: двете съставни съждения $P$ и $Q$ дават **абсолютно еднакви** стойности на истинност при всички възможни комбинации на входните букви.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Подобно на [[mathematics/arithmetic/natural/addition-and-multiplication|аритметичните действия]] с числа, логическите операции свързват съждения чрез точни **таблици на истинност**. За две съждения $P$ и $Q$ има общо **$2 \cdot 2 = 4$** възможни комбинации от истина ($1$) и лъжа ($0$):`,
    axiomsList: [
      String.raw`**Закон за двойното отрицание**: двукратното отричане връща изходното съждение, **$\neg(\neg P) \equiv P$**.`,
      String.raw`**Закон за изключеното трето и непротиворечието**: всяко съждение или е вярно, или е невярно (**$P \lor \neg P \equiv 1$**), и не може едновременно да е вярно и невярно (**$P \land \neg P \equiv 0$**).`,
      String.raw`**Запис на импликацията чрез „или“**: твърдението „ако $P$, то $Q$“ е нарушено само при $P = 1$ и $Q = 0$, затова **$P \implies Q \equiv (\neg P) \lor Q$**.`,
      String.raw`**Контрапозиция**: импликацията „ако $P$, то $Q$“ е напълно равносилна на „ако не $Q$, то не $P$“, тоест **$(P \implies Q) \equiv (\neg Q \implies \neg P)$**.`,
    ],
    theorem: String.raw`**Закони на Де Морган**: за произволни две съждения $P$ и $Q$ отрицанието на „$P$ и $Q$“ е равносилно на „не $P$ или не $Q$“, а отрицанието на „$P$ или $Q$“ е равносилно на „не $P$ и не $Q$“: **$\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$** и **$\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$**.`,
    proof: [
      {
        step: String.raw`За да докажем равносилността $\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$, проверяваме всички **$4$** възможни двойки от стойности на истинност $(P, Q)$, където **$1$** означава истина, а **$0$** означава лъжа.`,
        formula: String.raw`(P, Q) \in \{(1, 1),\ (1, 0),\ (0, 1),\ (0, 0)\}`,
        reason: String.raw`Понеже всяко от двете съждения има точно **$2$** възможни стойности, тези **$4$** случая изчерпват всички възможности без изключение.`,
      },
      {
        step: String.raw`В първия случай **$P = 1$** и **$Q = 1$**: конюнкцията $P \land Q$ е **$1$**, следователно нейното отрицание $\neg(P \land Q)$ е **$0$**.`,
        formula: String.raw`\neg(1 \land 1) = \neg 1 = 0, \qquad (\neg 1) \lor (\neg 1) = 0 \lor 0 = 0`,
        reason: String.raw`И двете страни дават **$0$**, защото нито $\neg P$, нито $\neg Q$ е истина.`,
      },
      {
        step: String.raw`Във втория и третия случай едното съждение е **$1$**, а другото е **$0$** (например $P = 1, Q = 0$ или $P = 0, Q = 1$). Тогава $P \land Q = 0$, затова $\neg(P \land Q) = 1$.`,
        formula: String.raw`\neg(1 \land 0) = 1 = 0 \lor 1, \qquad \neg(0 \land 1) = 1 = 1 \lor 0`,
        reason: String.raw`Щом едното от $P$ и $Q$ е лъжа, неговото отрицание е истина, затова дизюнкцията $(\neg P) \lor (\neg Q)$ също дава **$1$**.`,
      },
      {
        step: String.raw`В четвъртия случай **$P = 0$** и **$Q = 0$**: конюнкцията е $0$, отрицанието ѝ е **$1$**, а отдясно имаме $1 \lor 1 = 1$. По същата проверка на четирите случая следва и вторият закон $\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$.`,
        formula: String.raw`\neg(0 \land 0) = 1 = 1 \lor 1, \qquad \neg(P \lor Q) \equiv (\neg P) \land (\neg Q)`,
        reason: String.raw`Тъй като лявата и дясната страна съвпадат във всеки от **$4$**-те реда на таблицата на истинност, двете формули са логически равносилни.`,
      },
    ],
    keyProperties: [
      {
        title: 'Отричане на „и“ обръща знака в „или“',
        formula: String.raw`\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)`,
        text: String.raw`За да не е вярно, че числото е едновременно **четно и по-голямо от $10$**, е достатъчно то да е **нечетно или по-малко или равно на $10$**.`,
      },
      {
        title: 'Отричане на „или“ обръща знака в „и“',
        formula: String.raw`\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)`,
        text: String.raw`Ако не е вярно, че сме избрали **червена или синя** топка, тогава топката **не е червена и не е синя**.`,
      },
      {
        title: 'Отричане на импликация',
        formula: String.raw`\neg(P \implies Q) \equiv P \land (\neg Q)`,
        text: String.raw`Единственият начин обещанието „ако $P$, то $Q$“ да бъде нарушено е условието **$P$ да е вярно**, а заключението **$Q$ да е невярно**.`,
      },
      {
        title: 'Доказателство чрез контрапозиция',
        formula: String.raw`(P \implies Q) \equiv (\neg Q \implies \neg P)`,
        text: String.raw`Вместо да доказваме „ако $n^2$ е четно, то $n$ е четно“, можем равносилно да докажем по-лесното: „ако $n$ е нечетно, то $n^2$ е нечетно“.`,
      },
    ],
    examples: [
      String.raw`Нека $P$ е „числото $n$ се дели на **$2$**“, а $Q$ е „$n$ се дели на **$3$**“. Отрицанието на „$n$ се дели на **$2$** и на **$3$**“ по първия закон на Де Морган е „$n$ **не** се дели на **$2$** или $n$ **не** се дели на **$3$**“. За $n = 4$ това е вярно, защото $4$ не се дели на **$3$**.`,
      String.raw`В програмирането условието „не е вярно, че $x < 0$ или $x > 100$“ се преобразува по втория закон на Де Морган в „**$x \ge 0$ и $x \le 100$**“, тоест $x \in [0, 100]$.`,
    ],
    exercises: [
      {
        question: String.raw`Запиши отрицанието на твърдението „$x > 5$ и $y \le 2$“, като използваш закона на Де Морган.`,
        solution: String.raw`Прилагаме $\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$. Отрицанието на $x > 5$ е **$x \le 5$**, а отрицанието на $y \le 2$ е **$y > 2$**. Получаваме **„$x \le 5$ или $y > 2$“**.`,
      },
      {
        question: String.raw`Провери дали твърдението „ако $2 + 2 = 5$, то $7 > 10$“ е истина или лъжа според таблицата на импликацията.`,
        solution: String.raw`Условието $P$ („$2 + 2 = 5$“) е **лъжа** ($0$), а заключението $Q$ („$7 > 10$“) също е **лъжа** ($0$). Понеже $P \implies Q \equiv (\neg P) \lor Q = 1 \lor 0 =$ **$1$**, импликацията е **истина**: обещанието не е нарушено, тъй като условието изобщо не е изпълнено.`,
      },
    ],
  },
  en: {
    title: 'Propositional Logic and De Morgan’s Laws',
    history: String.raw`Every mathematical proof rests on statements that are unambiguously **true** or **false**. For two millennia logic was written in verbal rules following Aristotle, until **$1847$**, when two British mathematicians, **George Boole** and **Augustus De Morgan**, independently published books turning "and", "or", and "not" into exact symbolic equations. This **Boolean algebra** not only formalized mathematical proof, but nearly a century later became the operating language of digital circuits, processors, and software.`,
    notation: [
      {
        symbol: String.raw`P,\, Q`,
        meaning: String.raw`**Propositions**: statements that carry exactly one of **two** truth values, **true** ($1$ or $\text{T}$) or **false** ($0$ or $\text{F}$). For instance, "$7 > 3$" is true while "$2 + 2 = 5$" is false.`,
      },
      {
        symbol: String.raw`\neg P`,
        meaning: String.raw`**Negation** ("not $P$"): flips the truth value of $P$. If $P$ is true, $\neg P$ is false, and vice versa.`,
      },
      {
        symbol: String.raw`P \land Q`,
        meaning: String.raw`**Conjunction** ("$P$ and $Q$"): true **only** when **both** $P$ and $Q$ are true at the same time.`,
      },
      {
        symbol: String.raw`P \lor Q`,
        meaning: String.raw`**Disjunction** ("$P$ or $Q$"): true whenever **at least one** of $P$ and $Q$ is true (including when both are true).`,
      },
      {
        symbol: String.raw`P \implies Q`,
        meaning: String.raw`**Implication** ("if $P$, then $Q$"): a guarantee that whenever $P$ holds, $Q$ must also hold. It is **false** only when $P$ is true and $Q$ is false.`,
      },
      {
        symbol: String.raw`P \equiv Q`,
        meaning: String.raw`**Logical equivalence**: the two compound propositions $P$ and $Q$ yield the **exact same** truth values for every possible assignment of their variables.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Just as [[mathematics/arithmetic/natural/addition-and-multiplication|arithmetic operations]] combine numbers, logical connectives combine propositions through **truth tables**. Two propositions $P$ and $Q$ produce **$2 \cdot 2 = 4$** possible pairs of truth ($1$) and falsehood ($0$):`,
    axiomsList: [
      String.raw`**Double negation**: negating twice returns the original statement, **$\neg(\neg P) \equiv P$**.`,
      String.raw`**Excluded middle and non-contradiction**: every proposition is either true or false (**$P \lor \neg P \equiv 1$**) and cannot be both at once (**$P \land \neg P \equiv 0$**).`,
      String.raw`**Rewriting implication with "or"**: "if $P$, then $Q$" fails only when $P = 1$ and $Q = 0$, so **$P \implies Q \equiv (\neg P) \lor Q$**.`,
      String.raw`**Contrapositive**: "if $P$, then $Q$" is completely equivalent to "if not $Q$, then not $P$", meaning **$(P \implies Q) \equiv (\neg Q \implies \neg P)$**.`,
    ],
    theorem: String.raw`**De Morgan’s Laws**: for any two propositions $P$ and $Q$, the negation of "$P$ and $Q$" is equivalent to "not $P$ or not $Q$", and the negation of "$P$ or $Q$" is equivalent to "not $P$ and not $Q$": **$\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$** and **$\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$**.`,
    proof: [
      {
        step: String.raw`To prove $\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$, we evaluate all **$4$** possible truth-value pairs $(P, Q)$, where **$1$** stands for true and **$0$** stands for false.`,
        formula: String.raw`(P, Q) \in \{(1, 1),\ (1, 0),\ (0, 1),\ (0, 0)\}`,
        reason: String.raw`Because each proposition has exactly **$2$** possible values, these **$4$** rows cover every possible case.`,
      },
      {
        step: String.raw`In the first case **$P = 1$** and **$Q = 1$**: the conjunction $P \land Q$ is **$1$**, so its negation $\neg(P \land Q)$ is **$0$**.`,
        formula: String.raw`\neg(1 \land 1) = \neg 1 = 0, \qquad (\neg 1) \lor (\neg 1) = 0 \lor 0 = 0`,
        reason: String.raw`Both sides evaluate to **$0$** because neither $\neg P$ nor $\neg Q$ is true.`,
      },
      {
        step: String.raw`In the second and third cases, one statement is **$1$** and the other is **$0$** ($P = 1, Q = 0$ or $P = 0, Q = 1$). Then $P \land Q = 0$, so $\neg(P \land Q) = 1$.`,
        formula: String.raw`\neg(1 \land 0) = 1 = 0 \lor 1, \qquad \neg(0 \land 1) = 1 = 1 \lor 0`,
        reason: String.raw`Because one of $P$ and $Q$ is false, its negation is true, making the disjunction $(\neg P) \lor (\neg Q)$ equal to **$1$** as well.`,
      },
      {
        step: String.raw`In the fourth case **$P = 0$** and **$Q = 0$**: the conjunction is $0$, its negation is **$1$**, and the right side is $1 \lor 1 = 1$. Checking the same four rows establishes the second law $\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$.`,
        formula: String.raw`\neg(0 \land 0) = 1 = 1 \lor 1, \qquad \neg(P \lor Q) \equiv (\neg P) \land (\neg Q)`,
        reason: String.raw`Since the left and right sides match in all **$4$** rows of the truth table, the two formulas are logically equivalent.`,
      },
    ],
    keyProperties: [
      {
        title: 'Negating "and" flips to "or"',
        formula: String.raw`\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)`,
        text: String.raw`For a number not to be both **even and greater than $10$**, it suffices that it be **odd or less than or equal to $10$**.`,
      },
      {
        title: 'Negating "or" flips to "and"',
        formula: String.raw`\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)`,
        text: String.raw`If a chosen ball is not **red or blue**, then it is **not red and not blue**.`,
      },
      {
        title: 'Negation of an implication',
        formula: String.raw`\neg(P \implies Q) \equiv P \land (\neg Q)`,
        text: String.raw`The only way "if $P$, then $Q$" fails is when hypothesis **$P$ is true** while conclusion **$Q$ is false**.`,
      },
      {
        title: 'Proof by contrapositive',
        formula: String.raw`(P \implies Q) \equiv (\neg Q \implies \neg P)`,
        text: String.raw`Instead of proving "if $n^2$ is even, then $n$ is even", we can equivalently prove the direct claim "if $n$ is odd, then $n^2$ is odd".`,
      },
    ],
    examples: [
      String.raw`Let $P$ be "$n$ is divisible by **$2$**" and $Q$ be "$n$ is divisible by **$3$**". By De Morgan’s first law, the negation of "$n$ is divisible by **$2$** and **$3$**" is "$n$ is **not** divisible by **$2$** or $n$ is **not** divisible by **$3$**". For $n = 4$ this holds because $4$ is not divisible by **$3$**.`,
      String.raw`In programming, the condition "not ($x < 0$ or $x > 100$)" simplifies by De Morgan’s second law to "**$x \ge 0$ and $x \le 100$**", meaning $x \in [0, 100]$.`,
    ],
    exercises: [
      {
        question: String.raw`Write the negation of the statement "$x > 5$ and $y \le 2$" using De Morgan’s law.`,
        solution: String.raw`Apply $\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$. Negating $x > 5$ gives **$x \le 5$**, and negating $y \le 2$ gives **$y > 2$**. The negation is **"$x \le 5$ or $y > 2$"**.`,
      },
      {
        question: String.raw`Determine whether "if $2 + 2 = 5$, then $7 > 10$" is true or false according to the truth table of implication.`,
        solution: String.raw`The hypothesis $P$ ("$2 + 2 = 5$") is **false** ($0$) and the conclusion $Q$ ("$7 > 10$") is **false** ($0$). Since $P \implies Q \equiv (\neg P) \lor Q = 1 \lor 0 =$ **$1$**, the implication is **true**: the guarantee is not broken because the condition never holds.`,
      },
    ],
  },
  interactive: {
    type: 'truth-table-lab',
    title: {
      bg: 'Таблица на истинност и закони на Де Морган',
      en: 'Truth Table and De Morgan’s Laws Explorer',
    },
    intro: {
      bg: String.raw`Избери логически закон и превключвай стойностите на $P$ и $Q$ ($1$ за истина, $0$ за лъжа), за да провериш реда в таблицата и равносилността на двете формули.`,
      en: String.raw`Pick a logical law and toggle $P$ and $Q$ ($1$ for true, $0$ for false) to inspect the active truth-table row and verify that both expressions match in every case.`,
    },
  },
};
