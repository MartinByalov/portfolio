# Slide 4 — 3. The triangle MIDSEGMENT theorem

Основна теорема на урока
Около 60–75 секунди

## 1. Цел на слайда

Тук въвеждаме най-важния резултат от урока. Вече знаем какво е midsegment и че всеки триъгълник има три такива. Сега трябва да открием двете свойства, които ги правят полезни:
1. Midsegment е успоредна на третата страна.
2. Дължината ѝ е половината от дължината на третата страна.

\[
\boxed{ML\parallel AB}
\]

\[
\boxed{ML=\frac12 AB}
\]

Ще покажем и кратко доказателство, като използваме първата теорема от Slide 2 и конструкцията от Slide 3. Това следва структурата на втората теорема в учебника.

## 2. Title

3. The triangle MIDSEGMENT theorem
- 3. The triangle — dark navy
- MIDSEGMENT — bright blue
- theorem — dark navy

Без subtitle.

## 3. Starting state from Slide 3

Наследяваме цялата геометрия от предишния слайд:
- triangle \(ABC\);
- \(M\) — midpoint of \(AC\);
- \(L\) — midpoint of \(BC\);
- \(N\) — midpoint of \(AB\);
- трите midsegments: \(ML\), \(MN\), \(NL\);
- всички midpoint markings.

Не чертаем нов триъгълник.

В началото трите midsegments имат еднаква визуална тежест. След това фокусът се премества върху \(ML\) и срещуположната страна \(AB\).

## 4. Final layout

The Triangle Midsegment Theorem

A midsegment is parallel to the third side and half its length.
\[
ML\parallel AB
\]

\[
ML=\frac12 AB
\]

Why?
1. \(ML\parallel AB\) и \(MN\parallel BC\).
2. \(MNBL\) is a parallelogram.
3. \(ML=NB=\frac12 AB\).

KEY IDEA

A midsegment is parallel to the third side and half as long.

Геометрия вдясно
Голям триъгълник \(ABC\), с трите средни отсечки.

За доказателството highlight-ваме четириъгълника \(MNBL\), но без да скриваме останалата конструкция.

Особено важно е да се вижда, че:
- \(NB\) лежи върху \(AB\);
- \(BL\) лежи върху \(BC\);
- \(ML\) е успоредна на \(NB\);
- \(MN\) е успоредна на \(BL\).
Така четириъгълникът \(MNBL\) визуално се разпознава като успоредник.

## 5. Color semantics

| Елемент | Цвят |
|---|---|
| Triangle edges | Dark navy |
| Vertices A, B, C | Blue |
| Midpoints M, N, L | Green |
| Midpoint ticks | Green |
| Midsegments | Bright blue |
| Highlighted \(ML\) and \(AB\) | Bright blue |
| Highlighted parallelogram | Pale blue transparent fill |

Не използвай различни цветове за всяка страна. Искаме да подчертаем математическите отношения, а не да превърнем чертежа в цветна схема.

## 6. Animation beats

**Beat 1 — Focus on one midsegment**

Narration anchor:
Now we can look at the two properties of a triangle midsegment.

Трите midsegments остават видими, но \(MN\) и \(NL\) леко dim-ват.

\(ML\) става по-ярка.

Подчертава се и противоположната страна \(AB\).

**Beat 2 — First property: parallel**

Narration anchor:
First, the midsegment is parallel to the third side.

Появяват се еднакви parallel markers върху \(ML\) и \(AB\).

След това:
\[
ML\parallel AB
\]

Визуално може да се появи малък надпис:

PARALLEL

Той изчезва след кратък hold.

**Beat 3 — Second property: half the length**

Narration anchor:
Second, it is half as long as that side.

Върху \(AB\) се появява measurement bracket.

Върху \(ML\) се появява втори bracket.

След това:
\[
ML=\frac12 AB
\]

Можем да покажем визуално дължините като еднакви условни единици:
AB:   |────────|────────|
ML:   |────────|

Това е концептуална визуализация, а не допълнително измерване на конкретния триъгълник.

**Beat 4 — Show both properties together**

Narration anchor:
Together, these two properties form the Triangle Midsegment Theorem.

Двете формули се появяват едновременно:
\[
\boxed{ML\parallel AB}
\]

\[
\boxed{ML=\frac12AB}
\]

Кратък акцент върху \(ML\).

## 7. Proof — Why does it work?

Тази част трябва да е визуално ясна. Няма нужда да показваме цялото доказателство като параграф.

**Beat 5 — Use the first theorem (construction)**

Narration anchor:
Remember the result we proved earlier.

Строим правата през \(M\), успоредна на \(AB\). Тя пресича \(BC\) в точка \(L\). Подчертаваме \(M\), \(L\) и \(ML\).

Появява се кратко:

Midpoint + parallel line → another midpoint

Точката \(L\) е дефинирана като пресечната точка на правата през \(M\), успоредна на \(AB\), с \(BC\). Показваме, че \(ML\) започва от средата \(M\) и е успоредна на \(AB\). Първата теорема гарантира, че \(L\) е средата на \(BC\).

След това:
\[
ML\parallel AB
\]

Това е първата част от доказателството.

**Beat 6 — Reveal the second parallel segment (construction)**

Narration anchor:
We can use the same result with the other pair of midpoints.

Строим правата през \(N\), успоредна на \(BC\). Тя пресича \(AC\) в средата му. По първата теорема тази среда е \(M\), следователно \(MN\) е успоредна на \(BC\).

Активираме \(M\) и \(N\).

Подчертаваме:
\[
MN\parallel BC
\]

Тук първата теорема се прилага към средата \(N\) на \(AB\) и правата през \(N\), успоредна на \(BC\), а не към самото свойство «\(N\) е средата».

**Beat 7 — Reveal the parallelogram**

Narration anchor:
Now look at quadrilateral MNBL.

Четириъгълникът \(MNBL\) се запълва с много светъл син цвят.

Показваме:
\[
MN\parallel BL
\]

\[
ML\parallel NB
\]

Следователно:
\[
MNBL\text{ is a parallelogram}
\]

**Beat 8 — Opposite sides are equal**

Narration anchor:
Opposite sides of a parallelogram are equal.

Двете срещуположни страни \(ML\) и \(NB\) се подчертават.

Появява се:
\[
ML=NB
\]

**Beat 9 — Use the midpoint of AB**

Narration anchor:
Since N is the midpoint of AB, NB is half of AB.

Highlight на \(AN\) и \(NB\) с трите tick conventions от предишния слайд — тук използваме същите вече поставени marks върху \(AB\).

Появява се:
\[
NB=\frac12AB
\]

Следва morph:
\[
ML=NB
\]

\[
NB=\frac12AB
\]

към:
\[
\boxed{ML=\frac12AB}
\]

Така доказателството завършва.

## 8. Generalize to all three midsegments

След като докажем свойствата за \(ML\), трябва да покажем, че те важат за всяка средна отсечка.

Narration:
And the same result applies to the other two midsegments.

Последователно се highlight-ват:
\[
ML\parallel AB,\qquad ML=\frac12AB
\]

\[
MN\parallel BC,\qquad MN=\frac12BC
\]

\[
NL\parallel AC,\qquad NL=\frac12AC
\]

Не е необходимо три пъти да повтаряме цялото доказателство. Визуалното завъртане на акцента около триъгълника показва общия принцип.

## 9. Exact narration transcript

Now we can look at the two properties of a triangle midsegment.

First, the midsegment is parallel to the third side.

Second, it is half as long as that side.

Together, these two properties form the Triangle Midsegment Theorem.

But why is this true?

Remember the result we proved earlier.

A line through the midpoint of one side, parallel to another side, meets the third side at its midpoint.

Since M is the midpoint of AC, and ML is parallel to AB, L must be the midpoint of BC.

We can use the same result with the other pair of midpoints.

Since N is the midpoint of AB, the line through N parallel to BC meets AC at its midpoint, M.

Now look at quadrilateral MNBL.

Its opposite sides are parallel, so MNBL is a parallelogram.

Opposite sides of a parallelogram are equal. Therefore, ML equals NB.

And because N is the midpoint of AB, NB is half of AB.

So ML is also half of AB.

The same result applies to the other two midsegments.

Every midsegment is parallel to the third side and half as long.

Приблизително 70 секунди с умерено темпо; може да се съкрати с около 10 секунди при по-бърз narration.

## 10. Narration → semantic triggers

| Narration anchor | Visual event |
|---|---|
| two properties | focus ML and AB |
| parallel to the third side | reveal parallel markers |
| half as long | reveal half-length comparison |
| Triangle Midsegment Theorem | reveal theorem panel |
| result we proved earlier | recall theorem from Slide 2 |
| M is the midpoint | highlight M and ticks |
| ML is parallel to AB | highlight ML and AB |
| other pair of midpoints | focus M and N |
| MN parallel to BC | highlight MN and BC |
| quadrilateral MNBL | highlight parallelogram |
| opposite sides are parallel | reveal parallel markers |
| opposite sides ... equal | highlight ML and NB |
| N is the midpoint of AB | highlight AN and NB |
| half of AB | show \(NB=\frac12AB\) |
| ML is also half | reveal final formula |
| other two midsegments | rotate highlight to remaining pairs |
| Every midsegment | show all three relationships |

## 11. Semantic object IDs

slide4-title

theorem-midsegment-panel
theorem-parallel-equation
theorem-half-length-equation
theorem-general-statement

triangle-abc
point-a
point-b
point-c
point-m
point-l
point-n

segment-ab
segment-bc
segment-ca

midsegment-ml
midsegment-mn
midsegment-nl

midpoint-ticks-ac
midpoint-ticks-bc
midpoint-ticks-ab

parallel-mark-ml-ab
parallel-mark-mn-bc
parallel-mark-nl-ac

construction-parallel-through-m
construction-parallel-through-n

parallelogram-mnbl
parallelogram-fill
parallel-proof-relations
equal-opposite-sides-ml-nb
half-length-nb-ab

key-idea

## 12. Final state

Слайдът трябва да завърши като самостоятелен учебен материал.

Видими остават:

The Triangle Midsegment Theorem

A midsegment is parallel to the third side and half its length.
\[
ML\parallel AB
\]

\[
ML=\frac12AB
\]

На чертежа се виждат трите midsegments и трите им съответни страни.

Доказателствените помощни елементи \(MNBL\), построителните прави през \(M\) и \(N\), angle/proof highlights и временните labels могат да бъдат премахнати или dim-нати, така че основният резултат да остане най-четим.

## 13. Transition to Slide 5

След:
Every midsegment is parallel to the third side and half as long.

Запазваме геометрията, но премахваме proof panel-а.

Следващият слайд може да премине към Using the Midsegment Theorem, тоест вече да използваме двете свойства за намиране на неизвестни дължини и за разпознаване на успоредни страни.

Преходът:
1. Proof highlight-ът изчезва.
2. Остават triangle \(ABC\), \(M,N,L\) и трите midsegments.
3. Формулите се свеждат до малък reference panel.
4. Въвежда се числова дължина върху една от страните, например \(AB=12\).
5. Следващият слайд започва с въпрос: How long is ML?

Така не повтаряме теорията — веднага я прилагаме.
