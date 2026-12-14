// Lesson: Algebraic Expressions, Variables, Monomials & Distributive Law (BG + EN)
export default {
  meta: {
    id: 'algebraic-expressions-and-monomials',
    order: 0.5,
    year: 1590,
    yearLabel: { bg: '1590 г.', en: '1590' },
    figure: { bg: 'Франсоа Виет', en: 'François Viète' },
    timelineNote: {
      bg: 'Франсоа Виет въвежда буквените означения не само за неизвестни, но и за известни параметри, създавайки езика на алгебричните изрази.',
      en: 'François Viète introduces letters for both unknowns and known parameters, founding the symbolic language of algebraic expressions.',
    },
    historyImage: {
      wikiTitle: 'François_Viète',
      caption: {
        bg: 'Франсоа Виет (1540 - 1603), бащата на съвременната буквена алгебра.',
        en: 'François Viète (1540 - 1603), father of modern symbolic algebra.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/order-of-operations',
      'mathematics/arithmetic/integers/negative-numbers',
    ],
    next: [
      'mathematics/algebra/elementary/linear-equations',
      'mathematics/algebra/elementary/polynomials-and-identities',
    ],
  },
  bg: {
    title: 'Алгебрични изрази, едночлени, подобни членове и разкриване на скоби',
    history: String.raw`До края на XVI век математиците описват алгебрични правила с цели изречения. През **$1590$ - $1591$ г.** френският математик **Франсоа Виет** прави революционен скок: започва да бележи с букви не само търсените неизвестни, но и произволни числа (параметри). Така се раждат **алгебричните изрази** като $3x^2 - 5x + 2$ и $a(b + c) = ab + ac$. Вместо да решаваме една-единствена числова задача от [[mathematics/arithmetic/natural/order-of-operations|аритметиката]], с един алгебричен израз описваме безкрайно много случаи едновременно и подготвяме почвата за [[mathematics/algebra/elementary/linear-equations|линейните уравнения]] и [[mathematics/algebra/elementary/polynomials-and-identities|многочлените]].`,
    notation: [
      {
        symbol: String.raw`k \cdot x^m y^n`,
        meaning: String.raw`**Едночлен в нормален вид**: произведение на числов **коефициент** $k$ и степени на променливи със степен $m + n$.`,
      },
      {
        symbol: String.raw`3x^2 + 5x^2 = (3 + 5)x^2 = 8x^2`,
        meaning: String.raw`**Привеждане на подобни членове**: събираме коефициентите на едночлени с еднаква буквена част.`,
      },
      {
        symbol: String.raw`a(b + c) = ab + ac`,
        meaning: String.raw`**Разпределително свойство**: разкриване на скоби (наляво надясно) или изнасяне на общ множител (надясно наляво).`,
      },
      {
        symbol: String.raw`-(a - b) = -a + b`,
        meaning: String.raw`**Знак минус пред скоби**: при премахване на скоби с минус отпред знаците на всички членове вътре се обръщат.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четирите златни правила при работа с променливи, едночлени и скоби:`,
    axiomsList: [
      String.raw`**Числова стойност на израз**: получава се, като заместим всяка променлива с дадено число и спазим реда на действията (скоби, степени, умножение, събиране).`,
      String.raw`**Нормален вид и степен на едночлен**: умножаваме всички числа заедно в един коефициент и събираме степенните показатели на еднаквите букви ($x^m \cdot x^n = x^{m+n}$). Степента на $4x^3y^2$ е $3 + 2 = 5$.`,
      String.raw`**Подобни едночлени**: два едночлена са **подобни**, когато имат **напълно еднаква буквена част** ($-2x^2y$ и $7x^2y$ са подобни, но $3x^2y$ и $3xy^2$ не са!).`,
      String.raw`**Тъждествено равни изрази**: два израза са тъждествено равни, ако дават една и съща числова стойност за всяка допустима стойност на променливите.`,
    ],
    theorem: String.raw`**Разпределителен закон и правило за умножение на двучлени**: за всички реални числа $a, b, c, d$ са в сила тъждествата $a(b + c) = ab + ac$ и $(a + b)(c + d) = ac + ad + bc + bd$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Геометричен модел с правоъгълник)**: разглеждаме правоъгълник с височина $a$ и основа, разделена на две части $b$ и $c$.`,
        formula: String.raw`S_{\text{общо}} = a \cdot (b + c)`,
        reason: String.raw`Лицето на целия правоъгълник е произведение на височината $a$ и цялата основа $b + c$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Разрязване на две парчета)**: вертикалният разрез дели правоъгълника на два по-малки правоъгълника с лица $ab$ и $ac$.`,
        formula: String.raw`a(b + c) = ab + ac`,
        reason: String.raw`Лицето на цялото е сбор от лицата на частите му, което визуализира разпределителния закон (валиден аксиоматично за всички реални числа).`,
      },
      {
        step: String.raw`**Стъпка 3 (Прилагане върху $(a + b)(c + d)$)**: третираме $(a + b)$ като един общ множител $M$ и разкриваме втората скоба.`,
        formula: String.raw`(a + b)(c + d) = M(c + d) = Mc + Md = (a + b)c + (a + b)d`,
        reason: String.raw`Еднократно прилагане на разпределителния закон превръща произведението на две скоби в сбор от две по-прости произведения.`,
      },
      {
        step: String.raw`**Стъпка 4 (Второ разкриване на скоби)**: прилагаме разпределителния закон още веднъж към всяка от двете скоби.`,
        formula: String.raw`(a + b)(c + d) = ac + bc + ad + bd`,
        reason: String.raw`Всеки член от първата скоба се умножава с всеки член от втората скоба (четирите плочки на правоъгълника $(a+b) \times (c+d)$).`,
      },
    ],
    keyProperties: [
      {
        title: 'Умножение и степенуване на едночлени',
        formula: String.raw`(k x^m)(n x^p) = (kn) x^{m+p}, \qquad (k x^m)^r = k^r x^{mr}`,
        text: String.raw`При умножение показателите се **събират**, а при степенуване на едночлен се **умножават** (и коефициентът също се повдига на степен $r$!).`,
      },
      {
        title: 'Знак пред скоби',
        formula: String.raw`+(a - b) = a - b, \qquad -(a - b + c) = -a + b - c`,
        text: String.raw`Знакът минус пред скоба действа точно като умножение по $-1$ на всеки член вътре.`,
      },
      {
        title: 'Привеждане към нормален вид',
        formula: String.raw`5x^2 - 3x + 2x^2 + 7x - 4 = 7x^2 + 4x - 4`,
        text: String.raw`Подчертавай групите подобни членове по един и същ начин, за да не пропуснеш знак или степен.`,
      },
      {
        title: 'Бърза проверка със заместване',
        formula: String.raw`x = 2 \implies \text{Лява страна} = \text{Дясна страна}`,
        text: String.raw`След като опростиш дълъг израз, замести $x = 2$ в началото и в края: ако стойностите се различават, има грешка в сметките.`,
      },
    ],
    examples: [
      String.raw`**Опростяване с разкриване на скоби**: опрости $A = 3(2x - 5) - 2(x - 4)$. Разкриваме двете скоби внимателно със знаците: $A = 6x - 15 - 2x + 8$. Привеждаме подобните членове: $(6x - 2x) + (-15 + 8) = \mathbf{4x - 7}$. Проверка при $x = 3$: $3(1) - 2(-1) = 5$ и $4(3) - 7 = 5$.`,
      String.raw`**Умножение на двучлени и нормален вид**: разкрий $(2x - 3)(x + 4) - 2x^2$. Умножаваме всеки по всеки: $2x^2 + 8x - 3x - 12 - 2x^2$. Членовете $2x^2$ и $-2x^2$ се унищожават и остава **$\mathbf{5x - 12}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Приведи в нормален вид едночлена $(-2x^2y)^3 \cdot (3xy^2)$ и определи коефициента и степента му.`,
        solution: String.raw`Първо степенуваме първия едночлен: $(-2)^3 x^{2\cdot 3} y^3 = -8x^6y^3$. След това умножаваме по $3xy^2$: $(-8 \cdot 3) x^{6+1} y^{3+2} = \mathbf{-24x^7y^5}$. Коефициентът е **$-24$**, а степента е **$7 + 5 = 12$**.`,
      },
      {
        question: String.raw`Опрости израза $P(x) = 4(x - 2) - (x - 3)(x + 1) + x^2$ и намери стойността му при $x = -2$.`,
        solution: String.raw`Разкриваме: $4x - 8 - (x^2 - 2x - 3) + x^2 = 4x - 8 - x^2 + 2x + 3 + x^2 = \mathbf{6x - 5}$. При $x = -2$ получаваме $P(-2) = 6(-2) - 5 = \mathbf{-17}$.`,
      },
    ],
  },
  en: {
    title: 'Algebraic Expressions, Monomials, Like Terms & Expanding Brackets',
    history: String.raw`Until the late 16th century, algebra was written out in full prose sentences. In **$1590$ - $1591$**, French mathematician **François Viète** sparked a revolution by using letters not only for unknowns, but also for arbitrary known coefficients (parameters). Out of this leap grew **algebraic expressions** such as $3x^2 - 5x + 2$ and $a(b + c) = ab + ac$. Instead of solving a single arithmetic calculation from [[mathematics/arithmetic/natural/order-of-operations|order of operations]], one symbolic expression captures infinitely many numerical cases at once and opens the door to [[mathematics/algebra/elementary/linear-equations|linear equations]] and [[mathematics/algebra/elementary/polynomials-and-identities|polynomials]].`,
    notation: [
      {
        symbol: String.raw`k \cdot x^m y^n`,
        meaning: String.raw`**Monomial in standard form**: a numerical **coefficient** $k$ times variable powers, with total **degree** $m + n$.`,
      },
      {
        symbol: String.raw`3x^2 + 5x^2 = (3 + 5)x^2 = 8x^2`,
        meaning: String.raw`**Combining like terms**: add coefficients of monomials that share the exact same variable powers.`,
      },
      {
        symbol: String.raw`a(b + c) = ab + ac`,
        meaning: String.raw`**Distributive law**: expanding brackets (left to right) or factoring out a common factor (right to left).`,
      },
      {
        symbol: String.raw`-(a - b) = -a + b`,
        meaning: String.raw`**Minus before brackets**: dropping brackets preceded by a minus flips the sign of every term inside.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four golden rules govern variables, monomials, and expanding parentheses:`,
    axiomsList: [
      String.raw`**Evaluating an expression**: substitute the given numbers for each variable and follow the order of operations (brackets, powers, multiplication, addition).`,
      String.raw`**Standard form & degree of a monomial**: multiply all numeric factors into one coefficient and add exponents of matching variables ($x^m \cdot x^n = x^{m+n}$). The degree of $4x^3y^2$ is $3 + 2 = 5$.`,
      String.raw`**Like terms**: two monomials are **like terms** when their variable parts match **identically** ($-2x^2y$ and $7x^2y$ are like terms, while $3x^2y$ and $3xy^2$ are not).`,
      String.raw`**Algebraic identities**: two expressions are identically equal if they yield the exact same value for every permissible value of their variables.`,
    ],
    theorem: String.raw`**Distributive Law & Binomial Expansion**: for all real numbers $a, b, c, d$, $a(b + c) = ab + ac$ and $(a + b)(c + d) = ac + ad + bc + bd$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Area rectangle model)**: consider a rectangle of height $a$ and base split into two segments $b$ and $c$.`,
        formula: String.raw`S_{\text{total}} = a \cdot (b + c)`,
        reason: String.raw`The total area equals height $a$ multiplied by the combined width $b + c$.`,
      },
      {
        step: String.raw`**Step 2 (Slice into two parts)**: the vertical cut splits the rectangle into two sub-rectangles of areas $ab$ and $ac$.`,
        formula: String.raw`a(b + c) = ab + ac`,
        reason: String.raw`Total area equals the sum of its parts, visualizing the distributive axiom (which holds for all real numbers, positive or negative).`,
      },
      {
        step: String.raw`**Step 3 (Apply to $(a + b)(c + d)$)**: treat $(a + b)$ as a single factor $M$ and distribute it across $(c + d)$.`,
        formula: String.raw`(a + b)(c + d) = M(c + d) = Mc + Md = (a + b)c + (a + b)d`,
        reason: String.raw`One application of distributivity splits the product of two binomials into two simpler products.`,
      },
      {
        step: String.raw`**Step 4 (Distribute a second time)**: expand each remaining bracket once more.`,
        formula: String.raw`(a + b)(c + d) = ac + bc + ad + bd`,
        reason: String.raw`Every term in the first bracket multiplies every term in the second, matching the four tiles of an $(a + b) \times (c + d)$ grid.`,
      },
    ],
    keyProperties: [
      {
        title: 'Multiplying & raising monomials to powers',
        formula: String.raw`(k x^m)(n x^p) = (kn) x^{m+p}, \qquad (k x^m)^r = k^r x^{mr}`,
        text: String.raw`Exponents **add** during multiplication and **multiply** when raising to a power (remember to raise the coefficient $k$ to power $r$ too!).`,
      },
      {
        title: 'Signs in front of brackets',
        formula: String.raw`+(a - b) = a - b, \qquad -(a - b + c) = -a + b - c`,
        text: String.raw`A leading minus sign acts exactly like multiplying every term inside the brackets by $-1$.`,
      },
      {
        title: 'Collecting like terms cleanly',
        formula: String.raw`5x^2 - 3x + 2x^2 + 7x - 4 = 7x^2 + 4x - 4`,
        text: String.raw`Group terms by exact power ($x^2$, then $x$, then constants) to avoid dropping a sign.`,
      },
      {
        title: 'Quick substitution sanity check',
        formula: String.raw`x = 2 \implies \text{Original expression} = \text{Simplified expression}`,
        text: String.raw`Plug $x = 2$ into both the original and simplified forms: any mismatch immediately catches a sign slip.`,
      },
    ],
    examples: [
      String.raw`**Expanding and simplifying**: simplify $A = 3(2x - 5) - 2(x - 4)$. Expand carefully: $A = 6x - 15 - 2x + 8$. Combine like terms: $(6x - 2x) + (-15 + 8) = \mathbf{4x - 7}$. Check at $x = 3$: $3(1) - 2(-1) = 5$ and $4(3) - 7 = 5$.`,
      String.raw`**Binomial product & cancellation**: expand $(2x - 3)(x + 4) - 2x^2$. Multiply term by term: $2x^2 + 8x - 3x - 12 - 2x^2$. The $2x^2$ and $-2x^2$ cancel, leaving **$\mathbf{5x - 12}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Write $(-2x^2y)^3 \cdot (3xy^2)$ in standard monomial form and state its coefficient and degree.`,
        solution: String.raw`First cube the first factor: $(-2)^3 x^{6} y^3 = -8x^6y^3$. Multiply by $3xy^2$: $(-8 \cdot 3) x^{6+1} y^{3+2} = \mathbf{-24x^7y^5}$. Coefficient is **$-24$** and degree is **$7 + 5 = 12$**.`,
      },
      {
        question: String.raw`Simplify $P(x) = 4(x - 2) - (x - 3)(x + 1) + x^2$ and evaluate at $x = -2$.`,
        solution: String.raw`Expand: $4x - 8 - (x^2 - 2x - 3) + x^2 = 4x - 8 - x^2 + 2x + 3 + x^2 = \mathbf{6x - 5}$. At $x = -2$, $P(-2) = 6(-2) - 5 = \mathbf{-17}$.`,
      },
    ],
  },
  interactive: {
    type: 'algebraic-expressions-lab',
    title: {
      bg: 'Лаборатория за разкриване на скоби $(ax + b)(cx + d)$ и подобни членове',
      en: 'Expanding Brackets $(ax + b)(cx + d)$ & Like Terms Area Lab',
    },
    intro: {
      bg: String.raw`Задай коефициентите $a, b, c, d$ и пробна стойност $x_0$, за да видиш 4-те плочки на разпределителния закон, привеждането на подобните членове и точната числова проверка.`,
      en: String.raw`Set $a, b, c, d$ and test value $x_0$ to see the four distributive-law tiles, like-term combination, and exact substitution check live.`,
    },
  },
};
