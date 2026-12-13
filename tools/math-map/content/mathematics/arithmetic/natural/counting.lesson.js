// Lesson: Counting and One-to-One Matching (BG + EN, rigorous mathematics in clear literary prose)
export default {
  meta: {
    id: 'counting',
    order: 1,
    year: -20000,
    yearLabel: { bg: 'ок. 20 000 пр.н.е.', en: 'c. 20,000 BCE' },
    figure: { bg: 'Костта от Ишанго', en: 'Ishango Bone' },
    timelineNote: {
      bg: 'Още преди появата на цифрите хората са броели чрез резки върху кост, като всяка резка отговаря точно на един предмет.',
      en: 'Long before written digits existed, people counted with notches carved in bone, matching each notch to one object.',
    },
    historyImage: {
      wikiTitle: 'Ishango_bone',
      caption: {
        bg: 'Костта от Ишанго с резки за броене, ок. 20 000 пр.н.е.',
        en: 'The Ishango bone with carved tally notches, c. 20,000 BCE',
      },
    },
    prerequisites: [],
    next: [
      'mathematics/arithmetic/natural/addition-and-multiplication',
      'mathematics/arithmetic/natural/zero-and-place-value',
    ],
  },
  bg: {
    title: 'Броене и съответствие',
    history:
      'Математиката започва не с формули, а с нуждата да знаем „колко са“. Върху костта от Ишанго, открита в Централна Африка и датирана около **20 000 г. пр.н.е.**, са издълбани групи от резки. Още преди да има имена за големи числа, един пастир е можел да сложи по **едно камъче** за всяка овца и вечерта да провери дали всички са се върнали.',
    notation: [
      {
        symbol: String.raw`A,\ B`,
        meaning: String.raw`**Множество**: ясно определена сбирка от предмети или числа (например камъчетата в една торба). Самите предмети в него наричаме **елементи**.`,
      },
      {
        symbol: String.raw`|A|`,
        meaning: String.raw`**Брой на елементите** в множеството $A$. Например, ако $A$ съдържа пет камъчета, пишем $|A| = 5$.`,
      },
      {
        symbol: String.raw`a \in A`,
        meaning: String.raw`Чете се „$a$ **принадлежи на** $A$“ и означава, че елементът $a$ е част от множеството $A$.`,
      },
      {
        symbol: String.raw`f : A \to B`,
        meaning: String.raw`**Съответствие** (правило) $f$, което свързва всеки елемент от множеството $A$ с елемент от множеството $B$.`,
      },
      {
        symbol: String.raw`a \mapsto b`,
        meaning: String.raw`Конкретна **двойка**: елементът $a$ получава партньора $b$, тоест $f(a) = b$.`,
      },
      {
        symbol: String.raw`f^{-1}`,
        meaning: String.raw`**Обратното съответствие** на $f$, получено като обърнем посоката на всички стрелки от $B$ обратно към $A$.`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Чете се „**следователно**“: лявото твърдение води логично до дясното.`,
      },
      {
        symbol: String.raw`\iff`,
        meaning: String.raw`Чете се „**тогава и само тогава**“ и показва, че двете твърдения са напълно равносилни.`,
      },
      {
        symbol: String.raw`\exists`,
        meaning: String.raw`Чете се „**съществува поне един**“. Например $\exists a \in A$ означава, че в $A$ има поне един такъв елемент $a$.`,
      },
      {
        symbol: String.raw`\le,\ <,\ >`,
        meaning: String.raw`Знаци за **сравнение**: $\le$ означава „по-малко или равно“, $<$ означава „строго по-малко“, а $>$ означава „строго по-голямо“.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Множество** наричаме всяка ясно определена сбирка от обекти. Казваме, че две множества $A$ и $B$ имат **равен брой елементи** (пишем $|A| = |B|$), когато между тях може да се построи **съответствие едно към едно** $f : A \to B$, което свързва всеки елемент на $A$ с точно един елемент на $B$. Това означава точно **две условия**:`,
    axiomsList: [
      String.raw`**Без съвпадения**: два различни елемента от $A$ не могат да получат един и същ партньор в $B$ ($f(a_1) = f(a_2) \implies a_1 = a_2$).`,
      String.raw`**Без пропуски**: всеки елемент $b \in B$ си има партньор $a \in A$, за който $f(a) = b$.`,
    ],
    theorem: String.raw`Ако две множества имат равен брой елементи с трето множество, то те имат равен брой елементи и помежду си: ако $|A| = |B|$ и $|B| = |C|$, то $|A| = |C|$.`,
    proof: [
      {
        step: String.raw`Щом $|A| = |B|$ и $|B| = |C|$, имаме две съответствия едно към едно $f : A \to B$ и $g : B \to C$. Свързваме ги последователно в ново правило $h : A \to C$.`,
        formula: String.raw`h(a) = g(f(a)) \quad \text{за всяко } a \in A`,
        reason: String.raw`За всеки елемент $a \in A$ първо намираме неговия **единствен партньор** $f(a)$ в $B$, а после неговия единствен партньор в $C$. Така всеки елемент от $A$ получава точно един партньор в $C$.`,
      },
      {
        step: String.raw`Проверяваме, че $h$ е **без съвпадения**: допускаме, че $h(a_1) = h(a_2)$ за два елемента $a_1, a_2 \in A$.`,
        formula: String.raw`g(f(a_1)) = g(f(a_2)) \implies f(a_1) = f(a_2) \implies a_1 = a_2`,
        reason: String.raw`Първото следствие идва от това, че $g$ няма съвпадения, а второто от това, че $f$ няма съвпадения. Така два различни елемента от $A$ винаги стигат до два различни елемента в $C$.`,
      },
      {
        step: String.raw`Проверяваме, че $h$ е **без пропуски**: избираме произволен елемент $c \in C$.`,
        formula: String.raw`\exists b \in B : g(b) = c, \quad \exists a \in A : f(a) = b \implies h(a) = g(f(a)) = g(b) = c`,
        reason: String.raw`Тъй като $g$ няма пропуски, намираме партньора $b \in B$ на $c$. Тъй като $f$ също няма пропуски, намираме партньора $a \in A$ на $b$, и $h$ го изпраща право при $c$.`,
      },
      {
        step: String.raw`Правилото $h : A \to C$ изпълнява и двете условия, следователно е **съответствие едно към едно**.`,
        formula: String.raw`h : A \to C \text{ е съответствие едно към едно} \implies |A| = |C|`,
        reason: String.raw`Щом между $A$ и $C$ съществува съответствие едно към едно, двете множества имат **равен брой елементи**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сравнение със себе си и в обратна посока',
        formula: String.raw`|A| = |A|, \qquad |A| = |B| \implies |B| = |A|`,
        text: String.raw`Всяко множество има равен брой елементи със себе си, като свържем всеки елемент със самия него ($a \mapsto a$). Ако $f : A \to B$ свързва $A$ с $B$ едно към едно, обръщането на стрелките дава **обратното съответствие** $f^{-1} : B \to A$.`,
      },
      {
        title: 'Сравняване на големини',
        formula: String.raw`|A| \le |B| \iff \exists f : A \to B \text{ без съвпадения}`,
        text: String.raw`Когато всеки елемент на $A$ получава **различен партньор** в $B$, но в $B$ може да останат свободни елементи, записваме $|A| \le |B|$. Ако винаги остават свободни елементи в $B$, пишем строго $|A| < |B|$.`,
      },
      {
        title: 'Принцип на Дирихле (предмети и групи)',
        formula: String.raw`|A| > |B| \implies \text{поне два елемента от } A \text{ попадат при един и същ в } B`,
        text: String.raw`Ако разпределяме **повече обекти**, отколкото има **групи**, поне **два обекта** неизбежно попадат в една и съща група. Това следва пряко от невъзможността да ги сдвоим без съвпадения.`,
      },
      {
        title: 'Групиране и пътят към позиционния запис',
        formula: String.raw`n = q \cdot b + r, \qquad 0 \le r < b`,
        text: String.raw`Когато предметите станат много, ги обединяваме в равни групи по $b$ елемента (например по **$5$** или по **$10$**). Именно това групиране полага основата на десетичния позиционен запис.`,
      },
    ],
    examples: [
      String.raw`Ако в зала има точно по **един човек** на всеки стол и няма нито празен стол, нито правостоящ човек, връзката „човек $\mapsto$ стол“ е **съответствие едно към едно**, следователно броят им е равен.`,
      String.raw`**Пет резки** върху кост, **пет пръста** на ръката и **пет камъчета** могат да се сдвоят едно към едно помежду си и затова описват едно и също число **$5$**.`,
    ],
    exercises: [
      {
        question: String.raw`На масата има чаши и чинийки. Всяка чаша стои върху точно **една** чинийка, но остават **$2$** празни чинийки. Кои са повече и с колко?`,
        solution: String.raw`Чинийките са с **$2$ повече** от чашите, защото след пълното сдвояване остават **$2$** чинийки без партньор.`,
      },
      {
        question: String.raw`Как можеш да провериш дали две купища камъчета $A$ и $B$ имат равен брой ($|A| = |B|$), без да ги броиш?`,
        solution: String.raw`Махай едновременно по **едно камъче** от $A$ и от $B$, като образуваш двойки. Ако двете купища свършат едновременно, си построил **съответствие едно към едно** и $|A| = |B|$.`,
      },
    ],
  },
  en: {
    title: 'Counting and Matching',
    history:
      'Mathematics began not with formulas, but with the everyday need to know how many. On the Ishango bone, found in Central Africa and dated to around **20,000 BCE**, people carved grouped tally marks. Long before words for large numbers existed, a shepherd could drop **one pebble** for each sheep leaving the pen and match them back at dusk.',
    notation: [
      {
        symbol: String.raw`A,\ B`,
        meaning: String.raw`**Set**: a clearly defined collection of objects or numbers (such as the pebbles in a bag). The items inside are called **elements**.`,
      },
      {
        symbol: String.raw`|A|`,
        meaning: String.raw`**Size (count)** of set $A$. For example, if $A$ holds five pebbles, we write $|A| = 5$.`,
      },
      {
        symbol: String.raw`a \in A`,
        meaning: String.raw`Read as "$a$ **belongs to** $A$", meaning the item $a$ is a member of set $A$.`,
      },
      {
        symbol: String.raw`f : A \to B`,
        meaning: String.raw`A **matching rule** $f$ that pairs each element from set $A$ with an element in set $B$.`,
      },
      {
        symbol: String.raw`a \mapsto b`,
        meaning: String.raw`An individual **pairing**: element $a$ is sent to its partner $b$, meaning $f(a) = b$.`,
      },
      {
        symbol: String.raw`f^{-1}`,
        meaning: String.raw`The **reverse matching** of $f$, formed by flipping every arrow from $B$ back to $A$.`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Read as "**therefore**" (the left statement leads logically to the right).`,
      },
      {
        symbol: String.raw`\iff`,
        meaning: String.raw`Read as "**if and only if**", meaning both statements are completely equivalent.`,
      },
      {
        symbol: String.raw`\exists`,
        meaning: String.raw`Read as "**there exists at least one**". For example, $\exists a \in A$ means at least one such element $a$ can be found in $A$.`,
      },
      {
        symbol: String.raw`\le,\ <,\ >`,
        meaning: String.raw`**Comparison signs**: $\le$ means "less than or equal to", $<$ means "strictly less than", and $>$ means "strictly greater than".`,
      },
    ],
    axiomsAndDefinitions: String.raw`A **set** is any well-defined collection of objects. Two sets $A$ and $B$ have the **same number of elements** (written $|A| = |B|$) when there is a **one-to-one matching** $f : A \to B$ pairing each element of $A$ with exactly one element of $B$. This requires **two exact conditions**:`,
    axiomsList: [
      String.raw`**No collisions**: distinct elements in $A$ never share the same partner in $B$ ($f(a_1) = f(a_2) \implies a_1 = a_2$).`,
      String.raw`**No leftovers**: every element $b \in B$ has a partner $a \in A$ such that $f(a) = b$.`,
    ],
    theorem: String.raw`If two sets each match a third set in size, then they match each other in size: if $|A| = |B|$ and $|B| = |C|$, then $|A| = |C|$.`,
    proof: [
      {
        step: String.raw`Since $|A| = |B|$ and $|B| = |C|$, there are one-to-one matchings $f : A \to B$ and $g : B \to C$. Combine them step by step into a rule $h : A \to C$.`,
        formula: String.raw`h(a) = g(f(a)) \quad \text{for every } a \in A`,
        reason: String.raw`For each element $a \in A$, we follow $f$ to its **unique partner** $f(a) \in B$ and then follow $g$ to its unique partner in $C$. Every element of $A$ receives one exact partner in $C$.`,
      },
      {
        step: String.raw`Check that $h$ has **no collisions**: suppose $h(a_1) = h(a_2)$ for two elements $a_1, a_2 \in A$.`,
        formula: String.raw`g(f(a_1)) = g(f(a_2)) \implies f(a_1) = f(a_2) \implies a_1 = a_2`,
        reason: String.raw`The first step holds because $g$ has no collisions, and the second holds because $f$ has no collisions. Thus distinct elements in $A$ always reach distinct elements in $C$.`,
      },
      {
        step: String.raw`Check that $h$ leaves **no element uncovered**: pick any element $c \in C$.`,
        formula: String.raw`\exists b \in B : g(b) = c, \quad \exists a \in A : f(a) = b \implies h(a) = g(f(a)) = g(b) = c`,
        reason: String.raw`Because $g$ covers all of $C$, we find a partner $b \in B$ for $c$. Because $f$ covers all of $B$, we find a partner $a \in A$ for $b$, and $h$ sends $a$ straight to $c$.`,
      },
      {
        step: String.raw`The rule $h : A \to C$ satisfies both conditions, so it is a **one-to-one matching**.`,
        formula: String.raw`h : A \to C \text{ is a one-to-one matching} \implies |A| = |C|`,
        reason: String.raw`Exhibiting a one-to-one matching between $A$ and $C$ proves that both sets have the **same number of elements**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Matching with itself and in reverse',
        formula: String.raw`|A| = |A|, \qquad |A| = |B| \implies |B| = |A|`,
        text: String.raw`Every set matches itself by pairing each element with itself ($a \mapsto a$). If $f : A \to B$ is a one-to-one matching, reversing every arrow gives the **reverse matching** $f^{-1} : B \to A$.`,
      },
      {
        title: 'Comparing sizes',
        formula: String.raw`|A| \le |B| \iff \exists f : A \to B \text{ with no collisions}`,
        text: String.raw`When every element of $A$ receives a **distinct partner** in $B$ while $B$ may have leftover elements, we write $|A| \le |B|$. If $B$ always has leftovers, the inequality is strict: $|A| < |B|$.`,
      },
      {
        title: 'Pigeonhole principle (objects and groups)',
        formula: String.raw`|A| > |B| \implies \text{at least two items in } A \text{ share a slot in } B`,
        text: String.raw`If **more objects** are distributed into **fewer groups**, at least **two objects** must land in the same group. This follows directly from the impossibility of pairing a larger finite set into a smaller one without collisions.`,
      },
      {
        title: 'Bundling and the path to place value',
        formula: String.raw`n = q \cdot b + r, \qquad 0 \le r < b`,
        text: String.raw`When counts grow large, we group items into equal bundles of size $b$ (such as **$5$** or **$10$**). This grouping idea lays the direct foundation for base-**$10$** positional notation.`,
      },
    ],
    examples: [
      String.raw`If every person in a room sits on **one chair**, with no empty chairs and nobody standing, the rule "person $\mapsto$ chair" is a **one-to-one matching**, so the counts are equal.`,
      String.raw`**Five notches** on a bone, **five fingers** on a hand, and **five pebbles** can be paired one-to-one with each other and therefore share the same number **$5$**.`,
    ],
    exercises: [
      {
        question: String.raw`Each cup on a table sits on its own saucer, and **$2$** saucers are left empty. Which group is larger and by how many?`,
        solution: String.raw`There are **$2$ more** saucers than cups, because after pairing every cup with a saucer, **$2$** saucers remain unpaired.`,
      },
      {
        question: String.raw`How can you verify whether two piles of pebbles $A$ and $B$ have equal counts ($|A| = |B|$) without counting them?`,
        solution: String.raw`Remove **one pebble** from $A$ and **one** from $B$ together in pairs. If both piles empty at the same time, you have built a **one-to-one matching** and $|A| = |B|$.`,
      },
    ],
  },
  interactive: {
    type: 'tally-matcher',
    title: {
      bg: 'Съответствие между предмети и резки за броене',
      en: 'Matching objects with tally notches',
    },
    intro: {
      bg: String.raw`Добавяй или премахвай камъчета и проследи как за всяко от тях се появява точно по една резка. Резките се групират по $5$, за да може броят да се разчита веднага.`,
      en: String.raw`Add or remove pebbles and observe how one exact tally notch appears for each object. Notches are grouped in bundles of $5$ so the total can be read immediately.`,
    },
  },
};
