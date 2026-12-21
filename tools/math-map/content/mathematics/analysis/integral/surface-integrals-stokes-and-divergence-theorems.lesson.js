// Lesson: Surface Integrals, Flux, Divergence & Stokes' Theorems (BG + EN)
export default {
  meta: {
    id: 'surface-integrals-stokes-and-divergence-theorems',
    order: 8,
    year: 1831,
    yearLabel: { bg: '1831 г.', en: '1831' },
    figure: { bg: 'Михаил Остроградски', en: 'Mikhail Ostrogradsky' },
    timelineNote: {
      bg: 'Михаил Остроградски публикува пълното доказателство на теоремата за дивергенцията (Гаус-Остроградски), свързваща потока през затворена повърхнина с тройния интеграл вътре.',
      en: 'Mikhail Ostrogradsky publishes the full proof of the Divergence Theorem (Gauss-Ostrogradsky), linking outward surface flux to the triple integral of divergence inside.',
    },
    historyImage: {
      wikiTitle: 'Mikhail_Ostrogradsky',
      caption: {
        bg: 'Михаил Остроградски (1801 - 1862), доказал общата теорема за дивергенцията в тримерното пространство',
        en: 'Mikhail Ostrogradsky (1801 - 1862), who proved the general Divergence Theorem in 3D space',
      },
    },
    prerequisites: [
      'mathematics/analysis/integral/line-integrals-and-greens-theorem',
      'mathematics/analysis/integral/triple-integrals-cylindrical-and-spherical-coordinates',
      'mathematics/geometry/analytic/cross-product-triple-product-and-skew-lines',
    ],
    next: [
      'mathematics/analysis/integral/second-order-linear-odes-and-characteristic-equation',
    ],
  },
  bg: {
    title: 'Повърхнинни интеграли, поток и теореми на Гаус-Остроградски и Стокс',
    history: String.raw`В [[mathematics/analysis/integral/line-integrals-and-greens-theorem|теоремата на Грийн]] сумата от микроскопичните завъртания вътре в плоска област се оказа равна на циркулацията по граничния контур. Съществува ли същото чудо в тримерното пространство за потоци на флуиди, топлина и електрически полета? През **$1831$ г.** (след по-ранни идеи на Лагранж и Гаус) **Михаил Остроградски** доказва **теоремата за дивергенцията**: общият поток на векторно поле през затворена повърхнина $\partial V$ е равен на [[mathematics/analysis/integral/triple-integrals-cylindrical-and-spherical-coordinates|тройния интеграл]] от източниците вътре ($\operatorname{div}\vec{F}$). Малко по-късно **Джордж Стокс** обобщава Грийн за извити 3D повърхнини чрез ротора $\operatorname{rot}\vec{F}$.`,
    notation: [
      {
        symbol: String.raw`\iint_S \vec{F} \cdot \vec{n}\,dS`,
        meaning: String.raw`**Поток (повърхнинен интеграл от II род)** на векторното поле $\vec{F} = (P, Q, R)$ през ориентирана повърхнина $S$ с единична нормала $\vec{n}$.`,
      },
      {
        symbol: String.raw`\operatorname{div}\vec{F} = \nabla \cdot \vec{F} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}`,
        meaning: String.raw`**Дивергенция**: скаларна мярка за плътността на източниците ($>0$) или оттоците ($<0$) в дадена точка.`,
      },
      {
        symbol: String.raw`\operatorname{rot}\vec{F} = \nabla \times \vec{F}`,
        meaning: String.raw`**Ротор (вихър)**: вектор, чиято посока и дължина измерват локалното въртене на полето $\vec{F}$.`,
      },
      {
        symbol: String.raw`d\vec{S} = (\vec{r}_u \times \vec{r}_v)\,du\,dv`,
        meaning: String.raw`**Векторен елемент на площта** за параметризирана повърхнина $\vec{r}(u,v)$, зададен чрез [[mathematics/geometry/analytic/cross-product-triple-product-and-skew-lines|векторното произведение]].`,
      },
    ],
    axiomsAndDefinitions: String.raw`Двата фундаментални интегрални закона на 3D векторния анализ са директни многомерни аналози на формулата на Нютон-Лайбниц:`,
    axiomsList: [
      String.raw`**Повърхнинен интеграл от I род (скаларен)**: $\iint_S f\,dS = \iint_D f(\vec{r}(u,v))\,\|\vec{r}_u \times \vec{r}_v\|\,du\,dv$ (не зависи от ориентацията).`,
      String.raw`**Повърхнинен интеграл от II род (поток)**: $\iint_S \vec{F}\cdot d\vec{S} = \iint_D \vec{F}(\vec{r}(u,v)) \cdot (\vec{r}_u \times \vec{r}_v)\,du\,dv$ (смяната на нормалата сменя знака).`,
      String.raw`**Теорема на Стокс**: за гладка ориентирана повърхнина $S$ с граница $C = \partial S$ важи $\oint_{\partial S} \vec{F}\cdot d\vec{r} = \iint_S (\nabla \times \vec{F})\cdot \vec{n}\,dS$.`,
      String.raw`**Соленоидално поле**: ако $\operatorname{div}\vec{F} = 0$ навсякъде (несвиваем флуид или магнитно поле $\vec{B}$), потокът през всяка затворена повърхнина е нула.`,
    ],
    theorem: String.raw`**Теорема на Гаус-Остроградски (за дивергенцията)**: За гладко векторно поле $\vec{F} = (P, Q, R)$ върху ограничено тяло $V \subset \mathbb{R}^3$ с частично гладка граница $S = \partial V$ и външна единична нормала $\vec{n}$ важи $\oiint_{\partial V} \vec{F} \cdot \vec{n}\,dS = \iiint_V \operatorname{div}\vec{F}\,dV$.`,
    proof: [
      {
        step: String.raw`Разбиваме потока и дивергенцията на три отделни събираеми по осите $x, y, z$ и доказваме равенството за компонентата $R(x,y,z)\vec{k}$.`,
        formula: String.raw`\oiint_{\partial V} R\,(\vec{k}\cdot\vec{n})\,dS = \iiint_V \frac{\partial R}{\partial z}\,dV`,
        reason: String.raw`По симетрия същото доказателство важи за $P$ по $x$ и за $Q$ по $y$, а сумата на трите равенства дава цялата теорема.`,
      },
      {
        step: String.raw`Разглеждаме елементарна област $V = \{(x,y,z) : (x,y) \in D,\ z_1(x,y) \le z \le z_2(x,y)\}$ и интегрираме $\frac{\partial R}{\partial z}$ по $z$ чрез Нютон-Лайбниц.`,
        formula: String.raw`\iiint_V \frac{\partial R}{\partial z}\,dV = \iint_D \bigl[R(x,y,z_2(x,y)) - R(x,y,z_1(x,y))\bigr]\,dx\,dy`,
        reason: String.raw`Вътрешното интегриране по $z$ директно свежда обемния интеграл до разлика между горния капак $S_2$ и долния капак $S_1$.`,
      },
      {
        step: String.raw`Пресмятаме потока на $R\vec{k}$ през трите части на границата: страничната стена $S_{\text{lat}}$, горния капак $S_2$ и долния капак $S_1$.`,
        formula: String.raw`\text{На } S_{\text{lat}}:\ \vec{k}\cdot\vec{n} = 0,\quad \text{на } S_2:\ (\vec{k}\cdot\vec{n})dS = +dx\,dy,\quad \text{на } S_1:\ (\vec{k}\cdot\vec{n})dS = -dx\,dy`,
        reason: String.raw`Страничната нормала е хоризонтална ($\perp \vec{k}$), горната сочи нагоре ($+$), а долната сочи надолу ($-$).`,
      },
      {
        step: String.raw`Събираме трите граници и залепваме произволна област от елементарни клетки, където потоците през общите вътрешни стени се унищожават взаимно.`,
        formula: String.raw`\oiint_{\partial V} \vec{F}\cdot\vec{n}\,dS = \iiint_V \left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}\right) dV`,
        reason: String.raw`Всеки вътрешен поток излиза от една клетка и влиза със същата величина в съседната, затова оцелява само потокът през външната обвивка $\partial V$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Единен закон на анализа',
        formula: String.raw`\int_{\partial M} \omega = \int_M d\omega`,
        text: String.raw`Нютон-Лайбниц (1D), Грийн (2D), Стокс (повърхнина в 3D) и Гаус-Остроградски (обем в 3D) са частни случаи на една обща теорема.`,
      },
      {
        title: 'Обем чрез радиус-вектора',
        formula: String.raw`\operatorname{div}\vec{r} = 1 + 1 + 1 = 3 \implies V = \frac{1}{3}\oiint_{\partial V} \vec{r}\cdot\vec{n}\,dS`,
        text: String.raw`Полето $\vec{r} = (x, y, z)$ има постоянна дивергенция $3$, затова потокът му през всяка затворена повърхнина е точно три пъти обема вътре.`,
      },
      {
        title: 'Тъждество $\operatorname{div}(\operatorname{rot}\vec{F}) = 0$',
        formula: String.raw`\nabla \cdot (\nabla \times \vec{F}) = 0,\qquad \nabla \times (\nabla f) = \vec{0}`,
        text: String.raw`Дивергенцията на всеки ротор е нула, а роторът на всеки градиент е нулевият вектор (поради равенството на смесените производни).`,
      },
      {
        title: 'Независимост от повърхнината при Стокс',
        formula: String.raw`\partial S_1 = \partial S_2 = C \implies \iint_{S_1} (\nabla\times\vec{F})\cdot d\vec{S} = \iint_{S_2} (\nabla\times\vec{F})\cdot d\vec{S}`,
        text: String.raw`Потокът на ротора зависи само от граничния контур $C$, затова можем да заменим сложен купол с плосък диск със същата окръжност за граница.`,
      },
    ],
    examples: [
      String.raw`**Поток през сфера с Гаус-Остроградски**: Намираме потока на $\vec{F} = (x^3, y^3, z^3)$ през сферата $x^2+y^2+z^2 = R^2$. Директният повърхнинен интеграл е сложен, но $\operatorname{div}\vec{F} = 3(x^2+y^2+z^2) = 3\rho^2$. По теоремата за дивергенцията: $\Phi = \iiint_V 3\rho^2\,dV = 3 \cdot 4\pi \int_0^R \rho^4\,d\rho =$ **$\frac{12\pi R^5}{5}$**.`,
      String.raw`**Прилагане на Стокс към полусфера**: За $\vec{F} = (-y, x, z^2)$ върху горната полусфера $x^2+y^2+z^2 = R^2,\ z \ge 0$ намираме $\nabla \times \vec{F} = (0, 0, 2)$. Вместо да интегрираме по полусферата, преминаваме към плоския диск $x^2+y^2 \le R^2$ със същия ръб: $\iint_S (\nabla\times\vec{F})\cdot\vec{k}\,dS = 2 \cdot \pi R^2 =$ **$2\pi R^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Използвай теоремата на Гаус-Остроградски, за да намериш потока на $\vec{F} = (2x + y^2,\ 3y - z,\ 4z + x^2)$ през куба $[0, 2]^3$.`,
        solution: String.raw`Изчисляваме дивергенцията: $\operatorname{div}\vec{F} = \frac{\partial}{\partial x}(2x + y^2) + \frac{\partial}{\partial y}(3y - z) + \frac{\partial}{\partial z}(4z + x^2) = 2 + 3 + 4 = 9$. Обемът на куба е $2^3 = 8$. Следователно потокът е $\Phi = \iiint_{[0,2]^3} 9\,dV = 9 \cdot 8 =$ **$72$**.`,
      },
      {
        question: String.raw`Изчисли циркулацията $\oint_C \vec{F}\cdot d\vec{r}$ на $\vec{F} = (-3y, 3x, 0)$ по окръжността $x^2 + y^2 = 4$ в равнината $z = 5$, ориентирана обратно на часовниковата стрелка.`,
        solution: String.raw`Роторът е $\nabla \times \vec{F} = (0, 0, 3 - (-3)) = (0, 0, 6)$. По теоремата на Стокс избираме плоския диск $D$ с радиус $2$ и нормала $\vec{n} = (0, 0, 1)$: $\oint_C \vec{F}\cdot d\vec{r} = \iint_D 6\,dS = 6 \cdot (\pi \cdot 2^2) =$ **$24\pi$**.`,
      },
    ],
  },
  en: {
    title: 'Surface Integrals, Flux, Divergence & Stokes’ Theorems',
    history: String.raw`In [[mathematics/analysis/integral/line-integrals-and-greens-theorem|Green’s Theorem]], summing microscopic spins inside a flat region equaled the circulation around its boundary loop. Does the same miracle hold in 3D space for fluid flow, heat, and electric fields? In **$1831$** (building on insights by Lagrange and Gauss), **Mikhail Ostrogradsky** proved the **Divergence Theorem**: the total outward flux of a vector field through a closed surface $\partial V$ equals the [[mathematics/analysis/integral/triple-integrals-cylindrical-and-spherical-coordinates|triple integral]] of its divergence inside. Soon after, **George Stokes** extended Green’s theorem to curved 3D surfaces using the curl $\nabla \times \vec{F}$.`,
    notation: [
      {
        symbol: String.raw`\iint_S \vec{F} \cdot \vec{n}\,dS`,
        meaning: String.raw`**Flux (oriented surface integral)** of vector field $\vec{F} = (P, Q, R)$ across surface $S$ with unit normal $\vec{n}$.`,
      },
      {
        symbol: String.raw`\operatorname{div}\vec{F} = \nabla \cdot \vec{F} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}`,
        meaning: String.raw`**Divergence**: scalar density measuring local outward sources ($>0$) or sinks ($<0$).`,
      },
      {
        symbol: String.raw`\operatorname{rot}\vec{F} = \nabla \times \vec{F}`,
        meaning: String.raw`**Curl**: vector measuring the local axis and strength of microscopic rotation in $\vec{F}$.`,
      },
      {
        symbol: String.raw`d\vec{S} = (\vec{r}_u \times \vec{r}_v)\,du\,dv`,
        meaning: String.raw`**Vector area element** on a parametrized surface $\vec{r}(u,v)$ given by the [[mathematics/geometry/analytic/cross-product-triple-product-and-skew-lines|cross product]].`,
      },
    ],
    axiomsAndDefinitions: String.raw`The two crowning integral theorems of 3D vector calculus are higher-dimensional versions of the Fundamental Theorem of Calculus:`,
    axiomsList: [
      String.raw`**Scalar surface integral**: $\iint_S f\,dS = \iint_D f(\vec{r}(u,v))\,\|\vec{r}_u \times \vec{r}_v\|\,du\,dv$ (independent of orientation).`,
      String.raw`**Vector flux integral**: $\iint_S \vec{F}\cdot d\vec{S} = \iint_D \vec{F}(\vec{r}(u,v)) \cdot (\vec{r}_u \times \vec{r}_v)\,du\,dv$ (reversing $\vec{n}$ flips the sign).`,
      String.raw`**Stokes’ Theorem**: for a smooth oriented surface $S$ with boundary curve $C = \partial S$, $\oint_{\partial S} \vec{F}\cdot d\vec{r} = \iint_S (\nabla \times \vec{F})\cdot \vec{n}\,dS$.`,
      String.raw`**Divergence-free fields**: if $\nabla \cdot \vec{F} = 0$ everywhere (incompressible flow or magnetic field $\vec{B}$), net flux across every closed surface is zero.`,
    ],
    theorem: String.raw`**Divergence Theorem (Gauss-Ostrogradsky)**: For a smooth vector field $\vec{F} = (P, Q, R)$ on a bounded 3D solid $V$ with piecewise smooth boundary $S = \partial V$ and outward unit normal $\vec{n}$, $\oiint_{\partial V} \vec{F} \cdot \vec{n}\,dS = \iiint_V \nabla \cdot \vec{F}\,dV$.`,
    proof: [
      {
        step: String.raw`Split both flux and divergence into three coordinate components and prove the identity for the vertical component $R(x,y,z)\vec{k}$.`,
        formula: String.raw`\oiint_{\partial V} R\,(\vec{k}\cdot\vec{n})\,dS = \iiint_V \frac{\partial R}{\partial z}\,dV`,
        reason: String.raw`By symmetry, the identical argument holds for $P$ along $x$ and $Q$ along $y$, and summing all three yields the theorem.`,
      },
      {
        step: String.raw`On a vertically simple region $V = \{(x,y,z) : (x,y) \in D,\ z_1(x,y) \le z \le z_2(x,y)\}$, integrate $\frac{\partial R}{\partial z}$ in $z$ by the Fundamental Theorem of Calculus.`,
        formula: String.raw`\iiint_V \frac{\partial R}{\partial z}\,dV = \iint_D \bigl[R(x,y,z_2(x,y)) - R(x,y,z_1(x,y))\bigr]\,dx\,dy`,
        reason: String.raw`Integrating along $z$ collapses the triple integral to the difference between top lid $S_2$ and bottom lid $S_1$.`,
      },
      {
        step: String.raw`Compute the flux of $R\vec{k}$ across the three boundary pieces: side wall $S_{\text{lat}}$, top cap $S_2$, and bottom cap $S_1$.`,
        formula: String.raw`\text{On } S_{\text{lat}}:\ \vec{k}\cdot\vec{n} = 0,\quad \text{on } S_2:\ (\vec{k}\cdot\vec{n})dS = +dx\,dy,\quad \text{on } S_1:\ (\vec{k}\cdot\vec{n})dS = -dx\,dy`,
        reason: String.raw`The side normal is horizontal ($\perp \vec{k}$), the top normal points upward ($+$), and the bottom normal points downward ($-$).`,
      },
      {
        step: String.raw`Sum all three boundary pieces and glue general solids from elementary cells whose shared interior face fluxes cancel in opposite pairs.`,
        formula: String.raw`\oiint_{\partial V} \vec{F}\cdot\vec{n}\,dS = \iiint_V \left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}\right) dV`,
        reason: String.raw`Outward flux from one subcell equals inward flux into its neighbor, so only the outer boundary $\partial V$ survives.`,
      },
    ],
    keyProperties: [
      {
        title: 'Unified Fundamental Theorem',
        formula: String.raw`\int_{\partial M} \omega = \int_M d\omega`,
        text: String.raw`Newton-Leibniz (1D), Green (2D), Stokes (curved surface in 3D), and Divergence (3D solid) are all instances of one master law.`,
      },
      {
        title: 'Volume from Radial Flux',
        formula: String.raw`\nabla \cdot \vec{r} = 1 + 1 + 1 = 3 \implies V = \frac{1}{3}\oiint_{\partial V} \vec{r}\cdot\vec{n}\,dS`,
        text: String.raw`Since the position vector $\vec{r} = (x, y, z)$ has constant divergence $3$, its outward flux equals three times the enclosed volume.`,
      },
      {
        title: 'Zero Identities ($\operatorname{div}\operatorname{curl} = 0$)',
        formula: String.raw`\nabla \cdot (\nabla \times \vec{F}) = 0,\qquad \nabla \times (\nabla f) = \vec{0}`,
        text: String.raw`Every curl field is divergence-free and every gradient field is curl-free by equality of mixed partial derivatives.`,
      },
      {
        title: 'Surface Independence in Stokes’ Theorem',
        formula: String.raw`\partial S_1 = \partial S_2 = C \implies \iint_{S_1} (\nabla\times\vec{F})\cdot d\vec{S} = \iint_{S_2} (\nabla\times\vec{F})\cdot d\vec{S}`,
        text: String.raw`The flux of $\nabla \times \vec{F}$ depends only on the rim $C$, letting you replace a complicated dome with a flat disk.`,
      },
    ],
    examples: [
      String.raw`**Flux through a sphere via Divergence**: Find the outward flux of $\vec{F} = (x^3, y^3, z^3)$ through $x^2+y^2+z^2 = R^2$. Direct surface integration is tedious, yet $\nabla \cdot \vec{F} = 3(x^2+y^2+z^2) = 3\rho^2$. By the Divergence Theorem: $\Phi = \iiint_V 3\rho^2\,dV = 3 \cdot 4\pi \int_0^R \rho^4\,d\rho =$ **$\frac{12\pi R^5}{5}$**.`,
      String.raw`**Replacing a dome via Stokes**: For $\vec{F} = (-y, x, z^2)$ on the upper hemisphere $x^2+y^2+z^2 = R^2,\ z \ge 0$, we compute $\nabla \times \vec{F} = (0, 0, 2)$. Swapping the dome for the flat disk $x^2+y^2 \le R^2$ sharing the same boundary circle gives $\iint_S (\nabla\times\vec{F})\cdot\vec{k}\,dS = 2 \cdot \pi R^2 =$ **$2\pi R^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Use the Divergence Theorem to compute the outward flux of $\vec{F} = (2x + y^2,\ 3y - z,\ 4z + x^2)$ across the cube $[0, 2]^3$.`,
        solution: String.raw`Compute divergence: $\nabla \cdot \vec{F} = 2 + 3 + 4 = 9$. The cube volume is $2^3 = 8$. Hence the flux is $\Phi = \iiint_{[0,2]^3} 9\,dV = 9 \cdot 8 =$ **$72$**.`,
      },
      {
        question: String.raw`Evaluate the circulation $\oint_C \vec{F}\cdot d\vec{r}$ of $\vec{F} = (-3y, 3x, 0)$ around the circle $x^2 + y^2 = 4$ in the plane $z = 5$, oriented counterclockwise.`,
        solution: String.raw`The curl is $\nabla \times \vec{F} = (0, 0, 3 - (-3)) = (0, 0, 6)$. By Stokes’ Theorem over the flat disk $D$ of radius $2$ with normal $\vec{k}$: $\oint_C \vec{F}\cdot d\vec{r} = \iint_D 6\,dS = 6 \cdot (\pi \cdot 2^2) =$ **$24\pi$**.`,
      },
    ],
  },
  interactive: {
    type: 'flux-divergence-lab',
    title: {
      bg: 'Интерактивна лаборатория: поток, дивергенция и ротор (Гаус и Стокс)',
      en: 'Interactive Lab: Flux, Divergence & Curl (Gauss & Stokes)',
    },
    intro: {
      bg: 'Изберете векторно поле (радиално разширение, вихър, източник/отток или линейно поле) и променяйте радиуса R, за да сравните граничния поток/циркулация с дивергенцията и ротора вътре.',
      en: 'Select a vector field (radial expansion, vortex, sink, or linear shear) and vary radius R to verify boundary flux and circulation against interior divergence and curl.',
    },
  },
};
