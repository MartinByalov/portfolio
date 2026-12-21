// Lesson: Linear Systems: Cramer's Rule & Rouche-Capelli Theorem (BG + EN)
export default {
  meta: {
    id: 'cramers-rule-and-kronecker-capelli-theorem',
    order: 1.2,
    year: 1750,
    yearLabel: { bg: '1750 г.', en: '1750' },
    figure: { bg: 'Габриел Крамер', en: 'Gabriel Cramer' },
    timelineNote: {
      bg: 'Габриел Крамер формулира явните детерминантни формули за линейни системи, а по-късно Кронекер, Руше и Капели дават пълния критерий за съвместимост чрез ранга.',
      en: 'Gabriel Cramer publishes explicit determinant formulas for linear systems, later generalized by Kronecker, Rouché, and Capelli into the full rank criterion for solvability.',
    },
    historyImage: {
      wikiTitle: 'Gabriel_Cramer',
      caption: {
        bg: 'Габриел Крамер (1704 - 1752), автор на правилото на Крамер за линейни системи с детерминанти',
        en: 'Gabriel Cramer (1704 - 1752), author of Cramer’s determinant rule for linear systems',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/systems-of-linear-equations',
      'mathematics/algebra/linear/matrices/determinants-and-inverses',
      'mathematics/algebra/linear/matrices/rank',
    ],
    next: [
      'mathematics/algebra/linear/matrices/linear-operators-kernel-image-and-change-of-basis',
      'mathematics/algebra/linear/matrices/least-squares-and-orthogonal-projection',
    ],
  },
  bg: {
    title: 'Системи линейни уравнения: правило на Крамер и теорема на Кронекер-Капели',
    history: String.raw`Кога една произволна [[mathematics/algebra/elementary/systems-of-linear-equations|система от $m$ линейни уравнения с $n$ неизвестни]] $A\vec{x} = \vec{b}$ има единствено решение, безкрайно много решения или изобщо няма решение? През **$1750$ г.** швейцарският математик **Габриел Крамер** публикува своето прочуто правило за квадратни системи с $\det A \neq 0$, изразявайки всяко неизвестно директно като отношение на две [[mathematics/algebra/linear/matrices/determinants-and-inverses|детерминанти]]. През XIX век **Йожен Руше**, **Леополд Кронекер** и **Алфредо Капели** завършват теорията за произволни правоъгълни системи, доказвайки, че съвместимостта зависи единствено от равенството на [[mathematics/algebra/linear/matrices/rank|ранга]] на основната и разширената матрица.`,
    notation: [
      {
        symbol: String.raw`A\vec{x} = \vec{b}`,
        meaning: String.raw`**Матричен запис** на система от $m$ линейни уравнения с $n$ неизвестни, където $A \in \mathbb{R}^{m \times n}$ е матрицата на коефициентите.`,
      },
      {
        symbol: String.raw`(A \mid \vec{b})`,
        meaning: String.raw`**Разширена матрица** на системата, получена чрез долепяне на стълба на свободните членове $\vec{b}$ вдясно от $A$.`,
      },
      {
        symbol: String.raw`\Delta = \det A,\quad \Delta_j`,
        meaning: String.raw`**Главна детерминанта** $\Delta$ и **спомагателна детерминанта** $\Delta_j$, получена като заменим $j$-тия стълб на $A$ със стълба $\vec{b}$.`,
      },
      {
        symbol: String.raw`r = \operatorname{rank}(A)`,
        meaning: String.raw`**Ранг на системата**: броят на линейно независимите уравнения, определящ броя на свободните параметри $n - r$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всяка линейна система $A\vec{x} = \vec{b}$ може да се чете стълбово като търсене на скалари $x_1, \dots, x_n$, така че $\vec{b}$ да е линейна комбинация на стълбовете $\vec{a}_1, \dots, \vec{a}_n$ на матрицата $A$:`,
    axiomsList: [
      String.raw`**Стълбова интерпретация**: $A\vec{x} = \vec{b} \iff x_1\vec{a}_1 + x_2\vec{a}_2 + \dots + x_n\vec{a}_n = \vec{b}$, тоест $\vec{b} \in \operatorname{span}\{\vec{a}_1, \dots, \vec{a}_n\}$.`,
      String.raw`**Съвместимост и определеност**: системата е **несъвместима** без решения, **определена** при точно едно решение и **неопределена** при безкрайно много решения.`,
      String.raw`**Правило на Крамер ($m = n,\ \Delta \neq 0$)**: всяко неизвестно се дава явно от $x_j = \frac{\Delta_j}{\Delta}$ за $j = 1, \dots, n$.`,
      String.raw`**Общо решение на нехомогенна система**: всяко решение на $A\vec{x} = \vec{b}$ има вида $\vec{x} = \vec{x}_p + \vec{x}_h$, където $\vec{x}_p$ е едно частно решение, а $\vec{x}_h$ е решение на хомогенната система $A\vec{x} = \vec{0}$.`,
    ],
    theorem: String.raw`**Теорема на Кронекер-Капели (Руше-Капели)**: Линейната система $A\vec{x} = \vec{b}$ с $n$ неизвестни е **съвместима** тогава и само тогава, когато $\operatorname{rank}(A) = \operatorname{rank}(A \mid \vec{b})$. При съвместимост решението е **единствено**, ако $r = n$, и зависи от **$n - r$ свободни параметъра**, ако $r < n$.`,
    proof: [
      {
        step: String.raw`Записваме системата във векторен вид чрез стълбовете $\vec{a}_1, \dots, \vec{a}_n$ на матрицата $A$.`,
        formula: String.raw`A\vec{x} = \vec{b} \iff \vec{b} = x_1\vec{a}_1 + x_2\vec{a}_2 + \dots + x_n\vec{a}_n`,
        reason: String.raw`Така съществуването на решение е еквивалентно на това $\vec{b}$ да лежи в стълбовото пространство $\operatorname{Col}(A)$.`,
      },
      {
        step: String.raw`Сравняваме размерността на $\operatorname{Col}(A)$ преди и след добавяне на вектора $\vec{b}$.`,
        formula: String.raw`\vec{b} \in \operatorname{Col}(A) \iff \operatorname{span}\{\vec{a}_1,\dots,\vec{a}_n,\vec{b}\} = \operatorname{Col}(A)`,
        reason: String.raw`Добавянето на вектор към пораждаща система запазва размерността на линейната обвивка точно когато векторът е линейна комбинация на старите вектори.`,
      },
      {
        step: String.raw`Изразяваме равенството на размерностите чрез ранга на основната и разширената матрица.`,
        formula: String.raw`\operatorname{rank}(A \mid \vec{b}) = \operatorname{rank}(A) = r`,
        reason: String.raw`Ако $\vec{b} \notin \operatorname{Col}(A)$, рангът скача с $1$, тоест $\operatorname{rank}(A \mid \vec{b}) = r + 1 > r$, и при Гаус се появява противоречив ред $(0,\dots,0 \mid c \neq 0)$.`,
      },
      {
        step: String.raw`При съвместима система ($r = \operatorname{rank}(A \mid \vec{b})$) избираме $r$ базисни (водещи) неизвестни и прехвърляме останалите $n - r$ свободни неизвестни вдясно.`,
        formula: String.raw`r = n \implies \text{единствено решение},\qquad r < n \implies (n - r)\text{-параметрично семейство}`,
        reason: String.raw`Подматрицата пред водещите неизвестни има ненулева детерминанта, затова за всеки избор на свободните параметри се определя единствена стойност на водещите променливи.`,
      },
    ],
    keyProperties: [
      {
        title: 'Елементарни редови преобразувания (Гаус)',
        formula: String.raw`\operatorname{rank}(A \mid \vec{b}) \text{ и множеството от решения са инвариантни}`,
        text: String.raw`Размяната на две уравнения, умножаването с ненулево число и прибавянето на кратно на едно уравнение към друго запазват решенията и ранга.`,
      },
      {
        title: 'Доказателство на Крамер чрез мултилинейност',
        formula: String.raw`\Delta_j = \det(\vec{a}_1,\dots,\sum_k x_k \vec{a}_k,\dots,\vec{a}_n) = x_j \det A`,
        text: String.raw`Замествайки $\vec{b} = \sum_k x_k \vec{a}_k$ в $j$-тия стълб, всички събираеми с $k \neq j$ дават детерминанта с два еднакви стълба ($0$), остава само $x_j \Delta$.`,
      },
      {
        title: 'Хомогенна система ($A\vec{x} = \vec{0}$)',
        formula: String.raw`\text{Винаги съвместима},\quad \dim(\text{решения}) = n - r`,
        text: String.raw`Хомогенната система винаги има нулевото решение $\vec{x} = \vec{0}$, а ненулеви решения съществуват точно когато $r < n$ (за квадратна матрица: $\det A = 0$).`,
      },
      {
        title: 'Фундаментална система от решения (ФСР)',
        formula: String.raw`\vec{x}_h = c_1\vec{v}_1 + c_2\vec{v}_2 + \dots + c_{n-r}\vec{v}_{n-r}`,
        text: String.raw`Решенията на $A\vec{x} = \vec{0}$ образуват подпространство ($\ker A$) с размерност $n - r$, чийто базис се нарича фундаментална система от решения.`,
      },
    ],
    examples: [
      String.raw`**Правило на Крамер за $2\times 2$ система**: Решаваме $\begin{cases} 2x + y = 5 \\ x - 3y = -1 \end{cases}$. Пресмятаме $\Delta = \begin{vmatrix} 2 & 1 \\ 1 & -3 \end{vmatrix} = -7 \neq 0$, $\Delta_x = \begin{vmatrix} 5 & 1 \\ -1 & -3 \end{vmatrix} = -14$ и $\Delta_y = \begin{vmatrix} 2 & 5 \\ 1 & -1 \end{vmatrix} = -7$. Следователно **$x = \frac{-14}{-7} = 2$** и **$y = \frac{-7}{-7} = 1$**.`,
      String.raw`**Класификация по Кронекер-Капели**: За $\begin{cases} x + 2y = 3 \\ 2x + 4y = k \end{cases}$ имаме $\operatorname{rank}(A) = 1$. При $k = 6$ вторият ред е $2$ пъти първия, затова $\operatorname{rank}(A \mid \vec{b}) = 1 = r < 2$ и има **безкрайно много решения** $(3 - 2t, t)$. При $k \neq 6$ получаваме $0 = k - 6 \neq 0$, тоест $\operatorname{rank}(A \mid \vec{b}) = 2 > 1$, и системата е **несъвместима**.`,
    ],
    exercises: [
      {
        question: String.raw`При кои стойности на параметъра $a$ системата $\begin{cases} x + y + z = 2 \\ x + 2y + 3z = 5 \\ 2x + 3y + az = 7 \end{cases}$ има единствено решение, безкрайно много решения или няма решение?`,
        solution: String.raw`Изваждаме сумата на първите два реда от третия ред: $(2-1-1)x + (3-1-2)y + (a-1-3)z = 7 - 2 - 5$, тоест **$(a - 4)z = 0$**. При **$a \neq 4$** имаме $\operatorname{rank}(A) = \operatorname{rank}(A \mid \vec{b}) = 3$, следователно системата има **единствено решение** ($z = 0$, $y = 3$, $x = -1$). При **$a = 4$** третото уравнение става $0 = 0$, затова $\operatorname{rank}(A) = \operatorname{rank}(A \mid \vec{b}) = 2 < 3$ и има **безкрайно много решения** с $1$ свободен параметър. Несъвместим случай няма.`,
      },
      {
        question: String.raw`Използвай правилото на Крамер, за да намериш $y$ в системата $\begin{cases} 3x - y = 7 \\ 2x + 5y = 1 \end{cases}$.`,
        solution: String.raw`Главната детерминанта е $\Delta = 3 \cdot 5 - (-1) \cdot 2 = 17 \neq 0$. Заменяме втория стълб със свободните членове: $\Delta_y = \begin{vmatrix} 3 & 7 \\ 2 & 1 \end{vmatrix} = 3 - 14 = -11$. Следователно **$y = -\frac{11}{17}$**.`,
      },
    ],
  },
  en: {
    title: 'Linear Systems: Cramer’s Rule & Rouché-Capelli Theorem',
    history: String.raw`When does a general [[mathematics/algebra/elementary/systems-of-linear-equations|system of $m$ linear equations in $n$ unknowns]] $A\vec{x} = \vec{b}$ have a unique solution, infinitely many solutions, or no solution at all? In **$1750$**, Swiss mathematician **Gabriel Cramer** published his famous rule for square systems with $\det A \neq 0$, expressing every unknown directly as a ratio of two [[mathematics/algebra/linear/matrices/determinants-and-inverses|determinants]]. In the nineteenth century, **Eugène Rouché**, **Leopold Kronecker**, and **Alfredo Capelli** completed the general rectangular theory by proving that consistency depends solely on matching the [[mathematics/algebra/linear/matrices/rank|rank]] of the coefficient and augmented matrices.`,
    notation: [
      {
        symbol: String.raw`A\vec{x} = \vec{b}`,
        meaning: String.raw`**Matrix form** of $m$ linear equations in $n$ unknowns with coefficient matrix $A \in \mathbb{R}^{m \times n}$.`,
      },
      {
        symbol: String.raw`(A \mid \vec{b})`,
        meaning: String.raw`**Augmented matrix** formed by appending the right-hand side vector $\vec{b}$ to $A$.`,
      },
      {
        symbol: String.raw`\Delta = \det A,\quad \Delta_j`,
        meaning: String.raw`**Main determinant** $\Delta$ and **column-replaced determinant** $\Delta_j$ obtained by replacing column $j$ of $A$ with $\vec{b}$.`,
      },
      {
        symbol: String.raw`r = \operatorname{rank}(A)`,
        meaning: String.raw`**Rank of the system**: the number of independent equations, leaving $n - r$ free parameters when consistent.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Reading $A\vec{x} = \vec{b}$ by columns asks whether $\vec{b}$ can be written as a linear combination of the columns $\vec{a}_1, \dots, \vec{a}_n$ of $A$:`,
    axiomsList: [
      String.raw`**Column interpretation**: $A\vec{x} = \vec{b} \iff x_1\vec{a}_1 + \dots + x_n\vec{a}_n = \vec{b}$, meaning $\vec{b} \in \operatorname{span}\{\vec{a}_1, \dots, \vec{a}_n\}$.`,
      String.raw`**Three outcomes**: every linear system is **inconsistent** (no solutions), **uniquely determined** ($1$ solution), or **underdetermined** (infinitely many solutions).`,
      String.raw`**Cramer’s Rule ($m = n,\ \Delta \neq 0$)**: each coordinate equals $x_j = \frac{\Delta_j}{\Delta}$ for $j = 1, \dots, n$.`,
      String.raw`**Affine solution structure**: every solution of $A\vec{x} = \vec{b}$ has the form $\vec{x} = \vec{x}_p + \vec{x}_h$, where $\vec{x}_p$ is one particular solution and $A\vec{x}_h = \vec{0}$.`,
    ],
    theorem: String.raw`**Rouché-Capelli (Kronecker-Capelli) Theorem**: A linear system $A\vec{x} = \vec{b}$ in $n$ unknowns is **consistent** if and only if $\operatorname{rank}(A) = \operatorname{rank}(A \mid \vec{b})$. When consistent, the solution is **unique** if $r = n$, and forms an **$(n - r)$-parameter family** if $r < n$.`,
    proof: [
      {
        step: String.raw`Rewrite the system in vector form using the columns $\vec{a}_1, \dots, \vec{a}_n$ of $A$.`,
        formula: String.raw`A\vec{x} = \vec{b} \iff \vec{b} = x_1\vec{a}_1 + x_2\vec{a}_2 + \dots + x_n\vec{a}_n`,
        reason: String.raw`A solution exists if and only if $\vec{b}$ lies inside the column space $\operatorname{Col}(A)$.`,
      },
      {
        step: String.raw`Compare the dimension of $\operatorname{Col}(A)$ before and after adjoining $\vec{b}$.`,
        formula: String.raw`\vec{b} \in \operatorname{Col}(A) \iff \operatorname{span}\{\vec{a}_1,\dots,\vec{a}_n,\vec{b}\} = \operatorname{Col}(A)`,
        reason: String.raw`Adjoining a vector leaves the span dimension unchanged precisely when that vector is already a linear combination of the existing columns.`,
      },
      {
        step: String.raw`Translate equality of dimensions into matrix ranks.`,
        formula: String.raw`\operatorname{rank}(A \mid \vec{b}) = \operatorname{rank}(A) = r`,
        reason: String.raw`If $\vec{b} \notin \operatorname{Col}(A)$, the augmented rank jumps to $r + 1 > r$, and Gaussian elimination produces a contradictory row $(0,\dots,0 \mid c \neq 0)$.`,
      },
      {
        step: String.raw`When consistent ($\operatorname{rank}(A \mid \vec{b}) = r$), pick $r$ pivot variables and move the remaining $n - r$ free variables to the right-hand side.`,
        formula: String.raw`r = n \implies \text{unique solution},\qquad r < n \implies (n - r)\text{-parameter family}`,
        reason: String.raw`The $r \times r$ pivot submatrix is invertible, uniquely fixing the pivot variables for every choice of the $n - r$ free parameters.`,
      },
    ],
    keyProperties: [
      {
        title: 'Row-Operation Invariance (Gaussian Elimination)',
        formula: String.raw`\operatorname{rank}(A \mid \vec{b}) \text{ and the solution set are invariant}`,
        text: String.raw`Swapping rows, scaling a row by a nonzero number, or adding a multiple of one row to another preserves both ranks and all solutions.`,
      },
      {
        title: 'Multilinear Proof of Cramer’s Rule',
        formula: String.raw`\Delta_j = \det(\vec{a}_1,\dots,\sum_k x_k \vec{a}_k,\dots,\vec{a}_n) = x_j \det A`,
        text: String.raw`Substituting $\vec{b} = \sum_k x_k \vec{a}_k$ into column $j$ makes every term with $k \neq j$ vanish due to repeated columns, leaving $x_j \Delta$.`,
      },
      {
        title: 'Homogeneous Systems ($A\vec{x} = \vec{0}$)',
        formula: String.raw`\text{Always consistent},\quad \dim(\ker A) = n - r`,
        text: String.raw`A homogeneous system always has the trivial solution $\vec{0}$, and admits nonzero solutions precisely when $r < n$ (for square $A$: $\det A = 0$).`,
      },
      {
        title: 'Fundamental Solution Basis',
        formula: String.raw`\vec{x}_h = c_1\vec{v}_1 + c_2\vec{v}_2 + \dots + c_{n-r}\vec{v}_{n-r}`,
        text: String.raw`Solutions of $A\vec{x} = \vec{0}$ form the null space $\ker A$ of dimension $n - r$, spanned by $n - r$ linearly independent basis vectors.`,
      },
    ],
    examples: [
      String.raw`**Cramer’s Rule on a $2\times 2$ system**: Solve $\begin{cases} 2x + y = 5 \\ x - 3y = -1 \end{cases}$. Compute $\Delta = \begin{vmatrix} 2 & 1 \\ 1 & -3 \end{vmatrix} = -7 \neq 0$, $\Delta_x = \begin{vmatrix} 5 & 1 \\ -1 & -3 \end{vmatrix} = -14$, and $\Delta_y = \begin{vmatrix} 2 & 5 \\ 1 & -1 \end{vmatrix} = -7$. Thus **$x = \frac{-14}{-7} = 2$** and **$y = \frac{-7}{-7} = 1$**.`,
      String.raw`**Rouché-Capelli Classification**: For $\begin{cases} x + 2y = 3 \\ 2x + 4y = k \end{cases}$ we have $\operatorname{rank}(A) = 1$. If $k = 6$, row 2 is twice row 1, so $\operatorname{rank}(A \mid \vec{b}) = 1 < 2$ giving **infinitely many solutions** $(3 - 2t, t)$. If $k \neq 6$, row reduction yields $0 = k - 6 \neq 0$, so $\operatorname{rank}(A \mid \vec{b}) = 2 > 1$ and the system is **inconsistent**.`,
    ],
    exercises: [
      {
        question: String.raw`For which values of $a$ does $\begin{cases} x + y + z = 2 \\ x + 2y + 3z = 5 \\ 2x + 3y + az = 7 \end{cases}$ have a unique solution, infinitely many solutions, or no solution?`,
        solution: String.raw`Subtracting the sum of rows 1 and 2 from row 3 gives **$(a - 4)z = 0$**. For **$a \neq 4$**, $\operatorname{rank}(A) = \operatorname{rank}(A \mid \vec{b}) = 3$, yielding the **unique solution** $(-1, 3, 0)$. For **$a = 4$**, row 3 becomes $0 = 0$, so $\operatorname{rank}(A) = \operatorname{rank}(A \mid \vec{b}) = 2 < 3$, giving **infinitely many solutions** with $1$ free parameter. No value of $a$ makes it inconsistent.`,
      },
      {
        question: String.raw`Use Cramer’s rule to compute $y$ in $\begin{cases} 3x - y = 7 \\ 2x + 5y = 1 \end{cases}$.`,
        solution: String.raw`The main determinant is $\Delta = 3 \cdot 5 - (-1) \cdot 2 = 17 \neq 0$. Replacing column 2 with $\vec{b}$ yields $\Delta_y = \begin{vmatrix} 3 & 7 \\ 2 & 1 \end{vmatrix} = 3 - 14 = -11$. Therefore **$y = -\frac{11}{17}$**.`,
      },
    ],
  },
  interactive: {
    type: 'kronecker-capelli-lab',
    title: {
      bg: 'Интерактивна лаборатория: Крамер и теорема на Кронекер-Капели',
      en: 'Interactive Lab: Cramer’s Rule & Rouché-Capelli Classifier',
    },
    intro: {
      bg: 'Променяйте коефициента k и свободния член b₂ на 2×2 система, за да наблюдавате едновременно Δ, Δₓ, Δᵧ, ранговете rank(A) и rank(A|b) и геометричното пресичане на двете прави.',
      en: 'Adjust coefficient k and constant b₂ in a 2×2 system to inspect Δ, Δₓ, Δᵧ, rank(A) vs. rank(A|b), and the geometric intersection of the two lines.',
    },
  },
};
