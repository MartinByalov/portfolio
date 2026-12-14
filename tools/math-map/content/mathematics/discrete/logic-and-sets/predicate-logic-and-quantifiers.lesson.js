export default {
  meta: {
    id: 'predicate-logic-and-quantifiers',
    order: 6,
    year: 1879,
    mathematician: { bg: 'Готлоб Фреге', en: 'Gottlob Frege' },
    historyImage: {
      wikiTitle: 'Gottlob_Frege',
      caption: {
        bg: 'Готлоб Фреге (1848 - 1925), създал съвременната предикатна логика с квантори в „Понятийно писмо“ през 1879 г.',
        en: 'Gottlob Frege (1848 - 1925), who created modern predicate logic with quantifiers in his 1879 Begriffsschrift.',
      },
    },
    prerequisites: [
      'mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan',
      'mathematics/discrete/logic-and-sets/sets-relations-and-functions',
    ],
    next: ['mathematics/discrete/logic-and-sets/proof-techniques-contradiction'],
  },
  bg: {
    title: 'Предикатна логика и квантори (∀ и ∃)',
    history: String.raw`Съждителната логика борави с цели твърдения като $P$ и $Q$, но не може да изрази математически изречения като „всяко четно число, по-голямо от $2$, е сума от две прости числа“ или „за всяко $\varepsilon > 0$ съществува $\delta > 0$“. През **$1879$ г.** немският логик и математик **Готлоб Фреге** публикува „Понятийно писмо“ и въвежда **предикатите** и **кванторите** ($\forall$ за „всяко“ и $\exists$ за „съществува“). Тази революция създава езика, на който днес се записват всички математически определения, доказателства, SQL заявки и автоматични системи за верификация на софтуер.`,
    notation: [
      {
        symbol: String.raw`P(x)`,
        meaning: String.raw`**Предикат (съждителна функция)**: твърдение с променлива $x$ от дадена област $D$, което става вярно или невярно при заместване на $x$.`,
      },
      {
        symbol: String.raw`\forall x \in D, \, P(x)`,
        meaning: String.raw`**Квантор за всеобщност („за всяко“)**: вярно е, когато $P(x)$ е вярно за абсолютно всеки елемент $x \in D$.`,
      },
      {
        symbol: String.raw`\exists x \in D, \, P(x)`,
        meaning: String.raw`**Квантор за съществуване („съществува“)**: вярно е, когато поне един елемент $x \in D$ прави $P(x)$ вярно.`,
      },
      {
        symbol: String.raw`\exists! x \in D, \, P(x)`,
        meaning: String.raw`**Съществува единствен**: има точно един елемент $x \in D$, за който $P(x)$ е вярно.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Предикатната логика разширява [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|съждителната логика и законите на Де Морган]] върху елементи на [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|множества]]:`,
    axiomsList: [
      String.raw`**Област на определение (универсум $D$)**: истинността на $\forall x\,P(x)$ зависи критично от $D$ - например $\exists x\,(x^2 = 2)$ е невярно в $\mathbb{Q}$, но вярно в $\mathbb{R}$.`,
      String.raw`**Доказателство и контрапример**: за да опровергаем **$\forall x\,P(x)$**, е достатъчен **един-единствен контрапример** $x_0$ с $\neg P(x_0)$, а за да докажем **$\exists x\,P(x)$**, е достатъчен **един пример**.`,
      String.raw`**Свързани и свободни променливи**: в $\forall x\,(x + y > 0)$ променливата $x$ е свързана от квантора, докато $y$ е свободна.`,
      String.raw`**Редът на разнородни квантори има значение**: **$\exists y\,\forall x\,P(x, y)$** винаги влече **$\forall x\,\exists y\,P(x, y)$**, но обратното в общия случай НЕ е вярно!`,
    ],
    theorem: String.raw`**Закони на Де Морган за квантори и йерархия на вложени квантори**: за всеки предикат $P(x)$ върху област $D$ са в сила еквивалентностите **$\neg(\forall x\,P(x)) \equiv \exists x\,\neg P(x)$** и **$\neg(\exists x\,P(x)) \equiv \forall x\,\neg P(x)$**, а за двуместен предикат $Q(x, y)$ винаги важи импликацията **$(\exists y\,\forall x\,Q(x, y)) \implies (\forall x\,\exists y\,Q(x, y))$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Отрицание на $\forall x\,P(x)$)**: по дефиниция $\forall x\,P(x)$ е вярно точно когато за всяко $x \in D$ е вярно $P(x)$.`,
        formula: String.raw`\neg(\forall x \in D,\,P(x)) \iff \text{не за всяко } x \text{ важи } P(x) \iff \exists x \in D,\,\neg P(x)`,
        reason: String.raw`Единственият начин универсално твърдение да се провали е да съществува поне един контрапример $x$, за който $P(x)$ е невярно.`,
      },
      {
        step: String.raw`**Стъпка 2 (Отрицание на $\exists x\,P(x)$)**: заместваме $P(x)$ с $\neg P(x)$ в Стъпка 1 и прилагаме двойно отрицание $\neg(\neg A) \equiv A$.`,
        formula: String.raw`\neg(\exists x \in D,\,P(x)) \equiv \neg\big(\neg(\forall x \in D,\,\neg P(x))\big) \equiv \forall x \in D,\,\neg P(x)`,
        reason: String.raw`Да няма нито един елемент със свойството $P$ означава всеки елемент да има обратното свойство $\neg P$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Доказателство на $(\exists y\,\forall x\,Q(x, y)) \implies (\forall x\,\exists y\,Q(x, y))$)** : допускаме, че съществува един общ $y_0 \in D$, за който $Q(x, y_0)$ е вярно за всяко $x \in D$.`,
        formula: String.raw`\exists y_0 \text{ (общ)} : \forall x,\,Q(x, y_0) \implies \forall x, \text{ избираме } y = y_0 \text{ и имаме } Q(x, y)`,
        reason: String.raw`Ако един и същ „универсален ключ“ $y_0$ работи за всички $x$, то за всяко $x$ със сигурност съществува работещ $y$ (самият $y_0$).`,
      },
      {
        step: String.raw`**Стъпка 4 (Защо обратната импликация се проваля)**: разглеждаме $Q(x, y) \equiv (y > x)$ върху $\mathbb{Z}$.`,
        formula: String.raw`\forall x\,\exists y\,(y > x) \text{ е ВЯРНО } (y = x + 1), \quad \text{но } \exists y\,\forall x\,(y > x) \text{ е НЕВЯРНО}`,
        reason: String.raw`В първото $y$ може да зависи от $x$, докато във второто се иска едно-единствено най-голямо цяло число $y$, каквото не съществува.`,
      },
    ],
    keyProperties: [
      {
        title: 'Смяна на еднородни квантори',
        formula: String.raw`\forall x\,\forall y\,Q(x, y) \equiv \forall y\,\forall x\,Q(x, y), \quad \exists x\,\exists y\,Q(x, y) \equiv \exists y\,\exists x\,Q(x, y)`,
        text: String.raw`Два еднакви квантора един до друг винаги могат да си разменят местата, без да променят смисъла.`,
      },
      {
        title: 'Отрицание на вложени квантори (правило на обръщане)',
        formula: String.raw`\neg(\forall \varepsilon > 0\,\exists \delta > 0\,R(\varepsilon, \delta)) \equiv \exists \varepsilon > 0\,\forall \delta > 0\,\neg R(\varepsilon, \delta)`,
        text: String.raw`При внасяне на отрицанието навътре всеки $\forall$ става $\exists$, всеки $\exists$ става $\forall$, а вътрешният предикат се отрича.`,
      },
      {
        title: 'Връзка с крайни конюнкции и дизюнкции',
        formula: String.raw`\forall x \in \{a_1, \dots, a_n\}\,P(x) \equiv P(a_1) \land \dots \land P(a_n)`,
        text: String.raw`Върху крайно множество $\forall$ е обобщено „И“ ($\land$), а $\exists$ е обобщено „ИЛИ“ ($\lor$).`,
      },
      {
        title: 'Празно множество (вакуумна истинност)',
        formula: String.raw`\forall x \in \varnothing,\,P(x) \text{ е ВЯРНО}, \quad \exists x \in \varnothing,\,P(x) \text{ е НЕВЯРНО}`,
        text: String.raw`В празното множество няма контрапример за $\forall$, но няма и пример за $\exists$.`,
      },
    ],
    examples: [
      String.raw`**Отрицание на импликация с квантор**: отрицанието на „всички прости числа са нечетни“ ($\forall p\,(\text{просто}(p) \to \text{нечетно}(p))$) е „съществува просто число, което е четно“ ($\exists p\,(\text{просто}(p) \land \neg\text{нечетно}(p))$), вярно за **$p = 2$**.`,
      String.raw`**Ред на кванторите при събиране**: $\forall x \in \mathbb{Z}\,\exists y \in \mathbb{Z}\,(x + y = 0)$ е **вярно** (избираме $y = -x$), докато $\exists y \in \mathbb{Z}\,\forall x \in \mathbb{Z}\,(x + y = 0)$ е **невярно**.`,
    ],
    exercises: [
      {
        question: String.raw`Запиши отрицанието на твърдението $\forall x \in \mathbb{R}\,\exists y \in \mathbb{R}\,(x + y > 5)$ без знака $\neg$ пред кванторите.`,
        solution: String.raw`Обръщаме последователно кванторите и отричаме неравенството: **$\exists x \in \mathbb{R}\,\forall y \in \mathbb{R}\,(x + y \le 5)$**.`,
      },
      {
        question: String.raw`Определи истинността върху $D = \{1, 2, 3\}$ на твърденията (а) $\forall x\,\exists y\,(x \le y)$ и (б) $\exists y\,\forall x\,(x \le y)$.`,
        solution: String.raw`И двете са **верни**! За (б) избираме общото число $y = 3$: за всяко $x \in \{1, 2, 3\}$ е вярно $x \le 3$, а от (б) автоматично следва и (а).`,
      },
    ],
  },
  en: {
    title: 'Predicate Logic & Quantifiers (∀ and ∃)',
    history: String.raw`Propositional logic manipulates whole statements like $P$ and $Q$, but cannot express mathematical claims such as “every even integer greater than $2$ is a sum of two primes” or “for every $\varepsilon > 0$ there exists $\delta > 0$”. In **$1879$**, German logician **Gottlob Frege** published “Begriffsschrift” and introduced **predicates** and **quantifiers** ($\forall$ for “for all” and $\exists$ for “there exists”). This breakthrough created the formal language behind modern mathematical proofs, relational databases (SQL), and automated program verification.`,
    notation: [
      {
        symbol: String.raw`P(x)`,
        meaning: String.raw`**Predicate (propositional function)**: a statement with variable $x$ over a domain $D$ that becomes true or false once $x$ is substituted.`,
      },
      {
        symbol: String.raw`\forall x \in D, \, P(x)`,
        meaning: String.raw`**Universal quantifier (“for all”)**: true precisely when $P(x)$ holds for every element $x \in D$.`,
      },
      {
        symbol: String.raw`\exists x \in D, \, P(x)`,
        meaning: String.raw`**Existential quantifier (“there exists”)**: true precisely when at least one element $x \in D$ satisfies $P(x)$.`,
      },
      {
        symbol: String.raw`\exists! x \in D, \, P(x)`,
        meaning: String.raw`**Unique existence**: there is one and only one element $x \in D$ making $P(x)$ true.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Predicate logic extends [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|propositional logic and De Morgan’s laws]] to elements of [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|sets]]:`,
    axiomsList: [
      String.raw`**Domain of discourse $D$**: truth depends critically on $D$ - for instance, $\exists x\,(x^2 = 2)$ is false in $\mathbb{Q}$ yet true in $\mathbb{R}$.`,
      String.raw`**Proof vs. counterexample**: disproving **$\forall x\,P(x)$** needs only **one counterexample** $x_0$ with $\neg P(x_0)$, while proving **$\exists x\,P(x)$** needs **one witness**.`,
      String.raw`**Bound vs. free variables**: in $\forall x\,(x + y > 0)$, $x$ is bound by the quantifier while $y$ remains free.`,
      String.raw`**Order of mixed quantifiers matters**: **$\exists y\,\forall x\,P(x, y)$** always implies **$\forall x\,\exists y\,P(x, y)$**, but the converse generally FAILS.`,
    ],
    theorem: String.raw`**De Morgan’s Laws for Quantifiers & Nested Quantifier Hierarchy**: for any predicate $P(x)$ on domain $D$, **$\neg(\forall x\,P(x)) \equiv \exists x\,\neg P(x)$** and **$\neg(\exists x\,P(x)) \equiv \forall x\,\neg P(x)$**, and for any binary predicate $Q(x, y)$, **$(\exists y\,\forall x\,Q(x, y)) \implies (\forall x\,\exists y\,Q(x, y))$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Negating $\forall x\,P(x)$)**: by definition, $\forall x\,P(x)$ holds iff $P(x)$ is true for every $x \in D$.`,
        formula: String.raw`\neg(\forall x \in D,\,P(x)) \iff \text{not every } x \text{ satisfies } P(x) \iff \exists x \in D,\,\neg P(x)`,
        reason: String.raw`The only way a universal statement fails is when at least one counterexample $x$ satisfies $\neg P(x)$.`,
      },
      {
        step: String.raw`**Step 2 (Negating $\exists x\,P(x)$)**: substitute $\neg P(x)$ for $P(x)$ in Step 1 and apply double negation.`,
        formula: String.raw`\neg(\exists x \in D,\,P(x)) \equiv \neg\big(\neg(\forall x \in D,\,\neg P(x))\big) \equiv \forall x \in D,\,\neg P(x)`,
        reason: String.raw`Having no witness for $P$ means every element satisfies $\neg P$.`,
      },
      {
        step: String.raw`**Step 3 (Proving $(\exists y\,\forall x\,Q(x, y)) \implies (\forall x\,\exists y\,Q(x, y))$)** : assume there is one shared witness $y_0 \in D$ such that $Q(x, y_0)$ holds for every $x \in D$.`,
        formula: String.raw`\exists y_0 \text{ (shared)} : \forall x,\,Q(x, y_0) \implies \forall x, \text{ pick } y = y_0 \text{ so } Q(x, y)`,
        reason: String.raw`If a single master key $y_0$ unlocks every $x$, then certainly each $x$ has a working key (namely $y_0$).`,
      },
      {
        step: String.raw`**Step 4 (Why the converse fails)**: take $Q(x, y) \equiv (y > x)$ over the integers $\mathbb{Z}$.`,
        formula: String.raw`\forall x\,\exists y\,(y > x) \text{ is TRUE } (y = x + 1), \quad \text{but } \exists y\,\forall x\,(y > x) \text{ is FALSE}`,
        reason: String.raw`In the first statement $y$ may depend on $x$, whereas the second demands a single largest integer $y$, which does not exist.`,
      },
    ],
    keyProperties: [
      {
        title: 'Commuting identical quantifiers',
        formula: String.raw`\forall x\,\forall y\,Q(x, y) \equiv \forall y\,\forall x\,Q(x, y), \quad \exists x\,\exists y\,Q(x, y) \equiv \exists y\,\exists x\,Q(x, y)`,
        text: String.raw`Two adjacent quantifiers of the same kind can always be swapped freely.`,
      },
      {
        title: 'Negating nested quantifiers (flip rule)',
        formula: String.raw`\neg(\forall \varepsilon > 0\,\exists \delta > 0\,R(\varepsilon, \delta)) \equiv \exists \varepsilon > 0\,\forall \delta > 0\,\neg R(\varepsilon, \delta)`,
        text: String.raw`Pushing negation inside flips every $\forall$ to $\exists$, every $\exists$ to $\forall$, and negates the inner predicate.`,
      },
      {
        title: 'Finite conjunctions and disjunctions',
        formula: String.raw`\forall x \in \{a_1, \dots, a_n\}\,P(x) \equiv P(a_1) \land \dots \land P(a_n)`,
        text: String.raw`Over a finite domain, $\forall$ behaves like a generalized AND ($\land$) and $\exists$ like a generalized OR ($\lor$).`,
      },
      {
        title: 'Empty domain (vacuous truth)',
        formula: String.raw`\forall x \in \varnothing,\,P(x) \text{ is TRUE}, \quad \exists x \in \varnothing,\,P(x) \text{ is FALSE}`,
        text: String.raw`The empty set has no counterexample to falsify $\forall$, and no witness to satisfy $\exists$.`,
      },
    ],
    examples: [
      String.raw`**Negating a universal implication**: the negation of “all primes are odd” ($\forall p\,(\text{prime}(p) \to \text{odd}(p))$) is “there exists a prime that is even” ($\exists p\,(\text{prime}(p) \land \neg\text{odd}(p))$), witnessed by **$p = 2$**.`,
      String.raw`**Quantifier order in addition**: $\forall x \in \mathbb{Z}\,\exists y \in \mathbb{Z}\,(x + y = 0)$ is **true** (choose $y = -x$), whereas $\exists y \in \mathbb{Z}\,\forall x \in \mathbb{Z}\,(x + y = 0)$ is **false**.`,
    ],
    exercises: [
      {
        question: String.raw`Write the negation of $\forall x \in \mathbb{R}\,\exists y \in \mathbb{R}\,(x + y > 5)$ with no negation sign outside the quantifiers.`,
        solution: String.raw`Flip each quantifier and negate the inequality: **$\exists x \in \mathbb{R}\,\forall y \in \mathbb{R}\,(x + y \le 5)$**.`,
      },
      {
        question: String.raw`Determine the truth values over $D = \{1, 2, 3\}$ of (a) $\forall x\,\exists y\,(x \le y)$ and (b) $\exists y\,\forall x\,(x \le y)$.`,
        solution: String.raw`Both are **true**! For (b), pick the single shared witness $y = 3$: every $x \in \{1, 2, 3\}$ satisfies $x \le 3$, and (b) automatically implies (a).`,
      },
    ],
  },
  interactive: {
    type: 'quantifier-truth-lab',
    title: {
      bg: 'Интерактивна матрица за квантори ($\\forall x\\,\\exists y$ срещу $\\exists y\\,\\forall x$)',
      en: 'Interactive Quantifier Truth Matrix ($\\forall x\\,\\exists y$ vs $\\exists y\\,\\forall x$)',
    },
    intro: {
      bg: String.raw`Кликни върху клетките на $4 \times 4$ матрицата $Q(x, y)$ или избери готов предикат, за да провериш мигновено истинността на $\forall x\,\forall y$, $\forall x\,\exists y$, $\exists y\,\forall x$ и $\exists x\,\exists y$.`,
      en: String.raw`Click cells in the $4 \times 4$ truth matrix $Q(x, y)$ or pick a preset predicate to immediately test $\forall x\,\forall y$, $\forall x\,\exists y$, $\exists y\,\forall x$, and $\exists x\,\exists y$.`,
    },
  },
};
