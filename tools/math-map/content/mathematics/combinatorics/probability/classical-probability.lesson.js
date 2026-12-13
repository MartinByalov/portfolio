// Lesson: Classical Probability and Random Events (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'classical-probability',
    order: 1,
    year: 1655,
    yearLabel: { bg: '1655 г.', en: '1655' },
    figure: { bg: 'Блез Паскал и Пиер дьо Ферма', en: 'Blaise Pascal & Pierre de Fermat' },
    timelineNote: {
      bg: 'В прочутата си кореспонденция за справедливата подялба на залог Паскал и Ферма поставят основите на теорията на вероятностите.',
      en: 'In their famous letters on fairly dividing stakes in an interrupted game, Pascal and Fermat found probability theory.',
    },
    historyImage: {
      wikiTitle: 'Dice',
      caption: {
        bg: 'Зарчетата и игрите на случайност вдъхновяват Паскал и Ферма да измерят шанса с точни числа',
        en: 'Dice and games of chance inspired Pascal and Fermat to measure uncertainty with exact numbers',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/rational/fractions',
      'mathematics/combinatorics/counting-methods/permutations-and-combinations',
    ],
    next: [],
  },
  bg: {
    title: 'Класическа вероятност и случайни събития',
    history: String.raw`Как можем да измерим шанса с точно число? През **1654-1655 г.** френските математици Блез Паскал и Пиер дьо Ферма си пишат поредица писма, за да решат спор на играчи на зар: ако една игра бъде прекъсната по средата, как двамата играчи да си поделят залога справедливо? От тези писма се ражда **теорията на вероятностите**: когато всички възможни изходи са **еднакво вероятни** (като шестте страни на правилен зар), вероятността е просто дробта между **благоприятните** и **всички възможни** изходи.`,
    notation: [
      {
        symbol: String.raw`\Omega`,
        meaning: String.raw`**Пространство на изходите** (чете се „омега“): пълният списък от всички възможни резултати при един опит (например $\{1, 2, 3, 4, 5, 6\}$ при зар).`,
      },
      {
        symbol: String.raw`A,\, B`,
        meaning: String.raw`**Случайни събития**: подмножества от благоприятните изходи, които ни интересуват (например $A = \{2, 4, 6\}$ за „четно число“).`,
      },
      {
        symbol: String.raw`P(A)`,
        meaning: String.raw`**Вероятността** да настъпи събитието $A$, число между **$0$** (невъзможно) и **$1$** (сигурно), равно на $\frac{|A|}{|\Omega|}$.`,
      },
      {
        symbol: String.raw`\bar{A}`,
        meaning: String.raw`**Противоположното събитие** на $A$: съдържа всички изходи от $\Omega$, при които $A$ не се случва.`,
      },
      {
        symbol: String.raw`A \cup B`,
        meaning: String.raw`**Обединение** (**„$A$ или $B$“**): настъпва, когато се случи поне едно от двете събития $A$ или $B$.`,
      },
      {
        symbol: String.raw`A \cap B`,
        meaning: String.raw`**Сечение** (**„$A$ и $B$“**): настъпва само когато $A$ и $B$ се случват едновременно. При несъвместими събития $A \cap B = \emptyset$ (нямат общ изход).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Когато всички изходи на един опит са еднакво възможни, вероятността се подчинява на четири ясни правила:`,
    axiomsList: [
      String.raw`**Класическа дефиниция**: ако опитът има **$n = |\Omega|$** еднакво възможни изхода и **$m = |A|$** от тях са благоприятни за $A$, вероятността е **$P(A) = \frac{m}{n}$**.`,
      String.raw`**Граници на вероятността**: понеже благоприятните изходи са между **$0$** и **$|\Omega|$**, вероятността винаги е между **$0$** и **$1$** (**$0 \le P(A) \le 1$**, или между **$0\%$** и **$100\%$**).`,
      String.raw`**Невъзможно и сигурно събитие**: невъзможното събитие $\emptyset$ няма нито един благоприятен изход (**$P(\emptyset) = 0$**), а сигурното събитие $\Omega$ включва всички изходи (**$P(\Omega) = 1$**).`,
      String.raw`**Несъвместими събития**: две събития $A$ и $B$ са несъвместими, ако никога не могат да настъпят при едно и също провеждане на опита ($A \cap B = \emptyset$).`,
    ],
    theorem: String.raw`За всеки две събития **$A$** и **$B$** при крайно пространство от равновероятни изходи $\Omega$ важат **правилото за противоположното събитие** **$P(\bar{A}) = 1 - P(A)$** и **правилото за събиране на вероятности** **$P(A \cup B) = P(A) + P(B) - P(A \cap B)$**.`,
    proof: [
      {
        step: String.raw`Първо разглеждаме събитието $A$ и противоположното му $\bar{A}$. Всеки отделен изход от $\Omega$ или е в $A$, или не е в $A$, тоест попада точно в едно от двете.`,
        formula: String.raw`|A| + |\bar{A}| = |\Omega|`,
        reason: String.raw`Понеже между $A$ и $\bar{A}$ няма общи изходи и заедно запълват целия списък $\Omega$, броят на изходите им се събира точно до $|\Omega|$.`,
      },
      {
        step: String.raw`Разделяме двете страни на общия брой изходи $|\Omega|$ ($|\Omega| > 0$).`,
        formula: String.raw`\frac{|A|}{|\Omega|} + \frac{|\bar{A}|}{|\Omega|} = 1 \implies P(A) + P(\bar{A}) = 1 \implies P(\bar{A}) = 1 - P(A)`,
        reason: String.raw`Двете дроби са по определение $P(A)$ и $P(\bar{A})$. Изваждането на $P(A)$ от двете страни веднага доказва формулата за противоположното събитие.`,
      },
      {
        step: String.raw`Сега преброяваме благоприятните изходи за „$A$ или $B$“ ($A \cup B$), като тръгнем от сбора $|A| + |B|$.`,
        formula: String.raw`|A \cup B| = |A| + |B| - |A \cap B|`,
        reason: String.raw`Изходите, които принадлежат едновременно и на $A$, и на $B$ (в сечението $A \cap B$), са преброени **два пъти** в $|A| + |B|$, веднъж в $|A|$ и втори път в $|B|$. Затова изваждаме $|A \cap B|$ веднъж, за да остане всеки изход преброен точно веднъж.`,
      },
      {
        step: String.raw`Разделяме равенството за броенето на общия брой изходи $|\Omega|$.`,
        formula: String.raw`\frac{|A \cup B|}{|\Omega|} = \frac{|A|}{|\Omega|} + \frac{|B|}{|\Omega|} - \frac{|A \cap B|}{|\Omega|} \implies P(A \cup B) = P(A) + P(B) - P(A \cap B)`,
        reason: String.raw`Така всяко отношение се превръща в съответната вероятност. Когато събитията $A$ и $B$ са **несъвместими** ($A \cap B = \emptyset$), последната дроб е $0$ и остава чистото събиране $P(A \cup B) = P(A) + P(B)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сбор на несъвместими събития',
        formula: String.raw`A \cap B = \emptyset \implies P(A \cup B) = P(A) + P(B)`,
        text: String.raw`Когато две събития не могат да се случат заедно (например на един зар да се падне едновременно $2$ и $5$), събираме вероятностите им: **$\frac{1}{6} + \frac{1}{6} = \frac{1}{3}$**.`,
      },
      {
        title: 'Използване на противоположното събитие',
        formula: String.raw`P(\text{поне веднъж}) = 1 - P(\text{нито веднъж})`,
        text: String.raw`Когато задачата пита за „поне веднъж“ (например поне един път „ези“ от **$4$** хвърляния), най-удобно е да пресметнем вероятността да **не** се падне нито веднъж ($\frac{1}{16}$) и да я извадим от **$1$** (**$\frac{15}{16}$**).`,
      },
      {
        title: 'Два зара: 36 равновероятни двойки',
        formula: String.raw`|\Omega| = 6 \cdot 6 = 36, \qquad P(\text{сбор } 7) = \frac{6}{36} = \frac{1}{6}`,
        text: String.raw`При два зара има **$36$** подредени двойки. Сбор **$7$** се получава по най-много начини (**$6$** двойки), докато сбор **$2$** или **$12$** се получава само по **$1$** начин.`,
      },
      {
        title: 'Връзка с практиката (честота и вероятност)',
        formula: String.raw`\frac{\text{брой успехи}}{N} \longrightarrow P(A) \quad (N \to \infty)`,
        text: String.raw`Ако повторим опита хиляди пъти ($N$ расте), делът на случаите, в които $A$ се е случило, се приближава все по-близо до теоретичната вероятност **$P(A)$**.`,
      },
    ],
    examples: [
      String.raw`Хвърляме правилен зар ($\Omega = \{1, 2, 3, 4, 5, 6\}$, тоест $|\Omega| = 6$). Събитието „пада се четно число“ е $A = \{2, 4, 6\}$ с $|A| = 3$ изхода, затова **$P(A) = \frac{3}{6} = \frac{1}{2} = 50\%$**.`,
      String.raw`От тесте от **$52$** карти теглим **$1$** карта. Има **$13$** купи ($A$) и **$4$** аса ($B$), а **$1$** карта е едновременно купа и асо ($A \cap B$). Вероятността за „купа или асо“ е **$P(A \cup B) = \frac{13}{52} + \frac{4}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}$**.`,
    ],
    exercises: [
      {
        question: String.raw`В кутия има $4$ червени и $6$ сини топки. Теглим една топка наслуки. Каква е вероятността тя да е червена и каква е вероятността да не е червена?`,
        solution: String.raw`Общо в кутията има **$4 + 6 = 10$** равновероятни топки. Вероятността за червена е **$P(\text{червена}) = \frac{4}{10} = \frac{2}{5} = 40\%$**, а за да не е червена използваме противоположното събитие: **$1 - \frac{2}{5} = \frac{3}{5} = 60\%$**.`,
      },
      {
        question: String.raw`Хвърляме два правилни зара. Каква е вероятността сборът на точките да е равен на $9$?`,
        solution: String.raw`Всички възможни двойки са **$6 \cdot 6 = 36$**. Двойките със сбор $9$ са точно **$4$**: $(3, 6)$, $(4, 5)$, $(5, 4)$ и $(6, 3)$. Затова търсената вероятност е **$P(\text{сбор } 9) = \frac{4}{36} = \frac{1}{9}$**.`,
      },
    ],
  },
  en: {
    title: 'Classical Probability and Random Events',
    history: String.raw`Can chance be measured with an exact number? In **1654-1655**, French mathematicians Blaise Pascal and Pierre de Fermat exchanged a famous series of letters to settle a dice puzzle: if a game is stopped early, how should the two players fairly split the prize pot? Their answer founded **probability theory**: whenever all elementary outcomes are **equally likely** (like the six faces of a fair die), probability is simply the fraction of **favorable outcomes** out of **all possible outcomes**.`,
    notation: [
      {
        symbol: String.raw`\Omega`,
        meaning: String.raw`The **sample space** (Greek letter omega): the full list of all possible outcomes of an experiment (such as $\{1, 2, 3, 4, 5, 6\}$ for a die).`,
      },
      {
        symbol: String.raw`A,\, B`,
        meaning: String.raw`**Random events**: subsets containing the outcomes we care about (such as $A = \{2, 4, 6\}$ for rolling an even number).`,
      },
      {
        symbol: String.raw`P(A)`,
        meaning: String.raw`The **probability** that event $A$ happens, a number between **$0$** (impossible) and **$1$** (certain), equal to $\frac{|A|}{|\Omega|}$.`,
      },
      {
        symbol: String.raw`\bar{A}`,
        meaning: String.raw`The **complement** of $A$: all outcomes in $\Omega$ where $A$ does not occur.`,
      },
      {
        symbol: String.raw`A \cup B`,
        meaning: String.raw`**Union** (**"$A$ or $B$"**): occurs whenever at least one of $A$ or $B$ takes place.`,
      },
      {
        symbol: String.raw`A \cap B`,
        meaning: String.raw`**Intersection** (**"$A$ and $B$"**): occurs only when both $A$ and $B$ happen together. If they never overlap, $A \cap B = \emptyset$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`When every outcome of a trial is equally likely, probability follows four straightforward rules:`,
    axiomsList: [
      String.raw`**Classical probability**: if an experiment has **$n = |\Omega|$** equally likely outcomes and **$m = |A|$** favor event $A$, then **$P(A) = \frac{m}{n}$**.`,
      String.raw`**Range of values**: since $0 \le |A| \le |\Omega|$, every probability lies between **$0$** and **$1$** (**$0 \le P(A) \le 1$**, or **$0\%$** to **$100\%$**).`,
      String.raw`**Impossible and certain events**: an impossible event $\emptyset$ has **$P(\emptyset) = 0$**, while the sample space $\Omega$ has **$P(\Omega) = 1$**.`,
      String.raw`**Mutually exclusive events**: two events $A$ and $B$ are mutually exclusive when they cannot both happen on the same trial ($A \cap B = \emptyset$).`,
    ],
    theorem: String.raw`For any two events **$A$** and **$B$** in a finite space $\Omega$ of equally likely outcomes, the **complement rule** **$P(\bar{A}) = 1 - P(A)$** and the **addition rule** **$P(A \cup B) = P(A) + P(B) - P(A \cap B)$** hold.`,
    proof: [
      {
        step: String.raw`First pair event $A$ with its complement $\bar{A}$. Every outcome in $\Omega$ either belongs to $A$ or does not belong to $A$, falling into exactly one of the two sets.`,
        formula: String.raw`|A| + |\bar{A}| = |\Omega|`,
        reason: String.raw`Because $A$ and $\bar{A}$ have zero overlap and together cover all of $\Omega$, their outcome counts sum directly to $|\Omega|$.`,
      },
      {
        step: String.raw`Divide both sides by the total number of outcomes $|\Omega|$ ($|\Omega| > 0$).`,
        formula: String.raw`\frac{|A|}{|\Omega|} + \frac{|\bar{A}|}{|\Omega|} = 1 \implies P(A) + P(\bar{A}) = 1 \implies P(\bar{A}) = 1 - P(A)`,
        reason: String.raw`By definition the two fractions are $P(A)$ and $P(\bar{A})$. Subtracting $P(A)$ isolates $P(\bar{A}) = 1 - P(A)$.`,
      },
      {
        step: String.raw`Now count the outcomes in "$A$ or $B$" ($A \cup B$), starting from the sum $|A| + |B|$.`,
        formula: String.raw`|A \cup B| = |A| + |B| - |A \cap B|`,
        reason: String.raw`Any outcome that lies in both $A$ and $B$ (the overlap $A \cap B$) was counted **twice** in $|A| + |B|$, once inside $|A|$ and once inside $|B|$. Subtracting $|A \cap B|$ once ensures every outcome in $A \cup B$ is counted once.`,
      },
      {
        step: String.raw`Divide the counting identity through by $|\Omega|$.`,
        formula: String.raw`\frac{|A \cup B|}{|\Omega|} = \frac{|A|}{|\Omega|} + \frac{|B|}{|\Omega|} - \frac{|A \cap B|}{|\Omega|} \implies P(A \cup B) = P(A) + P(B) - P(A \cap B)`,
        reason: String.raw`Each ratio turns into its corresponding probability. When $A$ and $B$ are **mutually exclusive** ($A \cap B = \emptyset$), the overlap term is $0$ and the formula reduces to $P(A \cup B) = P(A) + P(B)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Mutually exclusive events',
        formula: String.raw`A \cap B = \emptyset \implies P(A \cup B) = P(A) + P(B)`,
        text: String.raw`When two events cannot occur on the same roll (like rolling $2$ and rolling $5$), simply add their probabilities: **$\frac{1}{6} + \frac{1}{6} = \frac{1}{3}$**.`,
      },
      {
        title: 'Using the complement event',
        formula: String.raw`P(\text{at least once}) = 1 - P(\text{never})`,
        text: String.raw`For "at least once" questions (such as at least one head in **$4$** coin tosses), it is easiest to compute the chance of zero heads ($\frac{1}{16}$) and subtract from **$1$** to get **$\frac{15}{16}$**.`,
      },
      {
        title: 'Two dice: 36 equally likely pairs',
        formula: String.raw`|\Omega| = 6 \cdot 6 = 36, \qquad P(\text{sum } 7) = \frac{6}{36} = \frac{1}{6}`,
        text: String.raw`Two dice yield **$36$** ordered pairs. A sum of **$7$** happens in **$6$** ways (the peak), whereas sums **$2$** and **$12$** happen in only **$1$** way each.`,
      },
      {
        title: 'Observed frequency vs. probability',
        formula: String.raw`\frac{\text{successes}}{N} \longrightarrow P(A) \quad (N \to \infty)`,
        text: String.raw`As you repeat an experiment more times ($N$ grows), the fraction of successes stabilizes closer and closer to the theoretical probability **$P(A)$**.`,
      },
    ],
    examples: [
      String.raw`Roll a fair die ($\Omega = \{1, 2, 3, 4, 5, 6\}$, so $|\Omega| = 6$). Event "even roll" is $A = \{2, 4, 6\}$ with $|A| = 3$, giving **$P(A) = \frac{3}{6} = \frac{1}{2} = 50\%$**.`,
      String.raw`Draw **$1$** card from a **$52$**-card deck. There are **$13$** hearts ($A$), **$4$** aces ($B$), and **$1$** ace of hearts ($A \cap B$). The probability of "heart or ace" is **$P(A \cup B) = \frac{13}{52} + \frac{4}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}$**.`,
    ],
    exercises: [
      {
        question: String.raw`A box holds $4$ red balls and $6$ blue balls. One ball is drawn at random. Find the probability that it is red and the probability that it is not red.`,
        solution: String.raw`There are **$4 + 6 = 10$** equally likely balls. **$P(\text{red}) = \frac{4}{10} = \frac{2}{5} = 40\%$**, and by the complement rule **$P(\text{not red}) = 1 - \frac{2}{5} = \frac{3}{5} = 60\%$**.`,
      },
      {
        question: String.raw`Two fair dice are rolled. What is the probability that the sum of the two dice equals $9$?`,
        solution: String.raw`There are **$6 \cdot 6 = 36$** ordered pairs. Exactly **$4$** pairs sum to $9$: $(3, 6)$, $(4, 5)$, $(5, 4)$, and $(6, 3)$. Thus **$P(\text{sum } 9) = \frac{4}{36} = \frac{1}{9}$**.`,
      },
    ],
  },
  interactive: {
    type: 'dice-probability-lab',
    title: {
      bg: 'Таблица на всички 36 изхода при хвърляне на два зара',
      en: 'All 36 equally likely outcomes when rolling two dice',
    },
    intro: {
      bg: String.raw`Избери целеви сбор $s$ и условие ($=$, $\ge$ или $\le$), за да видиш оцветени всички благоприятни двойки в решетката $6 \times 6$, точната вероятност $P(A)$ и противоположното събитие $P(\bar{A})$.`,
      en: String.raw`Pick a target sum $s$ and condition ($=$, $\ge$, or $\le$) to highlight all favorable pairs in the $6 \times 6$ outcome grid along with exact $P(A)$ and $P(\bar{A})$.`,
    },
  },
};
