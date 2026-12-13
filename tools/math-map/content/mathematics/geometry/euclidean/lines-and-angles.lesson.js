// Lesson: Points, Lines, Angles, and Parallels (BG + EN, rigorous Euclidean geometry in clear literary prose)
export default {
  meta: {
    id: 'lines-and-angles',
    order: 1,
    year: -600,
    yearLabel: { bg: 'ок. 600 пр.н.е.', en: 'c. 600 BCE' },
    figure: { bg: 'Талес от Милет', en: 'Thales of Miletus' },
    timelineNote: {
      bg: 'Талес от Милет превръща измерването на земи и сенки в дедуктивна геометрия, в която всяко твърдение се доказва.',
      en: 'Thales of Miletus turned practical land measurement into deductive geometry where every claim is proved.',
    },
    historyImage: {
      wikiTitle: 'Thales_of_Miletus',
      caption: {
        bg: 'Талес от Милет, един от основоположниците на доказателствената геометрия',
        en: 'Thales of Miletus, one of the founders of deductive geometry',
      },
    },
    prerequisites: ['mathematics/arithmetic/natural/addition-and-multiplication'],
    next: ['mathematics/geometry/euclidean/pythagorean-theorem'],
  },
  bg: {
    title: 'Точка, права, ъгъл и успоредност',
    history:
      'Още в Древен Египет хората измервали границите на нивите след разливите на Нил, но около **$600$ г. пр.н.е.** **Талес от Милет** направил решаващата крачка: вместо само да проверява геометрични правила с линийка, той започнал да ги **доказва** със строги разсъждения. По-късно **Евклид** подрежда тези идеи в пет аксиоми, които изграждат цялата равнинна геометрия.',
    notation: [
      {
        symbol: String.raw`^\circ`,
        meaning: String.raw`Знак за **градус**, единица за измерване на ъгли. Пълното завъртане около една точка е **$360^\circ$**, изправеният ъгъл е **$180^\circ$**, а правият ъгъл е **$90^\circ$**.`,
      },
      {
        symbol: String.raw`\alpha,\ \beta,\ \gamma,\ \delta`,
        meaning: String.raw`Малки гръцки букви (алфа, бета, гама, делта), с които традиционно означаваме големините на **ъглите**.`,
      },
      {
        symbol: String.raw`\angle C`,
        meaning: String.raw`Чете се „**ъгъл при върха $C$**“, вътрешният ъгъл на триъгълника при точката $C$.`,
      },
      {
        symbol: String.raw`p \parallel q`,
        meaning: String.raw`Двете вертикални черти се четат „**е успоредна на**“: правите $p$ и $q$ лежат в една равнина и никога не се пресичат.`,
      },
      {
        symbol: String.raw`C \in p`,
        meaning: String.raw`Чете се „точката $C$ **лежи на** правата $p$“ (принадлежи на правата $p$).`,
      },
      {
        symbol: String.raw`\alpha',\ \beta'`,
        meaning: String.raw`Апострофът (прим) отличава нов ъгъл, свързан с $\alpha$ или $\beta$, без да въвеждаме съвсем различна буква.`,
      },
      {
        symbol: String.raw`S_n`,
        meaning: String.raw`Буквата $S$ с индекс $n$ означава **сбора от вътрешните ъгли** на многоъгълник с **$n$** страни.`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Чете се „**следователно**“ и показва, че от лявото равенство логически следва дясното.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Опирайки се на [[mathematics/arithmetic/natural/addition-and-multiplication|събирането и умножението]], равнинната геометрия започва с няколко основни понятия и правила, от които следват всички свойства на фигурите:`,
    axiomsList: [
      String.raw`**Права и отсечка**: през всеки две различни точки $A$ и $B$ минава **точно една** права линия. Частта от правата между $A$ и $B$ се нарича **отсечка $AB$**.`,
      String.raw`**Ъгли**: два лъча с общо начало образуват ъгъл. **Прав ъгъл** е равен на **$90^\circ$**, **остър** е по-малък от **$90^\circ$**, **тъп** е между **$90^\circ$** и **$180^\circ$**, а **изправен ъгъл** (права линия) е точно **$180^\circ$**.`,
      String.raw`**Съседни и връхни ъгли**: два ъгъла с общо рамо, чиито други две рамене образуват права линия, се наричат **съседни** и сборът им е **$180^\circ$**. Срещуположните ъгли при пресичане на две прави се наричат **връхни** и са **равни**.`,
      String.raw`**Успоредни прави и кръстни ъгли**: две прави в равнината са **успоредни** ($p \parallel q$), когато нямат обща точка, през точка извън дадена права минава **точно една** успоредна на нея права. Когато трета права пресече $p$ и $q$, двата ъгъла между тях от двете противоположни страни на пресичащата права се наричат **кръстни ъгли** и са **равни помежду си**.`,
    ],
    theorem: String.raw`Сборът от трите вътрешни ъгъла $\alpha$, $\beta$ и $\gamma$ на всеки триъгълник е точно **$180^\circ$**.`,
    proof: [
      {
        step: String.raw`Разглеждаме произволен триъгълник $ABC$ с вътрешни ъгли $\alpha$ при $A$, $\beta$ при $B$ и $\gamma$ при $C$.`,
        formula: String.raw`\angle A = \alpha, \qquad \angle B = \beta, \qquad \angle C = \gamma`,
        reason: String.raw`Искаме да съберем трите ъгъла около един общ връх, за да ги сравним направо с **изправения ъгъл от $180^\circ$**.`,
      },
      {
        step: String.raw`През върха $C$ прекарваме единствената права $p$, **успоредна** на срещуположната страна $AB$.`,
        formula: String.raw`C \in p \quad \text{и} \quad p \parallel AB`,
        reason: String.raw`Правилото за успоредните прави гарантира, че през точката $C$ съществува **точно една** такава права $p$.`,
      },
      {
        step: String.raw`Използваме страната $AC$ като пресичаща права за успоредните $p$ и $AB$, а след това правим същото със страната $BC$.`,
        formula: String.raw`\alpha' = \alpha, \qquad \beta' = \beta`,
        reason: String.raw`Ъгълът $\alpha'$ между правата $p$ и отсечката $AC$ и ъгълът $\alpha$ са **кръстни ъгли** при успоредни прави, следователно са равни. По същата причина **кръстният ъгъл** $\beta'$ между $p$ и $BC$ е равен на $\beta$.`,
      },
      {
        step: String.raw`Трите съседни един до друг ъгли $\alpha'$, $\gamma$ и $\beta'$ при върха $C$ лежат от едната страна на правата $p$.`,
        formula: String.raw`\alpha' + \gamma + \beta' = 180^\circ \implies \alpha + \beta + \gamma = 180^\circ`,
        reason: String.raw`Заедно те образуват точно **изправения ъгъл** по правата $p$, чиято мярка е **$180^\circ$**. Заместването на $\alpha' = \alpha$ и $\beta' = \beta$ завършва доказателството.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сбор на съседни ъгли и равенство на връхни ъгли',
        formula: String.raw`\alpha + \beta = 180^\circ, \qquad \alpha = \alpha'`,
        text: String.raw`Когато две прави се пресекат, всеки два **съседни ъгъла** дават заедно **$180^\circ$**. Затова срещуположните (**връхни**) ъгли винаги са **равни** помежду си.`,
      },
      {
        title: 'Външен ъгъл на триъгълник',
        formula: String.raw`\delta = \alpha + \beta`,
        text: String.raw`**Външният ъгъл** $\delta$ при върха $C$ (между едната страна и продължението на съседната) допълва $\gamma$ до **$180^\circ$**. Тъй като $\alpha + \beta$ също допълва $\gamma$ до **$180^\circ$**, външният ъгъл е равен на **сбора на двата несъседни вътрешни ъгъла**.`,
      },
      {
        title: 'Остри ъгли в правоъгълен триъгълник',
        formula: String.raw`\gamma = 90^\circ \implies \alpha + \beta = 90^\circ`,
        text: String.raw`Когато един ъгъл на триъгълника е **прав ($90^\circ$)**, другите два ъгъла винаги са остри и сборът им е точно **$90^\circ$**.`,
      },
      {
        title: 'Сбор от ъглите на многоъгълник',
        formula: String.raw`S_n = (n - 2) \cdot 180^\circ`,
        text: String.raw`Всеки изпъкнал **$n$-ъгълник** може да се разреже с отсечки от един връх на **$n - 2$ триъгълника**. Така четириъгълникът има сбор **$360^\circ$**, а петоъгълникът, **$540^\circ$**.`,
      },
    ],
    examples: [
      String.raw`Ако два от ъглите на триъгълник са **$55^\circ$** и **$75^\circ$**, третият ъгъл е точно $180^\circ - (55^\circ + 75^\circ) =$ **$50^\circ$**.`,
      String.raw`В **равностранен триъгълник** трите ъгъла са равни, затова всеки от тях е $180^\circ : 3 =$ **$60^\circ$**.`,
    ],
    exercises: [
      {
        question: String.raw`В един правоъгълен триъгълник единият остър ъгъл е **$34^\circ$**. Колко градуса е другият остър ъгъл?`,
        solution: String.raw`Сборът на двата остри ъгъла в правоъгълен триъгълник е **$90^\circ$**, следователно другият остър ъгъл е $90^\circ - 34^\circ =$ **$56^\circ$**.`,
      },
      {
        question: String.raw`Колко градуса е сборът от вътрешните ъгли на всеки шестоъгълник (**$n = 6$**)?`,
        solution: String.raw`Разделяме шестоъгълника на $6 - 2 =$ **$4$** триъгълника. Сборът от ъглите му е $4 \cdot 180^\circ =$ **$720^\circ$**.`,
      },
    ],
  },
  en: {
    title: 'Points, Lines, Angles, and Parallels',
    history:
      'Ancient surveyors measured land boundaries long before Greece, yet around **600 BCE** **Thales of Miletus** took the decisive leap: instead of merely testing geometric rules with strings and rulers, he began **proving** them by pure reasoning. Later, **Euclid** organized these foundations into five axioms that build all of plane geometry.',
    notation: [
      {
        symbol: String.raw`^\circ`,
        meaning: String.raw`Symbol for **degrees**, a unit for measuring angles. A full turn is **$360^\circ$**, a straight angle is **$180^\circ$**, and a right angle is **$90^\circ$**.`,
      },
      {
        symbol: String.raw`\alpha,\ \beta,\ \gamma,\ \delta`,
        meaning: String.raw`Lowercase Greek letters (alpha, beta, gamma, delta), traditionally used to name **angle measures**.`,
      },
      {
        symbol: String.raw`\angle C`,
        meaning: String.raw`Read as "**angle at vertex $C$**", the interior angle of the triangle at corner $C$.`,
      },
      {
        symbol: String.raw`p \parallel q`,
        meaning: String.raw`The double vertical bars read "**is parallel to**": lines $p$ and $q$ lie in the same plane and never intersect.`,
      },
      {
        symbol: String.raw`C \in p`,
        meaning: String.raw`Read as "point $C$ **lies on** line $p$" (belongs to line $p$).`,
      },
      {
        symbol: String.raw`\alpha',\ \beta'`,
        meaning: String.raw`The prime mark distinguishes a companion angle linked to $\alpha$ or $\beta$ without picking an unrelated letter.`,
      },
      {
        symbol: String.raw`S_n`,
        meaning: String.raw`The letter $S$ with subscript $n$ denotes the **sum of all interior angles** of an **$n$**-sided polygon.`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Read as "**therefore**", showing that the right equation follows logically from the left one.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Building on [[mathematics/arithmetic/natural/addition-and-multiplication|addition and multiplication]], plane geometry rests on a few basic objects and rules from which every property of shapes follows:`,
    axiomsList: [
      String.raw`**Lines and segments**: through any two distinct points $A$ and $B$ passes **exactly one** straight line, the portion between $A$ and $B$ is called **segment $AB$**.`,
      String.raw`**Angles**: two rays sharing a starting point form an angle. A **right angle** measures **$90^\circ$**, an **acute angle** is less than **$90^\circ$**, an **obtuse angle** lies between **$90^\circ$** and **$180^\circ$**, and a **straight angle** measures **$180^\circ$**.`,
      String.raw`**Supplementary and vertical angles**: two angles sharing one ray whose outer rays form a straight line are **supplementary** and sum to **$180^\circ$**. Opposite angles formed by two crossing lines are **vertical angles** and are **equal**.`,
      String.raw`**Parallel lines and alternate interior angles**: two lines in a plane are **parallel** ($p \parallel q$) when they never meet, through any point outside a line passes **exactly one** parallel line. When a third line crosses $p$ and $q$, the angles tucked between them on opposite sides of the crossing line are **alternate interior angles** and are **equal**.`,
    ],
    theorem: String.raw`The three interior angles $\alpha$, $\beta$, and $\gamma$ of every triangle always add up to exactly **$180^\circ$**.`,
    proof: [
      {
        step: String.raw`Consider any triangle $ABC$ with interior angles $\alpha$ at $A$, $\beta$ at $B$, and $\gamma$ at $C$.`,
        formula: String.raw`\angle A = \alpha, \qquad \angle B = \beta, \qquad \angle C = \gamma`,
        reason: String.raw`Our goal is to gather all three angles around a single vertex so we can compare their sum directly with a **straight angle of $180^\circ$**.`,
      },
      {
        step: String.raw`Draw the unique line $p$ through vertex $C$ **parallel** to the opposite side $AB$.`,
        formula: String.raw`C \in p \quad \text{and} \quad p \parallel AB`,
        reason: String.raw`The parallel axiom guarantees that **exactly one** such line $p$ exists through $C$.`,
      },
      {
        step: String.raw`Treat side $AC$ as a crossing line for the parallels $p$ and $AB$, and then do the same with side $BC$.`,
        formula: String.raw`\alpha' = \alpha, \qquad \beta' = \beta`,
        reason: String.raw`Angle $\alpha'$ between line $p$ and segment $AC$ is an **alternate interior angle** to $\alpha$, so $\alpha' = \alpha$. Likewise, $\beta'$ between $p$ and $BC$ equals $\beta$.`,
      },
      {
        step: String.raw`The three side-by-side angles $\alpha'$, $\gamma$, and $\beta'$ at vertex $C$ lie along one side of the straight line $p$.`,
        formula: String.raw`\alpha' + \gamma + \beta' = 180^\circ \implies \alpha + \beta + \gamma = 180^\circ`,
        reason: String.raw`Together they form a full **straight angle** of **$180^\circ$** along line $p$. Replacing $\alpha'$ with $\alpha$ and $\beta'$ with $\beta$ completes the proof.`,
      },
    ],
    keyProperties: [
      {
        title: 'Supplementary and vertical angles',
        formula: String.raw`\alpha + \beta = 180^\circ, \qquad \alpha = \alpha'`,
        text: String.raw`When two straight lines cross, any two **adjacent angles** sum to **$180^\circ$**. Consequently, the opposite (**vertical**) angles are always **equal**.`,
      },
      {
        title: 'Exterior angle of a triangle',
        formula: String.raw`\delta = \alpha + \beta`,
        text: String.raw`The **exterior angle** $\delta$ at vertex $C$ (formed by one side and the extension of the next) completes $\gamma$ to **$180^\circ$**. Since $\alpha + \beta$ also completes $\gamma$ to **$180^\circ$**, the exterior angle equals the **sum of the two far interior angles**.`,
      },
      {
        title: 'Acute angles in a right triangle',
        formula: String.raw`\gamma = 90^\circ \implies \alpha + \beta = 90^\circ`,
        text: String.raw`Whenever one angle of a triangle is a **right angle ($90^\circ$)**, the other two angles are acute and add up to **$90^\circ$**.`,
      },
      {
        title: 'Angle sum of a polygon',
        formula: String.raw`S_n = (n - 2) \cdot 180^\circ`,
        text: String.raw`Any convex **$n$-sided polygon** splits from one vertex into **$n - 2$ triangles**. Thus a quadrilateral has angle sum **$360^\circ$** and a pentagon has **$540^\circ$**.`,
      },
    ],
    examples: [
      String.raw`If two angles of a triangle measure **$55^\circ$** and **$75^\circ$**, the third angle is $180^\circ - (55^\circ + 75^\circ) =$ **$50^\circ$**.`,
      String.raw`In an **equilateral triangle** all three angles are equal, so each measures $180^\circ : 3 =$ **$60^\circ$**.`,
    ],
    exercises: [
      {
        question: String.raw`In a right triangle, one acute angle is **$34^\circ$**. What is the measure of the other acute angle?`,
        solution: String.raw`The two acute angles in a right triangle sum to **$90^\circ$**, so the second acute angle is $90^\circ - 34^\circ =$ **$56^\circ$**.`,
      },
      {
        question: String.raw`What is the sum of the interior angles of a hexagon (**$n = 6$**)?`,
        solution: String.raw`A hexagon splits into $6 - 2 =$ **$4$** triangles, so its interior angles add up to $4 \cdot 180^\circ =$ **$720^\circ$**.`,
      },
    ],
  },
  interactive: {
    type: 'triangle-angles',
    title: {
      bg: 'Сбор на ъглите в триъгълник с помощната успоредна права',
      en: 'Triangle angle sum with the parallel helper line',
    },
    intro: {
      bg: String.raw`Променяй ъглите $\alpha$ и $\beta$ или избери вид триъгълник и проследи как трите ъгъла при горната права $p \parallel AB$ винаги образуват точно $180^\circ$.`,
      en: String.raw`Adjust angles $\alpha$ and $\beta$ or pick a triangle preset and watch how the three angles along the top line $p \parallel AB$ always sum to $180^\circ$.`,
    },
  },
};
