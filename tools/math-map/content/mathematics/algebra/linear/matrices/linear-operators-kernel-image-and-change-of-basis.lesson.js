// Lesson: Linear Operators, Kernel, Image & Change of Basis (BG + EN)
export default {
  meta: {
    id: 'linear-operators-kernel-image-and-change-of-basis',
    order: 1.5,
    year: 1858,
    yearLabel: { bg: '1858 г.', en: '1858' },
    figure: { bg: 'Артър Кейли', en: 'Arthur Cayley' },
    timelineNote: {
      bg: 'Артър Кейли публикува „Мемоар върху теорията на матриците“, превръщайки линейните оператори, техните ядра и смяната на базиса в стройна алгебрична теория.',
      en: 'Arthur Cayley publishes "A Memoir on the Theory of Matrices", unifying linear operators, kernels, and change of basis into modern linear algebra.',
    },
    historyImage: {
      wikiTitle: 'Arthur_Cayley',
      caption: {
        bg: 'Артър Кейли (1821 - 1895), основоположник на матричното представяне на линейните оператори',
        en: 'Arthur Cayley (1821 - 1895), pioneer of the matrix representation of linear operators',
      },
    },
    prerequisites: [
      'mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence',
      'mathematics/algebra/linear/matrices/determinants-and-inverses',
      'mathematics/algebra/linear/matrices/rank',
    ],
    next: [
      'mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors',
      'mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt',
    ],
  },
  bg: {
    title: 'Линейни оператори, ядро, образ и смяна на базиса',
    history: String.raw`Завъртането на 3D сцена, проектирането на сянка върху стена и диференцирането на полиноми изглеждат съвсем различни действия, но всички те споделят едно златно свойство: запазват събирането и умножението с число. Наричаме ги **линейни оператори**. През **$1858$ г.** британският математик **Артър Кейли** показва, че след като фиксираме базис, всеки линеен оператор се описва с една [[mathematics/algebra/linear/matrices/rank|матрица $A$]], а преминаването към по-удобен базис просто я трансформира по закона за подобие $A' = P^{-1} A P$. Двете подпространства **ядро** и **образ** разкриват точно колко информация операторът запазва и колко свива в нулата.`,
    notation: [
      {
        symbol: String.raw`T: V \to W`,
        meaning: String.raw`**Линейно изображение** (или **линеен оператор**, когато $W = V$): удовлетворява $T(\alpha \vec{u} + \beta \vec{v}) = \alpha T(\vec{u}) + \beta T(\vec{v})$.`,
      },
      {
        symbol: String.raw`\ker T = \{\vec{v} \in V \mid T(\vec{v}) = \vec{0}\}`,
        meaning: String.raw`**Ядро** на $T$: подпространството от всички вектори, които операторът изпраща в нулевия вектор. Размерността му се нарича **дефект** (нулевост).`,
      },
      {
        symbol: String.raw`\operatorname{im} T = \{T(\vec{v}) \mid \vec{v} \in V\}`,
        meaning: String.raw`**Образ** на $T$: подпространството от всички достижими резултати в $W$. Размерността му е **рангът** $\operatorname{rank} T$.`,
      },
      {
        symbol: String.raw`A' = P^{-1} A P`,
        meaning: String.raw`**Формула за смяна на базиса**: матрицата $A'$ на същия оператор $T$ в нов базис, зададен със стълбовете на обратимата матрица на прехода $P$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`В [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|крайномерно векторно пространство]] $V$ с базис $\mathcal{B} = (\vec{e}_1, \dots, \vec{e}_n)$ всеки линеен оператор се определя еднозначно от образите на базисните вектори:`,
    axiomsList: [
      String.raw`**Матрица на оператор в базис $\mathcal{B}$**: $j$-тият стълб на матрицата $A$ съдържа координатите на вектора $T(\vec{e}_j)$ в базиса $\mathcal{B}$.`,
      String.raw`**Подпространства $\ker T$ и $\operatorname{im} T$**: ядрото $\ker T$ е подпространство на $V$, а образът $\operatorname{im} T$ е подпространство на $W$. Операторът $T$ е инективен (обратим при $V=W$) точно когато $\ker T = \{\vec{0}\}$.`,
      String.raw`**Матрица на прехода $P$**: ако новият базис $\mathcal{B}' = (\vec{f}_1, \dots, \vec{f}_n)$ има координати в $\mathcal{B}$, записани като стълбове на $P$, то координатните вектори се преобразуват по $\vec{x} = P\vec{x}'$.`,
      String.raw`**Подобни матрици**: матриците $A$ и $A' = P^{-1} A P$ описват един и същ оператор в два базиса и затова имат еднакъв ранг, детерминанта, следа и [[mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors|собствени стойности]].`,
    ],
    theorem: String.raw`**Теорема за ранга и дефекта (размерностна теорема)**: За всяко линейно изображение $T: V \to W$ от крайномерно пространство $V$ ($\dim V = n$) важи $\dim(\ker T) + \dim(\operatorname{im} T) = \dim V$.`,
    proof: [
      {
        step: String.raw`Избираме базис $(\vec{u}_1, \dots, \vec{u}_k)$ на ядрото $\ker T$, където $k = \dim(\ker T)$ и $T(\vec{u}_i) = \vec{0}$.`,
        formula: String.raw`\ker T = \operatorname{span}(\vec{u}_1, \dots, \vec{u}_k),\qquad T(\vec{u}_i) = \vec{0}`,
        reason: String.raw`Тъй като $\ker T$ е подпространство на крайномерното пространство $V$, то притежава краен базис от $k \le n$ вектора.`,
      },
      {
        step: String.raw`Допълваме този базис с още $r = n - k$ вектора $(\vec{w}_1, \dots, \vec{w}_r)$ до пълен базис на цялото пространство $V$.`,
        formula: String.raw`\mathcal{B} = (\vec{u}_1, \dots, \vec{u}_k,\ \vec{w}_1, \dots, \vec{w}_r),\qquad k + r = n`,
        reason: String.raw`По теоремата за допълване на линейно независима система до базис винаги съществуват точно $n - k$ допълващи вектора.`,
      },
      {
        step: String.raw`Показваме, че образите $T(\vec{w}_1), \dots, T(\vec{w}_r)$ пораждат целия образ $\operatorname{im} T$.`,
        formula: String.raw`T\!\left(\sum \alpha_i \vec{u}_i + \sum \beta_j \vec{w}_j\right) = \sum_{j=1}^{r} \beta_j T(\vec{w}_j)`,
        reason: String.raw`Линейността изнася коефициентите, а всички членове $T(\vec{u}_i) = \vec{0}$ изчезват, затова всеки вектор от $\operatorname{im} T$ е линейна комбинация на $T(\vec{w}_j)$.`,
      },
      {
        step: String.raw`Доказваме, че $T(\vec{w}_1), \dots, T(\vec{w}_r)$ са линейно независими, което означава $\dim(\operatorname{im} T) = r$ и $k + r = n$.`,
        formula: String.raw`\sum \beta_j T(\vec{w}_j) = \vec{0} \implies \sum \beta_j \vec{w}_j \in \ker T \implies \beta_j = 0`,
        reason: String.raw`Векторът $\sum \beta_j \vec{w}_j$ може да се запише чрез $\vec{u}_i$ само ако всички $\beta_j = 0$, понеже $\mathcal{B}$ е базис на $V$. Така $\dim\ker T + \dim\operatorname{im} T = k + r = \dim V$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Смяна на базиса за оператор',
        formula: String.raw`\vec{y}' = P^{-1}\vec{y} = P^{-1}A\vec{x} = (P^{-1}AP)\vec{x}'`,
        text: String.raw`За да приложим $A$ в новия базис, първо минаваме в стария ($P$), действаме с $A$ и се връщаме в новия ($P^{-1}$).`,
      },
      {
        title: 'Инварианти при подобие',
        formula: String.raw`\det(P^{-1}AP) = \det A,\qquad \operatorname{tr}(P^{-1}AP) = \operatorname{tr} A`,
        text: String.raw`Детерминантата, следата и рангът зависят само от геометричния оператор $T$, а не от избраната координатна мрежа.`,
      },
      {
        title: 'Критерий за изоморфизъм на $V \to V$',
        formula: String.raw`\ker T = \{\vec{0}\} \iff \operatorname{im} T = V \iff \det A \neq 0`,
        text: String.raw`За оператор в същото крайномерно пространство инективността и сюрективността са напълно еквивалентни по теоремата за ранга и дефекта.`,
      },
      {
        title: 'Диагонализация чрез собствен базис',
        formula: String.raw`P^{-1} A P = \operatorname{diag}(\lambda_1, \dots, \lambda_n)`,
        text: String.raw`Ако стълбовете на $P$ са собствени вектори на $T$, в новия базис операторът се превръща в чисто разтягане по осите.`,
      },
    ],
    examples: [
      String.raw`**Ядро и образ на проекция**: За $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ вторият ред е $2$ пъти първия, затова $\operatorname{rank} A = 1$ и **$\operatorname{im} T = \operatorname{span}\{(1, 2)^T\}$**. От $x + 2y = 0$ намираме **$\ker T = \operatorname{span}\{(-2, 1)^T\}$** с размерност $1$. Проверка: $\dim\ker T + \dim\operatorname{im} T = 1 + 1 = 2$.`,
      String.raw`**Смяна на базиса**: За $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ избираме собствен базис $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ с $P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$. Тогава $A' = P^{-1} A P = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$, което е диагонална матрица с инварианти $\det A' = 3$ и $\operatorname{tr} A' = 4$.`,
    ],
    exercises: [
      {
        question: String.raw`За линейното изображение $T: \mathbb{R}^3 \to \mathbb{R}^2$ с матрица $A = \begin{pmatrix} 1 & -1 & 2 \\ 2 & -2 & 4 \end{pmatrix}$ намери $\dim(\operatorname{im} T)$, $\dim(\ker T)$ и базис на $\ker T$.`,
        solution: String.raw`Вторият ред е $2$ пъти първия, затова **$\dim(\operatorname{im} T) = \operatorname{rank} A = 1$**. По теоремата за ранга и дефекта **$\dim(\ker T) = 3 - 1 = 2$**. От $x - y + 2z = 0 \implies x = y - 2z$ получаваме базис на ядрото **$\{(1, 1, 0)^T,\ (-2, 0, 1)^T\}$**.`,
      },
      {
        question: String.raw`Ако $A = \begin{pmatrix} 4 & 0 \\ 3 & 1 \end{pmatrix}$ и $P = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, пресметни матрицата $A' = P^{-1} A P$ в новия базис.`,
        solution: String.raw`Имаме $P^{-1} = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}$. Първо $AP = \begin{pmatrix} 4 & 0 \\ 4 & 1 \end{pmatrix}$, а след това $A' = P^{-1}(AP) = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 4 & 0 \\ 4 & 1 \end{pmatrix} =$ **$\begin{pmatrix} 4 & 0 \\ 0 & 1 \end{pmatrix}$**.`,
      },
    ],
  },
  en: {
    title: 'Linear Operators, Kernel, Image & Change of Basis',
    history: String.raw`Rotating a 3D scene, casting a shadow onto a wall, and differentiating polynomials look completely unrelated, yet all preserve vector addition and scalar multiplication. We call them **linear operators**. In **$1858$**, British mathematician **Arthur Cayley** showed that once a basis is chosen, every linear operator becomes a [[mathematics/algebra/linear/matrices/rank|matrix $A$]], and switching to a better basis transforms it by similarity $A' = P^{-1} A P$. Two subspaces, the **kernel** and **image**, measure exactly what the operator collapses to zero and what it preserves.`,
    notation: [
      {
        symbol: String.raw`T: V \to W`,
        meaning: String.raw`**Linear map** (or **linear operator** when $W = V$): satisfies $T(\alpha \vec{u} + \beta \vec{v}) = \alpha T(\vec{u}) + \beta T(\vec{v})$.`,
      },
      {
        symbol: String.raw`\ker T = \{\vec{v} \in V \mid T(\vec{v}) = \vec{0}\}`,
        meaning: String.raw`**Kernel** (null space) of $T$: all vectors mapped to zero. Its dimension is the **nullity**.`,
      },
      {
        symbol: String.raw`\operatorname{im} T = \{T(\vec{v}) \mid \vec{v} \in V\}`,
        meaning: String.raw`**Image** (range) of $T$: all attainable outputs in $W$. Its dimension is the **rank** $\operatorname{rank} T$.`,
      },
      {
        symbol: String.raw`A' = P^{-1} A P`,
        meaning: String.raw`**Change-of-basis formula**: matrix $A'$ of the same operator $T$ in a new basis whose vectors are the columns of invertible $P$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`On a [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|finite-dimensional vector space]] $V$ with basis $\mathcal{B} = (\vec{e}_1, \dots, \vec{e}_n)$, a linear operator is uniquely fixed by where it sends the basis vectors:`,
    axiomsList: [
      String.raw`**Matrix in basis $\mathcal{B}$**: the $j$-th column of $A$ holds the coordinates of $T(\vec{e}_j)$ in basis $\mathcal{B}$.`,
      String.raw`**Subspaces $\ker T$ and $\operatorname{im} T$**: $\ker T \subseteq V$ and $\operatorname{im} T \subseteq W$ are linear subspaces, and $T$ is injective if and only if $\ker T = \{\vec{0}\}$.`,
      String.raw`**Transition matrix $P$**: placing the new basis $\mathcal{B}' = (\vec{f}_1, \dots, \vec{f}_n)$ in columns of $P$ relates coordinates via $\vec{x} = P\vec{x}'$.`,
      String.raw`**Similar matrices**: $A$ and $A' = P^{-1} A P$ represent the same operator in different bases, so they share rank, determinant, trace, and [[mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors|eigenvalues]].`,
    ],
    theorem: String.raw`**Rank-Nullity Theorem**: For any linear map $T: V \to W$ from a finite-dimensional space $V$ ($\dim V = n$), we have $\dim(\ker T) + \dim(\operatorname{im} T) = \dim V$.`,
    proof: [
      {
        step: String.raw`Choose a basis $(\vec{u}_1, \dots, \vec{u}_k)$ for the kernel $\ker T$, where $k = \dim(\ker T)$ and $T(\vec{u}_i) = \vec{0}$.`,
        formula: String.raw`\ker T = \operatorname{span}(\vec{u}_1, \dots, \vec{u}_k),\qquad T(\vec{u}_i) = \vec{0}`,
        reason: String.raw`Since $\ker T$ is a subspace of the finite-dimensional space $V$, it has a finite basis of size $k \le n$.`,
      },
      {
        step: String.raw`Extend this basis with $r = n - k$ vectors $(\vec{w}_1, \dots, \vec{w}_r)$ to a full basis $\mathcal{B}$ of $V$.`,
        formula: String.raw`\mathcal{B} = (\vec{u}_1, \dots, \vec{u}_k,\ \vec{w}_1, \dots, \vec{w}_r),\qquad k + r = n`,
        reason: String.raw`By the basis extension theorem, any linearly independent set in $V$ extends to a basis of size $n$.`,
      },
      {
        step: String.raw`Show that the images $T(\vec{w}_1), \dots, T(\vec{w}_r)$ span the entire image $\operatorname{im} T$.`,
        formula: String.raw`T\!\left(\sum \alpha_i \vec{u}_i + \sum \beta_j \vec{w}_j\right) = \sum_{j=1}^{r} \beta_j T(\vec{w}_j)`,
        reason: String.raw`Linearity pulls out scalars and kills every $T(\vec{u}_i) = \vec{0}$, so every output in $\operatorname{im} T$ is a combination of $T(\vec{w}_j)$.`,
      },
      {
        step: String.raw`Prove that $T(\vec{w}_1), \dots, T(\vec{w}_r)$ are linearly independent, giving $\dim(\operatorname{im} T) = r$ and $k + r = n$.`,
        formula: String.raw`\sum \beta_j T(\vec{w}_j) = \vec{0} \implies \sum \beta_j \vec{w}_j \in \ker T \implies \beta_j = 0`,
        reason: String.raw`Writing $\sum \beta_j \vec{w}_j = \sum \alpha_i \vec{u}_i$ forces all coefficients to be zero because $\mathcal{B}$ is a basis of $V$. Hence $\dim\ker T + \dim\operatorname{im} T = \dim V$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Operator Change of Basis',
        formula: String.raw`\vec{y}' = P^{-1}\vec{y} = P^{-1}A\vec{x} = (P^{-1}AP)\vec{x}'`,
        text: String.raw`To act in the new basis, convert to the old basis ($P$), apply $A$, and convert back ($P^{-1}$).`,
      },
      {
        title: 'Similarity Invariants',
        formula: String.raw`\det(P^{-1}AP) = \det A,\qquad \operatorname{tr}(P^{-1}AP) = \operatorname{tr} A`,
        text: String.raw`Determinant, trace, and rank are intrinsic to the operator $T$ rather than the chosen coordinate grid.`,
      },
      {
        title: 'Isomorphism Criterion on $V \to V$',
        formula: String.raw`\ker T = \{\vec{0}\} \iff \operatorname{im} T = V \iff \det A \neq 0`,
        text: String.raw`On a finite-dimensional space to itself, Rank-Nullity makes injectivity and surjectivity equivalent.`,
      },
      {
        title: 'Diagonalization via Eigenbasis',
        formula: String.raw`P^{-1} A P = \operatorname{diag}(\lambda_1, \dots, \lambda_n)`,
        text: String.raw`When the columns of $P$ are eigenvectors of $T$, the operator simplifies to pure axis scaling.`,
      },
    ],
    examples: [
      String.raw`**Kernel & image of a rank-1 map**: For $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, row 2 is twice row 1, so $\operatorname{rank} A = 1$ and **$\operatorname{im} T = \operatorname{span}\{(1, 2)^T\}$**. Solving $x + 2y = 0$ gives **$\ker T = \operatorname{span}\{(-2, 1)^T\}$** of dimension $1$, confirming $1 + 1 = 2$.`,
      String.raw`**Change of basis**: For $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, take eigenbasis $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ with $P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$. Then $A' = P^{-1} A P = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$, preserving $\det A' = 3$ and $\operatorname{tr} A' = 4$.`,
    ],
    exercises: [
      {
        question: String.raw`For the linear map $T: \mathbb{R}^3 \to \mathbb{R}^2$ given by $A = \begin{pmatrix} 1 & -1 & 2 \\ 2 & -2 & 4 \end{pmatrix}$, find $\dim(\operatorname{im} T)$, $\dim(\ker T)$, and a basis for $\ker T$.`,
        solution: String.raw`Row 2 is $2$ times row 1, so **$\dim(\operatorname{im} T) = \operatorname{rank} A = 1$**. By Rank-Nullity, **$\dim(\ker T) = 3 - 1 = 2$**. From $x - y + 2z = 0 \implies x = y - 2z$, a basis of $\ker T$ is **$\{(1, 1, 0)^T,\ (-2, 0, 1)^T\}$**.`,
      },
      {
        question: String.raw`Given $A = \begin{pmatrix} 4 & 0 \\ 3 & 1 \end{pmatrix}$ and $P = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, compute the matrix $A' = P^{-1} A P$ in the new basis.`,
        solution: String.raw`We have $P^{-1} = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}$. First $AP = \begin{pmatrix} 4 & 0 \\ 4 & 1 \end{pmatrix}$, and then $A' = P^{-1}(AP) =$ **$\begin{pmatrix} 4 & 0 \\ 0 & 1 \end{pmatrix}$**.`,
      },
    ],
  },
  interactive: {
    type: 'linear-operator-lab',
    title: {
      bg: 'Интерактивна лаборатория: ядро, образ и смяна на базиса',
      en: 'Interactive Lab: Kernel, Image & Change of Basis',
    },
    intro: {
      bg: 'Изберете 2×2 оператор (проекция, срязване, симетричен или ротация) и матрица на прехода P, за да видите директно ядрото, образа, теоремата за ранга и дефекта и подобната матрица A′ = P⁻¹AP.',
      en: 'Pick a 2×2 linear operator and transition matrix P to visualize its transformed grid, kernel, image, Rank-Nullity sum, and similar matrix A′ = P⁻¹AP.',
    },
  },
};
