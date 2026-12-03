Reviewer: Opus. Pair: content/year-1/18.02/18-02-problem-set-5.mdx / content-nl/year-1/18.02/18-02-problem-set-5.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a) asks for the largest and smallest directional derivative "als decimaal getal, in vier decimalen" (boxes 0.7906 and −0.7906). 1(b) and 1(c) define $\theta$ as the angle of $\hat u$ from the positive $x$-axis, "tegen de klok in", in degrees between 0 and 360 to one decimal, and keep the bracketed warning that $\theta$ is not the angle between $\hat u$ and the gradient; the labels "(1 decimaal)", "tussen 0 en 180 graden", "tussen 180 en 360 graden" match the boxes, all with `unit="graden"`. 1(d) asks for the largest value at $(0.51, 1.01)$, its angle and the zero angle between 0 and 180 degrees; the four geometry choices say the same as in English, so `answer={1}` still points to "langs de gradiënt, loodrecht op de niveaulijn …". 2(a) asks for the direction of fastest decrease ("het snelst afneemt") as a unit vector; choices unchanged. 2(b) asks for the coordinates and $g$ "in vier decimalen". 3(a): the system, with the multiplier on the side of the constraint, choices unchanged. 3(b): $x$ and $y$ "in het geval $z = -y$" as formulas in `lam`; the coefficient of $\lambda$ (first power) with "de coëfficiënt $1$ voor $\lambda^4$" kept; $\lambda$ and the point in four decimals; the "binnen 1/100" choices ("alle drie", "alleen x", "alleen y en z", "geen") and the $\lambda = 2$ choices keep their truth values. All four listed-mistake hints say the same as in English. The `\text{}` words in formulas are translated ("grootste:", "kleinste:", "minimaliseer", "onder de voorwaarde", "of", "discriminant", "afstand"). No em dashes, no abbreviations.

The translator's choices:
- "een vergelijking van graad 4 (quartic equation)": correct and clear, used consistently (statement, coefficient label, Formula label). "de vierdegraadsvergelijking" is the usual Dutch compound and would match "derdegraadspolynoom (cubic)" on the 18.01 page partial-fractions; optional, not a finding.
- "het polynoom": on this page only the plural "polynomen" occurs, so the article never shows. Both "de" and "het polynoom" are accepted Dutch, but five 18.01 pages write "de polynoom" (18-01-problem-set-1, -4, -5, derivatives-of-sine-and-cosine, integration-by-parts). The term list should fix one article.
- "applet" and "spreadsheet" kept in English: right; both are normal Dutch words, and 18.02 Sets 1, 3 and 4 and the gradient lesson use them too.
- `unit="graden"`: right, as on the other sets.
- The link `#problem-3` to Set 3: broken on the Dutch page; see finding 1.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 1, intro: "([Opgave 3 van onze Opgavenset 3](/courses/18-02/18-02-problem-set-3#problem-3))" | error | Broken anchor. Section ids are made from the heading text (`lib/rehype-sections.ts`), so on the Dutch Set 3 the heading "## Opgave 3" has the id `opgave-3`, and the Exercise has the id `p3`; there is no `problem-3`, so the link lands at the top of the page. | `/courses/18-02/18-02-problem-set-3#p3` (the Exercise id is the same in both languages, as 8.286 Set 10 links to `#p5`), or `#opgave-3`. |
| 2 | Opgave 1, intro: "De functie van deze opgave is dezelfde die MIT ook gebruikte" | minor | "dezelfde die" is ungrammatical; "dezelfde als die" or a plain relative clause. | "De functie van deze opgave is dezelfde als die van Opgave 3 van Problem Set 3 van MIT (…)" or "Deze opgave gebruikt de functie die MIT ook gebruikte in Opgave 3 van zijn Problem Set 3 (…)" |
| 3 | Intro, third paragraph: "(gradiënt, richtingsafgeleide, raakvlak (tangent plane))" | minor | Brackets inside brackets read badly. | "Het college dat het blad college 13 noemt, over de gradiënt, de richtingsafgeleide en het raakvlak (tangent plane), is college 12 …" |
| 4 | 1(a), first hint: "Maar één van de twee vectoren verandert als $\hat u$ draait." | minor | At the start of a sentence "Maar" reads as "But", not "Only". | "Slechts één van de twee vectoren verandert als $\hat u$ draait." |
| 5 | 1(d), statement: "Vind nu dezelfde antwoorden door een experiment." | minor | "Vind" calques "find"; and "door een experiment" reads as "through". | "Bepaal nu dezelfde antwoorden met een experiment." |
| 6 | 1(d), statement: "en hij drukt de waarde van de richtingsafgeleide af" | minor | "afdrukken" is printing on paper; the applet shows the value on screen. | "en hij toont de waarde van de richtingsafgeleide" |
| 7 | 1(d) Uitwerking, "Het experiment": "ongeveer $0.822$, bij $\theta = 249.5°$ … ongeveer $-0.824$, bij $\theta = 69°$ tot $70°$" | minor | English "near": "bij" reads as "at", which makes a rounded reading from a 1° table sound exact. | "ongeveer $0.822$, rond $\theta = 249.5°$ … ongeveer $-0.824$, rond $\theta = 69°$ tot $70°$" |
| 8 | 1(d), first hint: "één kolom met $\theta$ in radialen" | minor | Missing bracket at first use: other 18.02 pages bracket "radialen (radians)". | "één met $\theta$ in radialen (radians)" |
| 9 | 2(b), statement: "om te schatten waar op die lijn $g = 2$" | minor | The clause lacks a verb in Dutch. | "om te schatten waar op die lijn $g = 2$ geldt" |
| 10 | Opgave 2 title and 2(b): "Bergafwaarts naar een niveauoppervlak", "met een lineaire benadering", then "de lineaire benadering (linear approximation)" (2(b)) and "niveauoppervlakken (level surfaces)" (2(b) Uitwerking) | minor | Both terms appear first in the Exercise title, before their brackets. A bracket in the title is clumsy, so keep the title as it is and move the brackets to the first prose use: "lineaire benadering (linear approximation)" in 2(b) is already there; "niveauoppervlak" first occurs in prose only in the solution. | 2(b) statement: "… het punt van het niveauoppervlak (level surface) $g = 2$ dat het dichtst bij $P_0$ ligt", and drop the bracket in the Uitwerking. |
| 11 | 3(b), second listed-mistake hint: "Dat is z. De vraag is naar y, en z = −y." | minor | "De vraag is naar" is a calque. | "Dat is z. Er wordt naar y gevraagd, en z = −y." |
| 12 | 3(b) Uitwerking, "Het idee": "De tweede en de derde vergelijking zijn gelijk, met $y$ en $z$ verwisseld." | minor | English "alike": "gelijk" says they are equal, which they are not. | "De tweede en de derde vergelijking gaan in elkaar over als je $y$ en $z$ verwisselt." |
| 13 | 3(b) Uitwerking, "Het dichtstbijzijnde punt": "alleen nul is in de oorsprong" | minor | Missing bracket at first use: other 18.02 pages bracket "oorsprong (origin)". | "alleen nul is in de oorsprong (origin)" |

spotcheck.py: six hits (Formula labels "Partiële afgeleiden van f", "Gradiënt van f in P", "Gradiënt van g"; Step titles "De gradiënt in P", "Hoeveel g moet veranderen", "De waarde van g daar"). All six mirror the English plain-text maths already known and being fixed in both languages; nothing new on the Dutch side.

Note on the English page (not a finding on the Dutch): besides the known items, the four listed-mistake hints of 3(b) (English lines 526, 527, 534, 535) write maths as plain text ("x − 2 = λx", "x(1 − λ) = 2", "2(y + 1) = −λy", "z = −y"), and so do their Dutch counterparts. If hints are rendered with KaTeX like labels, they should be in `$…$`; if they are plain text by design, nothing to do.

Overall: a faithful and accurate translation; every statement, label, choice and mistake hint asks and says what the English does, and the units and precisions of the boxes match. The only real defect is the cross-set anchor `#problem-3`, which does not exist on the Dutch Set 3. The rest is light style: a few calques ("Vind", "De vraag is naar", "dezelfde die"), "gelijk" for "alike", "bij" for "near", and three missing or late English brackets.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied, with the anchor `#opgave-3` (the id of "## Opgave 3" on the Dutch Set 3) instead of `#p3`: parity.py reads the English `#problem-3` as a prose "3", so `#p3` failed parity while `#opgave-3` passes. Both anchors land on Problem 3. |
| 2 | Applied: "Deze opgave gebruikt de functie die MIT ook gebruikte in Opgave 3 van zijn Problem Set 3 (…)". |
| 3 | Applied: "…noemt, over de gradiënt, de richtingsafgeleide en het raakvlak (tangent plane), is college 12 …". |
| 4 | Applied: "Slechts één van de twee vectoren …". |
| 5 | Applied: "Bepaal nu dezelfde antwoorden met een experiment." |
| 6 | Applied: "en hij toont de waarde van de richtingsafgeleide". |
| 7 | Applied: "rond" in both places. |
| 8 | Applied: "radialen (radians)". |
| 9 | Applied: "waar op die lijn $g = 2$ geldt". |
| 10 | Applied: "het punt van het niveauoppervlak (level surface) $g = 2$" in the 2(b) statement; bracket removed from the Uitwerking. |
| 11 | Applied: "Er wordt naar y gevraagd, en z = −y." |
| 12 | Applied: "gaan in elkaar over als je $y$ en $z$ verwisselt". |
| 13 | Applied, but at the true first use: spotcheck.py showed that "oorsprong" first occurs earlier in the same remark ("ver van de oorsprong (origin) liggen"), so the bracket is there and not at "nul is in de oorsprong". |
| Optional | "vierdegraadsvergelijking" not taken; "vergelijking van graad 4 (quartic equation)" kept. |

English page changed too (orchestrator's instruction), with the Dutch twin matching exactly: Formula labels "Partial derivatives of $f$", "Gradient of $f$ at $P$", "Gradient of $g$"; Step titles "The gradient at $P$", "How far $g$ must change", "The value of $g$ there", "The equation for $\lambda$"; Answer label "within $1/100$ of the exact ones"; choices "only $x$", "only $y$ and $z$", "both further from $P_0$", "closer to $P_0$", "the equation left for $y$ has no real solution", "the same point as the case $z = -y$". The choices of 2(a) (√18) and 3(a) (λ) stay plain text, as they would need a backslash. translatedFrom updated to "34fe02dbec6b".

parity.py: OK. spotcheck.py: one hit, a false positive ("die" is a relative pronoun after "de functie"). status: draft.

Orchestrator, 2026-12-03: fix pass and English plain-maths changes checked (git diff, parity.py); `status: reviewed`.
