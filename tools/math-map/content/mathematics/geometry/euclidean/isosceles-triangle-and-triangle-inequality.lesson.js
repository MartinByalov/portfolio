// Lesson: Isosceles Triangle, Exterior Angle & Triangle Inequality (BG + EN)
export default {
  meta: {
    id: 'isosceles-triangle-and-triangle-inequality',
    order: 1.6,
    year: -296,
    yearLabel: { bg: 'ок. 296 г. пр.н.е.', en: 'c. 296 BCE' },
    figure: { bg: 'Евклид Александрийски', en: 'Euclid of Alexandria' },
    timelineNote: {
      bg: 'В Книга I на „Елементи“ Евклид доказва теоремата за равнобедрения триъгълник (Pons Asinorum) и неравенството на триъгълника a + b > c.',
      en: 'In Book I of the Elements, Euclid proves the isosceles triangle theorem (Pons Asinorum) and the triangle inequality a + b > c.',
    },
    historyImage: {
      wikiTitle: 'Euclid',
      caption: {
        bg: 'Евклид Александрийски (ок. 300 г. пр.н.е.), автор на „Елементи“.',
        en: 'Euclid of Alexandria (c. 300 BCE), author of the Elements.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/lines-and-angles',
      'mathematics/geometry/euclidean/congruent-triangles',
    ],
    next: [
      'mathematics/geometry/euclidean/compass-and-straightedge-constructions',
      'mathematics/geometry/euclidean/pythagorean-theorem',
    ],
  },
  bg: {
    title: 'Равнобедрен триъгълник, външен ъгъл и неравенство на триъгълника',
    history: String.raw`В **Книга I** на знаменитите си *„Елементи“* (**ок. $296$ г. пр.н.е.**) **Евклид** поставя двете основополагащи теореми за строежа на всеки триъгълник. **Предложение $5$** доказва, че в равнобедрения триъгълник ъглите при основата са равни, и векове наред в средновековните университети е наричано *Pons Asinorum* („Мостът на магаретата“), защото разделя учениците, които наистина разбират доказателствата, от тези, които просто зазубрят. Веднага след него идва **Предложение $20$**: **неравенството на триъгълника $a + b > c$**, което формализира простия геометричен факт, че правата отсечка е най-късият път между две точки. Тази тема е прекият мост от [[mathematics/geometry/euclidean/congruent-triangles|еднаквите триъгълници]] към [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] и [[mathematics/geometry/euclidean/compass-and-straightedge-constructions|построенията с линийка и пергел]].`,
    notation: [
      {
        symbol: String.raw`AC = BC \iff \angle A = \angle B`,
        meaning: String.raw`**Равнобедрен триъгълник**: равните бедра $AC$ и $BC$ лежат срещу равните ъгли при основата $AB$.`,
      },
      {
        symbol: String.raw`h_c \equiv m_c \equiv l_c`,
        meaning: String.raw`**Съвпадане на забележителните отсечки**: височината, медианата и ъглополовящата към основата $AB$ са една и съща отсечка $CD$.`,
      },
      {
        symbol: String.raw`\angle_{\text{външ}} = \alpha + \beta`,
        meaning: String.raw`**Теорема за външния ъгъл**: всеки външен ъгъл на триъгълника е равен на сбора от двата несъседни на него вътрешни ъгъла.`,
      },
      {
        symbol: String.raw`|a - b| < c < a + b`,
        meaning: String.raw`**Неравенство на триъгълника**: всяка страна е по-малка от сбора и по-голяма от разликата на другите две страни.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четирите базови правила, които свързват равенствата и неравенствата между страни и ъгли в един триъгълник:`,
    axiomsList: [
      String.raw`**Равнобедрен триъгълник**: триъгълник с две равни страни (**бедра**) $AC = BC$ и трета страна (**основа**) $AB$. Ъглите $\angle A$ и $\angle B$ при основата са винаги **остри и равни**.`,
      String.raw`**Равностранен триъгълник**: частен случай с три равни страни $a = b = c$, при който всички три вътрешни ъгъла са по **$60^\circ$**, а всяка височина е и медиана, и ъглополовяща.`,
      String.raw`**Съответствие между страни и ъгли**: в произволен триъгълник **срещу по-голяма страна лежи по-голям ъгъл**, и обратното: срещу по-голям ъгъл лежи по-голяма страна ($a > b \iff \alpha > \beta$).`,
      String.raw`**Критерий за съществуване**: три положителни отсечки $a, b, c$ образуват неизроден триъгълник точно когато сборът на **двете по-къси** страни е строго по-голям от **най-дългата**.`,
    ],
    theorem: String.raw`**Теорема за неравенството на триъгълника (Евклид I.20)**: във всеки триъгълник $ABC$ сборът от дължините на произволни две страни е строго по-голям от дължината на третата страна: $AC + BC > AB$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Продължение на страната $AC$)**: върху продължението на страната $AC$ откъм върха $C$ нанасяме точка $D$ така, че $CD = CB$, и свързваме $D$ с $B$.`,
        formula: String.raw`CD = CB \implies AD = AC + CD = AC + CB`,
        reason: String.raw`Така събираме геометрично двете страни $AC$ и $CB$ в една обща отсечка $AD$, която да сравним директно с $AB$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Равнобедрен триъгълник $\triangle BCD$)**: по построение $CB = CD$, затова $\triangle BCD$ е равнобедрен с основа $BD$.`,
        formula: String.raw`CB = CD \implies \angle CBD = \angle CDB`,
        reason: String.raw`По теоремата за равнобедрения триъгълник (Pons Asinorum) ъглите срещу равните бедра са равни.`,
      },
      {
        step: String.raw`**Стъпка 3 (Сравняване на ъглите в $\triangle ABD$)**: лъчът $BC$ лежи вътре в $\angle ABD$, следователно целият ъгъл $\angle ABD$ е строго по-голям от частта си $\angle CBD$.`,
        formula: String.raw`\angle ABD = \angle ABC + \angle CBD > \angle CBD = \angle ADB`,
        reason: String.raw`В $\triangle ABD$ ъгълът при $B$ е строго по-голям от ъгъла при $D$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Срещу по-голям ъгъл лежи по-голяма страна)**: прилагаме теоремата за неравенствата между страни и ъгли в $\triangle ABD$.`,
        formula: String.raw`\angle ABD > \angle ADB \implies AD > AB \implies AC + BC > AB`,
        reason: String.raw`Тъй като $AD = AC + BC$, неравенството на триъгълника е доказано за всяка двойка страни.`,
      },
    ],
    keyProperties: [
      {
        title: 'Всичко в едно при равнобедрения триъгълник',
        formula: String.raw`AC = BC \implies CD \perp AB,\, AD = DB,\, \angle ACD = \angle BCD`,
        text: String.raw`Ако в триъгълник **които и да са две** от отсечките височина, медиана и ъглополовяща от един връх съвпадат, триъгълникът е равнобедрен.`,
      },
      {
        title: 'Външен ъгъл на триъгълник',
        formula: String.raw`\gamma_{\text{външ}} = 180^\circ - \gamma = \alpha + \beta > \alpha,\, \beta`,
        text: String.raw`Всеки външен ъгъл е строго по-голям от всеки от двата несъседни на него вътрешни ъгъла.`,
      },
      {
        title: 'Интервал за третата страна',
        formula: String.raw`|a - b| < c < a + b`,
        text: String.raw`При известни две страни $a$ и $b$, третата страна $c$ може да приема всяка стойност строго между разликата и сбора им.`,
      },
      {
        title: 'Равнобедрен триъгълник с ъгъл 60°',
        formula: String.raw`AC = BC \text{ и } (\angle C = 60^\circ \text{ или } \angle A = 60^\circ) \implies \triangle ABC \text{ е равностранен}`,
        text: String.raw`Един-единствен ъгъл от $60^\circ$ превръща всеки равнобедрен триъгълник в равностранен.`,
      },
    ],
    examples: [
      String.raw`**Ъгли в равнобедрен триъгълник**: ако ъгълът при върха на равнобедрен триъгълник е $\gamma = 44^\circ$, то равните ъгли при основата са $\alpha = \beta = \frac{180^\circ - 44^\circ}{2} = \mathbf{68^\circ}$. Обратно, ако ъгъл при основата е $68^\circ$, външният ъгъл при върха е $68^\circ + 68^\circ = \mathbf{136^\circ}$.`,
      String.raw`**Проверка за съществуване и цели стойности**: могат ли отсечки с дължини $5\text{ cm}$, $8\text{ cm}$ и $12\text{ cm}$ да образуват триъгълник? Проверяваме двете по-къси: $5 + 8 = 13 > 12$, следователно **да**. Ако имаме само $a = 5$ и $b = 8$, третата страна $c$ удовлетворява $|8 - 5| < c < 8 + 5$, т.е. **$3 < c < 13$** (цели стойности: от $4$ до $12$).`,
    ],
    exercises: [
      {
        question: String.raw`Две от страните на равнобедрен триъгълник са $4\text{ cm}$ и $9\text{ cm}$. Намери периметъра на триъгълника.`,
        solution: String.raw`Има две хипотези за третата страна: $4\text{ cm}$ или $9\text{ cm}$. Проверяваме неравенството на триъгълника: при $(4, 4, 9)$ имаме $4 + 4 = 8 < 9$ (**невъзможно**!). При $(9, 9, 4)$ имаме $9 + 4 = 13 > 9$ (вярно). Следователно бедрата са по $9\text{ cm}$, основата е $4\text{ cm}$, а периметърът е **$P = 9 + 9 + 4 = 22\text{ cm}$**.`,
      },
      {
        question: String.raw`В $\triangle ABC$ външният ъгъл при върха $C$ е $126^\circ$, а $AC = BC$. Намери всички вътрешни ъгли на триъгълника.`,
        solution: String.raw`По теоремата за външния ъгъл $\angle A + \angle B = 126^\circ$. Понеже $AC = BC$, имаме $\angle A = \angle B$, следователно **$2\angle A = 126^\circ \implies \angle A = \angle B = 63^\circ$**. Вътрешният ъгъл при $C$ е съседен на външния: **$\angle C = 180^\circ - 126^\circ = 54^\circ$**.`,
      },
    ],
  },
  en: {
    title: 'Isosceles Triangle, Exterior Angle & Triangle Inequality',
    history: String.raw`In **Book I** of his *Elements* (**c. $296$ BCE**), **Euclid** established two cornerstones of triangle geometry. **Proposition $5$** proves that base angles of an isosceles triangle are equal, earning the nickname *Pons Asinorum* ("Bridge of Asses") in medieval universities because it separated students who grasped deductive proof from those who relied on memorization. Soon after comes **Proposition $20$**: the **Triangle Inequality $a + b > c$**, formalizing the intuition that a straight segment is the shortest path between two points. This lesson links [[mathematics/geometry/euclidean/congruent-triangles|congruent triangles]] directly to [[mathematics/geometry/euclidean/pythagorean-theorem|the Pythagorean theorem]] and [[mathematics/geometry/euclidean/compass-and-straightedge-constructions|compass-and-straightedge constructions]].`,
    notation: [
      {
        symbol: String.raw`AC = BC \iff \angle A = \angle B`,
        meaning: String.raw`**Isosceles triangle**: equal legs $AC$ and $BC$ lie opposite equal base angles at base $AB$.`,
      },
      {
        symbol: String.raw`h_c \equiv m_c \equiv l_c`,
        meaning: String.raw`**Coinciding cevians**: the altitude, median, and angle bisector to base $AB$ are one and the same segment $CD$.`,
      },
      {
        symbol: String.raw`\angle_{\text{ext}} = \alpha + \beta`,
        meaning: String.raw`**Exterior Angle Theorem**: every exterior angle of a triangle equals the sum of the two non-adjacent interior angles.`,
      },
      {
        symbol: String.raw`|a - b| < c < a + b`,
        meaning: String.raw`**Triangle Inequality**: every side is strictly shorter than the sum and strictly longer than the difference of the other two.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four core principles govern equalities and inequalities among sides and angles of any triangle:`,
    axiomsList: [
      String.raw`**Isosceles triangle**: a triangle with two equal **legs** $AC = BC$ and a third side (**base**) $AB$. The base angles $\angle A$ and $\angle B$ are always **equal and acute**.`,
      String.raw`**Equilateral triangle**: a special case with three equal sides $a = b = c$, where every interior angle measures **$60^\circ$** and every altitude is also a median and bisector.`,
      String.raw`**Side-angle ordering**: in any triangle, **a longer side faces a larger angle**, and conversely a larger angle faces a longer side ($a > b \iff \alpha > \beta$).`,
      String.raw`**Existence test**: three positive lengths $a, b, c$ form a non-degenerate triangle if and only if the sum of the **two shorter sides** strictly exceeds the **longest side**.`,
    ],
    theorem: String.raw`**Triangle Inequality Theorem (Euclid I.20)**: in every triangle $ABC$, the sum of the lengths of any two sides is strictly greater than the length of the third side: $AC + BC > AB$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Extend side $AC$)**: extend ray $AC$ past vertex $C$ to point $D$ such that $CD = CB$, then connect $D$ to $B$.`,
        formula: String.raw`CD = CB \implies AD = AC + CD = AC + CB`,
        reason: String.raw`This joins the two lengths $AC$ and $CB$ into a single straight segment $AD$ ready to compare directly against $AB$.`,
      },
      {
        step: String.raw`**Step 2 (Isosceles $\triangle BCD$)**: by construction $CB = CD$, making $\triangle BCD$ isosceles with base $BD$.`,
        formula: String.raw`CB = CD \implies \angle CBD = \angle CDB`,
        reason: String.raw`By the Isosceles Triangle Theorem (Pons Asinorum), the angles opposite the equal legs coincide.`,
      },
      {
        step: String.raw`**Step 3 (Compare angles in $\triangle ABD$)**: ray $BC$ lies strictly inside $\angle ABD$, so the full angle $\angle ABD$ exceeds its part $\angle CBD$.`,
        formula: String.raw`\angle ABD = \angle ABC + \angle CBD > \angle CBD = \angle ADB`,
        reason: String.raw`Inside $\triangle ABD$, the angle at $B$ is strictly larger than the angle at $D$.`,
      },
      {
        step: String.raw`**Step 4 (Longer side faces larger angle)**: apply the side-angle inequality theorem to $\triangle ABD$.`,
        formula: String.raw`\angle ABD > \angle ADB \implies AD > AB \implies AC + BC > AB`,
        reason: String.raw`Replacing $AD$ by $AC + BC$ establishes the triangle inequality for any pair of sides.`,
      },
    ],
    keyProperties: [
      {
        title: 'All-in-one symmetry axis of an isosceles triangle',
        formula: String.raw`AC = BC \implies CD \perp AB,\, AD = DB,\, \angle ACD = \angle BCD`,
        text: String.raw`Whenever **any two** of the altitude, median, and angle bisector from the same vertex coincide, the triangle must be isosceles.`,
      },
      {
        title: 'Exterior angle bound',
        formula: String.raw`\gamma_{\text{ext}} = 180^\circ - \gamma = \alpha + \beta > \alpha,\, \beta`,
        text: String.raw`Every exterior angle strictly exceeds each of its two remote interior angles.`,
      },
      {
        title: 'Valid range for the third side',
        formula: String.raw`|a - b| < c < a + b`,
        text: String.raw`Given two sides $a$ and $b$, the third side $c$ can take any value strictly between their difference and their sum.`,
      },
      {
        title: 'Isosceles with any 60° angle is equilateral',
        formula: String.raw`AC = BC \text{ and } (\angle C = 60^\circ \text{ or } \angle A = 60^\circ) \implies \triangle ABC \text{ is equilateral}`,
        text: String.raw`A single $60^\circ$ angle anywhere in an isosceles triangle forces all three angles to be $60^\circ$.`,
      },
    ],
    examples: [
      String.raw`**Isosceles angle chase**: if the apex angle of an isosceles triangle is $\gamma = 44^\circ$, the equal base angles are $\alpha = \beta = \frac{180^\circ - 44^\circ}{2} = \mathbf{68^\circ}$. Conversely, the exterior angle at the apex equals $68^\circ + 68^\circ = \mathbf{136^\circ}$.`,
      String.raw`**Feasibility & integer bounds**: can segments $5\text{ cm}$, $8\text{ cm}$, and $12\text{ cm}$ form a triangle? Check the two shorter sides: $5 + 8 = 13 > 12$, so **yes**. Given only $a = 5$ and $b = 8$, the third side $c$ satisfies $|8 - 5| < c < 8 + 5$, i.e. **$3 < c < 13$** (integers $4$ through $12$).`,
    ],
    exercises: [
      {
        question: String.raw`Two sides of an isosceles triangle have lengths $4\text{ cm}$ and $9\text{ cm}$. Find its perimeter.`,
        solution: String.raw`The third side could be $4\text{ cm}$ or $9\text{ cm}$. Test the triangle inequality: $(4, 4, 9)$ fails because $4 + 4 = 8 < 9$. Meanwhile $(9, 9, 4)$ works since $9 + 4 = 13 > 9$. Thus the legs are $9\text{ cm}$, the base is $4\text{ cm}$, and the perimeter is **$P = 9 + 9 + 4 = 22\text{ cm}$**.`,
      },
      {
        question: String.raw`In $\triangle ABC$, the exterior angle at vertex $C$ is $126^\circ$ and $AC = BC$. Find all three interior angles.`,
        solution: String.raw`By the Exterior Angle Theorem, $\angle A + \angle B = 126^\circ$. Since $AC = BC$, $\angle A = \angle B$, giving **$2\angle A = 126^\circ \implies \angle A = \angle B = 63^\circ$**. The interior angle at $C$ is supplementary: **$\angle C = 180^\circ - 126^\circ = 54^\circ$**.`,
      },
    ],
  },
  interactive: {
    type: 'isosceles-triangle-lab',
    title: {
      bg: 'Лаборатория за неравенство на триъгълника и равнобедрен триъгълник',
      en: 'Triangle Inequality & Isosceles Triangle Lab',
    },
    intro: {
      bg: String.raw`Изменяй трите страни $a, b, c$ или избери готов случай, за да провериш на живо неравенството $a + b > c$, ъглите срещу страните и дали триъгълникът е равнобедрен или равностранен.`,
      en: String.raw`Adjust sides $a, b, c$ or pick a preset to test $a + b > c$ live, inspect angles opposite each side, and see when the triangle becomes isosceles or equilateral.`,
    },
  },
};
