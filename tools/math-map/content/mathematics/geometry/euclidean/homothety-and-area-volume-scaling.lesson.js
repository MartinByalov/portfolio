// Lesson: Homothety and Scaling of Lengths, Areas, and Volumes (BG + EN)
export default {
  meta: {
    id: 'homothety-and-area-volume-scaling',
    order: 4.25,
    year: 1827,
    yearLabel: { bg: '1827 г.', en: '1827' },
    figure: { bg: 'Мишел Шал', en: 'Michel Chasles' },
    timelineNote: {
      bg: 'Френският геометър Мишел Шал въвежда понятието хомотетия за централното мащабиране на фигури и тела с коефициент k.',
      en: 'French geometer Michel Chasles coins the term homothety for central dilation of figures and solids by scale factor k.',
    },
    historyImage: {
      wikiTitle: 'Michel_Chasles',
      caption: {
        bg: 'Мишел Шал (1793 - 1880), въвел термина „хомотетия“ през 1827 г. за централното мащабиране в геометрията.',
        en: 'Michel Chasles (1793 - 1880), who coined the term homothety in 1827 for central geometric scaling.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/similar-triangles',
      'mathematics/geometry/euclidean/thales-theorem-and-midsegment',
      'mathematics/geometry/euclidean/geometric-transformations-and-isometries',
    ],
    next: [
      'mathematics/geometry/euclidean/solid-geometry-and-volumes',
      'mathematics/geometry/euclidean/prisms-pyramids-and-solids-of-revolution',
    ],
  },
  bg: {
    title: 'Хомотетия и мащабиране на дължини, лица и обеми (k, k², k³)',
    history: String.raw`Ако удвоим диаметъра на една пица, колко пъти повече тесто и кашкавал получаваме? Не два, а **четири пъти** ($2^2 = 4$)! А ако увеличим всички размери на една статуя два пъти, теглото ѝ скача **осем пъти** ($2^3 = 8$)! Още през **$1827$ г.** френският геометър **Мишел Шал** дава точното име на това централно мащабиране: **хомотетия** (от гръцки: „подобно разположение“). За разлика от [[mathematics/geometry/euclidean/geometric-transformations-and-isometries|еднаквостите]], които пазят размерите непроменени, хомотетията увеличава или намалява фигурата от един център $O$ с коефициент $k$, като запазва формата и успоредността на всички страни.`,
    notation: [
      {
        symbol: String.raw`\overrightarrow{OA'} = k \cdot \overrightarrow{OA}`,
        meaning: String.raw`**Хомотетия с център $O$ и коефициент $k \neq 0$**: всяка точка $A$ се премества по правата $OA$ на разстояние $|k|$ пъти от $O$ (в същата посока при $k > 0$ и отсреща на $O$ при $k < 0$).`,
      },
      {
        symbol: String.raw`A'B' = |k| \cdot AB`,
        meaning: String.raw`**Мащабиране на дължини ($1\text{D}$)**: всяка страна, височина, медиана, периметър и радиус се умножават по **$|k|$**.`,
      },
      {
        symbol: String.raw`S' = k^2 \cdot S`,
        meaning: String.raw`**Мащабиране на лица ($2\text{D}$)**: лицето на всяка плоска фигура и повърхнината на всяко тяло се умножават по **$k^2$**.`,
      },
      {
        symbol: String.raw`V' = |k|^3 \cdot V`,
        meaning: String.raw`**Мащабиране на обеми ($3\text{D}$)**: обемът (и масата при същия материал) на подобно тяло се умножават по **$|k|^3$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четири ясни правила описват действието на хомотетията $H(O, k)$ в равнината и пространството:`,
    axiomsList: [
      String.raw`**Права отива в успоредна права**: образът на всяка отсечка $AB$ е отсечка $A'B'$, която е **успоредна** на $AB$ (или лежи на същата права, ако тя минава през центъра $O$).`,
      String.raw`**Запазване на ъглите**: хомотетията запазва всички ъгли без промяна, затова всяка фигура и нейният образ са [[mathematics/geometry/euclidean/similar-triangles|подобни]] с коефициент $|k|$.`,
      String.raw`**Знакът на $k$**: при $k > 1$ фигурата се увеличава, при $0 < k < 1$ се свива, при $k = -1$ получаваме **централна симетрия** спрямо $O$, а при $k < 0$ фигурата се завърта на $180^\circ$ и се мащабира с $|k|$.`,
      String.raw`**Законът на квадрата и куба ($k, k^2, k^3$)**: ако две подобни фигури или тела имат отношение на линейните размери $|k|$, лицата им се отнасят като $k^2$, а обемите им като $|k|^3$.`,
    ],
    theorem: String.raw`**Теорема (Основно свойство на хомотетията и закон $k, k^2, k^3$)**: при хомотетия $H(O, k)$ за произволни две точки $A$ и $B$ е вярно **$\overrightarrow{A'B'} = k \cdot \overrightarrow{AB}$**, следователно $A'B' = |k| \cdot AB$, лицата на подобни триъгълници се отнасят като **$S' = k^2 S$**, а обемите на подобни тела като **$V' = |k|^3 V$**.`,
    proof: [
      {
        step: String.raw`Разглеждаме произволни две точки $A$ и $B$ и техните образи $A'$ и $B'$ при хомотетията $H(O, k)$.`,
        formula: String.raw`\overrightarrow{OA'} = k\,\overrightarrow{OA}, \qquad \overrightarrow{OB'} = k\,\overrightarrow{OB}`,
        reason: String.raw`Това е точната дефиниция на образите $A'$ и $B'$ спрямо центъра $O$.`,
      },
      {
        step: String.raw`Изразяваме вектора $\overrightarrow{A'B'}$ като разлика на радиус-векторите от $O$ и изнасяме общия множител $k$.`,
        formula: String.raw`\overrightarrow{A'B'} = \overrightarrow{OB'} - \overrightarrow{OA'} = k\,\overrightarrow{OB} - k\,\overrightarrow{OA} = k(\overrightarrow{OB} - \overrightarrow{OA}) = k\,\overrightarrow{AB}`,
        reason: String.raw`Това веднага доказва две неща: $A'B' \parallel AB$ и дължината се мащабира точно $|k|$ пъти ($A'B' = |k|\cdot AB$).`,
      },
      {
        step: String.raw`За произволен триъгълник $ABC$ основата $c$ и височината $h_c$ се мащабират едновременно с $|k|$, което дава новото лице $S'$.`,
        formula: String.raw`c' = |k|\,c, \quad h_c' = |k|\,h_c \implies S' = \frac{1}{2} c' h_c' = \frac{1}{2}(|k|c)(|k|h_c) = k^2 \cdot S`,
        reason: String.raw`Двата независими линейни множителя $|k|$ се умножават и дават квадратното мащабиране $k^2$ (същото важи за всеки многоъгълник чрез разбиване на триъгълници).`,
      },
      {
        step: String.raw`В пространството при подобна призма, пирамида или цилиндър основата $B$ се мащабира с $k^2$, а височината $H$ с $|k|$.`,
        formula: String.raw`B' = k^2 B, \quad H' = |k|\,H \implies V' = \alpha\, B' H' = \alpha (k^2 B)(|k| H) = |k|^3 \cdot V`,
        reason: String.raw`Коефициентът $\alpha$ е $1$ за призма/цилиндър и $\frac{1}{3}$ за пирамида/конус, така че обемът винаги се умножава по $|k|^3$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Мащаб на географска карта',
        formula: String.raw`\text{Мащаб } 1 : 1000 \implies S_{\text{реална}} = 1000^2 \cdot S_{\text{карта}} = 1\,000\,000 \cdot S_{\text{карта}}`,
        text: String.raw`Най-честата грешка в задачите за карти е да се умножи лицето само по мащаба вместо по квадрата на мащаба!`,
      },
      {
        title: 'Отрицателен коефициент k < 0',
        formula: String.raw`k = -2 \implies A'B' = 2\cdot AB,\quad S' = 4S,\quad \text{обърнат образ през } O`,
        text: String.raw`При $k < 0$ центърът $O$ лежи между фигурата и образа ѝ (точно както при камера обскура или леща).`,
      },
      {
        title: 'Сечение на пирамида или конус',
        formula: String.raw`\frac{h_1}{H} = k \implies \frac{S_{\text{сеч}}}{B} = k^2, \qquad \frac{V_{\text{връх}}}{V_{\text{цяло}}} = k^3`,
        text: String.raw`Равнина, успоредна на основата на конус на половин височина ($k = \frac{1}{2}$), отсича само $\frac{1}{8}$ от обема!`,
      },
      {
        title: 'Колко боя и колко течност',
        formula: String.raw`k = 3 \implies \text{боя (повърхнина) } \times 9, \qquad \text{течност (обем) } \times 27`,
        text: String.raw`Ако увеличиш аквариум или резервоар $3$ пъти във всяка посока, ще ти трябва $9$ пъти повече стъкло, но $27$ пъти повече вода.`,
      },
    ],
    examples: [
      String.raw`**Карта и лице**: на карта в мащаб $1 : 5000$ един парк има площ $4\text{ см}^2$. Колко е реалната му площ? Линейният коефициент е $k = 5000$, затова $S_{\text{реална}} = 4 \cdot 5000^2 = 100\,000\,000\text{ см}^2 = \mathbf{10\,000\text{ м}^2} = 1\text{ хектар}$.`,
      String.raw`**Подобна пирамида**: равнина, успоредна на основата на пирамида, дели височината ѝ в отношение $1 : 2$, считано от върха. Тогава $k = \frac{1}{1 + 2} = \frac{1}{3}$. Малката отсечена пирамида има обем $\left(\frac{1}{3}\right)^3 = \mathbf{\frac{1}{27}}$ от целия обем, а пресечената пирамида отдолу има $\mathbf{\frac{26}{27}}$ от обема.`,
      String.raw`**Хомотетия в координати**: точката $A(2, -3)$ се подлага на хомотетия с център $O(0, 0)$ и коефициент $k = -2$. Координатите на образа са $A'(k x_A, k y_A) = \mathbf{(-4, 6)}$. Разстоянието до началото се удвоява, а посоката се обръща.`,
    ],
    exercises: [
      {
        question: String.raw`Две подобни сфери имат радиуси в отношение **$2 : 5$**. Намери отношението на повърхнините им и отношението на обемите им.`,
        solution: String.raw`Линейният коефициент е $k = \frac{2}{5}$. Повърхнините се отнасят като $k^2 = \left(\frac{2}{5}\right)^2 = \mathbf{4 : 25}$, а обемите като $k^3 = \left(\frac{2}{5}\right)^3 = \mathbf{8 : 125}$.`,
      },
      {
        question: String.raw`Конична чаша е пълна с вода до половината от височината си. Каква част от целия обем на чашата заема водата?`,
        solution: String.raw`Водата образува по-малък подобен конус с коефициент $k = \frac{1}{2}$. Затова обемът ѝ е $k^3 = \left(\frac{1}{2}\right)^3 = \mathbf{\frac{1}{8}}$ (само $12.5\%$) от обема на цялата чаша!`,
      },
    ],
  },
  en: {
    title: 'Homothety and Scaling of Lengths, Areas, and Volumes (k, k², k³)',
    history: String.raw`If you double the diameter of a pizza, how much more pizza do you get? Not twice, but **four times** as much ($2^2 = 4$)! Double every dimension of a statue, and its weight jumps **eightfold** ($2^3 = 8$)! In **$1827$**, French geometer **Michel Chasles** named this central dilation **homothety**. Unlike [[mathematics/geometry/euclidean/geometric-transformations-and-isometries|isometries]], which preserve distances, a homothety scales every point outward or inward from a center $O$ by factor $k$ while preserving all angles and parallel directions.`,
    notation: [
      {
        symbol: String.raw`\overrightarrow{OA'} = k \cdot \overrightarrow{OA}`,
        meaning: String.raw`**Homothety with center $O$ and factor $k \neq 0$**: moves each point $A$ along line $OA$ to $|k|$ times its distance from $O$ (same side if $k > 0$, opposite side if $k < 0$).`,
      },
      {
        symbol: String.raw`A'B' = |k| \cdot AB`,
        meaning: String.raw`**Length scaling ($1\text{D}$)**: every side, altitude, median, perimeter, and radius scales by **$|k|$**.`,
      },
      {
        symbol: String.raw`S' = k^2 \cdot S`,
        meaning: String.raw`**Area scaling ($2\text{D}$)**: every plane area and 3D surface area scales by **$k^2$**.`,
      },
      {
        symbol: String.raw`V' = |k|^3 \cdot V`,
        meaning: String.raw`**Volume scaling ($3\text{D}$)**: every similar solid’s volume (and mass for uniform density) scales by **$|k|^3$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four crisp rules describe every homothety $H(O, k)$ in the plane and in 3D space:`,
    axiomsList: [
      String.raw`**Lines map to parallel lines**: every segment $AB$ maps to a parallel segment $A'B'$ (or along the same line if it passes through $O$).`,
      String.raw`**Angles are preserved**: a homothety preserves every angle, producing a [[mathematics/geometry/euclidean/similar-triangles|similar]] figure with ratio $|k|$.`,
      String.raw`**Meaning of the sign of $k$**: $k > 1$ enlarges, $0 < k < 1$ shrinks, $k = -1$ is a **half-turn (point reflection)** through $O$, and any $k < 0$ inverts through $O$ while scaling by $|k|$.`,
      String.raw`**Square-Cube scaling law ($k, k^2, k^3$)**: scaling linear dimensions by $|k|$ multiplies areas by $k^2$ and volumes by $|k|^3$.`,
    ],
    theorem: String.raw`**Theorem (Vector Property of Homothety and the $k, k^2, k^3$ Law)**: under $H(O, k)$, any two points $A, B$ satisfy **$\overrightarrow{A'B'} = k \cdot \overrightarrow{AB}$**, so $A'B' = |k|\cdot AB$, areas scale by **$S' = k^2 S$**, and volumes scale by **$V' = |k|^3 V$**.`,
    proof: [
      {
        step: String.raw`Take any two points $A, B$ and their images $A', B'$ under homothety $H(O, k)$.`,
        formula: String.raw`\overrightarrow{OA'} = k\,\overrightarrow{OA}, \qquad \overrightarrow{OB'} = k\,\overrightarrow{OB}`,
        reason: String.raw`This is the exact definition of homothety centered at $O$.`,
      },
      {
        step: String.raw`Express $\overrightarrow{A'B'}$ as the difference of position vectors from $O$ and factor out $k$.`,
        formula: String.raw`\overrightarrow{A'B'} = \overrightarrow{OB'} - \overrightarrow{OA'} = k\,\overrightarrow{OB} - k\,\overrightarrow{OA} = k(\overrightarrow{OB} - \overrightarrow{OA}) = k\,\overrightarrow{AB}`,
        reason: String.raw`This proves simultaneously that $A'B' \parallel AB$ and that every length scales by $|k|$: $A'B' = |k|\cdot AB$.`,
      },
      {
        step: String.raw`For any triangle $ABC$, both base $c$ and altitude $h_c$ scale by $|k|$, yielding the scaled area $S'$.`,
        formula: String.raw`c' = |k|\,c, \quad h_c' = |k|\,h_c \implies S' = \frac{1}{2} c' h_c' = \frac{1}{2}(|k|c)(|k|h_c) = k^2 \cdot S`,
        reason: String.raw`Two independent length factors of $|k|$ multiply to produce $k^2$ (and every polygon splits into triangles).`,
      },
      {
        step: String.raw`In 3D space, a similar prism, pyramid, cylinder, or cone scales its base area $B$ by $k^2$ and its height $H$ by $|k|$.`,
        formula: String.raw`B' = k^2 B, \quad H' = |k|\,H \implies V' = \alpha\, B' H' = \alpha (k^2 B)(|k| H) = |k|^3 \cdot V`,
        reason: String.raw`With $\alpha = 1$ for prisms/cylinders and $\alpha = \frac{1}{3}$ for pyramids/cones, every volume scales by $|k|^3$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Map scale area trap',
        formula: String.raw`\text{Scale } 1 : 1000 \implies S_{\text{real}} = 1000^2 \cdot S_{\text{map}} = 1\,000\,000 \cdot S_{\text{map}}`,
        text: String.raw`Never multiply a map area by the linear scale alone, always square the scale factor.`,
      },
      {
        title: 'Negative factor k < 0',
        formula: String.raw`k = -2 \implies A'B' = 2\cdot AB,\quad S' = 4S,\quad \text{inverted through } O`,
        text: String.raw`When $k < 0$, the center $O$ sits between the object and its inverted image, just like a pinhole camera.`,
      },
      {
        title: 'Slicing a cone or pyramid',
        formula: String.raw`\frac{h_1}{H} = k \implies \frac{S_{\text{slice}}}{B} = k^2, \qquad \frac{V_{\text{top}}}{V_{\text{total}}} = k^3`,
        text: String.raw`A plane parallel to the base at half the height ($k = \frac{1}{2}$) cuts off only $\frac{1}{8}$ of the volume.`,
      },
      {
        title: 'Paint vs water scaling',
        formula: String.raw`k = 3 \implies \text{surface area } \times 9, \qquad \text{volume } \times 27`,
        text: String.raw`Tripling every dimension of a tank requires $9$ times more glass, yet holds $27$ times more water.`,
      },
    ],
    examples: [
      String.raw`**Map area**: on a $1 : 5000$ map, a park covers $4\text{ cm}^2$. With $k = 5000$, its real area is $4 \cdot 5000^2 = 100\,000\,000\text{ cm}^2 = \mathbf{10\,000\text{ m}^2}$ ($1$ hectare).`,
      String.raw`**Sliced pyramid**: a plane parallel to the base cuts the height in ratio $1 : 2$ from the apex, so $k = \frac{1}{3}$. The top pyramid has $\left(\frac{1}{3}\right)^3 = \mathbf{\frac{1}{27}}$ of the volume, leaving $\mathbf{\frac{26}{27}}$ in the frustum.`,
      String.raw`**Coordinate homothety**: applying $H(O, -2)$ at the origin to $A(2, -3)$ yields $A'(-2\cdot 2, -2\cdot(-3)) = \mathbf{(-4, 6)}$.`,
    ],
    exercises: [
      {
        question: String.raw`Two spheres have radii in ratio **$2 : 5$**. Find the ratio of their surface areas and the ratio of their volumes.`,
        solution: String.raw`With $k = \frac{2}{5}$, surface areas scale as $k^2 = \mathbf{4 : 25}$ and volumes scale as $k^3 = \mathbf{8 : 125}$.`,
      },
      {
        question: String.raw`A conical glass is filled with water to half of its height. What fraction of the full glass volume is filled?`,
        solution: String.raw`The water forms a similar cone with $k = \frac{1}{2}$, so its volume is $\left(\frac{1}{2}\right)^3 = \mathbf{\frac{1}{8}}$ ($12.5\%$) of the whole glass.`,
      },
    ],
  },
  interactive: {
    type: 'homothety-scaling-lab',
    title: {
      bg: 'Лаборатория за хомотетия и мащабиране k, k², k³',
      en: 'Homothety & Scaling (k, k², k³) Lab',
    },
    intro: {
      bg: String.raw`Плъзгай коефициента на хомотетия $k$ (включително отрицателни стойности!), за да видиш лъчите от центъра $O$, обърнатия образ и точното нарастване на дължини, лица и обеми.`,
      en: String.raw`Drag the scale factor $k$ (positive or negative) to watch rays from center $O$, inversion through $O$, and the exact growth of lengths, areas, and volumes.`,
    },
  },
};
