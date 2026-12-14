// Lesson: Units of Measurement, Metric System & Conversions — BG + EN
export default {
  meta: {
    id: 'units-and-metric-conversions',
    order: 8,
    year: 1795,
    yearLabel: { bg: '1795 г.', en: '1795' },
    figure: { bg: 'Жан-Батист Жозеф Деламбр', en: 'Jean-Baptiste Joseph Delambre' },
    timelineNote: {
      bg: 'Франция въвежда десетичната метрична система, а Деламбр и Мешен измерват земния меридиан, за да определят еталона на метъра.',
      en: 'France adopts the decimal metric system while Delambre and Méchain survey the Earth meridian to define the meter standard.',
    },
    historyImage: {
      wikiTitle: 'Jean_Baptiste_Joseph_Delambre',
      caption: {
        bg: 'Жан-Батист Жозеф Деламбр (1749 - 1822), ръководил измерването на меридиана за създаване на метричната система.',
        en: 'Jean-Baptiste Joseph Delambre (1749 - 1822), who led the meridian expedition that established the metric system.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/zero-and-place-value',
      'mathematics/arithmetic/rational/decimals-and-percentages',
    ],
    next: ['mathematics/arithmetic/real/scientific-notation'],
  },
  bg: {
    title: 'Мерни единици, метрична система и преобразуване',
    history: String.raw`Хилядолетия наред всеки град и търговски път е имал собствени мерки (лакът, стъпка, аршин и ока), което водело до постоянни грешки в строителството и търговията. През **$1795$ г.** във Франция е приета **десетичната метрична система**, а астрономите **Жан-Батист Деламбр** и **Пиер Мешен** измерват дъгата от земния меридиан между Дюнкерк и Барселона, за да определят **$1$ метър** като една десетомилионна част от разстоянието от полюса до екватора. Благодарение на връзката с [[mathematics/arithmetic/natural/zero-and-place-value|десетичния позиционен запис]] превръщането между метрични единици се свежда до просто умножение или деление на степени на $10$, което е основата на днешната международна система **SI**.`,
    notation: [
      {
        symbol: String.raw`\text{mm},\,\text{cm},\,\text{dm},\,\text{m},\,\text{km}`,
        meaning: String.raw`**Мерни единици за дължина**: всяко съседно стъпало от $\text{mm}$ до $\text{m}$ се различава $10$ пъти, а $1\text{ km} = 1000\text{ m}$.`,
      },
      {
        symbol: String.raw`\text{cm}^2,\,\text{m}^2,\,\text{a},\,\text{ha}`,
        meaning: String.raw`**Квадратни единици за лице**: $1\text{ m}^2 = 10\,000\text{ cm}^2$, $1\text{ a (ар)} = 100\text{ m}^2$, $1\text{ ha (хектар)} = 10\,000\text{ m}^2$.`,
      },
      {
        symbol: String.raw`\text{cm}^3,\,\text{dm}^3 = \text{L},\,\text{m}^3`,
        meaning: String.raw`**Кубични единици за обем и вместимост**: $1\text{ L} = 1\text{ dm}^3 = 1000\text{ cm}^3$ и $1\text{ m}^3 = 1000\text{ L}$.`,
      },
      {
        symbol: String.raw`\text{m/s},\,\text{km/h}`,
        meaning: String.raw`**Съставни единици за скорост**: съотношение на път към време, свързани чрез точното равенство $1\text{ m/s} = 3.6\text{ km/h}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Преобразуването на мерни единици се опира на десетичните представки и правилото за умножение по единичен коефициент:`,
    axiomsList: [
      String.raw`**Десетични представки (SI)**: **кило-** ($\text{k} = 10^3$), **деци-** ($\text{d} = 10^{-1}$), **санти-** ($\text{c} = 10^{-2}$) и **мили-** ($\text{m} = 10^{-3}$).`,
      String.raw`**Правило на единичния множител**: ако $1\,U_1 = k\,U_2$, то дробта **$\frac{k\,U_2}{1\,U_1} = 1$** не променя физическата величина, а само съкращава старата единица.`,
      String.raw`**Обратно правило за броя**: при преминаване към **по-малка** единица числото **расте** (умножаваме), а при преминаване към **по-голяма** единица числото **намалява** (делим).`,
      String.raw`**Единици за време (шестдесетична система)**: $1\text{ min} = 60\text{ s}$, $1\text{ h} = 60\text{ min} = 3600\text{ s}$ и $1\text{ денонощие} = 24\text{ h}$.`,
    ],
    theorem: String.raw`**Теорема за мащабиране на производни единици**: ако линейната единица $U$ съдържа $k$ по-малки единици $u$ (т.е. $1\,U = k\,u$), то за **лице** важи $1\,U^2 = k^2\,u^2$, а за **обем** важи $1\,U^3 = k^3\,u^3$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Определение на квадратна единица)**: единицата за лице $1\,U^2$ е лицето на квадрат със страна $1\,U$.`,
        formula: String.raw`1\,U^2 = (1\,U) \cdot (1\,U)`,
        reason: String.raw`Лицето на правоъгълник е произведение на двете му перпендикулярни страни.`,
      },
      {
        step: String.raw`**Стъпка 2 (Заместване на линейния преход)**: заместваме $1\,U$ с равностойното му $k\,u$ и в двете измерения.`,
        formula: String.raw`1\,U^2 = (k\,u) \cdot (k\,u) = k^2\,u^2`,
        reason: String.raw`Квадратът се разделя на $k$ реда по $k$ малки квадратчета със страна $1\,u$, общо $k \cdot k = k^2$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Определение на кубична единица)**: единицата за обем $1\,U^3$ е обемът на куб с ръб $1\,U$.`,
        formula: String.raw`1\,U^3 = (1\,U) \cdot (1\,U) \cdot (1\,U) = (k\,u)^3 = k^3\,u^3`,
        reason: String.raw`Кубът съдържа $k$ слоя, всеки от по $k^2$ малки кубчета, което дава общо $k^3$ малки кубчета.`,
      },
      {
        step: String.raw`**Стъпка 4 (Проверка върху метър и сантиметър)**: при $k = 100$ ($1\text{ m} = 100\text{ cm}$) получаваме точните коефициенти за площ и обем.`,
        formula: String.raw`1\text{ m}^2 = 100^2\text{ cm}^2 = 10\,000\text{ cm}^2, \qquad 1\text{ m}^3 = 100^3\text{ cm}^3 = 1\,000\,000\text{ cm}^3`,
        reason: String.raw`Затова най-честата грешка (да мислим, че $1\text{ m}^2 = 100\text{ cm}^2$) се опровергава веднага чрез решетката $100 \times 100$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Стъпало за дължина (×10)',
        formula: String.raw`1\text{ km} = 1000\text{ m}, \quad 1\text{ m} = 10\text{ dm} = 100\text{ cm} = 1000\text{ mm}`,
        text: String.raw`Запетаята се мести с $1$ позиция за всяко стъпало между $\text{m}$, $\text{dm}$, $\text{cm}$ и $\text{mm}$ и с $3$ позиции между $\text{km}$ и $\text{m}$.`,
      },
      {
        title: 'Стъпало за лице (×100)',
        formula: String.raw`1\text{ m}^2 = 100\text{ dm}^2 = 10\,000\text{ cm}^2, \quad 1\text{ km}^2 = 100\text{ ha}`,
        text: String.raw`При квадратните мерки всяко десетично стъпало се повдига на квадрат: $10^2 = 100$.`,
      },
      {
        title: 'Обем и литри (×1000)',
        formula: String.raw`1\text{ m}^3 = 1000\text{ dm}^3 = 1000\text{ L}, \quad 1\text{ L} = 1000\text{ mL} = 1000\text{ cm}^3`,
        text: String.raw`Един литър вода заема точно един кубичен дециметър ($10\text{ cm} \times 10\text{ cm} \times 10\text{ cm}$) и има маса $1\text{ kg}$.`,
      },
      {
        title: 'Преход за скорост (×3.6 / ÷3.6)',
        formula: String.raw`1\text{ m/s} = \frac{1/1000\text{ km}}{1/3600\text{ h}} = \frac{3600}{1000}\text{ km/h} = 3.6\text{ km/h}`,
        text: String.raw`От $\text{m/s}$ към $\text{km/h}$ умножаваме по $3.6$, а от $\text{km/h}$ към $\text{m/s}$ делим на $3.6$.`,
      },
    ],
    examples: [
      String.raw`**Площ на стая в квадратни сантиметри**: правоъгълна стая има площ $2.4\text{ m}^2$. Понеже $1\text{ m} = 100\text{ cm}$, получаваме $1\text{ m}^2 = 100^2 = 10\,000\text{ cm}^2$, следователно $2.4\text{ m}^2 = 2.4 \cdot 10\,000 =$ **$24\,000\text{ cm}^2$** (точно толкова квадратни плочки със страна $1\text{ cm}$ биха я покрили).`,
      String.raw`**Преобразуване на скорост**: влак се движи със скорост $90\text{ km/h}$. С метода на единичния множител: $90\,\frac{\text{km}}{\text{h}} \cdot \frac{1000\text{ m}}{1\text{ km}} \cdot \frac{1\text{ h}}{3600\text{ s}} = \frac{90\,000}{3600}\text{ m/s} = \frac{90}{3.6} =$ **$25\text{ m/s}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Аквариум има размери $60\text{ cm} \times 40\text{ cm} \times 50\text{ cm}$. Колко литра вода събира той?`,
        solution: String.raw`Намираме обема в кубични сантиметри: $V = 60 \cdot 40 \cdot 50 = 120\,000\text{ cm}^3$. Понеже $1\text{ L} = 1\text{ dm}^3 = 1000\text{ cm}^3$, делим на $1000$: $V = \frac{120\,000}{1000} =$ **$120\text{ L}$** (или директно в дециметри: $6 \cdot 4 \cdot 5 = 120\text{ dm}^3 = 120\text{ L}$).`,
      },
      {
        question: String.raw`Бегач изминава $100\text{ m}$ за $10\text{ s}$. Колко е средната му скорост в $\text{m/s}$ и в $\text{km/h}$?`,
        solution: String.raw`Средната скорост е $v = \frac{100\text{ m}}{10\text{ s}} =$ **$10\text{ m/s}$**. Умножаваме по $3.6$, за да преминем в $\text{km/h}$: $10 \cdot 3.6 =$ **$36\text{ km/h}$**.`,
      },
    ],
  },
  en: {
    title: 'Units of Measurement, Metric System & Conversions',
    history: String.raw`For millennia every town and trade route used different local measures (cubits, palms, fathoms, and pounds), causing costly errors in trade and construction. In **$1795$**, France adopted the **decimal metric system**, and astronomers **Jean-Baptiste Delambre** and **Pierre Méchain** surveyed the meridian arc from Dunkirk to Barcelona to define **$1$ meter** as one ten-millionth of the distance from the North Pole to the equator. Because metric prefixes align with [[mathematics/arithmetic/natural/zero-and-place-value|base-10 place value]], converting metric units reduces to multiplying or dividing by powers of $10$, laying the foundation of the modern **SI** system.`,
    notation: [
      {
        symbol: String.raw`\text{mm},\,\text{cm},\,\text{dm},\,\text{m},\,\text{km}`,
        meaning: String.raw`**Metric units of length**: adjacent steps from $\text{mm}$ to $\text{m}$ scale by $10$, and $1\text{ km} = 1000\text{ m}$.`,
      },
      {
        symbol: String.raw`\text{cm}^2,\,\text{m}^2,\,\text{a},\,\text{ha}`,
        meaning: String.raw`**Square units of area**: $1\text{ m}^2 = 10\,000\text{ cm}^2$, $1\text{ are} = 100\text{ m}^2$, and $1\text{ ha} = 10\,000\text{ m}^2$.`,
      },
      {
        symbol: String.raw`\text{cm}^3,\,\text{dm}^3 = \text{L},\,\text{m}^3`,
        meaning: String.raw`**Cubic units of volume & capacity**: $1\text{ L} = 1\text{ dm}^3 = 1000\text{ cm}^3$ and $1\text{ m}^3 = 1000\text{ L}$.`,
      },
      {
        symbol: String.raw`\text{m/s},\,\text{km/h}`,
        meaning: String.raw`**Compound units of speed**: distance per unit time, linked by the exact factor $1\text{ m/s} = 3.6\text{ km/h}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Unit conversions rely on decimal SI prefixes and the factor-label method of multiplying by equivalent unit ratios:`,
    axiomsList: [
      String.raw`**SI decimal prefixes**: **kilo-** ($\text{k} = 10^3$), **deci-** ($\text{d} = 10^{-1}$), **centi-** ($\text{c} = 10^{-2}$), and **milli-** ($\text{m} = 10^{-3}$).`,
      String.raw`**Factor-label (unit multiplier) rule**: if $1\,U_1 = k\,U_2$, then **$\frac{k\,U_2}{1\,U_1} = 1$** preserves the physical quantity while canceling the old unit.`,
      String.raw`**Inverse magnitude rule**: converting to a **smaller** unit makes the number **larger** (multiply), whereas converting to a **larger** unit makes the number **smaller** (divide).`,
      String.raw`**Time units (sexagesimal)**: $1\text{ min} = 60\text{ s}$, $1\text{ h} = 60\text{ min} = 3600\text{ s}$, and $1\text{ day} = 24\text{ h}$.`,
    ],
    theorem: String.raw`**Scaling Theorem for Derived Units**: if one linear unit $U$ equals $k$ smaller units $u$ ($1\,U = k\,u$), then **area** scales as $1\,U^2 = k^2\,u^2$ and **volume** scales as $1\,U^3 = k^3\,u^3$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Definition of a square unit)**: $1\,U^2$ is the area of a square with side length $1\,U$.`,
        formula: String.raw`1\,U^2 = (1\,U) \cdot (1\,U)`,
        reason: String.raw`The area of a rectangle equals the product of its two perpendicular side lengths.`,
      },
      {
        step: String.raw`**Step 2 (Substitute the linear ratio)**: replace $1\,U$ by $k\,u$ in both horizontal and vertical dimensions.`,
        formula: String.raw`1\,U^2 = (k\,u) \cdot (k\,u) = k^2\,u^2`,
        reason: String.raw`The square subdivides into $k$ rows of $k$ small $1\,u \times 1\,u$ squares, giving $k^2$ small squares.`,
      },
      {
        step: String.raw`**Step 3 (Definition of a cubic unit)**: $1\,U^3$ is the volume of a cube with edge length $1\,U$.`,
        formula: String.raw`1\,U^3 = (1\,U) \cdot (1\,U) \cdot (1\,U) = (k\,u)^3 = k^3\,u^3`,
        reason: String.raw`The cube consists of $k$ layers, each containing $k^2$ unit cubes, totaling $k^3$ small cubes.`,
      },
      {
        step: String.raw`**Step 4 (Check on meters and centimeters)**: setting $k = 100$ ($1\text{ m} = 100\text{ cm}$) gives the exact area and volume factors.`,
        formula: String.raw`1\text{ m}^2 = 100^2\text{ cm}^2 = 10\,000\text{ cm}^2, \qquad 1\text{ m}^3 = 100^3\text{ cm}^3 = 1\,000\,000\text{ cm}^3`,
        reason: String.raw`This immediately disproves the common trap of assuming $1\text{ m}^2 = 100\text{ cm}^2$: a $100 \times 100$ grid holds $10\,000$ squares.`,
      },
    ],
    keyProperties: [
      {
        title: 'Length ladder (×10)',
        formula: String.raw`1\text{ km} = 1000\text{ m}, \quad 1\text{ m} = 10\text{ dm} = 100\text{ cm} = 1000\text{ mm}`,
        text: String.raw`Shift the decimal point $1$ place per step among $\text{m}$, $\text{dm}$, $\text{cm}$, $\text{mm}$ and $3$ places between $\text{km}$ and $\text{m}$.`,
      },
      {
        title: 'Area ladder (×100)',
        formula: String.raw`1\text{ m}^2 = 100\text{ dm}^2 = 10\,000\text{ cm}^2, \quad 1\text{ km}^2 = 100\text{ ha}`,
        text: String.raw`Each factor-of-$10$ linear step squares into a factor of $10^2 = 100$ for area.`,
      },
      {
        title: 'Volume & liters (×1000)',
        formula: String.raw`1\text{ m}^3 = 1000\text{ dm}^3 = 1000\text{ L}, \quad 1\text{ L} = 1000\text{ mL} = 1000\text{ cm}^3`,
        text: String.raw`One liter fits exactly inside a $10\text{ cm} \times 10\text{ cm} \times 10\text{ cm}$ cube ($1\text{ dm}^3$) and has a water mass of $1\text{ kg}$.`,
      },
      {
        title: 'Speed conversion (×3.6 / ÷3.6)',
        formula: String.raw`1\text{ m/s} = \frac{1/1000\text{ km}}{1/3600\text{ h}} = \frac{3600}{1000}\text{ km/h} = 3.6\text{ km/h}`,
        text: String.raw`Multiply by $3.6$ to convert $\text{m/s} \to \text{km/h}$, and divide by $3.6$ to convert $\text{km/h} \to \text{m/s}$.`,
      },
    ],
    examples: [
      String.raw`**Floor area in square centimeters**: a rug has area $2.4\text{ m}^2$. Since $1\text{ m} = 100\text{ cm}$, we have $1\text{ m}^2 = 100^2 = 10\,000\text{ cm}^2$, so $2.4\text{ m}^2 = 2.4 \cdot 10\,000 =$ **$24\,000\text{ cm}^2$**.`,
      String.raw`**Converting train speed**: a train travels at $90\text{ km/h}$. By unit multipliers: $90\,\frac{\text{km}}{\text{h}} \cdot \frac{1000\text{ m}}{1\text{ km}} \cdot \frac{1\text{ h}}{3600\text{ s}} = \frac{90}{3.6} =$ **$25\text{ m/s}$**.`,
    ],
    exercises: [
      {
        question: String.raw`An aquarium measures $60\text{ cm} \times 40\text{ cm} \times 50\text{ cm}$. How many liters of water does it hold?`,
        solution: String.raw`Its volume is $V = 60 \cdot 40 \cdot 50 = 120\,000\text{ cm}^3$. Since $1\text{ L} = 1000\text{ cm}^3$, dividing by $1000$ gives **$120\text{ L}$** (or directly in decimeters: $6 \cdot 4 \cdot 5 = 120\text{ dm}^3 = 120\text{ L}$).`,
      },
      {
        question: String.raw`A sprinter runs $100\text{ m}$ in $10\text{ s}$. Find the average speed in $\text{m/s}$ and in $\text{km/h}$.`,
        solution: String.raw`Average speed is $v = \frac{100\text{ m}}{10\text{ s}} =$ **$10\text{ m/s}$**. Multiplying by $3.6$ gives $10 \cdot 3.6 =$ **$36\text{ km/h}$**.`,
      },
    ],
  },
  interactive: {
    type: 'units-conversion-lab',
    title: {
      bg: 'Лаборатория за мерни единици и мащабиране ($k$, $k^2$, $k^3$, скорост)',
      en: 'Metric Units & Dimensional Scaling Lab ($k$, $k^2$, $k^3$, Speed)',
    },
    intro: {
      bg: String.raw`Избери величина (**дължина**, **лице**, **обем** или **скорост**) и променяй стойността, за да видиш нагледно как се мащабират $k$, $k^2$, $k^3$ и как се съкращават мерните единици.`,
      en: String.raw`Pick a category (**length**, **area**, **volume**, or **speed**) and adjust the value to visualize $k$, $k^2$, $k^3$ scaling and live unit cancellation.`,
    },
  },
};
