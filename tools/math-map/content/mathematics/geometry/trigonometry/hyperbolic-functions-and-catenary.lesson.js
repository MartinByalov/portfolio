export default {
  meta: {
    id: 'hyperbolic-functions-and-catenary',
    order: 6,
    year: 1761,
    mathematician: { bg: 'Йохан Хайнрих Ламберт', en: 'Johann Heinrich Lambert' },
    historyImage: {
      wikiTitle: 'Johann_Heinrich_Lambert',
      caption: {
        bg: 'Йохан Хайнрих Ламберт (1728 - 1777), въвел систематично хиперболичните функции през 1761 г.',
        en: 'Johann Heinrich Lambert (1728 - 1777), who systematically introduced hyperbolic functions in 1761.',
      },
    },
    prerequisites: [
      'mathematics/geometry/trigonometry/sine-and-cosine',
      'mathematics/geometry/trigonometry/trigonometric-identities',
    ],
    next: ['mathematics/analysis/differential/derivatives'],
  },
  bg: {
    title: 'Хиперболични функции и верижна линия',
    history: String.raw`Обикновените тригонометрични функции $\cos t$ и $\sin t$ описват точките на единичната окръжност $x^2 + y^2 = 1$. А какво получаваме, ако заменим знака плюс с минус и разгледаме единичната хипербола $x^2 - y^2 = 1$? Тогава се появяват **хиперболичните функции** $\cosh x$ и $\sinh x$, които Галилей погрешно смята, че са парабола при висяща верига, докато през $1691$ г. Хюйгенс, Лайбниц и Йохан Бернули доказват, че формата на свободно провесена верига е **верижна линия** $y = a\cosh(x/a)$. През **$1761$ г.** **Йохан Хайнрих Ламберт** въвежда съвременната теория и означения на хиперболичните функции, които днес описват висящи мостове, арки като „Гейтуей Арч“, специалната теория на относителността и неевклидовата геометрия.`,
    notation: [
      {
        symbol: String.raw`\cosh x = \frac{e^x + e^{-x}}{2}`,
        meaning: String.raw`**Хиперболичен косинус**: четната част на експоненциалната функция $e^x$, винаги удовлетворява $\cosh x \ge 1$.`,
      },
      {
        symbol: String.raw`\sinh x = \frac{e^x - e^{-x}}{2}`,
        meaning: String.raw`**Хиперболичен синус**: нечетната част на $e^x$, строго растяща функция от $-\infty$ до $+\infty$.`,
      },
      {
        symbol: String.raw`\tanh x = \frac{\sinh x}{\cosh x}`,
        meaning: String.raw`**Хиперболичен тангенс**: приема стойности строго в интервала $(-1, 1)$ и има хоризонтални асимптоти $y = \pm 1$.`,
      },
      {
        symbol: String.raw`y = a\cosh\!\left(\frac{x}{a}\right)`,
        meaning: String.raw`**Верижна линия (катенария)**: равновесната форма на гъвкава еднородна верига под собственото си тегло.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Точно както [[mathematics/geometry/trigonometry/sine-and-cosine|синусът и косинусът]] параметризират окръжността, хиперболичните функции параметризират десния клон на единичната хипербола:`,
    axiomsList: [
      String.raw`**Разлагане на $e^x$**: всяка функция се разлага на четна и нечетна част, а за експонентата това дава **$e^x = \cosh x + \sinh x$** и **$e^{-x} = \cosh x - \sinh x$**.`,
      String.raw`**Геометричен смисъл на аргумента $x$**: за точката $(\cosh x, \sinh x)$ върху $x^2 - y^2 = 1$ площта на хиперболичния сектор между оста $Ox$ и лъча е точно **$\frac{x}{2}$**.`,
      String.raw`**Четност и нечетност**: **$\cosh(-x) = \cosh x$** (четна), докато **$\sinh(-x) = -\sinh x$** и **$\tanh(-x) = -\tanh x$** (нечетни).`,
      String.raw`**Симетрични производни**: за разлика от тригонометричните функции без смяна на знака имаме **$(\sinh x)' = \cosh x$** и **$(\cosh x)' = \sinh x$**.`,
    ],
    theorem: String.raw`**Основно хиперболично тъждество и формули за събиране**: за всички реални числа $x, y \in \mathbb{R}$ е изпълнено **$\cosh^2 x - \sinh^2 x = 1$**, както и формулите **$\cosh(x + y) = \cosh x \cosh y + \sinh x \sinh y$** и **$\sinh(x + y) = \sinh x \cosh y + \cosh x \sinh y$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Факторизиране на разликата на квадрати)**: записваме $\cosh^2 x - \sinh^2 x$ като произведение на сума и разлика.`,
        formula: String.raw`\cosh^2 x - \sinh^2 x = (\cosh x + \sinh x)(\cosh x - \sinh x)`,
        reason: String.raw`Използваме алгебричната формула $A^2 - B^2 = (A + B)(A - B)$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Заместване чрез $e^x$ и $e^{-x}$)**: от дефинициите веднага виждаме, че $\cosh x + \sinh x = e^x$ и $\cosh x - \sinh x = e^{-x}$.`,
        formula: String.raw`(\cosh x + \sinh x)(\cosh x - \sinh x) = e^x \cdot e^{-x} = e^0 = 1`,
        reason: String.raw`Това доказва, че точката $(\cosh x, \sinh x)$ винаги лежи върху хиперболата $X^2 - Y^2 = 1$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Формула за събиране чрез произведение на експоненти)**: пресмятаме $e^{x+y} = e^x e^y$ и $e^{-(x+y)} = e^{-x} e^{-y}$.`,
        formula: String.raw`\cosh(x + y) + \sinh(x + y) = (\cosh x + \sinh x)(\cosh y + \sinh y)`,
        reason: String.raw`Разкриваме скобите: $\cosh x \cosh y + \sinh x \sinh y + (\sinh x \cosh y + \cosh x \sinh y)$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Отделяне на четната и нечетната част)**: събираме и изваждаме равенствата за $(x + y)$ и $-(x + y)$ и делим на $2$.`,
        formula: String.raw`\cosh(x + y) = \cosh x \cosh y + \sinh x \sinh y, \quad \sinh(x + y) = \sinh x \cosh y + \cosh x \sinh y`,
        reason: String.raw`Всички класически [[mathematics/geometry/trigonometry/trigonometric-identities|тригонометрични тъждества]] имат точен хиперболичен аналог с правилото на Осбърн (смяна на знака пред $\sinh^2$).`,
      },
    ],
    keyProperties: [
      {
        title: 'Връзка с хиперболичния тангенс',
        formula: String.raw`1 - \tanh^2 x = \frac{1}{\cosh^2 x}`,
        text: String.raw`Получава се при деление на $\cosh^2 x - \sinh^2 x = 1$ на $\cosh^2 x > 0$.`,
      },
      {
        title: 'Формули за удвоен аргумент',
        formula: String.raw`\sinh(2x) = 2\sinh x \cosh x, \quad \cosh(2x) = \cosh^2 x + \sinh^2 x`,
        text: String.raw`Следват непосредствено при полагане $y = x$ във формулите за събиране.`,
      },
      {
        title: 'Дължина на дъга на верижна линия',
        formula: String.raw`L = \int_0^b \sqrt{1 + \sinh^2(x/a)} \, dx = a\sinh\!\left(\frac{b}{a}\right)`,
        text: String.raw`Тъждеството $1 + \sinh^2 u = \cosh^2 u$ премахва корена и дава проста формула за дължината на веригата.`,
      },
      {
        title: 'Връзка с комплексните тригонометрични функции',
        formula: String.raw`\cosh x = \cos(ix), \quad \sinh x = -i\sin(ix)`,
        text: String.raw`Формулата на Ойлер обединява окръжностната и хиперболичната тригонометрия в комплексната равнина.`,
      },
    ],
    examples: [
      String.raw`**Пресмятане при $x = \ln 2$**: тъй като $e^{\ln 2} = 2$ и $e^{-\ln 2} = \frac{1}{2}$, получаваме **$\cosh(\ln 2) = \frac{2 + 1/2}{2} = \frac{5}{4}$**, **$\sinh(\ln 2) = \frac{2 - 1/2}{2} = \frac{3}{4}$** и проверка $\left(\frac{5}{4}\right)^2 - \left(\frac{3}{4}\right)^2 = \frac{25 - 9}{16} = 1$.`,
      String.raw`**Височина на верижна линия**: за кабел $y = 10\cosh(x/10)$ най-ниската точка при $x = 0$ е на височина $y(0) = 10$, а при $x = 10$ височината е $10\cosh(1) \approx 15.43$.`,
    ],
    exercises: [
      {
        question: String.raw`Намери точните стойности на $\cosh(\ln 3)$, $\sinh(\ln 3)$ и $\tanh(\ln 3)$.`,
        solution: String.raw`При $e^x = 3$ и $e^{-x} = \frac{1}{3}$ имаме **$\cosh(\ln 3) = \frac{3 + 1/3}{2} = \frac{5}{3}$**, **$\sinh(\ln 3) = \frac{3 - 1/3}{2} = \frac{4}{3}$** и **$\tanh(\ln 3) = \frac{4/3}{5/3} = \frac{4}{5}$**.`,
      },
      {
        question: String.raw`Ако $\sinh x = \frac{5}{12}$, намери $\cosh x$ и $\tanh x$.`,
        solution: String.raw`От $\cosh^2 x = 1 + \sinh^2 x = 1 + \frac{25}{144} = \frac{169}{144}$ и условието $\cosh x > 0$ получаваме **$\cosh x = \frac{13}{12}$**, откъдето **$\tanh x = \frac{5}{13}$**.`,
      },
    ],
  },
  en: {
    title: 'Hyperbolic Functions & the Catenary',
    history: String.raw`Circular trigonometry $(\cos t, \sin t)$ traces the unit circle $x^2 + y^2 = 1$. Replacing the plus sign with a minus sign yields the unit hyperbola $x^2 - y^2 = 1$ and the **hyperbolic functions** $\cosh x$ and $\sinh x$. Galileo once guessed that a freely hanging chain forms a parabola, until in $1691$ Huygens, Leibniz, and Johann Bernoulli proved it follows the **catenary** $y = a\cosh(x/a)$. In **$1761$**, **Johann Heinrich Lambert** systematized hyperbolic trigonometry, which today models suspension bridges, architectural arches like the Gateway Arch, special relativity boosts, and hyperbolic geometry.`,
    notation: [
      {
        symbol: String.raw`\cosh x = \frac{e^x + e^{-x}}{2}`,
        meaning: String.raw`**Hyperbolic cosine**: the even part of $e^x$, always satisfying $\cosh x \ge 1$.`,
      },
      {
        symbol: String.raw`\sinh x = \frac{e^x - e^{-x}}{2}`,
        meaning: String.raw`**Hyperbolic sine**: the odd part of $e^x$, strictly increasing from $-\infty$ to $+\infty$.`,
      },
      {
        symbol: String.raw`\tanh x = \frac{\sinh x}{\cosh x}`,
        meaning: String.raw`**Hyperbolic tangent**: maps $\mathbb{R}$ strictly into $(-1, 1)$ with horizontal asymptotes $y = \pm 1$.`,
      },
      {
        symbol: String.raw`y = a\cosh\!\left(\frac{x}{a}\right)`,
        meaning: String.raw`**Catenary curve**: the equilibrium shape of a uniform flexible chain hanging under gravity.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Just as [[mathematics/geometry/trigonometry/sine-and-cosine|sine and cosine]] parametrize the unit circle, hyperbolic functions parametrize the right branch of the unit hyperbola:`,
    axiomsList: [
      String.raw`**Splitting $e^x$**: decomposing the exponential into even and odd parts gives **$e^x = \cosh x + \sinh x$** and **$e^{-x} = \cosh x - \sinh x$**.`,
      String.raw`**Geometric meaning of $x$**: for the point $(\cosh x, \sinh x)$ on $X^2 - Y^2 = 1$, the hyperbolic sector bounded by the $X$-axis and the ray has area **$\frac{x}{2}$**.`,
      String.raw`**Parity**: **$\cosh(-x) = \cosh x$** is even, whereas **$\sinh(-x) = -\sinh x$** and **$\tanh(-x) = -\tanh x$** are odd.`,
      String.raw`**Symmetric derivatives**: unlike circular functions, differentiating cycles without a minus sign: **$(\sinh x)' = \cosh x$** and **$(\cosh x)' = \sinh x$**.`,
    ],
    theorem: String.raw`**Fundamental Hyperbolic Identity & Addition Formulas**: for all $x, y \in \mathbb{R}$, **$\cosh^2 x - \sinh^2 x = 1$**, **$\cosh(x + y) = \cosh x \cosh y + \sinh x \sinh y$**, and **$\sinh(x + y) = \sinh x \cosh y + \cosh x \sinh y$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Factor the difference of squares)**: rewrite $\cosh^2 x - \sinh^2 x$ as a product of sum and difference.`,
        formula: String.raw`\cosh^2 x - \sinh^2 x = (\cosh x + \sinh x)(\cosh x - \sinh x)`,
        reason: String.raw`Apply the identity $A^2 - B^2 = (A + B)(A - B)$.`,
      },
      {
        step: String.raw`**Step 2 (Substitute $e^x$ and $e^{-x}$)**: from the definitions, $\cosh x + \sinh x = e^x$ and $\cosh x - \sinh x = e^{-x}$.`,
        formula: String.raw`(\cosh x + \sinh x)(\cosh x - \sinh x) = e^x \cdot e^{-x} = e^0 = 1`,
        reason: String.raw`Every point $(\cosh x, \sinh x)$ therefore lies on the unit hyperbola $X^2 - Y^2 = 1$.`,
      },
      {
        step: String.raw`**Step 3 (Addition via exponential multiplication)**: expand $e^{x+y} = e^x e^y$ and $e^{-(x+y)} = e^{-x} e^{-y}$.`,
        formula: String.raw`\cosh(x + y) + \sinh(x + y) = (\cosh x + \sinh x)(\cosh y + \sinh y)`,
        reason: String.raw`Expanding gives $(\cosh x \cosh y + \sinh x \sinh y) + (\sinh x \cosh y + \cosh x \sinh y)$.`,
      },
      {
        step: String.raw`**Step 4 (Separate even and odd parts)**: add and subtract the formulas for $x + y$ and $-(x + y)$, then divide by $2$.`,
        formula: String.raw`\cosh(x + y) = \cosh x \cosh y + \sinh x \sinh y, \quad \sinh(x + y) = \sinh x \cosh y + \cosh x \sinh y`,
        reason: String.raw`Every classical [[mathematics/geometry/trigonometry/trigonometric-identities|trigonometric identity]] mirrors into a hyperbolic identity via Osborn’s rule (flipping the sign of $\sinh^2$).`,
      },
    ],
    keyProperties: [
      {
        title: 'Hyperbolic tangent identity',
        formula: String.raw`1 - \tanh^2 x = \frac{1}{\cosh^2 x}`,
        text: String.raw`Obtained by dividing $\cosh^2 x - \sinh^2 x = 1$ by $\cosh^2 x > 0$.`,
      },
      {
        title: 'Double-argument formulas',
        formula: String.raw`\sinh(2x) = 2\sinh x \cosh x, \quad \cosh(2x) = \cosh^2 x + \sinh^2 x`,
        text: String.raw`Follow immediately by setting $y = x$ in the addition laws.`,
      },
      {
        title: 'Arc length of a catenary',
        formula: String.raw`L = \int_0^b \sqrt{1 + \sinh^2(x/a)} \, dx = a\sinh\!\left(\frac{b}{a}\right)`,
        text: String.raw`Using $1 + \sinh^2 u = \cosh^2 u$ cancels the square root cleanly to yield exact chain length.`,
      },
      {
        title: 'Complex link to circular functions',
        formula: String.raw`\cosh x = \cos(ix), \quad \sinh x = -i\sin(ix)`,
        text: String.raw`Euler’s formula unifies circular and hyperbolic trigonometry across the complex plane.`,
      },
    ],
    examples: [
      String.raw`**Evaluating at $x = \ln 2$**: since $e^{\ln 2} = 2$ and $e^{-\ln 2} = \frac{1}{2}$, we get **$\cosh(\ln 2) = \frac{5}{4}$**, **$\sinh(\ln 2) = \frac{3}{4}$**, and $\left(\frac{5}{4}\right)^2 - \left(\frac{3}{4}\right)^2 = 1$.`,
      String.raw`**Catenary sag**: for $y = 10\cosh(x/10)$, the lowest point at $x = 0$ is $y(0) = 10$, while at $x = 10$ the height rises to $10\cosh(1) \approx 15.43$.`,
    ],
    exercises: [
      {
        question: String.raw`Compute the exact values of $\cosh(\ln 3)$, $\sinh(\ln 3)$, and $\tanh(\ln 3)$.`,
        solution: String.raw`With $e^x = 3$ and $e^{-x} = \frac{1}{3}$, we obtain **$\cosh(\ln 3) = \frac{5}{3}$**, **$\sinh(\ln 3) = \frac{4}{3}$**, and **$\tanh(\ln 3) = \frac{4}{5}$**.`,
      },
      {
        question: String.raw`Given $\sinh x = \frac{5}{12}$, find $\cosh x$ and $\tanh x$.`,
        solution: String.raw`From $\cosh^2 x = 1 + \frac{25}{144} = \frac{169}{144}$ and $\cosh x > 0$, we get **$\cosh x = \frac{13}{12}$** and **$\tanh x = \frac{5}{13}$**.`,
      },
    ],
  },
  interactive: {
    type: 'hyperbolic-catenary-lab',
    title: {
      bg: 'Лаборатория за хиперболични функции и верижна линия',
      en: 'Hyperbolic Functions & Catenary Lab',
    },
    intro: {
      bg: String.raw`Променяй аргумента $x$ и мащаба $a$ на верижната линия, за да следиш точката $(\cosh x, \sinh x)$ по хиперболата $X^2 - Y^2 = 1$ и да сравняваш верижната линия с парабола.`,
      en: String.raw`Adjust parameter $x$ and catenary scale $a$ to track $(\cosh x, \sinh x)$ along $X^2 - Y^2 = 1$ and compare the hanging catenary against a parabola.`,
    },
  },
};
