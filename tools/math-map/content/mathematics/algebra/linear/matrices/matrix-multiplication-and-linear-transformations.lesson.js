// Lesson: Matrix Multiplication and Linear Transformations (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'matrix-multiplication-and-linear-transformations',
    order: 0.3,
    year: 1844,
    yearLabel: { bg: '1844 г.', en: '1844' },
    figure: { bg: 'Готхолд Айзенщайн', en: 'Gotthold Eisenstein' },
    timelineNote: {
      bg: 'Готхолд Айзенщайн изучава как се комбинират две линейни замествания и забелязва, че редът им има значение. Това е зародишът на умножението на матрици.',
      en: 'Gotthold Eisenstein studies how two linear substitutions combine and notices that their order matters. This is the seed of matrix multiplication.',
    },
    historyImage: {
      wikiTitle: 'Gotthold_Eisenstein',
      caption: {
        bg: 'Готхолд Айзенщайн (1823 - 1852), немски математик',
        en: 'Gotthold Eisenstein (1823 - 1852), German mathematician',
      },
    },
    prerequisites: ['mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence'],
    next: ['mathematics/algebra/linear/matrices/determinants-and-inverses'],
  },
  bg: {
    title: 'Умножение на матрици и линейни трансформации',
    history: String.raw`През **1844 г.** младият немски математик Готхолд Айзенщайн изучава линейни замествания, при които нови променливи се изразяват чрез стари. Когато приложи две такива замествания едно след друго, той забелязва нещо важно: **редът има значение**, защото „първо едното, после другото“ не е същото като „първо другото, после едното“. Около петнадесет години по-късно Артър Кейли оформя тази идея в цяла алгебра на таблиците от числа, описана в урока за [[mathematics/algebra/linear/matrices/determinants-and-inverses|детерминантите и обратната матрица]]. Правилото „ред по стълб“ изглежда странно, но не е измислено произволно. То е точно това, което получаваме, когато вържем две [[mathematics/geometry/analytic/vectors-in-the-plane|векторни]] трансформации една след друга.`,
    notation: [
      {
        symbol: String.raw`A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}`,
        meaning: String.raw`Матрица $2 \times 2$: таблица с **два реда** и **два стълба**. Първият стълб е $\binom{a}{c}$, вторият е $\binom{b}{d}$.`,
      },
      {
        symbol: String.raw`T_A(\vec{x}) = A\vec{x}`,
        meaning: String.raw`**Трансформацията**, зададена от $A$: тя взима вектор $\vec{x}$ и връща новия вектор $A\vec{x}$.`,
      },
      {
        symbol: String.raw`\vec{e}_1,\ \vec{e}_2`,
        meaning: String.raw`**Базисните вектори** на равнината: $\vec{e}_1 = (1, 0)$ сочи надясно, $\vec{e}_2 = (0, 1)$ сочи нагоре.`,
      },
      {
        symbol: String.raw`T_A \circ T_B`,
        meaning: String.raw`**Композиция**: първо се прилага $T_B$, после $T_A$. Четем отдясно наляво.`,
      },
      {
        symbol: String.raw`AB`,
        meaning: String.raw`**Произведение на матрици**: матрицата на композицията $T_A \circ T_B$. Първо действа $B$, после $A$.`,
      },
      {
        symbol: String.raw`I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}`,
        meaning: String.raw`**Единична матрица**: трансформацията, която не променя нито един вектор.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всяка матрица $A$ задава **трансформация** $T_A(\vec{x}) = A\vec{x}$ на равнината, където $A\vec{x}$ се пресмята като $\begin{pmatrix} a & b \\ c & d \end{pmatrix}\binom{x}{y} = \binom{ax + by}{cx + dy}$. Тази трансформация е **линейна**, тоест запазва правите през началото и равните разстояния между успоредни прави. Формално това са три свойства:`,
    axiomsList: [
      String.raw`**Събиране**: $T(\vec{u} + \vec{v}) = T(\vec{u}) + T(\vec{v})$ за всеки два вектора.`,
      String.raw`**Умножение с число**: $T(\lambda\vec{u}) = \lambda\, T(\vec{u})$ за всяко число $\lambda$.`,
      String.raw`**Стълбовете са образите на базиса**: първият стълб на $A$ е $T_A(\vec{e}_1)$, а вторият е $T_A(\vec{e}_2)$.`,
    ],
    theorem: String.raw`Ако $A$ и $B$ са матрици $2 \times 2$, то композицията $T_A \circ T_B$ е линейна трансформация и нейната матрица е **произведението $AB$**, чиито елементи се пресмятат по правилото „**ред по стълб**“: $(AB)_{ij} = a_{i1} b_{1j} + a_{i2} b_{2j}$.`,
    proof: [
      {
        step: String.raw`Композицията на две линейни трансформации е линейна и се определя напълно от образите на $\vec{e}_1$ и $\vec{e}_2$.`,
        formula: String.raw`T(\vec{x}) = T(x\vec{e}_1 + y\vec{e}_2) = x\,T(\vec{e}_1) + y\,T(\vec{e}_2)`,
        reason: String.raw`Всеки вектор се записва като $x\vec{e}_1 + y\vec{e}_2$. От линейността на $T_B$ и после на $T_A$ следва $T_A(T_B(\vec{u} + \vec{v})) = T_A(T_B\vec{u} + T_B\vec{v}) = T_A(T_B\vec{u}) + T_A(T_B\vec{v})$, а числата се изнасят по същия начин. Затова е достатъчно да знаем какво става само с $\vec{e}_1$ и $\vec{e}_2$.`,
      },
      {
        step: String.raw`Нека $B = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$. Първо прилагаме $T_B$ към двата базисни вектора.`,
        formula: String.raw`T_B(\vec{e}_1) = \binom{p}{r}, \qquad T_B(\vec{e}_2) = \binom{q}{s}`,
        reason: String.raw`Според третото свойство образите на базисните вектори са точно стълбовете на $B$.`,
      },
      {
        step: String.raw`Върху получените два вектора прилагаме $T_A$, където $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$.`,
        formula: String.raw`A\binom{p}{r} = \binom{ap + br}{cp + dr}, \qquad A\binom{q}{s} = \binom{aq + bs}{cq + ds}`,
        reason: String.raw`Прилагаме правилото $A\binom{x}{y} = \binom{ax + by}{cx + dy}$ поотделно към всеки от двата вектора.`,
      },
      {
        step: String.raw`Получените два вектора са образите на $\vec{e}_1$ и $\vec{e}_2$ при композицията, затова те са нейните стълбове.`,
        formula: String.raw`AB = \begin{pmatrix} ap + br & aq + bs \\ cp + dr & cq + ds \end{pmatrix}`,
        reason: String.raw`Елементът на ред $i$ и стълб $j$ е ред $i$ на $A$, умножен по стълб $j$ на $B$. Така „ред по стълб“ не е уговорка, а следствие от това, че първо действа $B$, а после $A$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Редът има значение',
        formula: String.raw`AB \neq BA \text{ (най-често)}`,
        text: String.raw`Завъртане на $90^\circ$ и после огледало не дава същото като огледало и после завъртане. Затова при матрици **не можем** да разменяме множителите.`,
      },
      {
        title: 'Асоциативност',
        formula: String.raw`(AB)C = A(BC)`,
        text: String.raw`Скобите могат да се слагат където искаме, защото и двете страни означават „първо $C$, после $B$, после $A$“. Поради това записваме просто $ABC$.`,
      },
      {
        title: 'Единична матрица',
        formula: String.raw`AI = IA = A`,
        text: String.raw`Трансформацията, която не прави нищо, не променя резултата, когато я добавим преди или след $A$. Тя е аналогът на числото $1$.`,
      },
      {
        title: 'Обръщане на произведение',
        formula: String.raw`(AB)^{-1} = B^{-1}A^{-1}`,
        text: String.raw`Ако $A$ и $B$ са обратими, връщането назад става в **обратен ред**, както при обувките: обува се първо чорапът, после обувката, а събува се първо обувката. Още по темата в урока за [[mathematics/algebra/linear/matrices/determinants-and-inverses|детерминантите и обратната матрица]].`,
      },
    ],
    examples: [
      String.raw`Нека $A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ разтяга по осите, а $B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ срязва. Тогава **$AB = \begin{pmatrix} 2 & 2 \\ 0 & 3 \end{pmatrix}$**, а **$BA = \begin{pmatrix} 2 & 3 \\ 0 & 3 \end{pmatrix}$**. Двете произведения се различават.`,
      String.raw`Образът на вектора $\binom{1}{1}$ при $AB$ от предния пример е $\binom{2 \cdot 1 + 2 \cdot 1}{0 \cdot 1 + 3 \cdot 1} = \binom{4}{3}$. Същото получаваме стъпка по стъпка: $B\binom{1}{1} = \binom{2}{1}$ и $A\binom{2}{1} = \binom{4}{3}$.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни $AB$ за $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ и $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Какво прави умножението отдясно с $B$?`,
        solution: String.raw`Редовете на $A$ умножаваме по стълбовете на $B$ и получаваме **$AB = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$**. Стълбовете на $A$ са разменени, тоест $B$ разменя стълбовете, когато стои отдясно.`,
      },
      {
        question: String.raw`Пресметни $A^2$ за $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ (завъртане на $90^\circ$). Какво завъртане е $A^2$?`,
        solution: String.raw`Получаваме **$A^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}$**. Две завъртания на $90^\circ$ правят завъртане на $180^\circ$, което обръща всеки вектор в противоположния.`,
      },
      {
        question: String.raw`Верно ли е, че $AB = BA$ за $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ и $B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$?`,
        solution: String.raw`Не е верно. Пресмятаме **$AB = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$** и **$BA = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$**. Матриците са различни, затова редът има значение.`,
      },
    ],
  },
  en: {
    title: 'Matrix Multiplication and Linear Transformations',
    history: String.raw`In **1844**, the young German mathematician Gotthold Eisenstein studied linear substitutions, where new variables are written in terms of old ones. When he applied two such substitutions one after the other, he noticed something important: **the order matters**, because "first one, then the other" is not the same as "first the other, then the one". About fifteen years later Arthur Cayley shaped this idea into a full algebra of tables of numbers, described in the lesson on [[mathematics/algebra/linear/matrices/determinants-and-inverses|determinants and matrix inverses]]. The "row times column" rule looks strange, but it is not arbitrary. It is exactly what we get when we chain two [[mathematics/geometry/analytic/vectors-in-the-plane|vector]] transformations one after another.`,
    notation: [
      {
        symbol: String.raw`A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}`,
        meaning: String.raw`A $2 \times 2$ matrix: a table with **two rows** and **two columns**. The first column is $\binom{a}{c}$ and the second is $\binom{b}{d}$.`,
      },
      {
        symbol: String.raw`T_A(\vec{x}) = A\vec{x}`,
        meaning: String.raw`The **transformation** given by $A$: it takes a vector $\vec{x}$ and returns the new vector $A\vec{x}$.`,
      },
      {
        symbol: String.raw`\vec{e}_1,\ \vec{e}_2`,
        meaning: String.raw`The **basis vectors** of the plane: $\vec{e}_1 = (1, 0)$ points right and $\vec{e}_2 = (0, 1)$ points up.`,
      },
      {
        symbol: String.raw`T_A \circ T_B`,
        meaning: String.raw`**Composition**: first apply $T_B$, then $T_A$. We read from right to left.`,
      },
      {
        symbol: String.raw`AB`,
        meaning: String.raw`The **matrix product**: the matrix of the composition $T_A \circ T_B$. First $B$ acts, then $A$.`,
      },
      {
        symbol: String.raw`I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}`,
        meaning: String.raw`The **identity matrix**: the transformation that leaves every vector unchanged.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Every matrix $A$ defines a **transformation** $T_A(\vec{x}) = A\vec{x}$ of the plane, where $A\vec{x}$ is computed as $\begin{pmatrix} a & b \\ c & d \end{pmatrix}\binom{x}{y} = \binom{ax + by}{cx + dy}$. This transformation is **linear**, meaning it keeps lines through the origin straight and evenly spaced. Formally these are three properties:`,
    axiomsList: [
      String.raw`**Addition**: $T(\vec{u} + \vec{v}) = T(\vec{u}) + T(\vec{v})$ for any two vectors.`,
      String.raw`**Scaling**: $T(\lambda\vec{u}) = \lambda\, T(\vec{u})$ for any number $\lambda$.`,
      String.raw`**Columns are the images of the basis**: the first column of $A$ is $T_A(\vec{e}_1)$ and the second is $T_A(\vec{e}_2)$.`,
    ],
    theorem: String.raw`If $A$ and $B$ are $2 \times 2$ matrices, then the composition $T_A \circ T_B$ is a linear transformation and its matrix is the **product $AB$**, whose entries follow the "**row times column**" rule: $(AB)_{ij} = a_{i1} b_{1j} + a_{i2} b_{2j}$.`,
    proof: [
      {
        step: String.raw`A composition of two linear transformations is linear, and it is completely determined by the images of $\vec{e}_1$ and $\vec{e}_2$.`,
        formula: String.raw`T(\vec{x}) = T(x\vec{e}_1 + y\vec{e}_2) = x\,T(\vec{e}_1) + y\,T(\vec{e}_2)`,
        reason: String.raw`Every vector can be written as $x\vec{e}_1 + y\vec{e}_2$. Linearity of $T_B$ and then of $T_A$ gives $T_A(T_B(\vec{u} + \vec{v})) = T_A(T_B\vec{u} + T_B\vec{v}) = T_A(T_B\vec{u}) + T_A(T_B\vec{v})$, and numbers pull out the same way. So it is enough to know what happens to $\vec{e}_1$ and $\vec{e}_2$ only.`,
      },
      {
        step: String.raw`Let $B = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$. First apply $T_B$ to the two basis vectors.`,
        formula: String.raw`T_B(\vec{e}_1) = \binom{p}{r}, \qquad T_B(\vec{e}_2) = \binom{q}{s}`,
        reason: String.raw`By the third property, the images of the basis vectors are exactly the columns of $B$.`,
      },
      {
        step: String.raw`Now apply $T_A$ to these two vectors, where $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$.`,
        formula: String.raw`A\binom{p}{r} = \binom{ap + br}{cp + dr}, \qquad A\binom{q}{s} = \binom{aq + bs}{cq + ds}`,
        reason: String.raw`We use the rule $A\binom{x}{y} = \binom{ax + by}{cx + dy}$ on each of the two vectors separately.`,
      },
      {
        step: String.raw`These two vectors are the images of $\vec{e}_1$ and $\vec{e}_2$ under the composition, so they are its columns.`,
        formula: String.raw`AB = \begin{pmatrix} ap + br & aq + bs \\ cp + dr & cq + ds \end{pmatrix}`,
        reason: String.raw`The entry in row $i$ and column $j$ is row $i$ of $A$ times column $j$ of $B$. So "row times column" is not a convention. It follows from the fact that $B$ acts first and $A$ acts second.`,
      },
    ],
    keyProperties: [
      {
        title: 'Order matters',
        formula: String.raw`AB \neq BA \text{ (usually)}`,
        text: String.raw`A $90^\circ$ rotation followed by a mirror is not the same as a mirror followed by the rotation. So with matrices we **cannot** swap the factors.`,
      },
      {
        title: 'Associativity',
        formula: String.raw`(AB)C = A(BC)`,
        text: String.raw`Brackets can go anywhere, because both sides mean "first $C$, then $B$, then $A$". That is why we simply write $ABC$.`,
      },
      {
        title: 'Identity matrix',
        formula: String.raw`AI = IA = A`,
        text: String.raw`A transformation that does nothing leaves the result unchanged when placed before or after $A$. It plays the role of the number $1$.`,
      },
      {
        title: 'Reversing a product',
        formula: String.raw`(AB)^{-1} = B^{-1}A^{-1}`,
        text: String.raw`If $A$ and $B$ are invertible, undoing the product happens in **reverse order**, like shoes: socks go on first, then shoes, and shoes come off first. More in the lesson on [[mathematics/algebra/linear/matrices/determinants-and-inverses|determinants and matrix inverses]].`,
      },
    ],
    examples: [
      String.raw`Let $A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ stretch along the axes and $B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ shear. Then **$AB = \begin{pmatrix} 2 & 2 \\ 0 & 3 \end{pmatrix}$** and **$BA = \begin{pmatrix} 2 & 3 \\ 0 & 3 \end{pmatrix}$**. The two products differ.`,
      String.raw`The image of $\binom{1}{1}$ under $AB$ from the previous example is $\binom{2 \cdot 1 + 2 \cdot 1}{0 \cdot 1 + 3 \cdot 1} = \binom{4}{3}$. We get the same step by step: $B\binom{1}{1} = \binom{2}{1}$ and $A\binom{2}{1} = \binom{4}{3}$.`,
    ],
    exercises: [
      {
        question: String.raw`Compute $AB$ for $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. What does multiplying by $B$ on the right do?`,
        solution: String.raw`Multiplying the rows of $A$ by the columns of $B$ gives **$AB = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$**. The columns of $A$ were swapped, so $B$ swaps columns when it stands on the right.`,
      },
      {
        question: String.raw`Compute $A^2$ for $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ (a $90^\circ$ rotation). What rotation is $A^2$?`,
        solution: String.raw`We get **$A^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}$**. Two $90^\circ$ rotations make a $180^\circ$ rotation, which sends every vector to its opposite.`,
      },
      {
        question: String.raw`Is $AB = BA$ for $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$?`,
        solution: String.raw`No. We compute **$AB = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$** and **$BA = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$**. The matrices differ, so the order matters.`,
      },
    ],
  },
  interactive: {
    type: 'matrix-product-lab',
    title: {
      bg: 'Две трансформации, два реда',
      en: 'Two transformations, two orders',
    },
    intro: {
      bg: String.raw`Въведи две матрици $A$ и $B$ с цели числа. Фигурата „Г“ минава през $B$ и после през $A$, което е произведението $AB$. Сравни с обратния ред $BA$ и виж кога двата резултата съвпадат.`,
      en: String.raw`Enter two matrices $A$ and $B$ with integer entries. The "L" shape goes through $B$ and then through $A$, which is the product $AB$. Compare with the reverse order $BA$ and see when the two results match.`,
    },
  },
};
