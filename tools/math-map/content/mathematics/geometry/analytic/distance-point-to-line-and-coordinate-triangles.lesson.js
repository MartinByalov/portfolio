// Lesson: Point-to-Line Distance, Segment Division, and Coordinate Triangle Area (BG + EN)
export default {
  meta: {
    id: 'distance-point-to-line-and-coordinate-triangles',
    order: 2.5,
    year: 1861,
    yearLabel: { bg: '1861 г.', en: '1861' },
    figure: { bg: 'Ото Хесе', en: 'Otto Hesse' },
    timelineNote: {
      bg: 'Немският математик Ото Хесе формулира нормалната форма на права и точната формула за разстояние от точка до права в координати.',
      en: 'German mathematician Otto Hesse establishes the Hesse normal form and the exact coordinate formula for point-to-line distance.',
    },
    historyImage: {
      wikiTitle: 'Otto_Hesse',
      caption: {
        bg: 'Лудвиг Ото Хесе (1811 - 1874), автор на нормалното уравнение на правата и формулата за разстояние от точка до права.',
        en: 'Ludwig Otto Hesse (1811 - 1874), creator of Hesse normal form for point-to-line distance.',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/coordinate-plane',
      'mathematics/geometry/analytic/line-equation',
      'mathematics/geometry/analytic/vectors-in-the-plane',
    ],
    next: [
      'mathematics/geometry/analytic/circle-equation',
      'mathematics/geometry/analytic/analytic-geometry-3d',
    ],
  },
  bg: {
    title: 'Разстояние от точка до права, деление на отсечка и лице по координати',
    history: String.raw`Когато знаем [[mathematics/geometry/analytic/line-equation|уравнението на една права]] $Ax + By + C = 0$ и координатите на точка $P(x_0, y_0)$ извън нея, как да намерим най-късото разстояние до правата, без да търсим петата на перпендикуляра на ръка? През **$1861$ г.** немският математик **Ото Хесе** показва елегантна формула, която пресмята това разстояние с едно единствено заместване! Заедно с формулите за **деление на отсечка в дадено отношение**, **медицентър** и **лице на триъгълник по координати**, тя превръща почти всяка задача по аналитична геометрия в чиста аритметика.`,
    notation: [
      {
        symbol: String.raw`d(P, \ell) = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}`,
        meaning: String.raw`**Разстояние от точка $P(x_0, y_0)$ до права $\ell: Ax + By + C = 0$**: заместваме точката в уравнението на правата и делим на дължината на нормалния вектор $\vec{n} = (A, B)$.`,
      },
      {
        symbol: String.raw`M\left(\frac{n x_1 + m x_2}{m + n},\, \frac{n y_1 + m y_2}{m + n}\right)`,
        meaning: String.raw`**Деление на отсечка $AB$ в отношение $AM : MB = m : n$**: претеглено средно на координатите на краищата $A$ и $B$.`,
      },
      {
        symbol: String.raw`G\left(\frac{x_1 + x_2 + x_3}{3},\, \frac{y_1 + y_2 + y_3}{3}\right)`,
        meaning: String.raw`**Медицентър (център на тежестта) $G$ на $\triangle ABC$**: средното аритметично на координатите на трите върха.`,
      },
      {
        symbol: String.raw`S = \frac{1}{2}\big|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\big|`,
        meaning: String.raw`**Лице на $\triangle ABC$ по координати (формула на връзките за обувки)**: дава точното лице без да търсим височини и ъгли.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четири основни инструмента дават пълна власт над точки, прави и триъгълници в координатната равнина:`,
    axiomsList: [
      String.raw`**Нормален вектор на права**: за правата $Ax + By + C = 0$ векторът $\vec{n} = (A, B)$ е винаги **перпендикулярен** на правата.`,
      String.raw`**Разстояние между две успоредни прави**: при $Ax + By + C_1 = 0$ и $Ax + By + C_2 = 0$ (с еднакви $A$ и $B$!) разстоянието е $d = \frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}}$.`,
      String.raw`**Проверка за колинеарност**: три точки $A, B, C$ лежат на една права точно когато координатното лице на $\triangle ABC$ е равно на **$0$**.`,
      String.raw`**Среда като частен случай**: при $m = n = 1$ формулата за деление на отсечка се свежда до познатата среда $M\left(\frac{x_1+x_2}{2}, \frac{y_1+y_2}{2}\right)$.`,
    ],
    theorem: String.raw`**Теорема (Формула на Хесе за разстояние от точка до права)**: разстоянието от произволна точка $P(x_0, y_0)$ до правата $\ell: Ax + By + C = 0$ ($A^2 + B^2 > 0$) е точно **$d(P, \ell) = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}$**.`,
    proof: [
      {
        step: String.raw`Избираме произволна точка $Q(x_1, y_1)$ върху правата $\ell$ и означаваме с $H$ петата на перпендикуляра от $P$ към $\ell$.`,
        formula: String.raw`A x_1 + B y_1 + C = 0, \qquad \vec{n} = (A, B) \perp \ell`,
        reason: String.raw`За всяка друга точка $Q'(x', y')$ от правата имаме $A(x' - x_1) + B(y' - y_1) = 0$, тоест $\vec{n} \cdot \overrightarrow{QQ'} = 0$, затова $\vec{n}$ е перпендикулярен на $\ell$.`,
      },
      {
        step: String.raw`Векторът $\overrightarrow{HP}$ е успореден на нормалния вектор $\vec{n}$, затова дължината му $d = |\overrightarrow{HP}|$ е абсолютната стойност на проекцията на $\overrightarrow{QP}$ върху $\vec{n}$.`,
        formula: String.raw`d = |\overrightarrow{HP}| = \frac{|\overrightarrow{QP} \cdot \vec{n}|}{|\vec{n}|}`,
        reason: String.raw`По дефиниция на [[mathematics/geometry/analytic/vectors-in-the-plane|скаларното произведение]] $\overrightarrow{QP} \cdot \vec{n} = |\overrightarrow{QP}|\,|\vec{n}|\cos\theta$, а $|\overrightarrow{QP}|\,|\cos\theta|$ е точно дължината на перпендикуляра $PH$.`,
      },
      {
        step: String.raw`Пресмятаме скаларното произведение $\overrightarrow{QP} \cdot \vec{n}$ в координати, като използваме $\overrightarrow{QP} = (x_0 - x_1,\, y_0 - y_1)$.`,
        formula: String.raw`\overrightarrow{QP} \cdot \vec{n} = A(x_0 - x_1) + B(y_0 - y_1) = (A x_0 + B y_0) - (A x_1 + B y_1)`,
        reason: String.raw`Разкриваме скобите и групираме членовете на точката $P$ отделно от тези на $Q$.`,
      },
      {
        step: String.raw`Понеже $Q \in \ell$, знаем $A x_1 + B y_1 = -C$. Заместваме и делим на $|\vec{n}| = \sqrt{A^2 + B^2}$.`,
        formula: String.raw`d(P, \ell) = \frac{|A x_0 + B y_0 - (-C)|}{\sqrt{A^2 + B^2}} = \frac{|A x_0 + B y_0 + C|}{\sqrt{A^2 + B^2}}`,
        reason: String.raw`Изборът на $Q$ напълно изчезва и остава универсалната формула на Хесе.`,
      },
    ],
    keyProperties: [
      {
        title: 'Условие за допиране на окръжност',
        formula: String.raw`d(O, \ell) = R \iff \text{правата } \ell \text{ се допира до окръжността}`,
        text: String.raw`Формулата на Хесе проверява мигновено дали права пресича, допира или не среща дадена окръжност.`,
      },
      {
        title: 'Внимание при успоредни прави',
        formula: String.raw`3x + 4y - 2 = 0 \text{ и } 3x + 4y + 8 = 0 \implies d = \frac{|-2 - 8|}{\sqrt{3^2+4^2}} = 2`,
        text: String.raw`Преди да приложиш $\frac{|C_1 - C_2|}{\sqrt{A^2+B^2}}$, изравни коефициентите $A$ и $B$ в двете уравнения!`,
      },
      {
        title: 'Медицентърът дели медианата 2 : 1',
        formula: String.raw`G = \frac{1 \cdot A + 2 \cdot M_{BC}}{1 + 2} = \frac{A + B + C}{3}`,
        text: String.raw`Формулата за деление на отсечка в отношение $2 : 1$ извежда директно координатите на медицентъра $G$.`,
      },
      {
        title: 'Триъгълник с връх в началото O(0, 0)',
        formula: String.raw`S_{\triangle OAB} = \frac{1}{2}|x_1 y_2 - x_2 y_1|`,
        text: String.raw`Когато един от върховете е $(0, 0)$, формулата за лице се опростява до половината от модула на $2\times 2$ детерминантата.`,
      },
    ],
    examples: [
      String.raw`**Разстояние от точка до права**: намери разстоянието от $P(4, 1)$ до правата $3x - 4y + 7 = 0$. Заместваме в формулата на Хесе: $d = \frac{|3\cdot 4 - 4\cdot 1 + 7|}{\sqrt{3^2 + (-4)^2}} = \frac{|12 - 4 + 7|}{5} = \frac{15}{5} = \mathbf{3}$.`,
      String.raw`**Деление на отсечка в отношение $2 : 3$**: дадени са $A(1, 2)$ и $B(11, 7)$. Намери точката $M$ от $AB$ с $AM : MB = 2 : 3$. Прилагаме $x_M = \frac{3\cdot 1 + 2\cdot 11}{2 + 3} = \frac{25}{5} = 5$ и $y_M = \frac{3\cdot 2 + 2\cdot 7}{5} = \frac{20}{5} = 4$, затова **$M(5, 4)$**.`,
      String.raw`**Лице на триъгълник по координати**: намери лицето на $\triangle ABC$ с върхове $A(1, 1)$, $B(5, 2)$, $C(3, 6)$. Пресмятаме $S = \frac{1}{2}|1(2 - 6) + 5(6 - 1) + 3(1 - 2)| = \frac{1}{2}|-4 + 25 - 3| = \frac{18}{2} = \mathbf{9}$.`,
    ],
    exercises: [
      {
        question: String.raw`Намери разстоянието между двете успоредни прави **$6x + 8y - 5 = 0$** и **$3x + 4y + 10 = 0$**.`,
        solution: String.raw`Първо изравняваме коефициентите, като умножим второто уравнение по $2$: $6x + 8y + 20 = 0$. Тогава $d = \frac{|-5 - 20|}{\sqrt{6^2 + 8^2}} = \frac{25}{10} = \mathbf{2.5}$.`,
      },
      {
        question: String.raw`Намери медицентъра $G$ и лицето $S$ на триъгълника с върхове **$A(0, 0)$**, **$B(6, 2)$** и **$C(3, 7)$**.`,
        solution: String.raw`Медицентърът е $G\left(\frac{0+6+3}{3},\, \frac{0+2+7}{3}\right) = \mathbf{G(3, 3)}$. Тъй като $A$ е в началото, лицето е $S = \frac{1}{2}|6 \cdot 7 - 2 \cdot 3| = \frac{1}{2}|42 - 6| = \mathbf{18}$.`,
      },
    ],
  },
  en: {
    title: 'Point-to-Line Distance, Segment Division, and Coordinate Triangle Area',
    history: String.raw`Given the [[mathematics/geometry/analytic/line-equation|equation of a line]] $Ax + By + C = 0$ and a point $P(x_0, y_0)$ off it, how do you find the shortest distance without solving for the foot of the perpendicular first? In **$1861$**, German mathematician **Otto Hesse** established a one-line formula that yields the distance by direct substitution! Paired with **section division**, **centroid**, and **shoelace triangle area**, it turns coordinate geometry problems into crisp arithmetic.`,
    notation: [
      {
        symbol: String.raw`d(P, \ell) = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}`,
        meaning: String.raw`**Distance from $P(x_0, y_0)$ to $\ell: Ax + By + C = 0$**: substitute $P$ into the line equation and divide by the normal length $|\vec{n}| = \sqrt{A^2 + B^2}$.`,
      },
      {
        symbol: String.raw`M\left(\frac{n x_1 + m x_2}{m + n},\, \frac{n y_1 + m y_2}{m + n}\right)`,
        meaning: String.raw`**Section formula ($AM : MB = m : n$)**: weighted average of the endpoints $A(x_1, y_1)$ and $B(x_2, y_2)$.`,
      },
      {
        symbol: String.raw`G\left(\frac{x_1 + x_2 + x_3}{3},\, \frac{y_1 + y_2 + y_3}{3}\right)`,
        meaning: String.raw`**Centroid $G$ of $\triangle ABC$**: the arithmetic mean of the three vertices’ coordinates.`,
      },
      {
        symbol: String.raw`S = \frac{1}{2}\big|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\big|`,
        meaning: String.raw`**Coordinate triangle area (Shoelace formula)**: exact area directly from the three vertex coordinates.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four core tools give complete command over points, lines, and triangles in the plane:`,
    axiomsList: [
      String.raw`**Normal vector of a line**: for $Ax + By + C = 0$, the vector $\vec{n} = (A, B)$ is always **perpendicular** to the line.`,
      String.raw`**Distance between parallel lines**: for $Ax + By + C_1 = 0$ and $Ax + By + C_2 = 0$ (matching $A, B$), the distance is $d = \frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}}$.`,
      String.raw`**Collinearity test**: three points $A, B, C$ lie on a single line if and only if their coordinate triangle area equals **$0$**.`,
      String.raw`**Midpoint special case**: setting $m = n = 1$ in the section formula recovers the midpoint $M\left(\frac{x_1+x_2}{2}, \frac{y_1+y_2}{2}\right)$.`,
    ],
    theorem: String.raw`**Theorem (Hesse Point-to-Line Distance Formula)**: the perpendicular distance from $P(x_0, y_0)$ to the line $\ell: Ax + By + C = 0$ ($A^2 + B^2 > 0$) is **$d(P, \ell) = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}$**.`,
    proof: [
      {
        step: String.raw`Pick any point $Q(x_1, y_1)$ on the line $\ell$, and let $H$ be the foot of the perpendicular from $P$ to $\ell$.`,
        formula: String.raw`A x_1 + B y_1 + C = 0, \qquad \vec{n} = (A, B) \perp \ell`,
        reason: String.raw`For any other point $Q'(x', y') \in \ell$, subtracting the equations gives $A(x' - x_1) + B(y' - y_1) = 0$, so $\vec{n} \perp \ell$.`,
      },
      {
        step: String.raw`Since $\overrightarrow{HP}$ is parallel to $\vec{n}$, its length $d = |\overrightarrow{HP}|$ equals the magnitude of the projection of $\overrightarrow{QP}$ onto $\vec{n}$.`,
        formula: String.raw`d = |\overrightarrow{HP}| = \frac{|\overrightarrow{QP} \cdot \vec{n}|}{|\vec{n}|}`,
        reason: String.raw`From the [[mathematics/geometry/analytic/vectors-in-the-plane|dot product]] $\overrightarrow{QP} \cdot \vec{n} = |\overrightarrow{QP}|\,|\vec{n}|\cos\theta$, dividing by $|\vec{n}|$ isolates the perpendicular leg $PH$.`,
      },
      {
        step: String.raw`Expand the dot product $\overrightarrow{QP} \cdot \vec{n}$ in coordinates using $\overrightarrow{QP} = (x_0 - x_1,\, y_0 - y_1)$.`,
        formula: String.raw`\overrightarrow{QP} \cdot \vec{n} = A(x_0 - x_1) + B(y_0 - y_1) = (A x_0 + B y_0) - (A x_1 + B y_1)`,
        reason: String.raw`Grouping terms separates the coordinates of $P$ from those of $Q$.`,
      },
      {
        step: String.raw`Because $Q \in \ell$, substitute $A x_1 + B y_1 = -C$ and divide by $|\vec{n}| = \sqrt{A^2 + B^2}$.`,
        formula: String.raw`d(P, \ell) = \frac{|A x_0 + B y_0 - (-C)|}{\sqrt{A^2 + B^2}} = \frac{|A x_0 + B y_0 + C|}{\sqrt{A^2 + B^2}}`,
        reason: String.raw`The auxiliary point $Q$ cancels out completely, leaving Hesse’s exact distance formula.`,
      },
    ],
    keyProperties: [
      {
        title: 'Circle tangency test',
        formula: String.raw`d(O, \ell) = R \iff \ell \text{ is tangent to the circle}`,
        text: String.raw`Hesse’s formula immediately tells whether a line intersects, touches, or misses a circle.`,
      },
      {
        title: 'Match A and B for parallel lines',
        formula: String.raw`3x + 4y - 2 = 0 \text{ and } 3x + 4y + 8 = 0 \implies d = \frac{|-2 - 8|}{\sqrt{3^2+4^2}} = 2`,
        text: String.raw`Always scale one equation so both parallel lines share identical $A$ and $B$ before subtracting $C_1 - C_2$.`,
      },
      {
        title: 'Centroid divides median 2 : 1',
        formula: String.raw`G = \frac{1 \cdot A + 2 \cdot M_{BC}}{1 + 2} = \frac{A + B + C}{3}`,
        text: String.raw`Applying the section formula in ratio $2 : 1$ derives the centroid coordinates in one line.`,
      },
      {
        title: 'Triangle anchored at the origin',
        formula: String.raw`S_{\triangle OAB} = \frac{1}{2}|x_1 y_2 - x_2 y_1|`,
        text: String.raw`When one vertex is $(0, 0)$, the area simplifies to half the absolute value of a $2\times 2$ determinant.`,
      },
    ],
    examples: [
      String.raw`**Point to line**: find the distance from $P(4, 1)$ to $3x - 4y + 7 = 0$. Hesse’s formula gives $d = \frac{|3(4) - 4(1) + 7|}{\sqrt{3^2 + (-4)^2}} = \frac{15}{5} = \mathbf{3}$.`,
      String.raw`**Section point ($2 : 3$)**: for $A(1, 2)$ and $B(11, 7)$, the point $M$ with $AM : MB = 2 : 3$ has $x_M = \frac{3(1) + 2(11)}{5} = 5$ and $y_M = \frac{3(2) + 2(7)}{5} = 4$, so **$M(5, 4)$**.`,
      String.raw`**Coordinate area**: for $A(1, 1)$, $B(5, 2)$, $C(3, 6)$, $S = \frac{1}{2}|1(2 - 6) + 5(6 - 1) + 3(1 - 2)| = \frac{18}{2} = \mathbf{9}$.`,
    ],
    exercises: [
      {
        question: String.raw`Find the distance between the parallel lines **$6x + 8y - 5 = 0$** and **$3x + 4y + 10 = 0$**.`,
        solution: String.raw`Multiply the second equation by $2$ to get $6x + 8y + 20 = 0$. Then $d = \frac{|-5 - 20|}{\sqrt{6^2 + 8^2}} = \frac{25}{10} = \mathbf{2.5}$.`,
      },
      {
        question: String.raw`Find the centroid $G$ and area $S$ of the triangle with vertices **$A(0, 0)$**, **$B(6, 2)$**, and **$C(3, 7)$**.`,
        solution: String.raw`Centroid: $G\left(\frac{0+6+3}{3}, \frac{0+2+7}{3}\right) = \mathbf{G(3, 3)}$. Area: $S = \frac{1}{2}|6(7) - 2(3)| = \frac{36}{2} = \mathbf{18}$.`,
      },
    ],
  },
  interactive: {
    type: 'point-line-area-lab',
    title: {
      bg: 'Лаборатория за разстояние от точка до права и лице на триъгълник',
      en: 'Point-to-Line Distance & Coordinate Area Lab',
    },
    intro: {
      bg: String.raw`Променяй координатите на точката $P(x_0, y_0)$ и правата $Ax + By + C = 0$, за да видиш перпендикуляра $PH$, точното разстояние по Хесе и лицето на триъгълника $\triangle ABP$.`,
      en: String.raw`Move point $P(x_0, y_0)$ and adjust line $Ax + By + C = 0$ to watch the perpendicular foot $H$, exact Hesse distance, and triangle $\triangle ABP$ area update live.`,
    },
  },
};
