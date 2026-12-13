// Lesson: Conditional Probability, Independence, and Bayes' Theorem (BG + EN)
export default {
  meta: {
    id: 'conditional-probability-and-bayes',
    order: 2,
    year: 1763,
    yearLabel: { bg: '1763 г.', en: '1763' },
    figure: { bg: 'Томас Бейс', en: 'Thomas Bayes' },
    timelineNote: {
      bg: 'Посмъртно е публикуван трудът на Томас Бейс, който показва как точно да обновяваме вероятностите при поява на ново доказателство.',
      en: 'Thomas Bayes’s essay is published posthumously, establishing the exact rule for updating probabilities given new evidence.',
    },
    historyImage: {
      wikiTitle: 'Thomas_Bayes',
      caption: {
        bg: 'Томас Бейс (ок. 1701 - 1761), формулирал теоремата за обновяване на вероятностите при нови данни',
        en: 'Thomas Bayes (c. 1701 - 1761), pioneer of updating probability beliefs from new evidence',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/probability/classical-probability',
      'mathematics/arithmetic/rational/ratios-and-proportions',
    ],
    next: ['mathematics/combinatorics/probability/random-variables-and-binomial-distribution'],
  },
  bg: {
    title: 'Условна вероятност и теорема на Бейс',
    history: String.raw`Шансът да завали днес може да е **$20\%$**, но щом видим черни облаци на хоризонта, оценката веднага скача на **$80\%$**. В практиката непрекъснато преосмисляме [[mathematics/combinatorics/probability/classical-probability|вероятностите]], когато получим ново наблюдение. Ето и прочут пример с медицински тест: ако тест с **$95\%$** точност излезе положителен за рядка болест, много хора очакват шансът да са болни да е **$95\%$**, но истинската вероятност често е под **$30\%$**. През **1763 г.** излиза посмъртно трудът на английския математик Томас Бейс, който дава точната формула за обновяване на вероятностите при поява на нови данни.`,
    notation: [
      {
        symbol: String.raw`P(A \mid B)`,
        meaning: String.raw`**Условна вероятност**: вертикалната черта се чете „при условие че“ и показва какъв е шансът за събитието $A$, след като вече знаем, че $B$ се е случило.`,
      },
      {
        symbol: String.raw`P(A \cap B)`,
        meaning: String.raw`Символът $\cap$ означава **сечение („и“)**, вероятността събитията $A$ и $B$ да се случат **едновременно**.`,
      },
      {
        symbol: String.raw`\bar{H}`,
        meaning: String.raw`**Противоположно събитие**: чертата отгоре означава „хипотезата $H$ не е вярна“ (например човекът е здрав, а не болен).`,
      },
      {
        symbol: String.raw`P(H)`,
        meaning: String.raw`**Априорна (начална) вероятност** на хипотезата $H$, преди да сме видели новия факт или резултат от тест $E$.`,
      },
      {
        symbol: String.raw`P(H \mid E)`,
        meaning: String.raw`**Апостериорна (обновена) вероятност** на хипотезата $H$, след като вече сме наблюдавали свидетелството $E$.`,
      },
      {
        symbol: String.raw`P(E \mid H)`,
        meaning: String.raw`**Правдоподобие**: вероятността да наблюдаваме резултата $E$, ако предположението $H$ наистина е вярно (например тестът да бъде положителен при болен човек).`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Знак за **логическо следствие**: чете се „следователно“ или „от това следва“.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Когато вече знаем, че събитието $B$ се е случило, разглеждаме само изходите вътре в $B$, така че $B$ става новото ни пространство от възможни случаи:`,
    axiomsList: [
      String.raw`**Определение за условна вероятност**: щом се намираме вътре в $B$, търсим каква [[mathematics/arithmetic/rational/ratios-and-proportions|част]] от $B$ заема общото събитие $A \cap B$. Затова **$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$** (при **$P(B) > 0$**).`,
      String.raw`**Правило за умножение**: за да се случат и $A$, и $B$, първо трябва да се случи $B$ с вероятност $P(B)$, а после при това условие да се случи и $A$ с вероятност $P(A \mid B)$. Затова **$P(A \cap B) = P(A \mid B) \cdot P(B) = P(B \mid A) \cdot P(A)$**.`,
      String.raw`**Независими събития**: две събития са **независими**, когато знанието за $B$ изобщо не променя вероятността на $A$ (**$P(A \mid B) = P(A)$**). Тогава вероятностите просто се умножават: **$P(A \cap B) = P(A) \cdot P(B)$**.`,
      String.raw`**Формула за пълна вероятност**: един положителен резултат $E$ може да настъпи по два несъвместими начина, при вярна хипотеза ($H$) или при невярна ($\bar{H}$). Затова **$P(E) = P(E \mid H)P(H) + P(E \mid \bar{H})P(\bar{H})$**.`,
    ],
    theorem: String.raw`**Теорема на Бейс**: за всяка хипотеза $H$ и ново свидетелство $E$ с $P(E) > 0$ обновената вероятност $H$ да е вярна е равна на дела на истинските попадения сред всички случаи, при които се появява $E$: **$P(H \mid E) = \frac{P(E \mid H) P(H)}{P(E \mid H) P(H) + P(E \mid \bar{H}) P(\bar{H})}$**.`,
    proof: [
      {
        step: String.raw`Записваме определението за условна вероятност в двете посоки, веднъж при дадено свидетелство $E$, веднъж при вярна хипотеза $H$.`,
        formula: String.raw`P(H \mid E) = \frac{P(H \cap E)}{P(E)}, \qquad P(E \mid H) = \frac{P(H \cap E)}{P(H)}`,
        reason: String.raw`Събитието „и $H$, и $E$ са верни едновременно“ е едно и също независимо от реда ($H \cap E = E \cap H$), затова и двете дроби имат еднакъв числител.`,
      },
      {
        step: String.raw`Умножаваме първото равенство по $P(E)$, а второто по $P(H)$, за да изразим общата част $P(H \cap E)$ по два начина.`,
        formula: String.raw`P(H \mid E) \cdot P(E) = P(H \cap E) = P(E \mid H) \cdot P(H)`,
        reason: String.raw`Тъй като и двете произведения са равни на едно и също число $P(H \cap E)$, те са равни помежду си.`,
      },
      {
        step: String.raw`Делим двете страни на $P(E) > 0$, за да остане отляво търсената обновена вероятност $P(H \mid E)$.`,
        formula: String.raw`P(H \mid E) = \frac{P(E \mid H) \cdot P(H)}{P(E)}`,
        reason: String.raw`Колкото по-рядка е хипотезата $P(H)$ в началото, толкова по-малък остава числителят, дори чувствителността $P(E \mid H)$ да е много висока.`,
      },
      {
        step: String.raw`Разписваме знаменателя $P(E)$ като сбор от двете взаимно изключващи се възможности: $E$ при вярна хипотеза $H$ плюс $E$ при невярна хипотеза $\bar{H}$.`,
        formula: String.raw`P(E) = P(E \cap H) + P(E \cap \bar{H}) = P(E \mid H)P(H) + P(E \mid \bar{H})P(\bar{H})`,
        reason: String.raw`Заместваме този сбор в знаменателя и получаваме формулата на Бейс: истински положителни резултати, разделени на всички положителни резултати.`,
      },
    ],
    keyProperties: [
      {
        title: 'Разлика между P(A | B) и P(B | A)',
        formula: String.raw`P(H \mid E) = P(E \mid H) \cdot \frac{P(H)}{P(E)}`,
        text: String.raw`Вероятността да имаш температура, ако имаш грип, е различна от вероятността да имаш грип, ако имаш температура. Обръщането на условието изисква отчитане на базовата честота $P(H)$.`,
      },
      {
        title: 'Независимостта не е несъвместимост',
        formula: String.raw`P(A \cap B) = P(A)P(B) \quad \text{срещу} \quad P(A \cap B) = 0`,
        text: String.raw`Ако две събития не могат да се случат заедно (например при хвърляне на зар „пада се **$2$**“ и „пада се **$5$**“), те са силно зависими: появата на $2$ прави шанса за $5$ равен на **$0$**.`,
      },
      {
        title: 'Ефект на редките събития',
        formula: String.raw`P(H) \ll 1 \implies \text{много фалшиво положителни}`,
        text: String.raw`Сред **$1000$** души, от които само **$10$** са болни (**$1\%$**) и **$990$** са здрави, грешка от **$5\%$** при теста дава около **$50$** фалшиви положителни проби при здравите, **пет пъти** повече от реалните случаи.`,
      },
      {
        title: 'Последователно обновяване при втори тест',
        formula: String.raw`P(H \mid E_1, E_2) \propto P(E_2 \mid H) \cdot P(H \mid E_1)`,
        text: String.raw`При втори независим положителен тест резултатът от първия става новата начална вероятност $P(H \mid E_1)$ и увереността нараства рязко.`,
      },
    ],
    examples: [
      String.raw`Теглим **$2$** карти една след друга от тесте от **$52$** карти без връщане. Вероятността първата да е асо е **$\frac{4}{52}$**. След това остават **$51$** карти и **$3$** аса, тоест вероятността и втората да е асо е **$\frac{3}{51}$**. Общо: **$\frac{4}{52} \cdot \frac{3}{51} = \frac{1}{221}$**.`,
      String.raw`Болест засяга **$2\%$** от хората (**$20$** от **$1000$**). Тестът разпознава **$95\%$** от болните (**$19$** души), но дава грешка при **$5\%$** от **$980$**-те здрави (**$49$** фалшиви положителни). От общо $19 + 49 =$ **$68$** положителни теста реално болни са само **$\frac{19}{68} \approx 27.9\%$**.`,
    ],
    exercises: [
      {
        question: String.raw`Хвърляме правилен зар и ни казват, че се е паднало четно число. Каква е условната вероятност числото да е $6$?`,
        solution: String.raw`Условието „четно“ стеснява възможните изходи до **три** равновероятни числа: **$\{2, 4, 6\}$**. Само **едно** от тях е **$6$**, затова **$P(6 \mid \text{четно}) = \frac{1}{3}$**.`,
      },
      {
        question: String.raw`Две фабрики произвеждат $60\%$ и $40\%$ от телефоните. Първата има $2\%$ брак, а втората има $5\%$ брак. Какъв е общият дял на дефектните телефони и какъв е шансът случайно избран дефектен телефон да е от втората фабрика?`,
        solution: String.raw`Общият брак е $0.6 \cdot 0.02 + 0.4 \cdot 0.05 = 0.012 + 0.020 =$ **$0.032$** (**$3.2\%$**). От тези $0.032$ делът на втората фабрика е $0.020$, затова по теоремата на Бейс **$P(F_2 \mid \text{брак}) = \frac{0.020}{0.032} = \frac{5}{8} = 62.5\%$**.`,
      },
    ],
  },
  en: {
    title: 'Conditional Probability and Bayes’ Theorem',
    history: String.raw`The chance of rain today might start at **$20\%$**, yet dark storm clouds on the horizon raise the estimate to **$80\%$**. In practice we constantly update [[mathematics/combinatorics/probability/classical-probability|probabilities]] as new observations arrive. Consider a classic medical test example: if a **$95\%$**-accurate test comes back positive for a rare condition, most people assume there is a **$95\%$** chance they have it, yet the true probability is often under **$30\%$**. In **1763**, Thomas Bayes’s posthumous paper established the exact rule for updating probabilities given new evidence.`,
    notation: [
      {
        symbol: String.raw`P(A \mid B)`,
        meaning: String.raw`**Conditional probability**: the vertical bar reads "given that" and denotes the chance of $A$ once we already know that $B$ occurred.`,
      },
      {
        symbol: String.raw`P(A \cap B)`,
        meaning: String.raw`The symbol $\cap$ denotes **intersection ("and")**, the probability that both $A$ and $B$ occur **together**.`,
      },
      {
        symbol: String.raw`\bar{H}`,
        meaning: String.raw`**Complement event**: the bar on top means "hypothesis $H$ is not true" (for example, the patient is healthy rather than ill).`,
      },
      {
        symbol: String.raw`P(H)`,
        meaning: String.raw`**Prior probability** of hypothesis $H$, before observing the new clue or test result $E$.`,
      },
      {
        symbol: String.raw`P(H \mid E)`,
        meaning: String.raw`**Posterior (updated) probability** of hypothesis $H$ after observing evidence $E$.`,
      },
      {
        symbol: String.raw`P(E \mid H)`,
        meaning: String.raw`**Likelihood**: the probability of observing evidence $E$ when hypothesis $H$ is actually true (such as a test turning positive when the patient is ill).`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Logical **implication**: reads "therefore" or "implies".`,
      },
    ],
    axiomsAndDefinitions: String.raw`Once we learn that event $B$ has occurred, we restrict attention exclusively to outcomes inside $B$, making $B$ our updated sample space:`,
    axiomsList: [
      String.raw`**Definition of conditional probability**: knowing we are inside $B$, we ask what [[mathematics/arithmetic/rational/ratios-and-proportions|fraction]] of $B$ belongs to $A \cap B$. Thus **$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$** (for **$P(B) > 0$**).`,
      String.raw`**Multiplication rule**: for both $A$ and $B$ to occur, $B$ occurs with probability $P(B)$ and then $A$ occurs given $B$ with probability $P(A \mid B)$. Hence **$P(A \cap B) = P(A \mid B) \cdot P(B) = P(B \mid A) \cdot P(A)$**.`,
      String.raw`**Independent events**: two events are **independent** when knowing $B$ does not change the probability of $A$ (**$P(A \mid B) = P(A)$**). Then probabilities multiply directly: **$P(A \cap B) = P(A) \cdot P(B)$**.`,
      String.raw`**Law of total probability**: a positive result $E$ can arise in two mutually exclusive ways, when $H$ holds or when $\bar{H}$ holds. Thus **$P(E) = P(E \mid H)P(H) + P(E \mid \bar{H})P(\bar{H})$**.`,
    ],
    theorem: String.raw`**Bayes’ Theorem**: given a hypothesis $H$ and new evidence $E$ with $P(E) > 0$, the updated probability that $H$ holds equals the share of true hits out of all ways evidence $E$ can occur: **$P(H \mid E) = \frac{P(E \mid H) P(H)}{P(E \mid H) P(H) + P(E \mid \bar{H}) P(\bar{H})}$**.`,
    proof: [
      {
        step: String.raw`Write the conditional probability definition in both directions, once given evidence $E$, and once given hypothesis $H$.`,
        formula: String.raw`P(H \mid E) = \frac{P(H \cap E)}{P(E)}, \qquad P(E \mid H) = \frac{P(H \cap E)}{P(H)}`,
        reason: String.raw`The event "both $H$ and $E$ occur" is the same regardless of order ($H \cap E = E \cap H$), so both fractions share the same numerator.`,
      },
      {
        step: String.raw`Multiply the first equation by $P(E)$ and the second by $P(H)$ to express the overlap $P(H \cap E)$ in two ways.`,
        formula: String.raw`P(H \mid E) \cdot P(E) = P(H \cap E) = P(E \mid H) \cdot P(H)`,
        reason: String.raw`Since both products equal the same quantity $P(H \cap E)$, they must equal each other.`,
      },
      {
        step: String.raw`Divide both sides by $P(E) > 0$ to isolate the updated probability $P(H \mid E)$.`,
        formula: String.raw`P(H \mid E) = \frac{P(E \mid H) \cdot P(H)}{P(E)}`,
        reason: String.raw`The rarer hypothesis $H$ is initially ($P(H)$), the smaller the numerator stays even when test sensitivity $P(E \mid H)$ is high.`,
      },
      {
        step: String.raw`Expand the denominator $P(E)$ into the two mutually exclusive ways evidence $E$ can occur (when $H$ is true plus when $\bar{H}$ is true).`,
        formula: String.raw`P(E) = P(E \cap H) + P(E \cap \bar{H}) = P(E \mid H)P(H) + P(E \mid \bar{H})P(\bar{H})`,
        reason: String.raw`Substituting this sum into the denominator completes Bayes’ rule: true positives divided by all positives (true plus false).`,
      },
    ],
    keyProperties: [
      {
        title: 'Distinguishing P(A | B) from P(B | A)',
        formula: String.raw`P(H \mid E) = P(E \mid H) \cdot \frac{P(H)}{P(E)}`,
        text: String.raw`Having a fever given the flu is different from having the flu given a fever. Reversing the condition requires accounting for the base rate $P(H)$.`,
      },
      {
        title: 'Independence vs. mutual exclusivity',
        formula: String.raw`P(A \cap B) = P(A)P(B) \quad \text{vs.} \quad P(A \cap B) = 0`,
        text: String.raw`Events that cannot occur together (rolling **$2$** and rolling **$5$**) are strongly dependent: once $2$ appears, the chance of $5$ drops to **$0$**.`,
      },
      {
        title: 'Base-rate effect for rare conditions',
        formula: String.raw`P(H) \ll 1 \implies \text{false positives outnumber true hits}`,
        text: String.raw`Out of **$1000$** people where only **$10$** are ill (**$1\%$**) and **$990$** are healthy, a **$5\%$** error rate triggers about **$50$** false positives among the healthy, **five times** the real cases.`,
      },
      {
        title: 'Sequential updating with a second test',
        formula: String.raw`P(H \mid E_1, E_2) \propto P(E_2 \mid H) \cdot P(H \mid E_1)`,
        text: String.raw`Taking a second independent test makes the first updated probability your new prior $P(H \mid E_1)$, raising confidence sharply.`,
      },
    ],
    examples: [
      String.raw`Draw **$2$** cards from a **$52$**-card deck without replacement. The first is an ace with probability **$\frac{4}{52}$**. With **$51$** cards and **$3$** aces left, the second is an ace with probability **$\frac{3}{51}$**, giving **$\frac{4}{52} \cdot \frac{3}{51} = \frac{1}{221}$**.`,
      String.raw`A disease affects **$2\%$** of people (**$20$** in **$1000$**). A test detects **$95\%$** of ill patients (**$19$** true positives) but misfires on **$5\%$** of the **$980$** healthy people (**$49$** false positives). Out of $19 + 49 =$ **$68$** positive tests, only **$\frac{19}{68} \approx 27.9\%$** are truly ill.`,
    ],
    exercises: [
      {
        question: String.raw`Roll a fair die and learn that the outcome is an even number. What is the conditional probability that it is $6$?`,
        solution: String.raw`Learning "even" restricts the possibilities to **three** equally likely numbers: **$\{2, 4, 6\}$**. Only **one** is **$6$**, so **$P(6 \mid \text{even}) = \frac{1}{3}$**.`,
      },
      {
        question: String.raw`Two factories build $60\%$ and $40\%$ of phones, with $2\%$ and $5\%$ defect rates. Find the overall defect rate and the probability that a randomly chosen defective phone came from factory 2.`,
        solution: String.raw`Overall defect rate: $0.6(0.02) + 0.4(0.05) = 0.012 + 0.020 =$ **$0.032$** (**$3.2\%$**). Factory 2 accounts for $0.020$ of that $0.032$, so **$P(F_2 \mid \text{defect}) = \frac{0.020}{0.032} = \frac{5}{8} = 62.5\%$**.`,
      },
    ],
  },
  interactive: {
    type: 'bayes-lab',
    title: {
      bg: 'Бейсов калкулатор на тест (на 1000 души)',
      en: 'Bayesian test explorer (out of 1000 people)',
    },
    intro: {
      bg: String.raw`Промени дела на болните $P(D)$, точността при болни $P(+ \mid D)$ и фалшивите тревоги $P(+ \mid \bar{D})$, за да видиш на живо истинския шанс $P(D \mid +)$ сред $1000$ души.`,
      en: String.raw`Adjust prevalence $P(D)$, sensitivity $P(+ \mid D)$, and false-alarm rate $P(+ \mid \bar{D})$ to see the real updated probability $P(D \mid +)$ out of $1000$ people.`,
    },
  },
};
