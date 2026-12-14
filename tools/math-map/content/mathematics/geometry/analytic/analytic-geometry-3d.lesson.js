// Lesson: 3D Analytic Geometry — Lines & Planes in Space (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'analytic-geometry-3d',
    order: 6,
    year: 1731,
    yearLabel: { bg: '1731 г.', en: '1731' },
    figure: { bg: 'Алексис Клеро', en: 'Alexis Clairaut' },
    timelineNote: {
      bg: 'Едва осемнадесетгодишният Алексис Клеро пренася аналитичната геометрия на Декарт в тримерното пространство с координати (x, y, z), равнини и пространствени криви.',
      en: 'At age eighteen, Alexis Clairaut extends Descartes’s analytic geometry into three-dimensional space with (x, y, z) coordinates, planes, and space curves.',
    },
    historyImage: {
      wikiTitle: 'Alexis_Clairaut',
      caption: {
        bg: 'Алексис Клеро (1713 - 1765), публикувал през 1731 г. първия системен труд по аналитична геометрия в тримерното пространство',
        en: 'Alexis Clairaut (1713 - 1765), who published the first systematic treatise on three-dimensional analytic geometry in 1731',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/line-equation',
      'mathematics/geometry/analytic/vectors-in-the-plane',
      'mathematics/geometry/euclidean/solid-geometry-and-volumes',
    ],
    next: ['mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence'],
  },
  bg: {
    title: 'Аналитична геометрия в пространството: прави и равнини',
    history: String.raw`В [[mathematics/geometry/analytic/coordinate-plane|равнинната координатна система]] две числа $(x, y)$ описват всяка точка, а едно линейно уравнение задава права. Но светът около нас (архитектурата, авиацията, роботиката и компютърната 3D графика) има и **трета ос $Oz$** за височината. През **$1731$ г.** едва осемнадесетгодишният френски математик **Алексис Клеро** публикува първия систематичен труд по тримерна аналитична геометрия. В него той показва, че едно линейно уравнение $Ax + By + Cz + D = 0$ вече описва цяла **равнина в пространството**, чийто наклон се определя напълно от един-единствен перпендикулярен вектор.`,
    notation: [
      {
        symbol: String.raw`P(x, y, z)`,
        meaning: String.raw`**Точка в пространството $\mathbb{R}^3$**: задава се с подредена тройка координати по трите взаимно перпендикулярни оси $Ox$, $Oy$ и $Oz$.`,
      },
      {
        symbol: String.raw`\vec{u} \cdot \vec{v} = u_1 v_1 + u_2 v_2 + u_3 v_3`,
        meaning: String.raw`**Скаларно произведение** в пространството: равно е на **$0$** точно когато векторите $\vec{u}$ и $\vec{v}$ са перпендикулярни ($\vec{u} \perp \vec{v}$).`,
      },
      {
        symbol: String.raw`\vec{u} \times \vec{v}`,
        meaning: String.raw`**Векторно произведение** на два 3D вектора: нов вектор, перпендикулярен едновременно и на $\vec{u}$, и на $\vec{v}$, с дължина равна на лицето на успоредника им.`,
      },
      {
        symbol: String.raw`Ax + By + Cz + D = 0`,
        meaning: String.raw`**Общо уравнение на равнина**: коефициентите $(A, B, C)$ образуват **нормалния вектор** $\vec{n}$, перпендикулярен на равнината.`,
      },
      {
        symbol: String.raw`\vec{r}(t) = \vec{r}_0 + t\vec{v}`,
        meaning: String.raw`**Параметрично уравнение на права в 3D**: минава през началната точка $P_0$ с радиус-вектор $\vec{r}_0$ и се движи по направляващия вектор $\vec{v} = (v_1, v_2, v_3)$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Преходът от равнината към тримерното пространство разширява [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] и [[mathematics/geometry/analytic/vectors-in-the-plane|векторите]] с трета координата $z$, като две ключови геометрични идеи управляват всички 3D обекти:`,
    axiomsList: [
      String.raw`**Разстояние между две точки в 3D**: между $P_1(x_1, y_1, z_1)$ и $P_2(x_2, y_2, z_2)$ разстоянието е **$|P_1P_2| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$**, получено чрез двукратно прилагане на Питагоровата теорема.`,
      String.raw`**Равнина чрез точка и нормален вектор**: точката $P(x, y, z)$ лежи в равнината през $P_0(x_0, y_0, z_0)$ с нормала $\vec{n} = (A, B, C) \ne \vec{0}$ точно когато векторът $\overrightarrow{P_0P}$ е перпендикулярен на $\vec{n}$, тоест **$\vec{n} \cdot \overrightarrow{P_0P} = 0$**.`,
      String.raw`**Права в пространството**: в 3D едно уравнение задава равнина, а права се задава или **параметрично** $(x, y, z) = (x_0 + tv_1, y_0 + tv_2, z_0 + tv_3)$, или като **пресечница на две непаралелни равнини**.`,
      String.raw`**Сфера в пространството**: множеството от точки на разстояние $R$ от центъра $(a, b, c)$ има уравнение **$(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$**.`,
    ],
    theorem: String.raw`**Теорема за разстоянието от точка до равнина в 3D**: перпендикулярното разстояние $d$ от произволна точка $P_0(x_0, y_0, z_0)$ до равнината $\Pi:\ Ax + By + Cz + D = 0$ (с $\vec{n} = (A, B, C) \ne \vec{0}$) е равно точно на **$d = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Избор на произволна точка в равнината)**: избираме коя да е точка $Q(x_1, y_1, z_1)$, лежаща в равнината $\Pi$.`,
        formula: String.raw`Ax_1 + By_1 + Cz_1 + D = 0 \implies D = -(Ax_1 + By_1 + Cz_1)`,
        reason: String.raw`Това равенство позволява да изразим свободния член $D$ чрез координатите на точката $Q$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Векторна проекция върху нормалата $\vec{n}$)**: разстоянието $d$ от $P_0$ до равнината е дължината на ортогоналната проекция на вектора $\overrightarrow{QP_0}$ върху перпендикулярния вектор $\vec{n}$.`,
        formula: String.raw`d = \left|\operatorname{proj}_{\vec{n}}\overrightarrow{QP_0}\right| = \frac{|\vec{n} \cdot \overrightarrow{QP_0}|}{\|\vec{n}\|}`,
        reason: String.raw`Тъй като $\vec{n}$ сочи точно перпендикулярно на равнината, проекцията отделя само компонентата, перпендикулярна на $\Pi$ (виж и [[mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt|ортогонални проекции]]).`,
      },
      {
        step: String.raw`**Стъпка 3 (Пресмятане на числителя)**: заместваме $\overrightarrow{QP_0} = (x_0 - x_1, y_0 - y_1, z_0 - z_1)$ в скаларното произведение с $\vec{n} = (A, B, C)$.`,
        formula: String.raw`\vec{n} \cdot \overrightarrow{QP_0} = A(x_0 - x_1) + B(y_0 - y_1) + C(z_0 - z_1) = Ax_0 + By_0 + Cz_0 + D`,
        reason: String.raw`Използвахме $-(Ax_1 + By_1 + Cz_1) = D$ от Стъпка 1, затова крайният израз изобщо не зависи от избора на $Q$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Делене на дължината на нормалния вектор)**: заместваме $\|\vec{n}\| = \sqrt{A^2 + B^2 + C^2}$.`,
        formula: String.raw`d = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}`,
        reason: String.raw`Ако $P_0$ лежи в самата равнина, числителят е $0$ и получаваме $d = 0$, а петата на перпендикуляра е $H = P_0 - \frac{Ax_0 + By_0 + Cz_0 + D}{\|\vec{n}\|^2}\vec{n}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Ъгъл между две равнини',
        formula: String.raw`\cos\theta = \frac{|\vec{n}_1 \cdot \vec{n}_2|}{\|\vec{n}_1\|\,\|\vec{n}_2\|}`,
        text: String.raw`Острият ъгъл между две равнини съвпада с ъгъла между техните нормални вектори. Равнините са перпендикулярни точно когато **$\vec{n}_1 \cdot \vec{n}_2 = 0$**.`,
      },
      {
        title: 'Векторно произведение и нормала към три точки',
        formula: String.raw`\vec{n} = \overrightarrow{AB} \times \overrightarrow{AC}`,
        text: String.raw`Три неколинеарни точки $A, B, C$ определят единствена равнина, чиято нормала се намира веднага чрез векторното произведение на двата вектора в нея.`,
      },
      {
        title: 'Кръстосани прави в 3D',
        formula: String.raw`\text{в } \mathbb{R}^3:\ \text{пресичащи се, успоредни или кръстосани}`,
        text: String.raw`За разлика от равнината, две прави в пространството могат нито да се пресичат, нито да са успоредни (например релси на мост и пътят под него).`,
      },
      {
        title: 'Канонична връзка с 3D графика и трасиране на лъчи',
        formula: String.raw`\vec{n} \cdot (\vec{r}_0 + t\vec{v}) + D = 0 \implies t = -\frac{\vec{n}\cdot\vec{r}_0 + D}{\vec{n}\cdot\vec{v}}`,
        text: String.raw`Пресичането на светлинен лъч с триъгълник в компютърните игри и 3D рендеринга използва точно тази една-единствена формула.`,
      },
    ],
    examples: [
      String.raw`Намираме уравнението на равнината през $P_0(1, 2, -1)$ с нормала $\vec{n} = (2, -1, 3)$. Записваме $2(x - 1) - 1(y - 2) + 3(z + 1) = 0$. След разкриване на скобите получаваме **$2x - y + 3z + 3 = 0$**.`,
      String.raw`Изчисляваме разстоянието от точката $P_0(2, 1, 4)$ до равнината **$2x + y - 2z + 3 = 0$**. Дължината на нормалата е $\|\vec{n}\| = \sqrt{2^2 + 1^2 + (-2)^2} = \sqrt{9} =$ **$3$**. Числителят е $|2\cdot 2 + 1 - 2\cdot 4 + 3| = |4 + 1 - 8 + 3| =$ **$0$**, което показва, че точката $P_0$ лежи в самата равнина.`,
    ],
    exercises: [
      {
        question: String.raw`Намери разстоянието от точката $P(3, -1, 2)$ до равнината $2x - 2y + z - 4 = 0$.`,
        solution: String.raw`Нормалният вектор е $\vec{n} = (2, -2, 1)$ с дължина $\|\vec{n}\| = \sqrt{4 + 4 + 1} = \sqrt{9} = 3$. Пресмятаме числителя: $|2\cdot 3 - 2(-1) + 1\cdot 2 - 4| = |6 + 2 + 2 - 4| = 6$. Следователно разстоянието е $d = \frac{6}{3} =$ **$2$**.`,
      },
      {
        question: String.raw`Намери точката на пресичане на правата $\vec{r}(t) = (1, 0, 2) + t(2, 1, -1)$ с равнината $x + y + z = 7$.`,
        solution: String.raw`Заместваме координатите $x = 1 + 2t$, $y = t$, $z = 2 - t$ в уравнението на равнината: $(1 + 2t) + t + (2 - t) = 7 \implies 3 + 2t = 7 \implies t =$ **$2$**. Заместваме $t = 2$ обратно в правата и получаваме точката **$(5, 2, 0)$**.`,
      },
    ],
  },
  en: {
    title: '3D Analytic Geometry: Lines & Planes in Space',
    history: String.raw`In the [[mathematics/geometry/analytic/coordinate-plane|2D coordinate plane]], two numbers $(x, y)$ specify every point and one linear equation defines a line. Yet the physical world of architecture, aviation, robotics, and 3D computer graphics requires a **third axis $Oz$** for height. In **$1731$**, eighteen-year-old French mathematician **Alexis Clairaut** published the first systematic treatise on three-dimensional analytic geometry, showing that a single linear equation $Ax + By + Cz + D = 0$ defines an entire **plane in space**, whose orientation is completely fixed by one perpendicular normal vector.`,
    notation: [
      {
        symbol: String.raw`P(x, y, z)`,
        meaning: String.raw`**Point in 3D space $\mathbb{R}^3$**: specified by an ordered triple of coordinates along three mutually perpendicular axes $Ox$, $Oy$, and $Oz$.`,
      },
      {
        symbol: String.raw`\vec{u} \cdot \vec{v} = u_1 v_1 + u_2 v_2 + u_3 v_3`,
        meaning: String.raw`**Dot product** in 3D: equals **$0$** if and only if the vectors $\vec{u}$ and $\vec{v}$ are perpendicular ($\vec{u} \perp \vec{v}$).`,
      },
      {
        symbol: String.raw`\vec{u} \times \vec{v}`,
        meaning: String.raw`**Cross product** of two 3D vectors: produces a vector perpendicular to both $\vec{u}$ and $\vec{v}$ whose magnitude equals the area of their parallelogram.`,
      },
      {
        symbol: String.raw`Ax + By + Cz + D = 0`,
        meaning: String.raw`**General equation of a plane**: the coefficients $(A, B, C)$ form the **normal vector** $\vec{n}$ perpendicular to the plane.`,
      },
      {
        symbol: String.raw`\vec{r}(t) = \vec{r}_0 + t\vec{v}`,
        meaning: String.raw`**Parametric 3D line**: starts at point $P_0$ with position vector $\vec{r}_0$ and moves along direction vector $\vec{v} = (v_1, v_2, v_3)$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Moving from the plane into three-dimensional space extends the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]] and [[mathematics/geometry/analytic/vectors-in-the-plane|vectors]] by a third coordinate $z$, governed by four foundational descriptions:`,
    axiomsList: [
      String.raw`**3D Euclidean distance**: between $P_1(x_1, y_1, z_1)$ and $P_2(x_2, y_2, z_2)$, the distance is **$|P_1P_2| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$**, obtained by applying the Pythagorean theorem twice.`,
      String.raw`**Plane via point and normal**: a point $P(x, y, z)$ lies on the plane through $P_0(x_0, y_0, z_0)$ with normal $\vec{n} = (A, B, C) \ne \vec{0}$ if and only if $\overrightarrow{P_0P}$ is perpendicular to $\vec{n}$, meaning **$\vec{n} \cdot \overrightarrow{P_0P} = 0$**.`,
      String.raw`**Line in space**: in 3D, one linear equation defines a plane, so a line is described either **parametrically** $(x, y, z) = (x_0 + tv_1, y_0 + tv_2, z_0 + tv_3)$ or as the **intersection of two non-parallel planes**.`,
      String.raw`**Sphere in space**: all points at distance $R$ from center $(a, b, c)$ obey **$(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$**.`,
    ],
    theorem: String.raw`**3D Point-to-Plane Distance Theorem**: the perpendicular distance $d$ from any point $P_0(x_0, y_0, z_0)$ to the plane $\Pi:\ Ax + By + Cz + D = 0$ (with $\vec{n} = (A, B, C) \ne \vec{0}$) is exactly **$d = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Pick any reference point on the plane)**: choose any point $Q(x_1, y_1, z_1)$ lying on $\Pi$.`,
        formula: String.raw`Ax_1 + By_1 + Cz_1 + D = 0 \implies D = -(Ax_1 + By_1 + Cz_1)`,
        reason: String.raw`This identity lets us rewrite the constant term $D$ directly in terms of $Q$.`,
      },
      {
        step: String.raw`**Step 2 (Project orthogonally onto the normal $\vec{n}$)**: the shortest distance $d$ from $P_0$ to $\Pi$ is the length of the orthogonal projection of $\overrightarrow{QP_0}$ onto the perpendicular vector $\vec{n}$.`,
        formula: String.raw`d = \left|\operatorname{proj}_{\vec{n}}\overrightarrow{QP_0}\right| = \frac{|\vec{n} \cdot \overrightarrow{QP_0}|}{\|\vec{n}\|}`,
        reason: String.raw`Because $\vec{n}$ points directly away from the plane, projection isolates the perpendicular component (see [[mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt|orthogonal projections]]).`,
      },
      {
        step: String.raw`**Step 3 (Evaluate the dot product)**: substitute $\overrightarrow{QP_0} = (x_0 - x_1, y_0 - y_1, z_0 - z_1)$ into the dot product with $\vec{n} = (A, B, C)$.`,
        formula: String.raw`\vec{n} \cdot \overrightarrow{QP_0} = A(x_0 - x_1) + B(y_0 - y_1) + C(z_0 - z_1) = Ax_0 + By_0 + Cz_0 + D`,
        reason: String.raw`Using $-(Ax_1 + By_1 + Cz_1) = D$ from Step 1 eliminates the auxiliary point $Q$ completely.`,
      },
      {
        step: String.raw`**Step 4 (Divide by the normal length)**: substitute $\|\vec{n}\| = \sqrt{A^2 + B^2 + C^2}$.`,
        formula: String.raw`d = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}}`,
        reason: String.raw`When $P_0$ lies on the plane itself, the numerator vanishes and $d = 0$, while the foot of the perpendicular is $H = P_0 - \frac{Ax_0 + By_0 + Cz_0 + D}{\|\vec{n}\|^2}\vec{n}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Angle between two planes',
        formula: String.raw`\cos\theta = \frac{|\vec{n}_1 \cdot \vec{n}_2|}{\|\vec{n}_1\|\,\|\vec{n}_2\|}`,
        text: String.raw`The acute dihedral angle between two planes equals the angle between their normal vectors. Two planes are perpendicular precisely when **$\vec{n}_1 \cdot \vec{n}_2 = 0$**.`,
      },
      {
        title: 'Cross product and normal from three points',
        formula: String.raw`\vec{n} = \overrightarrow{AB} \times \overrightarrow{AC}`,
        text: String.raw`Any three non-collinear points $A, B, C$ fix a unique plane whose normal comes directly from the cross product of two edge vectors.`,
      },
      {
        title: 'Skew lines in 3D space',
        formula: String.raw`\text{in } \mathbb{R}^3:\ \text{intersecting, parallel, or skew}`,
        text: String.raw`Unlike in 2D, two lines in 3D can neither intersect nor be parallel (like an overpass bridge and the road running beneath it).`,
      },
      {
        title: 'Ray-plane intersection in 3D graphics',
        formula: String.raw`\vec{n} \cdot (\vec{r}_0 + t\vec{v}) + D = 0 \implies t = -\frac{\vec{n}\cdot\vec{r}_0 + D}{\vec{n}\cdot\vec{v}}`,
        text: String.raw`Every ray tracer and 3D game engine finds where a light ray hits a triangle surface using this exact single formula.`,
      },
    ],
    examples: [
      String.raw`Find the plane through $P_0(1, 2, -1)$ with normal $\vec{n} = (2, -1, 3)$. Write $2(x - 1) - 1(y - 2) + 3(z + 1) = 0$. Expanding gives **$2x - y + 3z + 3 = 0$**.`,
      String.raw`Compute the distance from $P_0(2, 1, 4)$ to the plane **$2x + y - 2z + 3 = 0$**. The normal length is $\|\vec{n}\| = \sqrt{2^2 + 1^2 + (-2)^2} = \sqrt{9} =$ **$3$**. The numerator is $|2\cdot 2 + 1 - 2\cdot 4 + 3| = |4 + 1 - 8 + 3| =$ **$0$**, proving that $P_0$ lies directly on the plane.`,
    ],
    exercises: [
      {
        question: String.raw`Find the perpendicular distance from $P(3, -1, 2)$ to the plane $2x - 2y + z - 4 = 0$.`,
        solution: String.raw`The normal vector is $\vec{n} = (2, -2, 1)$ with length $\|\vec{n}\| = \sqrt{4 + 4 + 1} = 3$. Evaluate the numerator: $|2\cdot 3 - 2(-1) + 1\cdot 2 - 4| = |6 + 2 + 2 - 4| = 6$. Therefore $d = \frac{6}{3} =$ **$2$**.`,
      },
      {
        question: String.raw`Find where the line $\vec{r}(t) = (1, 0, 2) + t(2, 1, -1)$ intersects the plane $x + y + z = 7$.`,
        solution: String.raw`Substitute $x = 1 + 2t$, $y = t$, $z = 2 - t$ into the plane equation: $(1 + 2t) + t + (2 - t) = 7 \implies 3 + 2t = 7 \implies t =$ **$2$**. Substituting $t = 2$ back into the line gives the intersection point **$(5, 2, 0)$**.`,
      },
    ],
  },
  interactive: {
    type: 'plane-distance-3d-lab',
    title: {
      bg: 'Разстояние от точка до равнина в 3D пространството',
      en: '3D Point-to-Plane Distance & Projection Explorer',
    },
    intro: {
      bg: String.raw`Променяй координатите на точката $P_0(x_0, y_0, z_0)$ и нормалния вектор $\vec{n} = (A, B, C)$ на равнината, за да видиш перпендикулярната проекция $H$ и точното разстояние $d$.`,
      en: String.raw`Adjust the point $P_0(x_0, y_0, z_0)$ and plane normal $\vec{n} = (A, B, C)$ to inspect the orthogonal projection foot $H$ and exact distance $d$.`,
    },
  },
};
