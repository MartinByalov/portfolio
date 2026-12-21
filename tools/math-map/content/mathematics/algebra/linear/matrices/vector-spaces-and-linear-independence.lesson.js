// Lesson: Vector Spaces, Linear Independence, and Basis (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'vector-spaces-and-linear-independence',
    order: 0.2,
    year: 1844,
    yearLabel: { bg: '1844 г.', en: '1844' },
    figure: { bg: 'Херман Грасман', en: 'Hermann Grassmann' },
    timelineNote: {
      bg: 'Херман Грасман публикува „Учение за линейното разширение“, поставяйки основите на векторните пространства, линейната независимост, базиса и размерността.',
      en: 'Hermann Grassmann publishes the Lineale Ausdehnungslehre, founding vector spaces, linear independence, basis, and dimension.',
    },
    historyImage: {
      wikiTitle: 'Hermann_Grassmann',
      caption: {
        bg: 'Херман Грасман (1809 - 1877), основоположник на теорията на векторните пространства и размерността',
        en: 'Hermann Grassmann (1809 - 1877), pioneer of vector spaces, linear independence, and dimension',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/vectors-in-the-plane',
      'mathematics/algebra/elementary/systems-of-linear-equations',
    ],
    next: [
      'mathematics/algebra/linear/matrices/matrix-multiplication-and-linear-transformations',
      'mathematics/algebra/linear/matrices/determinants-and-inverses',
      'mathematics/algebra/linear/matrices/rank',
      'mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt',
    ],
  },
  bg: {
    title: 'Векторни пространства, линейна независимост и базис',
    history: String.raw`До средата на XIX век под [[mathematics/geometry/analytic/vectors-in-the-plane|вектори]] хората разбирали предимно стрелки в **равнина** или в **тримерно пространство**. През **1844 г.** немският учител и математик Херман Грасман открива нещо обединяващо: правилата за **събиране** и **умножение с число** работят по абсолютно същия начин както за стрелки, така и за списъци от числа, [[mathematics/algebra/elementary/polynomials-and-identities|многочлени]] и функции. Той въвежда понятията **линейна комбинация**, **линейна независимост**, **базис** и **размерност**, превръщайки линейната алгебра в общ език за физиката, компютърната графика и анализа на данни.`,
    notation: [
      {
        symbol: String.raw`\vec{v}_1, \vec{v}_2, \dots, \vec{v}_k`,
        meaning: String.raw`Списък от **$k$** на брой **вектора**. Стрелката над буквата подсказва, че величината е вектор, а малкият индекс долу показва поредния му номер.`,
      },
      {
        symbol: String.raw`\alpha_1, \alpha_2, \dots, \alpha_k`,
        meaning: String.raw`Обикновени реални числа (**скалари**), с които разтягаме, свиваме или обръщаме векторите, преди да ги съберем.`,
      },
      {
        symbol: String.raw`\vec{0}`,
        meaning: String.raw`**Нулевият вектор**: вектор, чиито координати са само нули (например $(0, 0)$ в равнината). Той има дължина **$0$**.`,
      },
      {
        symbol: String.raw`\operatorname{span}(\vec{v}_1, \dots, \vec{v}_k)`,
        meaning: String.raw`**Линейна обвивка**: всички възможни вектори, които можем да получим, като умножим дадените вектори по числа $\alpha_1, \dots, \alpha_k$ и ги съберем.`,
      },
      {
        symbol: String.raw`\mathcal{B}`,
        meaning: String.raw`Символ за **базис** (избрана система от основни вектори), чрез която измерваме координатите на всеки друг вектор.`,
      },
      {
        symbol: String.raw`\dim V`,
        meaning: String.raw`**Размерност** на пространството $V$ (от английската дума dimension): показва от колко на брой **независими посоки** е изградено пространството.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Едно множество $V$ наричаме **векторно пространство**, когато можем да събираме неговите елементи и да ги умножаваме с числа, без да напускаме $V$, и тези действия спазват обичайните алгебрични правила:`,
    axiomsList: [
      String.raw`**Събиране без изненади**: сборът $\vec{u} + \vec{v}$ отново е в $V$, редът на събиране не променя резултата, има **нулев вектор** $\vec{0}$ и за всеки вектор $\vec{v}$ има **противоположен** $-\vec{v}$, така че $\vec{v} + (-\vec{v}) = \vec{0}$.`,
      String.raw`**Линейна комбинация**: когато умножим дадени вектори по числа и ги съберем ($\alpha_1\vec{v}_1 + \dots + \alpha_k\vec{v}_k$), получаваме нов вектор, стигаме до него, като вървим по стъпки в тези посоки.`,
      String.raw`**Линейна независимост**: една група вектори е **линейно независима**, ако **никой** от тях не може да се получи като комбинация от останалите. С формула: равенството $\alpha_1\vec{v}_1 + \dots + \alpha_n\vec{v}_n = \vec{0}$ е възможно единствено когато **всички числа** $\alpha_1 = \dots = \alpha_n = 0$.`,
      String.raw`**Базис**: система от вектори е **базис** на $V$, ако изпълнява **две** условия едновременно, с нейни комбинации можем да получим **всеки** вектор от $V$ и никой вектор в нея **не е излишен** (линейно независими са).`,
    ],
    theorem: String.raw`**Теорема за единственост на координатите**: системата $\mathcal{B} = (\vec{v}_1, \dots, \vec{v}_n)$ е **базис** на $V$ тогава и само тогава, когато всеки вектор $\vec{w} \in V$ се записва по **един-единствен начин** като $\vec{w} = \alpha_1\vec{v}_1 + \dots + \alpha_n\vec{v}_n$. Специално в равнината $\mathbb{R}^2$ два вектора $\vec{v}_1 = (x_1, y_1)$ и $\vec{v}_2 = (x_2, y_2)$ образуват базис точно когато **$x_1 y_2 - x_2 y_1 \neq 0$**.`,
    proof: [
      {
        step: String.raw`Доказваме първо, че ако $\mathcal{B}$ е **базис**, координатите на всеки вектор $\vec{w}$ са **единствени**. Тъй като $\mathcal{B}$ поражда цялото пространство, поне едно представяне съществува. Да допуснем, че има **две** такива представяния, с числа $\alpha_i$ и с числа $\beta_i$.`,
        formula: String.raw`\vec{w} = \alpha_1\vec{v}_1 + \dots + \alpha_n\vec{v}_n = \beta_1\vec{v}_1 + \dots + \beta_n\vec{v}_n`,
        reason: String.raw`Двете суми описват един и същ вектор $\vec{w}$, затова са равни помежду си.`,
      },
      {
        step: String.raw`Изваждаме втората сума от първата и групираме коефициентите пред един и същ базисен вектор $\vec{v}_i$.`,
        formula: String.raw`(\alpha_1 - \beta_1)\vec{v}_1 + (\alpha_2 - \beta_2)\vec{v}_2 + \dots + (\alpha_n - \beta_n)\vec{v}_n = \vec{0}`,
        reason: String.raw`Отляво имаме $\vec{w} - \vec{w} = \vec{0}$, а отдясно сме използвали разпределителното свойство $(\alpha_i - \beta_i)\vec{v}_i = \alpha_i\vec{v}_i - \beta_i\vec{v}_i$.`,
      },
      {
        step: String.raw`Сега използваме, че векторите от базиса $\mathcal{B}$ са **линейно независими**.`,
        formula: String.raw`\alpha_1 - \beta_1 = 0,\ \dots,\ \alpha_n - \beta_n = 0 \implies \alpha_i = \beta_i \text{ за всяко } i`,
        reason: String.raw`По определение единствената комбинация на независими вектори, която дава нулевия вектор $\vec{0}$, е с **нули навсякъде**. Тоест $\alpha_i$ и $\beta_i$ са напълно еднакви и координатите са **единствени**.`,
      },
      {
        step: String.raw`В обратната посока: ако всеки вектор има единствени координати, то и $\vec{0}$ има само нулево представяне (тоест векторите са независими). В равнината $\mathbb{R}^2$ равенството $\alpha\vec{v}_1 + \beta\vec{v}_2 = \vec{w}$ дава [[mathematics/algebra/elementary/systems-of-linear-equations|система от $2$ линейни уравнения с $2$ неизвестни]].`,
        formula: String.raw`\begin{cases} x_1 \alpha + x_2 \beta = w_x \\ y_1 \alpha + y_2 \beta = w_y \end{cases} \quad \text{има единствено решение} \iff \Delta = x_1 y_2 - x_2 y_1 \neq 0`,
        reason: String.raw`Когато **$\Delta \neq 0$**, двете прави не са успоредни и дават точно една двойка $(\alpha, \beta)$ за всеки вектор $\vec{w}$. Когато **$\Delta = 0$**, векторите $\vec{v}_1$ и $\vec{v}_2$ лежат на **една права** и не могат да покрият цялата равнина.`,
      },
    ],
    keyProperties: [
      {
        title: 'Броят вектори в базиса не се мени',
        formula: String.raw`|\mathcal{B}_1| = |\mathcal{B}_2| = \dim V`,
        text: String.raw`Какъвто и базис да изберем за едно пространство, той винаги има точно **един и същ брой** вектори: в равнината $\mathbb{R}^2$ те винаги са **$2$**, а в тримерното пространство $\mathbb{R}^3$ винаги са **$3$**.`,
      },
      {
        title: 'Кога два вектора в равнината са зависими',
        formula: String.raw`\vec{v}_2 = k\,\vec{v}_1 \iff x_1 y_2 - x_2 y_1 = 0`,
        text: String.raw`Два вектора в равнината са **линейно зависими** точно когато лежат на **една и съща права** (единият е просто удължен или обърнат вариант на другия).`,
      },
      {
        title: 'Формула на Грасман за размерността на две подпространства',
        formula: String.raw`\dim(U + W) = \dim U + \dim W - \dim(U \cap W)`,
        text: String.raw`Когато съберем две пространства $U$ и $W$, общите посоки от пресечното им $U \cap W$ не бива да се броят два пъти, затова ги изваждаме **веднъж**.`,
      },
      {
        title: 'Подпространство',
        formula: String.raw`\vec{0} \in W \text{ и } \alpha\vec{u} + \beta\vec{v} \in W`,
        text: String.raw`Подмножество $W \subseteq V$ само по себе си е малко векторно пространство (**подпространство**), ако минава през началото $\vec{0}$ и при събиране или умножение с число не излизаме извън него, например произволна права или равнина през **$(0, 0, 0)$**.`,
      },
    ],
    examples: [
      String.raw`Проверяваме дали $\vec{v}_1 = (2, 1)$ и $\vec{v}_2 = (1, 3)$ образуват базис на равнината и намираме координатите на $\vec{w} = (5, 5)$ в този базис. Пресмятаме $\Delta = 2 \cdot 3 - 1 \cdot 1 =$ **$5 \neq 0$**, следователно са **линейно независими** и образуват базис. Решаваме системата $2\alpha + \beta = 5$ и $\alpha + 3\beta = 5$, откъдето $\alpha =$ **$2$** и $\beta =$ **$1$**, тоест **$\vec{w} = 2\vec{v}_1 + 1\vec{v}_2$**.`,
      String.raw`Многочлените от степен най-много **$2$** също образуват векторно пространство с размерност **$3$** и естествен базис $(1, x, x^2)$. Многочленът $3 - 2x + 5x^2$ се описва еднозначно от трите си координати **$(3, -2, 5)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Провери дали векторите $\vec{v}_1 = (3, -1)$ и $\vec{v}_2 = (1, 2)$ образуват базис на $\mathbb{R}^2$ и изрази $\vec{w} = (5, 3)$ чрез тях.`,
        solution: String.raw`Пресмятаме детерминантата $\Delta = 3 \cdot 2 - (-1) \cdot 1 = 6 + 1 =$ **$7 \neq 0$**, тоест векторите образуват **базис**. От $3\alpha + \beta = 5$ и $-\alpha + 2\beta = 3$ изразяваме $\beta = 5 - 3\alpha$, заместваме $-\alpha + 2(5 - 3\alpha) = 3 \implies -7\alpha = -7 \implies \alpha =$ **$1$**, откъдето $\beta =$ **$2$**. Така **$\vec{w} = \vec{v}_1 + 2\vec{v}_2$**.`,
      },
      {
        question: String.raw`За коя стойност на $k$ векторите $\vec{u} = (2, k)$ и $\vec{v} = (6, 9)$ са линейно зависими?`,
        solution: String.raw`Два вектора в равнината са линейно зависими точно когато $\Delta = 0$: $2 \cdot 9 - 6k = 0 \implies 18 - 6k = 0 \implies$ **$k = 3$**. При $k = 3$ имаме $\vec{v} = (6, 9) = 3 \cdot (2, 3) = 3\vec{u}$.`,
      },
    ],
  },
  en: {
    title: 'Vector Spaces, Linear Independence, and Basis',
    history: String.raw`Until the mid-19th century, people thought of [[mathematics/geometry/analytic/vectors-in-the-plane|vectors]] mostly as geometric arrows in a **plane** or in **3D space**. In **1844**, the German teacher and mathematician Hermann Grassmann recognized a unifying pattern: the rules of **addition** and **scaling by numbers** work identically for arrows, lists of numbers, [[mathematics/algebra/elementary/polynomials-and-identities|polynomials]], and functions. He introduced **linear combinations**, **linear independence**, **basis**, and **dimension**, turning linear algebra into a universal language for physics, computer graphics, and data science.`,
    notation: [
      {
        symbol: String.raw`\vec{v}_1, \vec{v}_2, \dots, \vec{v}_k`,
        meaning: String.raw`A list of **$k$ vectors**. The arrow marks a vector quantity, and the subscript counts which vector it is.`,
      },
      {
        symbol: String.raw`\alpha_1, \alpha_2, \dots, \alpha_k`,
        meaning: String.raw`Ordinary real numbers (**scalars**) used to stretch, shrink, or reverse vectors before adding them together.`,
      },
      {
        symbol: String.raw`\vec{0}`,
        meaning: String.raw`The **zero vector**: the vector whose entries are all zeros (such as $(0, 0)$ in the plane), having length **$0$**.`,
      },
      {
        symbol: String.raw`\operatorname{span}(\vec{v}_1, \dots, \vec{v}_k)`,
        meaning: String.raw`The **linear span**: every vector reachable by scaling the given vectors by numbers $\alpha_1, \dots, \alpha_k$ and adding them up.`,
      },
      {
        symbol: String.raw`\mathcal{B}`,
        meaning: String.raw`Symbol for a **basis** (a chosen reference set of building-block vectors) used to assign coordinates to every other vector.`,
      },
      {
        symbol: String.raw`\dim V`,
        meaning: String.raw`The **dimension** of space $V$: counts how many **independent directions** make up the space.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A collection $V$ is a **vector space** whenever we can add its elements and multiply them by numbers without ever leaving $V$, obeying the standard rules of arithmetic:`,
    axiomsList: [
      String.raw`**Consistent addition**: $\vec{u} + \vec{v}$ stays inside $V$, order does not affect sums, a **zero vector** $\vec{0}$ acts like $0$, and every $\vec{v}$ has an **opposite** $-\vec{v}$ with $\vec{v} + (-\vec{v}) = \vec{0}$.`,
      String.raw`**Linear combination**: scaling given vectors and adding them ($\alpha_1\vec{v}_1 + \dots + \alpha_k\vec{v}_k$) produces a new vector reached by taking steps along those directions.`,
      String.raw`**Linear independence**: a list of vectors is **linearly independent** if **none** of them can be built out of the others. Equivalently, $\alpha_1\vec{v}_1 + \dots + \alpha_n\vec{v}_n = \vec{0}$ holds only when **every scalar** equals **$0$**.`,
      String.raw`**Basis**: a list of vectors is a **basis** of $V$ when **two** conditions hold together, their combinations reach **every** vector in $V$, and **none** of them is redundant (they are linearly independent).`,
    ],
    theorem: String.raw`**Unique Coordinates Theorem**: $\mathcal{B} = (\vec{v}_1, \dots, \vec{v}_n)$ is a **basis** of $V$ if and only if every vector $\vec{w} \in V$ can be written in **one unique way** as $\vec{w} = \alpha_1\vec{v}_1 + \dots + \alpha_n\vec{v}_n$. In $\mathbb{R}^2$, two vectors $\vec{v}_1 = (x_1, y_1)$ and $\vec{v}_2 = (x_2, y_2)$ form a basis precisely when **$x_1 y_2 - x_2 y_1 \neq 0$**.`,
    proof: [
      {
        step: String.raw`First show that if $\mathcal{B}$ is a **basis**, the coordinates of any $\vec{w}$ are **unique**. Because $\mathcal{B}$ spans $V$, at least one expansion exists. Suppose there were **two** expansions using scalars $\alpha_i$ and $\beta_i$.`,
        formula: String.raw`\vec{w} = \alpha_1\vec{v}_1 + \dots + \alpha_n\vec{v}_n = \beta_1\vec{v}_1 + \dots + \beta_n\vec{v}_n`,
        reason: String.raw`Both sums equal the exact same vector $\vec{w}$, so they are equal to each other.`,
      },
      {
        step: String.raw`Subtract the second sum from the first and collect coefficients in front of each basis vector $\vec{v}_i$.`,
        formula: String.raw`(\alpha_1 - \beta_1)\vec{v}_1 + (\alpha_2 - \beta_2)\vec{v}_2 + \dots + (\alpha_n - \beta_n)\vec{v}_n = \vec{0}`,
        reason: String.raw`On the left we get $\vec{w} - \vec{w} = \vec{0}$, and factoring uses the distributive law $(\alpha_i - \beta_i)\vec{v}_i = \alpha_i\vec{v}_i - \beta_i\vec{v}_i$.`,
      },
      {
        step: String.raw`Now apply the **linear independence** of the basis $\mathcal{B}$.`,
        formula: String.raw`\alpha_1 - \beta_1 = 0,\ \dots,\ \alpha_n - \beta_n = 0 \implies \alpha_i = \beta_i \text{ for every } i`,
        reason: String.raw`By definition, the only way independent vectors can combine to yield $\vec{0}$ is with **every coefficient equal to zero**. Hence $\alpha_i = \beta_i$, proving **uniqueness**.`,
      },
      {
        step: String.raw`Conversely, unique coordinates force $\vec{0}$ to have only the all-zero expansion (guaranteeing independence). In $\mathbb{R}^2$, solving $\alpha\vec{v}_1 + \beta\vec{v}_2 = \vec{w}$ is a [[mathematics/algebra/elementary/systems-of-linear-equations|system of $2$ linear equations in $2$ unknowns]].`,
        formula: String.raw`\begin{cases} x_1 \alpha + x_2 \beta = w_x \\ y_1 \alpha + y_2 \beta = w_y \end{cases} \quad \text{has a unique solution} \iff \Delta = x_1 y_2 - x_2 y_1 \neq 0`,
        reason: String.raw`When **$\Delta \neq 0$**, the vectors are not on the same line, giving one unique pair $(\alpha, \beta)$ for every $\vec{w}$. When **$\Delta = 0$**, $\vec{v}_1$ and $\vec{v}_2$ are **collinear** and fail to cover the plane.`,
      },
    ],
    keyProperties: [
      {
        title: 'Every basis has the same size',
        formula: String.raw`|\mathcal{B}_1| = |\mathcal{B}_2| = \dim V`,
        text: String.raw`No matter which basis you pick for a space, it always contains the **exact same number** of vectors: always **$2$** in $\mathbb{R}^2$ and always **$3$** in $\mathbb{R}^3$.`,
      },
      {
        title: 'When two 2D vectors are dependent',
        formula: String.raw`\vec{v}_2 = k\,\vec{v}_1 \iff x_1 y_2 - x_2 y_1 = 0`,
        text: String.raw`Two vectors in the plane are **linearly dependent** precisely when they lie along the **same straight line** (one is just a scaled or flipped copy of the other).`,
      },
      {
        title: 'Grassmann’s dimension formula',
        formula: String.raw`\dim(U + W) = \dim U + \dim W - \dim(U \cap W)`,
        text: String.raw`When combining two subspaces $U$ and $W$, shared directions in the intersection $U \cap W$ must not be counted twice, so we subtract $\dim(U \cap W)$ **once**.`,
      },
      {
        title: 'Subspaces',
        formula: String.raw`\vec{0} \in W \text{ and } \alpha\vec{u} + \beta\vec{v} \in W`,
        text: String.raw`A subset $W \subseteq V$ is a smaller vector space (**subspace**) whenever it passes through $\vec{0}$ and stays closed under adding and scaling, such as any line or plane through **$(0, 0, 0)$**.`,
      },
    ],
    examples: [
      String.raw`Check whether $\vec{v}_1 = (2, 1)$ and $\vec{v}_2 = (1, 3)$ form a basis of $\mathbb{R}^2$ and find the coordinates of $\vec{w} = (5, 5)$. Compute $\Delta = 2 \cdot 3 - 1 \cdot 1 =$ **$5 \neq 0$**, so they are **linearly independent** and form a basis. Solving $2\alpha + \beta = 5$ and $\alpha + 3\beta = 5$ gives $\alpha =$ **$2$** and $\beta =$ **$1$**, meaning **$\vec{w} = 2\vec{v}_1 + 1\vec{v}_2$**.`,
      String.raw`Polynomials of degree at most **$2$** form a **$3$-dimensional** vector space with standard basis $(1, x, x^2)$. The polynomial $3 - 2x + 5x^2$ is uniquely represented by the coordinate triple **$(3, -2, 5)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Verify that $\vec{v}_1 = (3, -1)$ and $\vec{v}_2 = (1, 2)$ form a basis of $\mathbb{R}^2$ and express $\vec{w} = (5, 3)$ in this basis.`,
        solution: String.raw`Compute $\Delta = 3 \cdot 2 - (-1) \cdot 1 = 6 + 1 =$ **$7 \neq 0$**, confirming a **basis**. From $3\alpha + \beta = 5$ and $-\alpha + 2\beta = 3$, substitute $\beta = 5 - 3\alpha$ into the second equation: $-\alpha + 2(5 - 3\alpha) = 3 \implies -7\alpha = -7 \implies \alpha =$ **$1$**, and $\beta =$ **$2$**. Hence **$\vec{w} = \vec{v}_1 + 2\vec{v}_2$**.`,
      },
      {
        question: String.raw`For which value of $k$ are $\vec{u} = (2, k)$ and $\vec{v} = (6, 9)$ linearly dependent?`,
        solution: String.raw`Two 2D vectors are linearly dependent precisely when $\Delta = 0$: $2 \cdot 9 - 6k = 0 \implies 18 - 6k = 0 \implies$ **$k = 3$**. At $k = 3$, we have $\vec{v} = (6, 9) = 3(2, 3) = 3\vec{u}$.`,
      },
    ],
  },
  interactive: {
    type: 'vector-span-lab',
    title: {
      bg: 'Базис, линейна обвивка и координати в ℝ²',
      en: 'Basis, linear span, and coordinates in ℝ²',
    },
    intro: {
      bg: String.raw`Промени базисните вектори $\vec{v}_1, \vec{v}_2$ и целевия вектор $\vec{w}$, за да видиш кога решетката покрива цялата равнина с единствени координати $(\alpha, \beta)$ и кога се сплесква в една права при $\det = 0$.`,
      en: String.raw`Adjust basis vectors $\vec{v}_1, \vec{v}_2$ and target $\vec{w}$ to see when the skewed grid covers the plane with unique coordinates $(\alpha, \beta)$ versus collapsing to a line when $\det = 0$.`,
    },
  },
};
