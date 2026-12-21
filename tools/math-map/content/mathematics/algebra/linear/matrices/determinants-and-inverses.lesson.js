// Lesson: Determinants and Matrix Inverses (2x2 and 3x3) (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'determinants-and-inverses',
    order: 0.5,
    year: 1858,
    yearLabel: { bg: '1858 г.', en: '1858' },
    figure: { bg: 'Артър Кейли', en: 'Arthur Cayley' },
    timelineNote: {
      bg: 'Артър Кейли публикува „Мемоар върху теорията на матриците“, формулирайки умножението на матрици и обратната матрица чрез детерминанта.',
      en: 'Arthur Cayley publishes his Memoir on the Theory of Matrices, defining matrix multiplication and matrix inverses via determinants.',
    },
    historyImage: {
      wikiTitle: 'Arthur_Cayley',
      caption: {
        bg: 'Артър Кейли (1821 - 1895), основоположник на алгебрата на матриците',
        en: 'Arthur Cayley (1821 - 1895), founder of matrix algebra',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/systems-of-linear-equations',
      'mathematics/geometry/analytic/vectors-in-the-plane',
      'mathematics/algebra/linear/matrices/matrix-multiplication-and-linear-transformations',
    ],
    next: ['mathematics/algebra/linear/matrices/rank'],
  },
  bg: {
    title: 'Детерминанти и обратна матрица (2×2 и 3×3)',
    history: String.raw`Още през XVII и XVIII век математиците пресмятат специални числа от таблици с коефициенти, за да решават [[mathematics/algebra/elementary/systems-of-linear-equations|системи линейни уравнения]], но едва през **1858 г.** английският математик Артър Кейли започва да гледа на цялата таблица като на един самостоятелен обект: **матрица**. Той показва, че квадратната матрица действа като геометрично преобразуване, завърта, разтяга или свива равнината, а едно-единствено число, нейната **детерминанта**, определя веднага дали действието може да се върне назад чрез **обратна матрица**.`,
    notation: [
      {
        symbol: String.raw`A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}`,
        meaning: String.raw`Квадратна **матрица** с размери **$2 \times 2$** (**два** реда и **два** стълба), съдържаща числата $a, b$ на първия ред и $c, d$ на втория.`,
      },
      {
        symbol: String.raw`\det(A)`,
        meaning: String.raw`**Детерминанта** на матрицата $A$ (записва се още с прави черти $\begin{vmatrix} a & b \\ c & d \end{vmatrix}$): число, което при **$2 \times 2$** се пресмята като **$ad - bc$** и измерва как матрицата променя площите.`,
      },
      {
        symbol: String.raw`I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}`,
        meaning: String.raw`**Единичната матрица**: матрицата с единици по главния диагонал и нули навсякъде другаде. Тя не променя нито един [[mathematics/geometry/analytic/vectors-in-the-plane|вектор]] ($I_2 \vec{v} = \vec{v}$) и играе ролята на числото **$1$**.`,
      },
      {
        symbol: String.raw`A^{-1}`,
        meaning: String.raw`**Обратната матрица** на $A$: онази матрица, която отменя действието на $A$, тоест умножението на $A$ по $A^{-1}$ дава единичната матрица $I_2$.`,
      },
      {
        symbol: String.raw`0_{2 \times 2}`,
        meaning: String.raw`**Нулевата матрица** с размери **$2 \times 2$**, чиито **четири** елемента са равни на **$0$**.`,
      },
      {
        symbol: String.raw`\operatorname{adj}(A)`,
        meaning: String.raw`**Присъединената матрица** на $A$, която при размер **$2 \times 2$** се получава, като разменим $a$ и $d$ и сменим знаците на $b$ и $c$: $\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`При умножението на две матрици числото на позиция $(i, j)$ се получава, като умножим по двойки елементите от ред $i$ на първата матрица с елементите от стълб $j$ на втората и съберем произведенията. Ето основните правила:`,
    axiomsList: [
      String.raw`**Единичен елемент ($I_2$)**: за всяка матрица $A$ с размер **$2 \times 2$** важи **$A \cdot I_2 = I_2 \cdot A = A$**, точно както $x \cdot 1 = 1 \cdot x = x$ при числата.`,
      String.raw`**Обратима матрица**: матрица $A$ има **обратна матрица** $A^{-1}$, ако съществува матрица, за която **$A \cdot A^{-1} = A^{-1} \cdot A = I_2$**.`,
      String.raw`**Детерминанта**: за матрица **$2 \times 2$** детерминантата е разликата от произведенията по двата диагонала: **$\det(A) = ad - bc$**. За матрица **$3 \times 3$** тя се свежда до **три** детерминанти $2 \times 2$.`,
      String.raw`**Геометричен смисъл**: абсолютната стойност $|\det(A)|$ показва колко пъти се променя **лицето** на всяка фигура, след като я преобразуваме с матрицата $A$. Когато **$\det(A) = 0$**, цялата равнина се сплесква в една права или точка с лице **$0$**.`,
    ],
    theorem: String.raw`Квадратната матрица $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ има **обратна матрица** тогава и само тогава, когато нейната **детерминанта е различна от нула** ($\det(A) = ad - bc \neq 0$). В този случай обратната матрица се дава от точната формула **$A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$**.`,
    proof: [
      {
        step: String.raw`Започваме, като умножим дадената матрица $A$ по нейната присъединена матрица $B = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ по правилото „ред по стълб“.`,
        formula: String.raw`A \cdot B = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \begin{pmatrix} ad + b(-c) & a(-b) + ba \\ cd + d(-c) & c(-b) + da \end{pmatrix}`,
        reason: String.raw`За горния ляв ъгъл умножаваме първия ред $(a, b)$ по първия стълб $(d, -c)$, за горния десен, първия ред по втория стълб $(-b, a)$, и по същия начин за втория ред.`,
      },
      {
        step: String.raw`Опростяваме четирите числа в получената матрица.`,
        formula: String.raw`A \cdot B = \begin{pmatrix} ad - bc & 0 \\ 0 & ad - bc \end{pmatrix} = (ad - bc)\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \det(A) \cdot I_2`,
        reason: String.raw`Вътре в таблицата $-ab + ba = 0$ и $cd - dc = 0$, затова извън диагонала остават само нули, а по главния диагонал стои точно детерминантата $ad - bc$.`,
      },
      {
        step: String.raw`Ако $\det(A) = ad - bc \neq 0$, делим двете страни на това ненулево число, за да остане отдясно чистата единична матрица $I_2$.`,
        formula: String.raw`A \cdot \left(\frac{1}{\det(A)} B\right) = I_2 \implies A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}`,
        reason: String.raw`Ако проверим и в обратен ред ($B \cdot A$), отново получаваме $\det(A) \cdot I_2$, затова намерената матрица удовлетворява и двете равенства за обратна матрица.`,
      },
      {
        step: String.raw`Обратно, да проверим какво става при $\det(A) = 0$. Тогава равенството от стъпка 2 става $A \cdot B = 0_{2 \times 2}$. Ако $A$ все пак имаше обратна матрица $A^{-1}$, щяхме да умножим отляво с $A^{-1}$:`,
        formula: String.raw`A^{-1}(A \cdot B) = A^{-1} \cdot 0_{2 \times 2} \implies I_2 \cdot B = 0_{2 \times 2} \implies B = 0_{2 \times 2}`,
        reason: String.raw`Щом $B = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ е нулевата матрица, то $a = b = c = d = 0$, тоест самата $A$ е нулевата матрица, която няма обратна матрица, понеже всяко умножение с нея дава нула. Следователно при **$\det(A) = 0$** обратна матрица не съществува.`,
      },
    ],
    keyProperties: [
      {
        title: 'Детерминанта на произведение',
        formula: String.raw`\det(A \cdot B) = \det(A) \cdot \det(B)`,
        text: String.raw`Ако приложим две преобразувания едно след друго, коефициентът на увеличение на лицето е просто произведението от техните детерминанти.`,
      },
      {
        title: 'Детерминанта на 3×3 матрица',
        formula: String.raw`\det \begin{pmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{pmatrix} = a_1 \begin{vmatrix} b_2 & b_3 \\ c_2 & c_3 \end{vmatrix} - a_2 \begin{vmatrix} b_1 & b_3 \\ c_1 & c_3 \end{vmatrix} + a_3 \begin{vmatrix} b_1 & b_2 \\ c_1 & c_2 \end{vmatrix}`,
        text: String.raw`Всяко число от първия ред се умножава по **$2 \times 2$** детерминантата, която остава след зачертаване на неговия ред и стълб, като знаците се редуват **$+, -, +$**. Абсолютната стойност измерва **обема** на паралелепипеда от **трите** стълба.`,
      },
      {
        title: 'Решаване на линейна система с обратна матрица',
        formula: String.raw`A \vec{x} = \vec{b} \implies \vec{x} = A^{-1} \vec{b}`,
        text: String.raw`Когато **$\det(A) \neq 0$**, системата има **единствено решение** и то се получава с **едно** умножение по $A^{-1}$.`,
      },
      {
        title: 'Знакът на детерминантата и огледалното обръщане',
        formula: String.raw`\det(A) < 0 \implies \text{обръща ориентацията}`,
        text: String.raw`Положителната детерминанта запазва посоката на завъртане (по или обратно на часовника), докато **отрицателната** я обръща като отражение в огледало.`,
      },
    ],
    examples: [
      String.raw`За матрицата $A = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}$ пресмятаме детерминантата: $\det(A) = 3 \cdot 2 - 1 \cdot 2 = 6 - 2 =$ **$4 \neq 0$**. Разменяме елементите по главния диагонал (**$3$** и **$2$**), сменяме знаците на другите два (**$-1$** и **$-2$**) и делим на **$4$**: **$A^{-1} = \frac{1}{4}\begin{pmatrix} 2 & -1 \\ -2 & 3 \end{pmatrix}$**.`,
      String.raw`Матрицата $M = \begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$ има детерминанта **$\det(M) = 2 \cdot 2 - 4 \cdot 1 = 0$**, защото вторият ред е точно половината от първия. Тя смачква равнината в една права и **няма обратна матрица**.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни детерминантата и намери обратната матрица на $A = \begin{pmatrix} 4 & 7 \\ 1 & 2 \end{pmatrix}$.`,
        solution: String.raw`Детерминантата е **$\det(A) = 4 \cdot 2 - 7 \cdot 1 = 8 - 7 = 1 \neq 0$**. Прилагаме формулата: **$A^{-1} = \frac{1}{1}\begin{pmatrix} 2 & -7 \\ -1 & 4 \end{pmatrix} = \begin{pmatrix} 2 & -7 \\ -1 & 4 \end{pmatrix}$**. Проверка: $\begin{pmatrix} 4 & 7 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 2 & -7 \\ -1 & 4 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$.`,
      },
      {
        question: String.raw`За коя стойност на параметъра $k$ матрицата $B = \begin{pmatrix} k & 3 \\ 4 & 6 \end{pmatrix}$ няма обратна матрица?`,
        solution: String.raw`Матрицата няма обратна точно когато детерминантата ѝ е **$0$**. Решаваме $k \cdot 6 - 3 \cdot 4 = 0 \implies 6k - 12 = 0 \implies 6k = 12 \implies$ **$k = 2$**. И наистина при **$k = 2$** вторият ред $(4, 6)$ е точно удвоеният първи ред $(2, 3)$.`,
      },
    ],
  },
  en: {
    title: 'Determinants and Matrix Inverses (2×2 and 3×3)',
    history: String.raw`Mathematicians computed special numbers from tables of coefficients as early as the 17th century to solve [[mathematics/algebra/elementary/systems-of-linear-equations|linear systems]], yet it was not until **1858** that British mathematician Arthur Cayley treated the entire grid as an algebraic object in its own right: a **matrix**. He showed that a square matrix acts as a geometric transformation, rotating, stretching, or shearing space, while a single number, its **determinant**, decides whether that transformation can be undone by an **inverse matrix**.`,
    notation: [
      {
        symbol: String.raw`A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}`,
        meaning: String.raw`A **$2 \times 2$ square matrix** (**two** rows and **two** columns), with entries $a, b$ in row 1 and $c, d$ in row 2.`,
      },
      {
        symbol: String.raw`\det(A)`,
        meaning: String.raw`**Determinant** of $A$ (also written with straight vertical bars $\begin{vmatrix} a & b \\ c & d \end{vmatrix}$): for **$2 \times 2$**, equal to **$ad - bc$**, measuring how $A$ scales areas.`,
      },
      {
        symbol: String.raw`I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}`,
        meaning: String.raw`The **$2 \times 2$ identity matrix**: ones on the main diagonal and zeros elsewhere. It leaves every [[mathematics/geometry/analytic/vectors-in-the-plane|vector]] unchanged ($I_2 \vec{v} = \vec{v}$) and plays the role of **$1$**.`,
      },
      {
        symbol: String.raw`A^{-1}`,
        meaning: String.raw`The **inverse matrix** of $A$: the matrix that undoes $A$, multiplying with $A$ to yield $I_2$.`,
      },
      {
        symbol: String.raw`0_{2 \times 2}`,
        meaning: String.raw`The **$2 \times 2$ zero matrix**, all **four** of whose entries equal **$0$**.`,
      },
      {
        symbol: String.raw`\operatorname{adj}(A)`,
        meaning: String.raw`The **adjugate matrix** of $A$, formed for **$2 \times 2$** by swapping $a$ with $d$ and negating $b$ and $c$: $\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`When multiplying two matrices, entry $(i, j)$ is computed by pairing row $i$ of the first matrix with column $j$ of the second, multiplying matching numbers, and adding the products:`,
    axiomsList: [
      String.raw`**Identity element ($I_2$)**: for every **$2 \times 2$** matrix $A$, **$A \cdot I_2 = I_2 \cdot A = A$**, just like multiplying a number by **$1$**.`,
      String.raw`**Invertible matrix**: $A$ has an **inverse** $A^{-1}$ if some matrix satisfies **$A \cdot A^{-1} = A^{-1} \cdot A = I_2$**.`,
      String.raw`**Determinant**: for a **$2 \times 2$** matrix, **$\det(A) = ad - bc$** subtracts the two diagonal products. For **$3 \times 3$**, it expands into **three** $2 \times 2$ determinants.`,
      String.raw`**Geometric meaning**: $|\det(A)|$ measures the **area scaling factor** of the transformation $A$. When **$\det(A) = 0$**, the entire plane collapses onto a line or point with area **$0$**.`,
    ],
    theorem: String.raw`A square matrix $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ has an **inverse** if and only if its **determinant is nonzero** ($\det(A) = ad - bc \neq 0$). When it is nonzero, the inverse is given by **$A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$**.`,
    proof: [
      {
        step: String.raw`Start by multiplying $A$ by its adjugate matrix $B = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ row by column.`,
        formula: String.raw`A \cdot B = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \begin{pmatrix} ad + b(-c) & a(-b) + ba \\ cd + d(-c) & c(-b) + da \end{pmatrix}`,
        reason: String.raw`Row 1 times column 1 gives the top-left entry, row 1 times column 2 gives the top-right entry, and similarly for row 2.`,
      },
      {
        step: String.raw`Simplify all four entries of the product matrix.`,
        formula: String.raw`A \cdot B = \begin{pmatrix} ad - bc & 0 \\ 0 & ad - bc \end{pmatrix} = (ad - bc)\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \det(A) \cdot I_2`,
        reason: String.raw`Off-diagonal entries cancel ($-ab + ba = 0$ and $cd - dc = 0$), while the main diagonal equals $\det(A) = ad - bc$.`,
      },
      {
        step: String.raw`When $\det(A) = ad - bc \neq 0$, divide both sides by that nonzero number to isolate $I_2$ on the right.`,
        formula: String.raw`A \cdot \left(\frac{1}{\det(A)} B\right) = I_2 \implies A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}`,
        reason: String.raw`Checking the reverse product $B \cdot A$ yields the exact same $\det(A) \cdot I_2$, confirming both directions of the inverse.`,
      },
      {
        step: String.raw`Conversely, suppose $\det(A) = 0$, so Step 2 gives $A \cdot B = 0_{2 \times 2}$. If $A$ still had an inverse $A^{-1}$, multiplying on the left by $A^{-1}$ would force:`,
        formula: String.raw`A^{-1}(A \cdot B) = A^{-1} \cdot 0_{2 \times 2} \implies I_2 \cdot B = 0_{2 \times 2} \implies B = 0_{2 \times 2}`,
        reason: String.raw`Since $B = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = 0_{2 \times 2}$, all four entries of $A$ would be $0$, which has no inverse. Therefore **$\det(A) = 0$** means no inverse exists.`,
      },
    ],
    keyProperties: [
      {
        title: 'Determinant of a product',
        formula: String.raw`\det(A \cdot B) = \det(A) \cdot \det(B)`,
        text: String.raw`Applying two transformations in sequence multiplies their area scaling factors together.`,
      },
      {
        title: '3×3 determinant formula',
        formula: String.raw`\det \begin{pmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{pmatrix} = a_1 \begin{vmatrix} b_2 & b_3 \\ c_2 & c_3 \end{vmatrix} - a_2 \begin{vmatrix} b_1 & b_3 \\ c_1 & c_3 \end{vmatrix} + a_3 \begin{vmatrix} b_1 & b_2 \\ c_1 & c_2 \end{vmatrix}`,
        text: String.raw`Each entry in row 1 multiplies the **$2 \times 2$** determinant left after crossing out its row and column, with alternating signs **$+, -, +$**. Its absolute value measures the **volume** of the parallelepiped formed by the **three** columns.`,
      },
      {
        title: 'Solving linear systems with inverses',
        formula: String.raw`A \vec{x} = \vec{b} \implies \vec{x} = A^{-1} \vec{b}`,
        text: String.raw`Whenever **$\det(A) \neq 0$**, the system has a **unique solution** given directly by multiplying $\vec{b}$ on the left by $A^{-1}$.`,
      },
      {
        title: 'Sign and mirror orientation',
        formula: String.raw`\det(A) < 0 \implies \text{flips orientation}`,
        text: String.raw`A positive determinant preserves rotational direction, while a **negative** determinant flips space like a mirror reflection.`,
      },
    ],
    examples: [
      String.raw`For $A = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}$, $\det(A) = 3 \cdot 2 - 1 \cdot 2 =$ **$4 \neq 0$**. Swap the main diagonal entries (**$3$** and **$2$**), negate the other two (**$-1$** and **$-2$**), and divide by **$4$**: **$A^{-1} = \frac{1}{4}\begin{pmatrix} 2 & -1 \\ -2 & 3 \end{pmatrix}$**.`,
      String.raw`Matrix $M = \begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$ has **$\det(M) = 2 \cdot 2 - 4 \cdot 1 = 0$** because row 2 is half of row 1. It flattens the plane onto a line and **has no inverse**.`,
    ],
    exercises: [
      {
        question: String.raw`Compute the determinant and inverse of $A = \begin{pmatrix} 4 & 7 \\ 1 & 2 \end{pmatrix}$.`,
        solution: String.raw`Here **$\det(A) = 4 \cdot 2 - 7 \cdot 1 = 1 \neq 0$**. Applying the formula gives **$A^{-1} = \frac{1}{1}\begin{pmatrix} 2 & -7 \\ -1 & 4 \end{pmatrix} = \begin{pmatrix} 2 & -7 \\ -1 & 4 \end{pmatrix}$**. Check: $\begin{pmatrix} 4 & 7 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 2 & -7 \\ -1 & 4 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$.`,
      },
      {
        question: String.raw`For which value of $k$ does $B = \begin{pmatrix} k & 3 \\ 4 & 6 \end{pmatrix}$ have no inverse?`,
        solution: String.raw`A matrix has no inverse precisely when **$\det(B) = 0$**. Solving $6k - 12 = 0$ gives **$k = 2$**, where row 2 $(4, 6)$ is twice row 1 $(2, 3)$.`,
      },
    ],
  },
  interactive: {
    type: 'matrix-det-lab',
    title: {
      bg: 'Детерминанта 2×2 като лице и обратна матрица A⁻¹',
      en: '2×2 Determinant as Area and Matrix Inverse A⁻¹',
    },
    intro: {
      bg: String.raw`Промени елементите $a, b, c, d$ на матрицата $A$, за да видиш как единичният квадрат се преобразува в успоредник с лице $|\det(A)|$ и кога съществува обратната матрица $A^{-1}$.`,
      en: String.raw`Edit entries $a, b, c, d$ of matrix $A$ to watch the unit square deform into a parallelogram of area $|\det(A)|$ and see when $A^{-1}$ exists.`,
    },
  },
};
