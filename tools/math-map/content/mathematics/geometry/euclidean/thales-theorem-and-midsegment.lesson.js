// Lesson: Thales' Intercept Theorem & Midsegments — BG + EN
export default {
  meta: {
    id: 'thales-theorem-and-midsegment',
    order: 3.8,
    year: -585,
    yearLabel: { bg: 'ок. 585 г. пр.н.е.', en: 'c. 585 BCE' },
    figure: { bg: 'Талес от Милет', en: 'Thales of Miletus' },
    timelineNote: {
      bg: 'Талес от Милет измерва височината на Хеопсовата пирамида чрез успоредните слънчеви лъчи и пропорционалните отсечки.',
      en: 'Thales of Miletus measures the height of the Great Pyramid using parallel sun rays and proportional intercepted segments.',
    },
    historyImage: {
      wikiTitle: 'Thales_of_Miletus',
      caption: {
        bg: 'Талес от Милет (ок. 624 - 546 г. пр.н.е.), основоположник на доказателствената геометрия и теоремата за пропорционалните отсечки.',
        en: 'Thales of Miletus (c. 624 - 546 BCE), founder of deductive geometry and the intercept theorem.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/lines-and-angles',
      'mathematics/geometry/euclidean/quadrilaterals',
    ],
    next: ['mathematics/geometry/euclidean/similar-triangles'],
  },
  bg: {
    title: 'Теорема на Талес и средна отсечка в триъгълник и трапец',
    history: String.raw`Според античния историк Плутарх около **$585$ г. пр.н.е.** **Талес от Милет** изумява египетските жреци, като измерва височината на Хеопсовата пирамида без да се катери по нея: той забива тояга в пясъка и сравнява сенките, хвърляни от успоредните слънчеви лъчи. В основата стои **теоремата на Талес** за пропорционалните отсечки, отсичани от успоредни прави. Тя е непосредственият мост между [[mathematics/geometry/euclidean/quadrilaterals|успоредниците]] и [[mathematics/geometry/euclidean/similar-triangles|подобните триъгълници]], а най-важното ѝ частно следствие е **средната отсечка** в триъгълник и трапец.`,
    notation: [
      {
        symbol: String.raw`\frac{OA}{OB} = \frac{OA'}{OB'}`,
        meaning: String.raw`**Теорема на Талес**: успоредни прави $AA' \parallel BB'$ разделят раменете на ъгъл в едно и също отношение.`,
      },
      {
        symbol: String.raw`MN = \frac{AB}{2},\quad MN \parallel AB`,
        meaning: String.raw`**Средна отсечка в триъгълник**: съединява средите $M$ и $N$ на две страни, успоредна е на третата и е равна на половината от нея.`,
      },
      {
        symbol: String.raw`m = \frac{a + b}{2}`,
        meaning: String.raw`**Средна отсечка в трапец**: съединява средите на бедрата, успоредна е на основите и е равна на полусбора им.`,
      },
      {
        symbol: String.raw`S_{\triangle CMN} = \frac{1}{4} S_{\triangle CAB}`,
        meaning: String.raw`**Лице при средна отсечка**: средната отсечка отсича триъгълник с лице точно една четвърт от цялото лице.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Успоредните прави запазват отношенията на отсечките по всяко пресичащо ги направление:`,
    axiomsList: [
      String.raw`**Равноотдалечени успоредни прави**: ако успоредни прави отсичат равни отсечки върху едната страна на ъгъл, те отсичат равни отсечки и върху другата.`,
      String.raw`**Средна отсечка в $\triangle ABC$**: отсечката $MN$, свързваща средите на $CA$ и $CB$, е успоредна на $AB$ и **$MN = \frac{1}{2}AB$**.`,
      String.raw`**Средна отсечка в трапец $ABCD$ ($AB \parallel CD$)**: отсечката $MN$, свързваща средите на бедрата $AD$ и $BC$, е успоредна на основите и **$MN = \frac{a + b}{2}$**.`,
      String.raw`**Обратна теорема на Талес**: ако точки $A, B$ и $A', B'$ върху раменете на ъгъл удовлетворяват $\frac{OA}{OB} = \frac{OA'}{OB'}$, то правите **$AA'$ и $BB'$ са успоредни**.`,
    ],
    theorem: String.raw`**Теорема на Талес и теорема за средната отсечка**: ако успоредни прави $AA' \parallel BB'$ пресичат раменете на $\angle O$, то $\frac{OA}{AB} = \frac{OA'}{A'B'}$ и $\frac{OA}{OB} = \frac{OA'}{OB'} = \frac{AA'}{BB'}$. В частност, ако $M$ и $N$ са средите на $CA$ и $CB$ в $\triangle ABC$, то $MN \parallel AB$ и $MN = \frac{1}{2}AB$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Доказателство чрез лица на триъгълници)**: свързваме $A$ с $B'$ и $A'$ с $B$. Триъгълниците $\triangle AA'B$ и $\triangle AA'B'$ имат обща основа $AA'$ и равни височини (между успоредните прави $AA' \parallel BB'$).`,
        formula: String.raw`S_{\triangle AA'B} = S_{\triangle AA'B'}`,
        reason: String.raw`Разстоянието между две успоредни прави е постоянно, затова двата триъгълника имат точно едно и също лице.`,
      },
      {
        step: String.raw`**Стъпка 2 (Отношение на лица с обща височина)**: сравняваме $S_{\triangle OAA'}$ с двете равни лица $S_{\triangle AA'B}$ и $S_{\triangle AA'B'}$.`,
        formula: String.raw`\frac{OA}{AB} = \frac{S_{\triangle OAA'}}{S_{\triangle AA'B}} = \frac{S_{\triangle OAA'}}{S_{\triangle AA'B'}} = \frac{OA'}{A'B'}`,
        reason: String.raw`Триъгълници с обща височина (от $A'$ към $OB$, съответно от $A$ към $OB'$) имат лица, пропорционални на основите си.`,
      },
      {
        step: String.raw`**Стъпка 3 (Преход към целите отсечки и средната отсечка)**: прибавяме $1$ към двете страни на $\frac{AB}{OA} = \frac{A'B'}{OA'}$.`,
        formula: String.raw`\frac{OA + AB}{OA} = \frac{OA' + A'B'}{OA'} \implies \frac{OB}{OA} = \frac{OB'}{OA'}`,
        reason: String.raw`При $OA = AB$ ($M$ и $N$ среди) получаваме $MN \parallel AB$, а построяването на $NP \parallel CA$ ($P \in AB$) образува успоредник $MNPA$ с $MN = AP = PB = \frac{1}{2}AB$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Извеждане на средната отсечка на трапец)**: диагоналът $AC$ дели трапеца $ABCD$ на $\triangle ACD$ и $\triangle ABC$, а средната отсечка $MN$ минава през средата $K$ на $AC$.`,
        formula: String.raw`MN = MK + KN = \frac{CD}{2} + \frac{AB}{2} = \frac{a + b}{2}`,
        reason: String.raw`$MK$ е средна отсечка в $\triangle ACD$ ($MK = \frac{b}{2}$), а $KN$ е средна отсечка в $\triangle ABC$ ($KN = \frac{a}{2}$).`,
      },
    ],
    keyProperties: [
      {
        title: 'Делене на отсечка на n равни части',
        formula: String.raw`OP_1 = P_1P_2 = \dots = P_{n-1}P_n \implies AQ_1 = Q_1Q_2 = \dots = Q_{n-1}B`,
        text: String.raw`Нанасяме $n$ равни отсечки върху помощен лъч от $A$, свързваме $P_n$ с $B$ и прекарваме успоредни прави през $P_1, \dots, P_{n-1}$: отсечката $AB$ се дели точно на $n$ равни части!`,
      },
      {
        title: 'Теорема на Вариньон (среди на четириъгълник)',
        formula: String.raw`\text{Средите на всеки четириъгълник образуват успоредник}`,
        text: String.raw`Двете срещуположни страни на средищния четириъгълник са средни отсечки към един и същ диагонал, затова са успоредни и равни на половината му.`,
      },
      {
        title: 'Три средни отсечки в триъгълник',
        formula: String.raw`P_{\triangle MNP} = \frac{1}{2}P_{\triangle ABC}, \qquad S_{\triangle MNP} = \frac{1}{4}S_{\triangle ABC}`,
        text: String.raw`Трите средни отсечки разделят всеки триъгълник на $4$ еднакви по-малки триъгълника.`,
      },
      {
        title: 'Отсечката между средите на диагоналите на трапец',
        formula: String.raw`PQ = \frac{|a - b|}{2}`,
        text: String.raw`Средите $P$ и $Q$ на двата диагонала на трапец лежат върху средната му отсечка и разстоянието между тях е полуразликата на основите.`,
      },
    ],
    examples: [
      String.raw`**Приложение на Талес**: успоредни прави $AA' \parallel BB'$ отсичат $OA = 4\text{ cm}$, $AB = 6\text{ cm}$ и $OA' = 5\text{ cm}$. Колко е $A'B'$? По теоремата на Талес $\frac{4}{6} = \frac{5}{A'B'} \implies A'B' = \frac{6 \cdot 5}{4} =$ **$7.5\text{ cm}$**.`,
      String.raw`**Средна отсечка и лице на трапец**: трапец има основи $a = 14\text{ cm}$, $b = 6\text{ cm}$ и височина $h = 5\text{ cm}$. Средната отсечка е **$m = \frac{14 + 6}{2} = 10\text{ cm}$**, лицето е $S = m \cdot h = 10 \cdot 5 =$ **$50\text{ cm}^2$**, а отсечката между средите на диагоналите е $\frac{14 - 6}{2} =$ **$4\text{ cm}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Периметърът на триъгълника, образуван от трите средни отсечки на $\triangle ABC$, е $18\text{ cm}$. Намери периметъра на $\triangle ABC$.`,
        solution: String.raw`Всяка средна отсечка е половината от съответната страна на $\triangle ABC$, затова периметърът на $\triangle ABC$ е двойно по-голям: $P = 2 \cdot 18 =$ **$36\text{ cm}$**.`,
      },
      {
        question: String.raw`В трапец средната отсечка е $12\text{ cm}$, а едната основа е с $4\text{ cm}$ по-дълга от другата. Намери двете основи на трапеца.`,
        solution: String.raw`Означаваме по-малката основа с $b$, а по-голямата с $b + 4$. От $\frac{b + (b + 4)}{2} = 12$ получаваме $2b + 4 = 24 \implies 2b = 20 \implies$ **$b = 10\text{ cm}$** и **$a = 14\text{ cm}$**.`,
      },
    ],
  },
  en: {
    title: 'Thales’ Intercept Theorem & Midsegments',
    history: String.raw`According to Plutarch, around **$585$ BCE**, **Thales of Miletus** astonished Egyptian priests by measuring the height of the Great Pyramid without climbing it: he planted a staff in the sand and compared shadows cast by parallel rays of sunlight. The mathematics behind his feat is **Thales’ intercept theorem** on proportional segments cut by parallel lines. It forms the direct bridge between [[mathematics/geometry/euclidean/quadrilaterals|parallelograms]] and [[mathematics/geometry/euclidean/similar-triangles|similar triangles]], yielding the indispensable **midsegment theorems** for triangles and trapezoids.`,
    notation: [
      {
        symbol: String.raw`\frac{OA}{OB} = \frac{OA'}{OB'}`,
        meaning: String.raw`**Thales’ intercept theorem**: parallel lines $AA' \parallel BB'$ cut the rays of an angle in the exact same ratio.`,
      },
      {
        symbol: String.raw`MN = \frac{AB}{2},\quad MN \parallel AB`,
        meaning: String.raw`**Triangle midsegment**: joins midpoints $M, N$ of two sides, runs parallel to the third side, and equals half its length.`,
      },
      {
        symbol: String.raw`m = \frac{a + b}{2}`,
        meaning: String.raw`**Trapezoid midsegment**: joins midpoints of the two legs, runs parallel to both bases, and equals their average.`,
      },
      {
        symbol: String.raw`S_{\triangle CMN} = \frac{1}{4} S_{\triangle CAB}`,
        meaning: String.raw`**Midsegment area ratio**: a triangle’s midsegment cuts off a sub-triangle with exactly one-quarter of the total area.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Parallel lines preserve segment ratios along every pair of intersecting transversals:`,
    axiomsList: [
      String.raw`**Equally spaced parallels**: if parallel lines cut equal segments along one transversal, they cut equal segments along every transversal.`,
      String.raw`**Triangle midsegment**: segment $MN$ connecting the midpoints of $CA$ and $CB$ is parallel to $AB$ and satisfies **$MN = \frac{1}{2}AB$**.`,
      String.raw`**Trapezoid midsegment ($AB \parallel CD$)**: segment $MN$ connecting the midpoints of legs $AD$ and $BC$ is parallel to the bases and satisfies **$MN = \frac{a + b}{2}$**.`,
      String.raw`**Converse of Thales’ theorem**: if points on the rays of an angle satisfy $\frac{OA}{OB} = \frac{OA'}{OB'}$, then lines **$AA'$ and $BB'$ must be parallel**.`,
    ],
    theorem: String.raw`**Thales’ Intercept & Midsegment Theorem**: if parallel lines $AA' \parallel BB'$ cut the two rays of $\angle O$, then $\frac{OA}{AB} = \frac{OA'}{A'B'}$ and $\frac{OA}{OB} = \frac{OA'}{OB'} = \frac{AA'}{BB'}$. In particular, if $M, N$ are the midpoints of $CA, CB$ in $\triangle ABC$, then $MN \parallel AB$ and $MN = \frac{1}{2}AB$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Equal-area shear between parallels)**: connect $A$ to $B'$ and $A'$ to $B$. Triangles $\triangle AA'B$ and $\triangle AA'B'$ share base $AA'$ and lie between the same parallels $AA' \parallel BB'$.`,
        formula: String.raw`S_{\triangle AA'B} = S_{\triangle AA'B'}`,
        reason: String.raw`The perpendicular distance between parallel lines is constant, giving equal heights and thus equal areas.`,
      },
      {
        step: String.raw`**Step 2 (Ratio of areas sharing an altitude)**: divide $S_{\triangle OAA'}$ by the two equal areas $S_{\triangle AA'B}$ and $S_{\triangle AA'B'}$.`,
        formula: String.raw`\frac{OA}{AB} = \frac{S_{\triangle OAA'}}{S_{\triangle AA'B}} = \frac{S_{\triangle OAA'}}{S_{\triangle AA'B'}} = \frac{OA'}{A'B'}`,
        reason: String.raw`Triangles with the same altitude (from $A'$ to $OB$, or from $A$ to $OB'$) have areas proportional to their bases.`,
      },
      {
        step: String.raw`**Step 3 (Whole-segment ratio & triangle midsegment)**: add $1$ to both sides of $\frac{AB}{OA} = \frac{A'B'}{OA'}$.`,
        formula: String.raw`\frac{OA + AB}{OA} = \frac{OA' + A'B'}{OA'} \implies \frac{OB}{OA} = \frac{OB'}{OA'}`,
        reason: String.raw`When $OA = AB$ ($M, N$ midpoints), $MN \parallel AB$, and drawing $NP \parallel CA$ ($P \in AB$) forms parallelogram $MNPA$ with $MN = AP = PB = \frac{1}{2}AB$.`,
      },
      {
        step: String.raw`**Step 4 (Trapezoid midsegment via diagonal)**: diagonal $AC$ splits trapezoid $ABCD$ into $\triangle ACD$ and $\triangle ABC$, while midsegment $MN$ passes through the midpoint $K$ of $AC$.`,
        formula: String.raw`MN = MK + KN = \frac{CD}{2} + \frac{AB}{2} = \frac{a + b}{2}`,
        reason: String.raw`$MK$ is the midsegment of $\triangle ACD$ ($\frac{b}{2}$) and $KN$ is the midsegment of $\triangle ABC$ ($\frac{a}{2}$).`,
      },
    ],
    keyProperties: [
      {
        title: 'Dividing any segment into n equal parts',
        formula: String.raw`OP_1 = P_1P_2 = \dots = P_{n-1}P_n \implies AQ_1 = Q_1Q_2 = \dots = Q_{n-1}B`,
        text: String.raw`Mark $n$ equal compass steps on an auxiliary ray from $A$, join $P_n$ to $B$, and draw parallels through $P_1, \dots, P_{n-1}$ to divide $AB$ into $n$ exact parts.`,
      },
      {
        title: 'Varignon’s theorem (quadrilateral midpoints)',
        formula: String.raw`\text{Midpoints of any quadrilateral always form a parallelogram}`,
        text: String.raw`Opposite sides of the midpoint quadrilateral are midsegments to the same diagonal, so they are parallel and equal to half of it.`,
      },
      {
        title: 'Three midsegments of a triangle',
        formula: String.raw`P_{\triangle MNP} = \frac{1}{2}P_{\triangle ABC}, \qquad S_{\triangle MNP} = \frac{1}{4}S_{\triangle ABC}`,
        text: String.raw`The three midsegments partition any triangle into $4$ congruent smaller triangles.`,
      },
      {
        title: 'Segment joining trapezoid diagonal midpoints',
        formula: String.raw`PQ = \frac{|a - b|}{2}`,
        text: String.raw`The midpoints $P, Q$ of a trapezoid’s two diagonals lie on its midsegment, separated by half the difference of the bases.`,
      },
    ],
    examples: [
      String.raw`**Applying Thales’ theorem**: parallel lines $AA' \parallel BB'$ cut $OA = 4\text{ cm}$, $AB = 6\text{ cm}$, and $OA' = 5\text{ cm}$. By Thales’ theorem, $\frac{4}{6} = \frac{5}{A'B'} \implies A'B' = \frac{30}{4} =$ **$7.5\text{ cm}$**.`,
      String.raw`**Trapezoid midsegment & area**: a trapezoid has bases $a = 14\text{ cm}$, $b = 6\text{ cm}$, and height $h = 5\text{ cm}$. Its midsegment is **$m = \frac{14 + 6}{2} = 10\text{ cm}$**, its area is $S = m \cdot h =$ **$50\text{ cm}^2$**, and the diagonal-midpoint segment is $\frac{14 - 6}{2} =$ **$4\text{ cm}$**.`,
    ],
    exercises: [
      {
        question: String.raw`The triangle formed by the three midsegments of $\triangle ABC$ has perimeter $18\text{ cm}$. Find the perimeter of $\triangle ABC$.`,
        solution: String.raw`Each midsegment is half of its opposite side, so the perimeter of $\triangle ABC$ is twice as large: $P = 2 \cdot 18 =$ **$36\text{ cm}$**.`,
      },
      {
        question: String.raw`A trapezoid has midsegment $12\text{ cm}$, and one base is $4\text{ cm}$ longer than the other. Find both bases.`,
        solution: String.raw`Let the shorter base be $b$ and the longer be $b + 4$. Solving $\frac{b + (b + 4)}{2} = 12$ gives $2b + 4 = 24 \implies$ **$b = 10\text{ cm}$** and **$a = 14\text{ cm}$**.`,
      },
    ],
  },
  interactive: {
    type: 'thales-midsegment-lab',
    title: {
      bg: 'Лаборатория за теорема на Талес и средна отсечка (триъгълник и трапец)',
      en: 'Thales’ Intercept & Midsegment Lab (Triangle & Trapezoid)',
    },
    intro: {
      bg: String.raw`Превключвай между **теоремата на Талес** (настройвай $OA, AB, OA'$ и проверявай равенството на отношенията) и **средната отсечка в трапец** ($m = \frac{a+b}{2}$ и отсечката между диагоналите $\frac{|a-b|}{2}$).`,
      en: String.raw`Switch between **Thales’ intercept theorem** (adjust $OA, AB, OA'$ to watch both ratios lock together) and the **trapezoid midsegment** ($m = \frac{a+b}{2}$ and diagonal-midpoint segment $\frac{|a-b|}{2}$).`,
    },
  },
};
