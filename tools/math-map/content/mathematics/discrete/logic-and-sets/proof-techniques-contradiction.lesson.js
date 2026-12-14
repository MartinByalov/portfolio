// Lesson: Proof Techniques — Direct, Contrapositive & Contradiction (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'proof-techniques-contradiction',
    order: 4,
    year: -350,
    yearLabel: { bg: 'ок. 350 пр.н.е.', en: 'c. 350 BC' },
    figure: { bg: 'Аристотел', en: 'Aristotle' },
    timelineNote: {
      bg: 'Аристотел систематизира правилата на дедуктивния извод, контрапозицията и доказателството чрез допускане на противното.',
      en: 'Aristotle systematizes deductive reasoning, contraposition, and proof by contradiction (reductio ad absurdum).',
    },
    historyImage: {
      wikiTitle: 'Aristotle',
      caption: {
        bg: 'Аристотел (384 - 322 пр.н.е.), описал логическата структура на прякото доказателство, контрапозицията и довеждането до противоречие',
        en: 'Aristotle (384 - 322 BC), who formalized the logical structure of direct proof, contraposition, and reductio ad absurdum',
      },
    },
    prerequisites: [
      'mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan',
      'mathematics/discrete/logic-and-sets/mathematical-induction',
    ],
    next: ['mathematics/discrete/logic-and-sets/countability-and-cantor-diagonal'],
  },
  bg: {
    title: 'Методи на доказателство: пряко, контрапозиция и противоречие',
    history: String.raw`Как сме сигурни, че една математическа теорема е вярна за **безкрайно много** числа, без да можем да проверим всичките? Отговорът е **математическото доказателство**: верига от логически стъпки, която превръща допускането в неоспорим факт. Понякога пътят напред е прав (пряко доказателство), но понякога е много по-лесно да тръгнем отзад напред (**контрапозиция**) или да предположим обратното и да стигнем до невъзможен абсурд (**доказателство чрез противоречие**). Около **$350$ г. пр.н.е.** **Аристотел** описва тези методи в своята „Първа аналитика“, а Евклид ги превръща в златния стандарт на математиката при доказателствата за безкрайността на [[mathematics/arithmetic/integers/primes-and-factorization|простите числа]] и [[mathematics/arithmetic/real/irrational-numbers|ирационалността на корен от две]].`,
    notation: [
      {
        symbol: String.raw`P \implies Q`,
        meaning: String.raw`**Пряка импликация** („ако $P$, то $Q$“): изходното твърдение, което искаме да докажем. $P$ е **условието** (хипотезата), а $Q$ е **заключението**.`,
      },
      {
        symbol: String.raw`\neg Q \implies \neg P`,
        meaning: String.raw`**Контрапозиция** на $P \implies Q$: логически равностойно твърдение, което разменя условието и заключението и ги отрича.`,
      },
      {
        symbol: String.raw`P \land \neg Q \implies \bot`,
        meaning: String.raw`**Допускане на противното** (reductio ad absurdum): приемаме условието $P$ и отрицанието $\neg Q$ и извеждаме логическо **противоречие** $\bot$.`,
      },
      {
        symbol: String.raw`\bot`,
        meaning: String.raw`**Противоречие (абсурд)**: твърдение от вида $R \land \neg R$, което е винаги невярно (например „едно число е едновременно четно и нечетно“).`,
      },
      {
        symbol: String.raw`\exists x:\ P(x) \land \neg Q(x)`,
        meaning: String.raw`**Контрапример**: един-единствен обект $x$, който изпълнява условието $P(x)$, но нарушава заключението $Q(x)$ и така опровергава общото твърдение.`,
      },
    ],
    axiomsAndDefinitions: String.raw`В [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|съждителната логика]] импликацията $P \implies Q$ е **невярна** в един-единствен случай: когато $P$ е вярно, а $Q$ е невярно. Всички основни методи за доказване просто изключват точно този единствен забранен случай по различни пътища:`,
    axiomsList: [
      String.raw`**Пряко доказателство ($P \implies Q$)**: приемаме, че $P$ е вярно, и с последователни определения, алгебрични стъпки и вече доказани факти стигаме директно до $Q$.`,
      String.raw`**Доказателство чрез контрапозиция ($\neg Q \implies \neg P$)**: приемаме, че заключението $Q$ не е вярно, и доказваме, че тогава и условието $P$ не може да е вярно. Идеално, когато $\neg Q$ дава удобна формула.`,
      String.raw`**Доказателство чрез противоречие ($P \land \neg Q \implies \bot$)**: приемаме едновременно $P$ и $\neg Q$, докато не получим невъзможност $\bot$. Идеално за твърдения за „несъществуване“ или „ирационалност“.`,
      String.raw`**Опровергаване с контрапример**: за да покажеш, че едно общо твърдение $\forall x\,(P(x) \implies Q(x))$ е **невярно**, не е нужно общо разсъждение, а стига **един конкретен пример**, за който $P$ важи, а $Q$ се проваля.`,
    ],
    theorem: String.raw`**Теорема за логическата равностойност на методите за доказателство**: за произволни съждения $P$ и $Q$ следните три логически формули имат **абсолютно еднакви таблици на истинност**: **$(P \implies Q) \equiv (\neg Q \implies \neg P) \equiv \neg(P \land \neg Q)$**. Следователно доказването на контрапозицията или довеждането на $P \land \neg Q$ до противоречие доказва със същата сила и самата теорема $P \implies Q$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Преписване на импликацията чрез дизюнкция)**: в съждителната логика $P \implies Q$ е равностойно на $\neg P \lor Q$ (или $P$ не важи, или $Q$ важи).`,
        formula: String.raw`(P \implies Q) \equiv (\neg P \lor Q)`,
        reason: String.raw`И двете формули са неверни точно в единствения ред $P = 1, Q = 0$, а във всички останали три реда са верни.`,
      },
      {
        step: String.raw`**Стъпка 2 (Равностойност с контрапозицията)**: прилагаме същото правило към $\neg Q \implies \neg P$.`,
        formula: String.raw`(\neg Q \implies \neg P) \equiv (\neg(\neg Q) \lor \neg P) \equiv (Q \lor \neg P) \equiv (\neg P \lor Q)`,
        reason: String.raw`Двойното отрицание $\neg(\neg Q) \equiv Q$ и комутативността на дизюнкцията дават точно $\neg P \lor Q$, тоест $P \implies Q$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Равностойност с доказателството чрез противоречие)**: прилагаме закона на Де Морган към $\neg(P \land \neg Q)$.`,
        formula: String.raw`\neg(P \land \neg Q) \equiv (\neg P \lor \neg(\neg Q)) \equiv (\neg P \lor Q) \equiv (P \implies Q)`,
        reason: String.raw`Ако от предположението $P \land \neg Q$ следва логически абсурд $\bot$, то $P \land \neg Q$ не може да е вярно, затова $\neg(P \land \neg Q)$ е вярно, което е равностойно на $P \implies Q$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Внимание за обратното твърдение)**: проверяваме, че обратното твърдение $Q \implies P$ **не е** равностойно на $P \implies Q$.`,
        formula: String.raw`(P \implies Q) \not\equiv (Q \implies P)`,
        reason: String.raw`При $P = 0$ и $Q = 1$ имаме $(P \implies Q) = 1$, но $(Q \implies P) = 0$. Например „ако $n$ се дели на $4$, то $n$ е четно“ е вярно, но обратното за $n = 6$ е невярно.`,
      },
    ],
    keyProperties: [
      {
        title: 'Обратно, противоположно и контрапозиция',
        formula: String.raw`\text{изходно: } P \Rightarrow Q,\qquad \text{обратно: } Q \Rightarrow P,\qquad \text{контрапозиция: } \neg Q \Rightarrow \neg P`,
        text: String.raw`Само **контрапозицията** има винаги същата истинност като изходното твърдение. Обратното ($Q \Rightarrow P$) трябва да се доказва отделно.`,
      },
      {
        title: 'Двупосочна еквивалентност (тогава и само тогава)',
        formula: String.raw`(P \iff Q) \equiv (P \implies Q) \land (Q \implies P)`,
        text: String.raw`Когато теоремата гласи „$P$ тогава и само тогава, когато $Q$“, са нужни **две** отделни доказателства: в правата посока и в обратната посока.`,
      },
      {
        title: 'Доказателство чрез разбиване на случаи',
        formula: String.raw`(P_1 \lor P_2) \implies Q \iff (P_1 \implies Q) \land (P_2 \implies Q)`,
        text: String.raw`Разделяме всички възможности на изчерпателни случаи (например $n$ четно и $n$ нечетно) и доказваме $Q$ поотделно за всеки случай.`,
      },
      {
        title: 'Безкрайно спускане на Ферма',
        formula: String.raw`n_1 > n_2 > n_3 > \cdots \in \mathbb{N} \implies \bot`,
        text: String.raw`Мощна форма на противоречие: ако всяко естествено решение поражда строго по-малко естествено решение, това противоречи на принципа на най-малкото естествено число.`,
      },
    ],
    examples: [
      String.raw`**Контрапозиция**: доказваме, че „ако $n^2$ е четно, то $n$ е четно“ ($n \in \mathbb{Z}$). Прякото тръгване от $n^2 = 2k$ изисква коренуване, затова обръщаме в контрапозиция: „ако $n$ е **нечетно**, то $n^2$ е **нечетно**“. Нека $n = 2m + 1$. Тогава $n^2 = (2m + 1)^2 = 4m^2 + 4m + 1 = 2(2m^2 + 2m) + 1$, което е нечетно. Контрапозицията е доказана, следователно и изходното твърдение е вярно.`,
      String.raw`**Контрапример**: вярно ли е, че $n^2 + n + 41$ винаги дава просто число за всяко $n \in \mathbb{N}$? За $n = 1, 2, \dots, 39$ изразът наистина дава прости числа, но при **$n = 41$** получаваме $41^2 + 41 + 41 = 41(41 + 1 + 1) = 41 \cdot 43$, което е съставно. Един-единствен контрапример опровергава хипотезата.`,
    ],
    exercises: [
      {
        question: String.raw`Докажи чрез контрапозиция: ако произведението $a b$ на две цели числа е нечетно, то и $a$, и $b$ са нечетни.`,
        solution: String.raw`Контрапозицията гласи: „ако поне едно от $a$ или $b$ е **четно**, то произведението $a b$ е **четно**“. Без ограничение нека $a = 2k$ ($k \in \mathbb{Z}$). Тогава $a b = (2k) b = 2(k b)$, което е кратно на **$2$**, тоест четно. Тъй като контрапозицията е вярна, доказано е и изходното твърдение.`,
      },
      {
        question: String.raw`Докажи чрез противоречие, че не съществува най-малко положително рационално число.`,
        solution: String.raw`Допускаме противното: нека $r > 0$ е най-малкото положително рационално число. Тогава числото $s = \frac{r}{2}$ също е рационално (частно на две рационални числа), положително е ($s > 0$) и изпълнява **$0 < \frac{r}{2} < r$**. Това противоречи на допускането, че $r$ е най-малкото, следователно такова число не съществува.`,
      },
    ],
  },
  en: {
    title: 'Proof Techniques: Direct, Contrapositive & Contradiction',
    history: String.raw`How can we be certain a mathematical theorem holds for **infinitely many** numbers when we can never test them all? Through **mathematical proof**: a watertight logical chain turning hypotheses into necessity. Sometimes the straight road works best (direct proof), yet often it is far cleaner to walk backward (**contraposition**) or assume the claim fails and force an impossible absurdity (**proof by contradiction**). Around **$350$ BC**, **Aristotle** codified these patterns in his *Prior Analytics*, and Euclid made them the gold standard in proving the infinity of [[mathematics/arithmetic/integers/primes-and-factorization|prime numbers]] and the [[mathematics/arithmetic/real/irrational-numbers|irrationality of root two]].`,
    notation: [
      {
        symbol: String.raw`P \implies Q`,
        meaning: String.raw`**Direct implication** (“if $P$, then $Q$”): the target theorem, where $P$ is the **hypothesis** and $Q$ is the **conclusion**.`,
      },
      {
        symbol: String.raw`\neg Q \implies \neg P`,
        meaning: String.raw`**Contrapositive** of $P \implies Q$: a logically equivalent statement formed by swapping and negating both hypothesis and conclusion.`,
      },
      {
        symbol: String.raw`P \land \neg Q \implies \bot`,
        meaning: String.raw`**Proof by contradiction** (reductio ad absurdum): assume $P$ holds while $Q$ fails, then deduce a logical **contradiction** $\bot$.`,
      },
      {
        symbol: String.raw`\bot`,
        meaning: String.raw`**Contradiction (absurdity)**: a statement of the form $R \land \neg R$ that can never be true (such as an integer being both even and odd).`,
      },
      {
        symbol: String.raw`\exists x:\ P(x) \land \neg Q(x)`,
        meaning: String.raw`**Counterexample**: a single concrete instance $x$ satisfying hypothesis $P(x)$ while violating $Q(x)$, immediately disproving a universal claim.`,
      },
    ],
    axiomsAndDefinitions: String.raw`In [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|propositional logic]], the implication $P \implies Q$ is **false** in only one case: when $P$ is true and $Q$ is false. Every major proof strategy simply rules out that single forbidden combination from a different angle:`,
    axiomsList: [
      String.raw`**Direct proof ($P \implies Q$)**: assume $P$ holds and deduce $Q$ step by step using definitions, algebra, and previously proved theorems.`,
      String.raw`**Proof by contrapositive ($\neg Q \implies \neg P$)**: assume the conclusion $Q$ is false and show that the hypothesis $P$ must then also be false. Ideal when $\neg Q$ gives an easy algebraic form.`,
      String.raw`**Proof by contradiction ($P \land \neg Q \implies \bot$)**: assume both $P$ and $\neg Q$ simultaneously until a contradiction $\bot$ emerges. Ideal for non-existence and irrationality theorems.`,
      String.raw`**Disproof by counterexample**: to refute a universal claim $\forall x\,(P(x) \implies Q(x))$, no general formula is needed, just **one concrete value** where $P$ holds and $Q$ fails.`,
    ],
    theorem: String.raw`**Logical Equivalence of Proof Strategies Theorem**: for any propositions $P$ and $Q$, the three formulas share **identical truth tables**: **$(P \implies Q) \equiv (\neg Q \implies \neg P) \equiv \neg(P \land \neg Q)$**. Hence proving the contrapositive or deriving a contradiction from $P \land \neg Q$ proves $P \implies Q$ with identical logical certainty.`,
    proof: [
      {
        step: String.raw`**Step 1 (Rewriting implication via disjunction)**: in propositional logic, $P \implies Q$ is equivalent to $\neg P \lor Q$ (either $P$ is false, or $Q$ is true).`,
        formula: String.raw`(P \implies Q) \equiv (\neg P \lor Q)`,
        reason: String.raw`Both formulas evaluate to false in the single row $P = 1, Q = 0$, and to true in all other three rows.`,
      },
      {
        step: String.raw`**Step 2 (Equivalence with the contrapositive)**: apply the same rewrite to $\neg Q \implies \neg P$.`,
        formula: String.raw`(\neg Q \implies \neg P) \equiv (\neg(\neg Q) \lor \neg P) \equiv (Q \lor \neg P) \equiv (\neg P \lor Q)`,
        reason: String.raw`Double negation $\neg(\neg Q) \equiv Q$ and commutativity of disjunction recover $\neg P \lor Q$, which is $P \implies Q$.`,
      },
      {
        step: String.raw`**Step 3 (Equivalence with contradiction)**: apply De Morgan’s law to $\neg(P \land \neg Q)$.`,
        formula: String.raw`\neg(P \land \neg Q) \equiv (\neg P \lor \neg(\neg Q)) \equiv (\neg P \lor Q) \equiv (P \implies Q)`,
        reason: String.raw`If $P \land \neg Q$ forces an impossibility $\bot$, then $P \land \neg Q$ cannot hold, so $\neg(P \land \neg Q)$ is true, establishing $P \implies Q$.`,
      },
      {
        step: String.raw`**Step 4 (Warning about the converse)**: check that the converse $Q \implies P$ is **not** logically equivalent to $P \implies Q$.`,
        formula: String.raw`(P \implies Q) \not\equiv (Q \implies P)`,
        reason: String.raw`When $P = 0$ and $Q = 1$, $P \implies Q$ is true whereas $Q \implies P$ is false. For instance, “divisible by $4$ implies even” is true, while its converse fails at $n = 6$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Converse, inverse, and contrapositive',
        formula: String.raw`\text{original: } P \Rightarrow Q,\qquad \text{converse: } Q \Rightarrow P,\qquad \text{contrapositive: } \neg Q \Rightarrow \neg P`,
        text: String.raw`Only the **contrapositive** always shares the truth value of the original theorem. The converse ($Q \Rightarrow P$) must be checked separately.`,
      },
      {
        title: 'Biconditional proofs (“if and only if”)',
        formula: String.raw`(P \iff Q) \equiv (P \implies Q) \land (Q \implies P)`,
        text: String.raw`Proving “$P$ if and only if $Q$” always requires **two** separate proofs: the forward direction and the backward direction.`,
      },
      {
        title: 'Proof by exhaustion of cases',
        formula: String.raw`(P_1 \lor P_2) \implies Q \iff (P_1 \implies Q) \land (P_2 \implies Q)`,
        text: String.raw`Split all possibilities into exhaustive cases (such as even $n$ and odd $n$) and verify $Q$ cleanly in each case.`,
      },
      {
        title: 'Fermat’s infinite descent',
        formula: String.raw`n_1 > n_2 > n_3 > \cdots \in \mathbb{N} \implies \bot`,
        text: String.raw`A powerful form of contradiction: if any positive integer solution produces a strictly smaller positive integer solution, this violates the well-ordering principle.`,
      },
    ],
    examples: [
      String.raw`**Contrapositive**: prove that “if $n^2$ is even, then $n$ is even” ($n \in \mathbb{Z}$). Starting directly from $n^2 = 2k$ is awkward, so switch to the contrapositive: “if $n$ is **odd**, then $n^2$ is **odd**”. Write $n = 2m + 1$. Then $n^2 = (2m + 1)^2 = 4m^2 + 4m + 1 = 2(2m^2 + 2m) + 1$, which is odd. Since the contrapositive holds, the original statement is proved.`,
      String.raw`**Counterexample**: is $n^2 + n + 41$ always prime for every positive integer $n$? It outputs primes for $n = 1, 2, \dots, 39$, yet at **$n = 41$** we get $41^2 + 41 + 41 = 41 \cdot 43$, which is composite. One single counterexample settles the question permanently.`,
    ],
    exercises: [
      {
        question: String.raw`Prove by contrapositive: if the product $a b$ of two integers is odd, then both $a$ and $b$ are odd.`,
        solution: String.raw`The contrapositive states: “if at least one of $a$ or $b$ is **even**, then $a b$ is **even**”. Without loss of generality let $a = 2k$ ($k \in \mathbb{Z}$). Then $a b = (2k) b = 2(k b)$, which is divisible by **$2$** and hence even. Thus the original claim is proved.`,
      },
      {
        question: String.raw`Prove by contradiction that there is no smallest positive rational number.`,
        solution: String.raw`Suppose for contradiction that $r > 0$ is the smallest positive rational number. Then $s = \frac{r}{2}$ is also rational, positive ($s > 0$), and satisfies **$0 < \frac{r}{2} < r$**. This contradicts the minimality of $r$, so no smallest positive rational number exists.`,
      },
    ],
  },
  interactive: {
    type: 'proof-strategy-lab',
    title: {
      bg: 'Сравнение на методите за доказателство: пряко, контрапозиция и противоречие',
      en: 'Proof Strategy Comparator: Direct, Contrapositive & Contradiction',
    },
    intro: {
      bg: String.raw`Избери теорема и стратегия за доказателство, за да проследиш как $P \implies Q$, контрапозицията $\neg Q \implies \neg P$ и противоречието $P \land \neg Q \implies \bot$ имат еднаква истинностна сила.`,
      en: String.raw`Choose a theorem and proof method to compare how direct proof ($P \implies Q$), contraposition ($\neg Q \implies \neg P$), and contradiction ($P \land \neg Q \implies \bot$) establish the same truth.`,
    },
  },
};
