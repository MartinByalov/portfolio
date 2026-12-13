// Lesson: Rank of a Matrix (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'matrix-rank',
    order: 1,
    year: 1879,
    yearLabel: { bg: '1879 г.', en: '1879' },
    figure: { bg: 'Фердинанд Фробениус', en: 'Ferdinand Frobenius' },
    timelineNote: {
      bg: 'Фердинанд Фробениус въвежда ранга на матрица, за да отдели наистина независимите уравнения в една система.',
      en: 'Ferdinand Frobenius introduced matrix rank to count how many equations in a linear system are truly independent.',
    },
    historyImage: {
      wikiTitle: 'Ferdinand_Georg_Frobenius',
      caption: {
        bg: 'Фердинанд Георг Фробениус (1849 - 1917), немски математик',
        en: 'Ferdinand Georg Frobenius (1849 - 1917), German mathematician',
      },
    },
    prerequisites: [],
    next: [],
  },
  bg: {
    title: 'Ранг на матрица',
    history:
      String.raw`През **1879 г.** немският математик Фердинанд Георг Фробениус въвежда понятието **ранг** на [[mathematics/algebra/linear/matrices/determinants-and-inverses|матрица]]. Той търси ясен и надежден начин да преброи колко уравнения в една [[mathematics/algebra/elementary/systems-of-linear-equations|линейна система]] носят наистина нова информация и не могат да се получат просто като комбинация от останалите.`,
    notation: [
      {
        symbol: String.raw`m \times n`,
        meaning: String.raw`Размери на матрица (правоъгълна таблица от числа): **$m$** хоризонтални реда и **$n$** вертикални стълба.`,
      },
      {
        symbol: String.raw`u_{i, j}`,
        meaning: String.raw`Отделно число в матрицата: малките индекси показват, че числото стои в **ред $i$** и **стълб $j$**.`,
      },
      {
        symbol: String.raw`r_i \leftrightarrow r_j`,
        meaning: String.raw`Двупосочната стрелка $\leftrightarrow$ означава **„размени ред $r_i$ и ред $r_j$“**.`,
      },
      {
        symbol: String.raw`r_i \leftarrow \text{израз}`,
        meaning: String.raw`Лявата стрелка $\leftarrow$ означава **„замени ред $r_i$ с израза отдясно“**.`,
      },
      {
        symbol: String.raw`\operatorname{span}(r_1, \dots, r_m)`,
        meaning: String.raw`**Линейната обвивка** на редовете: множеството от всички възможни комбинации $c_1 r_1 + \dots + c_m r_m$.`,
      },
      {
        symbol: String.raw`\operatorname{rank}(A)`,
        meaning: String.raw`**Ранг** на матрицата $A$: най-големият брой линейно независими редове (или стълбове) на $A$.`,
      },
      {
        symbol: String.raw`\dim V`,
        meaning: String.raw`**Размерност** на векторното пространство $V$ (от английското dimension): броят независими посоки в него.`,
      },
      {
        symbol: String.raw`\mathbf{0}`,
        meaning: String.raw`Удебелената нула $\mathbf{0}$ означава **нулевия ред** (вектор, съставен само от нули).`,
      },
      {
        symbol: String.raw`A^T`,
        meaning: String.raw`**Транспонираната матрица** на $A$, получена като превърнем редовете на $A$ в стълбове и стълбовете в редове.`,
      },
      {
        symbol: String.raw`\ker(A)`,
        meaning: String.raw`**Ядро** на матрицата $A$ (от kernel): множеството от всички решения $x$ на уравнението $A x = \mathbf{0}$.`,
      },
      {
        symbol: String.raw`(A \mid b)`,
        meaning: String.raw`**Разширена матрица**: към таблицата $A$ долепяме отдясно още един стълб $b$, отделен с вертикална черта.`,
      },
      {
        symbol: String.raw`\min(m, n)`,
        meaning: String.raw`По-малкото от двете числа **$m$** и **$n$**, естественият таван за броя независими редове или стълбове.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Нека $A$ е матрица с **$m$** реда $r_1, r_2, \dots, r_m$ и **$n$** стълба. Всяка сума $c_1 r_1 + \dots + c_m r_m$ се нарича [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|линейна комбинация]] на редовете, а множеството от всички такива комбинации образува редовото пространство $R(A) = \operatorname{span}(r_1, \dots, r_m)$. **Рангът** $\operatorname{rank}(A) = \dim R(A)$ показва най-големия брой **независими редове**, никой от които не се получава от останалите. Позволените операции по редове са **три**:`,
    axiomsList: [
      String.raw`**Размяна на два реда**: $r_i \leftrightarrow r_j$.`,
      String.raw`**Умножаване на ред** по ненулево число: $r_i \leftarrow c \cdot r_i$ при $c \neq 0$.`,
      String.raw`**Прибавяне на кратен ред** към друг ред: $r_i \leftarrow r_i + c \cdot r_j$ при $i \neq j$.`,
    ],
    theorem: String.raw`Ако с позволените операции по редове приведем матрицата $A$ до **стъпаловидна форма** $U$ с точно **$r$ ненулеви реда**, то **$\operatorname{rank}(A) = r$**.`,
    proof: [
      {
        step: String.raw`Първо показваме, че позволените операции по редове **не променят** редовото пространство, тоест $R(A) = R(U)$.`,
        formula: String.raw`R(A) = \operatorname{span}(r_1, \dots, r_m) = \operatorname{span}(u_1, \dots, u_m) = R(U)`,
        reason: String.raw`След всяка от трите операции новите редове са комбинации от старите. Но всяка операция има и **обратно действие** ($r_i \leftrightarrow r_j$, $r_i \leftarrow \tfrac{1}{c} r_i$ или $r_i \leftarrow r_i - c r_j$), затова и старите редове се получават от новите. Двете пространства съвпадат и $\dim R(A) = \dim R(U)$.`,
      },
      {
        step: String.raw`Означаваме ненулевите редове на стъпаловидната матрица $U$ с $u_1, u_2, \dots, u_r$, а първото ненулево число в ред $u_k$, с $p_k \neq 0$ в стълб $j_k$.`,
        formula: String.raw`1 \le j_1 < j_2 < \dots < j_r \le n, \qquad u_{i, j_k} = 0 \text{ за всяко } i > k`,
        reason: String.raw`В **стъпаловидната форма** всяко следващо водещо число $p_k$ стои по-надясно от предходното, а точно под всяко водещо число стоят само нули.`,
      },
      {
        step: String.raw`Проверяваме, че ненулевите редове $u_1, u_2, \dots, u_r$ са [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|линейно независими]], като приравним тяхна комбинация на нулевия вектор $\mathbf{0}$.`,
        formula: String.raw`\alpha_1 u_1 + \alpha_2 u_2 + \dots + \alpha_r u_r = \mathbf{0} \implies \alpha_1 = \alpha_2 = \dots = \alpha_r = 0`,
        reason: String.raw`В стълб $j_1$ само редът $u_1$ има ненулево число $p_1$, а под него стоят само нули. Така в този стълб остава $\alpha_1 p_1 = 0$, откъдето **$\alpha_1 = 0$**, понеже $p_1 \neq 0$. Заместваме $\alpha_1 = 0$ и в стълб $j_2$ остава само $\alpha_2 p_2 = 0$, тоест **$\alpha_2 = 0$**. Стъпка по стъпка до $j_r$ получаваме $\alpha_k = 0$ за всяко $k = 1, \dots, r$.`,
      },
      {
        step: String.raw`Ненулевите редове $u_1, \dots, u_r$ образуват **базис** на $R(U)$, следователно рангът е точно **$r$**.`,
        formula: String.raw`\operatorname{rank}(A) = \dim R(A) = \dim R(U) = r`,
        reason: String.raw`Нулевите редове на $U$ не добавят нови комбинации, затова $R(U) = \operatorname{span}(u_1, \dots, u_r)$. Щом $u_1, \dots, u_r$ описват цялото $R(U)$ и са независими един от друг, техният брой **$r$** е точно рангът на $A$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Граници на ранга',
        formula: String.raw`0 \le \operatorname{rank}(A) \le \min(m, n)`,
        text: String.raw`За матрица с **$m$** реда и **$n$** стълба броят водещи елементи не може да надхвърля нито броя на редовете, нито броя на стълбовете. Единствената матрица с ранг **$0$** е нулевата матрица.`,
      },
      {
        title: 'Редовият и стълбовият ранг съвпадат',
        formula: String.raw`\operatorname{rank}(A) = \operatorname{rank}(A^T)`,
        text: String.raw`В стъпаловидната форма $U$ има точно $r$ водещи стълба и те съответстват на **$r$ независими стълба** в $A$. Броят независими редове винаги е равен на броя независими стълбове.`,
      },
      {
        title: 'Връзка между ранга и свободните променливи',
        formula: String.raw`\operatorname{rank}(A) + \dim \ker(A) = n`,
        text: String.raw`Водещите стълбове определят **$r$** зависими променливи, а останалите **$n - r$** стълба дават свободните параметри в решенията на $A x = \mathbf{0}$.`,
      },
      {
        title: 'Кога една линейна система има решение',
        formula: String.raw`A x = b \text{ има решение} \iff \operatorname{rank}(A) = \operatorname{rank}(A \mid b)`,
        text: String.raw`Системата $A x = b$ има решение точно когато добавянето на стълба $b$ **не създава** нов водещ елемент в разширената матрица $(A \mid b)$.`,
      },
    ],
    examples: [
      String.raw`Единичната матрица $I_3$ вече е в стъпаловидна форма с **$3$** водещи единици по диагонала, следователно **$\operatorname{rank}(I_3) = 3$**.`,
      String.raw`Ако вторият ред е $R_2 = 2 \cdot R_1$, операцията $R_2 \leftarrow R_2 - 2 R_1$ го превръща изцяло в нули, без да променя $R(A)$, така че този ред не добавя нова посока и не увеличава ранга.`,
    ],
    exercises: [
      {
        question: String.raw`Какъв е рангът на нулевата матрица $0_{2\times 3} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$?`,
        solution: String.raw`Рангът е **$0$**, защото в матрицата няма нито един ненулев ред и $R(0_{2\times 3}) = \{\mathbf{0}\}$.`,
      },
      {
        question: String.raw`Какъв е рангът на матрицата $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$?`,
        solution: String.raw`Изваждаме удвоения първи ред от втория ($R_2 \leftarrow R_2 - 2 R_1$) и получаваме $U = \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}$. Остава точно **$1$** ненулев ред, следователно **$\operatorname{rank}(A) = 1$**.`,
      },
    ],
  },
  en: {
    title: 'Rank of a Matrix',
    history:
      String.raw`In **1879**, German mathematician Ferdinand Georg Frobenius introduced the concept of matrix **rank** for [[mathematics/algebra/linear/matrices/determinants-and-inverses|matrices]]. He wanted a reliable way to count how many equations in a [[mathematics/algebra/elementary/systems-of-linear-equations|linear system]] actually contribute independent information instead of repeating combinations of earlier equations.`,
    notation: [
      {
        symbol: String.raw`m \times n`,
        meaning: String.raw`Matrix dimensions (a rectangular grid of numbers): **$m$** horizontal rows by **$n$** vertical columns.`,
      },
      {
        symbol: String.raw`u_{i, j}`,
        meaning: String.raw`A single matrix entry: subscripts index **row $i$** and **column $j$**.`,
      },
      {
        symbol: String.raw`r_i \leftrightarrow r_j`,
        meaning: String.raw`The double arrow $\leftrightarrow$ means **"swap row $r_i$ and row $r_j$"**.`,
      },
      {
        symbol: String.raw`r_i \leftarrow \text{expression}`,
        meaning: String.raw`The left arrow $\leftarrow$ means **"replace row $r_i$ with the expression on the right"**.`,
      },
      {
        symbol: String.raw`\operatorname{span}(r_1, \dots, r_m)`,
        meaning: String.raw`The **linear span** of the rows: the set of all combinations $c_1 r_1 + \dots + c_m r_m$.`,
      },
      {
        symbol: String.raw`\operatorname{rank}(A)`,
        meaning: String.raw`The **rank** of matrix $A$: the maximum number of linearly independent rows (or columns) of $A$.`,
      },
      {
        symbol: String.raw`\dim V`,
        meaning: String.raw`The **dimension** of vector space $V$: the count of independent directions in the space.`,
      },
      {
        symbol: String.raw`\mathbf{0}`,
        meaning: String.raw`Bold $\mathbf{0}$ denotes the **zero row** (a vector whose entries are all zero).`,
      },
      {
        symbol: String.raw`A^T`,
        meaning: String.raw`The **transpose** of matrix $A$, obtained by turning rows into columns and columns into rows.`,
      },
      {
        symbol: String.raw`\ker(A)`,
        meaning: String.raw`The **kernel** (null space) of $A$: the set of all solutions $x$ to $A x = \mathbf{0}$.`,
      },
      {
        symbol: String.raw`(A \mid b)`,
        meaning: String.raw`An **augmented matrix**: matrix $A$ with an extra column $b$ attached on the right across a vertical bar.`,
      },
      {
        symbol: String.raw`\min(m, n)`,
        meaning: String.raw`The smaller of **$m$** and **$n$**, the natural ceiling on how many independent rows or columns a matrix can have.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Let $A$ be an **$m \times n$** matrix with rows $r_1, r_2, \dots, r_m$. Any sum $c_1 r_1 + \dots + c_m r_m$ is a [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|linear combination]] of the rows, and all such combinations form the row space $R(A) = \operatorname{span}(r_1, \dots, r_m)$. The **rank** $\operatorname{rank}(A) = \dim R(A)$ counts the largest set of **independent rows**, none obtainable from the others. There are **three** elementary row operations:`,
    axiomsList: [
      String.raw`**Swapping two rows**: $r_i \leftrightarrow r_j$.`,
      String.raw`**Scaling a row** by a nonzero number: $r_i \leftarrow c \cdot r_i$ with $c \neq 0$.`,
      String.raw`**Adding a multiple of one row** to another: $r_i \leftarrow r_i + c \cdot r_j$ with $i \neq j$.`,
    ],
    theorem: String.raw`If elementary row operations reduce $A$ to a **row echelon form** $U$ with exactly **$r$ nonzero rows**, then **$\operatorname{rank}(A) = r$**.`,
    proof: [
      {
        step: String.raw`First show that elementary row operations **leave the row space unchanged**, meaning $R(A) = R(U)$.`,
        formula: String.raw`R(A) = \operatorname{span}(r_1, \dots, r_m) = \operatorname{span}(u_1, \dots, u_m) = R(U)`,
        reason: String.raw`After any elementary operation, every new row is a combination of the old rows. Each step is **reversible** ($r_i \leftrightarrow r_j$, $r_i \leftarrow \tfrac{1}{c} r_i$, or $r_i \leftarrow r_i - c r_j$), so every old row is also a combination of the new rows, giving $\dim R(A) = \dim R(U)$.`,
      },
      {
        step: String.raw`Label the nonzero rows of $U$ as $u_1, u_2, \dots, u_r$, with leading pivot $p_k \neq 0$ in column $j_k$.`,
        formula: String.raw`1 \le j_1 < j_2 < \dots < j_r \le n, \qquad u_{i, j_k} = 0 \text{ for all } i > k`,
        reason: String.raw`In **row echelon form**, each pivot sits strictly further right than the one above it, and every entry below a pivot equals zero.`,
      },
      {
        step: String.raw`Check that $u_1, u_2, \dots, u_r$ are [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|linearly independent]] by setting a linear combination equal to $\mathbf{0}$.`,
        formula: String.raw`\alpha_1 u_1 + \alpha_2 u_2 + \dots + \alpha_r u_r = \mathbf{0} \implies \alpha_1 = \alpha_2 = \dots = \alpha_r = 0`,
        reason: String.raw`In column $j_1$, only $u_1$ has a nonzero entry $p_1$ while all rows below have $0$, forcing $\alpha_1 p_1 = 0$ and thus **$\alpha_1 = 0$** since $p_1 \neq 0$. Plugging $\alpha_1 = 0$ into column $j_2$ gives $\alpha_2 p_2 = 0$, forcing **$\alpha_2 = 0$**. Continuing up to $j_r$ yields $\alpha_k = 0$ for all $k$.`,
      },
      {
        step: String.raw`The nonzero rows $u_1, \dots, u_r$ form a **basis** of $R(U)$, so the rank equals **$r$**.`,
        formula: String.raw`\operatorname{rank}(A) = \dim R(A) = \dim R(U) = r`,
        reason: String.raw`Zero rows add nothing to the span, so $R(U) = \operatorname{span}(u_1, \dots, u_r)$. Since $u_1, \dots, u_r$ span $R(U)$ and are linearly independent, their count **$r$** is the rank of $A$.`,
      },
    ],
    examples: [
      String.raw`The identity matrix $I_3$ is already in row echelon form with **$3$** leading ones along its diagonal, so **$\operatorname{rank}(I_3) = 3$**.`,
      String.raw`If row $2$ equals $R_2 = 2 \cdot R_1$, applying $R_2 \leftarrow R_2 - 2 R_1$ zeroes it out without altering $R(A)$, showing that row adds no new direction.`,
    ],
    keyProperties: [
      {
        title: 'Bounds on rank',
        formula: String.raw`0 \le \operatorname{rank}(A) \le \min(m, n)`,
        text: String.raw`In an **$m \times n$** matrix, the number of pivots can exceed neither the row count nor the column count. Only the zero matrix has rank **$0$**.`,
      },
      {
        title: 'Row rank equals column rank',
        formula: String.raw`\operatorname{rank}(A) = \operatorname{rank}(A^T)`,
        text: String.raw`The $r$ pivot columns of $U$ correspond to **$r$ independent columns** of $A$, so row rank always equals column rank.`,
      },
      {
        title: 'Rank and free variables',
        formula: String.raw`\operatorname{rank}(A) + \dim \ker(A) = n`,
        text: String.raw`The **$r$** pivot columns determine the dependent variables, leaving **$n - r$** free parameters in the solutions of $A x = \mathbf{0}$.`,
      },
      {
        title: 'When a linear system is consistent',
        formula: String.raw`A x = b \text{ has a solution} \iff \operatorname{rank}(A) = \operatorname{rank}(A \mid b)`,
        text: String.raw`The system $A x = b$ has at least one solution precisely when appending column $b$ creates **no new pivot** in $(A \mid b)$.`,
      },
    ],
    exercises: [
      {
        question: String.raw`What is the rank of the zero matrix $0_{2\times 3} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$?`,
        solution: String.raw`The rank is **$0$**, since $R(0_{2\times 3}) = \{\mathbf{0}\}$ and there are no nonzero rows.`,
      },
      {
        question: String.raw`What is the rank of $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$?`,
        solution: String.raw`Subtract twice row $1$ from row $2$ ($R_2 \leftarrow R_2 - 2 R_1$) to obtain $U = \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}$. Exactly **$1$** nonzero row remains, so **$\operatorname{rank}(A) = 1$**.`,
      },
    ],
  },
  interactive: {
    type: 'matrix-rank',
    title: {
      bg: 'Намиране на ранга стъпка по стъпка',
      en: 'Finding the rank step by step',
    },
    intro: {
      bg: String.raw`Опростяваме матрица $3 \times 3$ до стъпаловидна форма с позволените операции по редове. Проследи как зависимият втори ред се превръща в нули, докато останат само независимите редове.`,
      en: String.raw`We reduce a $3 \times 3$ matrix into row echelon form using elementary row operations. Follow how the dependent second row turns into zeros until only the independent rows remain.`,
    },
  },
};
