export default {
  meta: {
    id: 'group-actions-and-burnside-lemma',
    order: 6,
    year: 1897,
    mathematician: { bg: 'Уилям Бърнсайд', en: 'William Burnside' },
    historyImage: {
      wikiTitle: 'William_Burnside',
      caption: {
        bg: 'Уилям Бърнсайд (1852 - 1927), популяризирал формулата за броене на орбити в учебника си от 1897 г.',
        en: 'William Burnside (1852 - 1927), who popularized the orbit-counting formula in his 1897 monograph.',
      },
    },
    prerequisites: [
      'mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry',
      'mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem',
    ],
    next: [],
  },
  bg: {
    title: 'Действия на групи и лема на Бърнсайд',
    history: String.raw`Колко различни гердана могат да се нанижат от $6$ мъниста в $2$ цвята, ако две завъртени подредби се броят за еднакви? Наивното деление на $2^6 = 64$ на $6$ дори не дава цяло число, защото симетричните гердани се повтарят по-малко от $6$ пъти. Решението идва от теорията на **действията на групи** и прочутата **лема на Бърнсайд**, появила се в трудовете на Коши и Фробениус и популяризирана от **Уилям Бърнсайд** в класическия му учебник „Теория на крайните групи“ през **$1897$ г.** Тази формула превръща броенето на нееквивалентни обекти в просто средно аритметично и се прилага в химията (броене на изомери), криптографията и комбинаториката.`,
    notation: [
      {
        symbol: String.raw`G \curvearrowright X`,
        meaning: String.raw`**Действие на група $G$ върху множество $X$**: всеки елемент $g \in G$ размества елементите на $X$ съгласувано с груповата операция.`,
      },
      {
        symbol: String.raw`\mathcal{O}_x = \{g \cdot x \mid g \in G\}`,
        meaning: String.raw`**Орбита на $x$**: всички конфигурации, които могат да се получат от $x$ чрез симетрии от $G$.`,
      },
      {
        symbol: String.raw`G_x = \{g \in G \mid g \cdot x = x\}`,
        meaning: String.raw`**Стабилизатор на $x$**: подгрупата от всички симетрии в $G$, които оставят $x$ неподвижен.`,
      },
      {
        symbol: String.raw`\operatorname{Fix}(g) = \{x \in X \mid g \cdot x = x\}`,
        meaning: String.raw`**Неподвижни точки на $g$**: всички конфигурации в $X$, които изглеждат еднакво след прилагане на симетрията $g$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Едно действие на [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|група]] $G$ върху крайно множество $X$ разделя $X$ на класове от симетрично еквивалентни обекти:`,
    axiomsList: [
      String.raw`**Аксиоми на действие**: за всяко $x \in X$ и $g, h \in G$ е изпълнено **$e \cdot x = x$** и **$(gh) \cdot x = g \cdot (h \cdot x)$**.`,
      String.raw`**Разбиване на орбити**: орбитите $\mathcal{O}_x$ са попарно непресичащи се и покриват цялото $X$, затова броят на различните конфигурации до симетрия е броят на орбитите $|X/G|$.`,
      String.raw`**Теорема орбита-стабилизатор**: за всяко $x \in X$ размерът на орбитата и размерът на стабилизатора удовлетворяват **$|\mathcal{O}_x| \cdot |G_x| = |G|$**.`,
      String.raw`**Неподвижни оцветявания при ротация**: ако ротацията $g \in C_n$ разделя $n$-те позиции на $c(g)$ цикъла, то всяко оцветяване, неподвижно под $g$, е едноцветно върху всеки цикъл и броят им е **$k^{c(g)}$**.`,
    ],
    theorem: String.raw`**Лема на Бърнсайд (Коши - Фробениус)**: ако крайна група $G$ действа върху крайно множество $X$, то броят на орбитите $|X/G|$ е равен на средния брой неподвижни точки на елементите от групата: **$|X/G| = \frac{1}{|G|}\sum_{g \in G} |\operatorname{Fix}(g)|$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Двойно броене на двойките $(g, x)$ с $g \cdot x = x$)**: разглеждаме множеството $S = \{(g, x) \in G \times X \mid g \cdot x = x\}$ и го преброяваме по два начина.`,
        formula: String.raw`\sum_{g \in G} |\operatorname{Fix}(g)| = |S| = \sum_{x \in X} |G_x|`,
        reason: String.raw`Сумирането по редове брои неподвижните точки за всяко $g$, а сумирането по стълбове брои стабилизатора за всяко $x$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Прилагане на орбита-стабилизатор)**: от биекцията между ляво-съседните класове на $G_x$ (по [[mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem|теоремата на Лагранж]]) и орбитата $\mathcal{O}_x$ имаме $|G_x| = \frac{|G|}{|\mathcal{O}_x|}$.`,
        formula: String.raw`\sum_{x \in X} |G_x| = \sum_{x \in X} \frac{|G|}{|\mathcal{O}_x|} = |G| \sum_{x \in X} \frac{1}{|\mathcal{O}_x|}`,
        reason: String.raw`Всеки елемент $x$ участва с тегло, обратнопропорционално на размера на своята орбита.`,
      },
      {
        step: String.raw`**Стъпка 3 (Групиране по орбити)**: разделяме сумата по всички орбити $\mathcal{O} \in X/G$. Всяка орбита $\mathcal{O}$ съдържа точно $|\mathcal{O}|$ елемента и всеки от тях дава принос $\frac{1}{|\mathcal{O}|}$.`,
        formula: String.raw`\sum_{x \in X} \frac{1}{|\mathcal{O}_x|} = \sum_{\mathcal{O} \in X/G} \sum_{x \in \mathcal{O}} \frac{1}{|\mathcal{O}|} = \sum_{\mathcal{O} \in X/G} 1 = |X/G|`,
        reason: String.raw`Всяка орбита, независимо дали е голяма или малка, допринася общо точно $1$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Делене на $|G|$)**: съпоставяме двата израза за $|S|$ и делим на $|G| > 0$.`,
        formula: String.raw`|X/G| = \frac{1}{|G|} \sum_{g \in G} |\operatorname{Fix}(g)|`,
        reason: String.raw`Формулата винаги дава цяло число и позволява броене без изброяване на отделните орбити.`,
      },
    ],
    keyProperties: [
      {
        title: 'Формула за ротационни гердани',
        formula: String.raw`N(n, k) = \frac{1}{n}\sum_{r=0}^{n-1} k^{\gcd(n, r)}`,
        text: String.raw`При действие на цикличната група $C_n$ завъртането с $r$ позиции има точно $\gcd(n, r)$ цикъла, което дава точна формула за броя гердани.`,
      },
      {
        title: 'Делимост на малката теорема на Ферма',
        formula: String.raw`N(p, k) = \frac{k^p + (p - 1)k}{p} \in \mathbb{Z}`,
        text: String.raw`За просто $p$ фактът, че броят гердани е цяло число, дава комбинаторно доказателство, че $p$ дели $k^p - k$.`,
      },
      {
        title: 'Гривни с обръщане (дихедрална група $D_n$)',
        formula: String.raw`|X/D_n| = \frac{1}{2n}\left(\sum_{r=0}^{n-1} k^{\gcd(n, r)} + \sum_{\text{отр. } s} k^{c(s)}\right)`,
        text: String.raw`Ако позволим и обръщане на гердана в пространството, включваме и $n$-те осеви симетрии на дихедралната група $D_n$.`,
      },
      {
        title: 'Орбита-стабилизатор за геометрични тела',
        formula: String.raw`|\mathcal{O}_x| \cdot |G_x| = |G|`,
        text: String.raw`За ротациите на куба $6$ стени $\times$ $4$ ротации около ос през стена $= 24$ елемента на групата на ротациите.`,
      },
    ],
    examples: [
      String.raw`**Гердани от $n = 4$ мъниста в $k = 2$ цвята под $C_4$**: ротациите $r = 0, 1, 2, 3$ имат $\gcd(4, r) = 4, 1, 2, 1$ цикъла, затова $N(4, 2) = \frac{2^4 + 2^1 + 2^2 + 2^1}{4} = \frac{16 + 2 + 4 + 2}{4} =$ **$6$ гердана**.`,
      String.raw`**Гердани от $n = 6$ мъниста в $k = 2$ цвята под $C_6$**: $\gcd(6, r) = 6, 1, 2, 3, 2, 1$, откъдето $N(6, 2) = \frac{64 + 2 + 4 + 8 + 4 + 2}{6} = \frac{84}{6} =$ **$14$ гердана**.`,
    ],
    exercises: [
      {
        question: String.raw`Колко различни ротационни гердана могат да се направят от $4$ мъниста в $3$ цвята?`,
        solution: String.raw`По формулата $N(4, 3) = \frac{3^{\gcd(4,0)} + 3^{\gcd(4,1)} + 3^{\gcd(4,2)} + 3^{\gcd(4,3)}}{4} = \frac{81 + 3 + 9 + 3}{4} = \frac{96}{4} =$ **$24$ гердана**.`,
      },
      {
        question: String.raw`Намери броя на различните ротационни гердани от $5$ мъниста в $2$ цвята.`,
        solution: String.raw`Тъй като $5$ е просто, $r = 0$ дава $2^5 = 32$ неподвижни оцветявания, а всяко от четирите ненулеви завъртания има $\gcd(5, r) = 1$ цикъл ($2$ едноцветни гердана). Получаваме $N(5, 2) = \frac{32 + 4 \cdot 2}{5} = \frac{40}{5} =$ **$8$ гердана**.`,
      },
    ],
  },
  en: {
    title: 'Group Actions & Burnside’s Lemma',
    history: String.raw`How many distinct necklaces can be made from $6$ beads in $2$ colors if rotations count as the same? Naively dividing $2^6 = 64$ by $6$ does not even yield an integer, because symmetric patterns repeat fewer than $6$ times. The exact answer comes from **group actions** and the orbit-counting theorem known as **Burnside’s lemma**, earlier proved by Cauchy and Frobenius and popularized by **William Burnside** in his **$1897$** textbook “Theory of Groups of Finite Order”. It turns counting equivalence classes under symmetry into a simple average, powering chemical isomer enumeration, combinatorics, and coding theory.`,
    notation: [
      {
        symbol: String.raw`G \curvearrowright X`,
        meaning: String.raw`**Group action of $G$ on a set $X$**: each group element $g \in G$ permutes $X$ compatibly with group multiplication.`,
      },
      {
        symbol: String.raw`\mathcal{O}_x = \{g \cdot x \mid g \in G\}`,
        meaning: String.raw`**Orbit of $x$**: all configurations reachable from $x$ by applying symmetries in $G$.`,
      },
      {
        symbol: String.raw`G_x = \{g \in G \mid g \cdot x = x\}`,
        meaning: String.raw`**Stabilizer of $x$**: the subgroup of symmetries in $G$ that leave $x$ unchanged.`,
      },
      {
        symbol: String.raw`\operatorname{Fix}(g) = \{x \in X \mid g \cdot x = x\}`,
        meaning: String.raw`**Fixed points of $g$**: all configurations in $X$ left invariant by the single symmetry $g$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`An action of a [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|group]] $G$ on a finite set $X$ partitions $X$ into equivalence classes of symmetric objects:`,
    axiomsList: [
      String.raw`**Group action axioms**: for all $x \in X$ and $g, h \in G$, we require **$e \cdot x = x$** and **$(gh) \cdot x = g \cdot (h \cdot x)$**.`,
      String.raw`**Orbit partition**: distinct orbits $\mathcal{O}_x$ are disjoint and cover $X$, so the number of inequivalent objects up to symmetry is the orbit count $|X/G|$.`,
      String.raw`**Orbit-Stabilizer Theorem**: for every $x \in X$, orbit size and stabilizer order satisfy **$|\mathcal{O}_x| \cdot |G_x| = |G|$**.`,
      String.raw`**Fixed colorings under rotation**: if a rotation $g \in C_n$ decomposes the $n$ positions into $c(g)$ cycles, then a coloring is fixed by $g$ iff each cycle is monochromatic, giving **$k^{c(g)}$** fixed colorings.`,
    ],
    theorem: String.raw`**Burnside’s Lemma (Cauchy - Frobenius)**: when a finite group $G$ acts on a finite set $X$, the number of distinct orbits $|X/G|$ equals the average number of fixed points across all group elements: **$|X/G| = \frac{1}{|G|}\sum_{g \in G} |\operatorname{Fix}(g)|$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Double-count fixing pairs $(g, x)$ with $g \cdot x = x$)**: count the set $S = \{(g, x) \in G \times X \mid g \cdot x = x\}$ by summing first over $g$ and then over $x$.`,
        formula: String.raw`\sum_{g \in G} |\operatorname{Fix}(g)| = |S| = \sum_{x \in X} |G_x|`,
        reason: String.raw`Summing by rows counts fixed points of each symmetry, while summing by columns counts the stabilizer of each configuration.`,
      },
      {
        step: String.raw`**Step 2 (Invoke Orbit-Stabilizer)**: by the bijection between left cosets of $G_x$ (via [[mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem|Lagrange’s theorem]]) and the orbit $\mathcal{O}_x$, we have $|G_x| = \frac{|G|}{|\mathcal{O}_x|}$.`,
        formula: String.raw`\sum_{x \in X} |G_x| = \sum_{x \in X} \frac{|G|}{|\mathcal{O}_x|} = |G| \sum_{x \in X} \frac{1}{|\mathcal{O}_x|}`,
        reason: String.raw`Each configuration $x$ contributes inversely to the size of its own orbit.`,
      },
      {
        step: String.raw`**Step 3 (Group terms by orbit)**: split the sum over all orbits $\mathcal{O} \in X/G$. An orbit $\mathcal{O}$ contains $|\mathcal{O}|$ elements, each contributing $\frac{1}{|\mathcal{O}|}$.`,
        formula: String.raw`\sum_{x \in X} \frac{1}{|\mathcal{O}_x|} = \sum_{\mathcal{O} \in X/G} \sum_{x \in \mathcal{O}} \frac{1}{|\mathcal{O}|} = \sum_{\mathcal{O} \in X/G} 1 = |X/G|`,
        reason: String.raw`Every orbit, regardless of size, contributes a total weight of exactly $1$.`,
      },
      {
        step: String.raw`**Step 4 (Divide by $|G|$)**: equate both counts of $|S|$ and divide by $|G| > 0$.`,
        formula: String.raw`|X/G| = \frac{1}{|G|} \sum_{g \in G} |\operatorname{Fix}(g)|`,
        reason: String.raw`The average is guaranteed to be an integer and avoids listing orbits individually.`,
      },
    ],
    keyProperties: [
      {
        title: 'Rotational necklace formula',
        formula: String.raw`N(n, k) = \frac{1}{n}\sum_{r=0}^{n-1} k^{\gcd(n, r)}`,
        text: String.raw`Under the cyclic group $C_n$, rotating by $r$ steps has $\gcd(n, r)$ cycles, yielding a closed sum for distinct necklaces.`,
      },
      {
        title: 'Combinatorial proof of Fermat’s little theorem',
        formula: String.raw`N(p, k) = \frac{k^p + (p - 1)k}{p} \in \mathbb{Z}`,
        text: String.raw`For prime $p$, the integrality of $N(p, k)$ proves directly that $p$ divides $k^p - k$.`,
      },
      {
        title: 'Bracelets with flips (dihedral group $D_n$)',
        formula: String.raw`|X/D_n| = \frac{1}{2n}\left(\sum_{r=0}^{n-1} k^{\gcd(n, r)} + \sum_{\text{ref. } s} k^{c(s)}\right)`,
        text: String.raw`Allowing 3D flips enlarges the symmetry group to the dihedral group $D_n$ by adding $n$ reflection terms.`,
      },
      {
        title: 'Orbit-stabilizer for 3D solids',
        formula: String.raw`|\mathcal{O}_x| \cdot |G_x| = |G|`,
        text: String.raw`For the cube’s rotation group, $6$ faces times $4$ rotations fixing a face equals $24$ rotational symmetries.`,
      },
    ],
    examples: [
      String.raw`**Necklaces of $n = 4$ beads in $k = 2$ colors under $C_4$**: rotations $r = 0, 1, 2, 3$ have $\gcd(4, r) = 4, 1, 2, 1$ cycles, giving $N(4, 2) = \frac{2^4 + 2^1 + 2^2 + 2^1}{4} = \frac{24}{4} =$ **$6$ necklaces**.`,
      String.raw`**Necklaces of $n = 6$ beads in $k = 2$ colors under $C_6$**: $\gcd(6, r) = 6, 1, 2, 3, 2, 1$, so $N(6, 2) = \frac{64 + 2 + 4 + 8 + 4 + 2}{6} = \frac{84}{6} =$ **$14$ necklaces**.`,
    ],
    exercises: [
      {
        question: String.raw`How many distinct rotational necklaces can be formed from $4$ beads in $3$ colors?`,
        solution: String.raw`Apply $N(4, 3) = \frac{3^4 + 3^1 + 3^2 + 3^1}{4} = \frac{81 + 3 + 9 + 3}{4} = \frac{96}{4} =$ **$24$ necklaces**.`,
      },
      {
        question: String.raw`Find the number of distinct rotational necklaces of $5$ beads in $2$ colors.`,
        solution: String.raw`Since $5$ is prime, $r = 0$ fixes $2^5 = 32$ colorings while each of the $4$ nonzero rotations has $\gcd(5, r) = 1$ cycle ($2$ monochromatic colorings). Thus $N(5, 2) = \frac{32 + 4 \cdot 2}{5} = \frac{40}{5} =$ **$8$ necklaces**.`,
      },
    ],
  },
  interactive: {
    type: 'burnside-necklace-lab',
    title: {
      bg: 'Лаборатория за броене на гердани с лемата на Бърнсайд',
      en: 'Burnside’s Lemma Necklace Counter Lab',
    },
    intro: {
      bg: String.raw`Избери брой мъниста $n$ и брой цветове $k$, разгледай циклите и неподвижните оцветявания $k^{\gcd(n, r)}$ за всяка ротация $r \in C_n$ и провери точния брой различни гердани.`,
      en: String.raw`Choose bead count $n$ and color count $k$, inspect the cycles and fixed colorings $k^{\gcd(n, r)}$ for every rotation $r \in C_n$, and verify the exact orbit count.`,
    },
  },
};
