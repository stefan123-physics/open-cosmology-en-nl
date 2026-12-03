Reviewer: Opus. Pair: content/year-2/8.03/symmetry-infinite-oscillators.mdx / content-nl/year-2/8.03/symmetry-infinite-oscillators.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the ten Formula labels, symmetry as a matrix, the two directions of the mode/eigenvector argument, the reflection eigenvectors, the infinite chain, translation symmetry, the dispersion relation, the four points on standing waves, the worked example and the summary. Meaning, order, maths and numbers match the English (parity.py OK; spotcheck.py: no hits); quiz choices keep their order and stay right or wrong in the same way. Numbers in the prose all sit inside `$…$`, so the decimal points there are correct. Terms follow the term extract and Lessons 1 to 6: "de eigentrilling", "de veerconstante", "de ontspannen lengte", "de uitwijking", "de terugdrijvende kracht", "de dispersierelatie", "het golfgetal", "de vrijheidsgraden", "de superpositie".

Points the orchestrator asked about:
- "de spiegeling" for reflection: correct Dutch for the operation; Lesson 6 calls the same symmetry "de spiegelsymmetrie (mirror symmetry)", which matches the English pages' own change of word. Accepted.
- "de verschuivingsmatrix" for shift matrix: transparent and standard. Accepted.
- "de stijfheidsmatrix" for stiffness matrix: the standard Dutch term. Lesson 4 renders the English "spring matrix" as "de veermatrix"; since the English uses a different word here, a different Dutch word is right. Accepted (but see finding 3 on the nested bracket).
- "de onderlinge afstand" for spacing: natural and clear; accepted, with one awkward use as a measure (finding 4).
- "de continuümlimiet (continuum limit)": correct, bracket at its only use.
- English Formula labels "Equation of motion of mass $j$" and "Row $j$": the TeX is valid (plain-maths.mts: 0 plain-text formulas, 0 TeX errors); the Dutch labels keep the same maths.
- Brackets after headings: "Translatiesymmetrie" and "De dispersierelatie" are headings only; the brackets come at the first prose use (item 2 of "Staande golven" and the bold term), as on earlier pages. Accepted.
- "aanslaan" for exciting a mode (intro): the verb is standard and the "never aanslag" decision covers only the noun; accepted. "achterstevoren" is used the same way in the 18.03 and 18.01 pages; accepted.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Symmetrie als matrix, "verwisselen van $x_1 \to -x_2$ en $x_2 \to -x_1$ laat de natuurkunde ongemoeid" | minor | "ongemoeid laten" means "leave alone, not disturb"; the English says the physics is unchanged. | "de verwisseling $x_1 \to -x_2$, $x_2 \to -x_1$ verandert niets aan de natuurkunde" |
| 2 | Symmetrie als matrix, "De haak is de **commutator**" | minor | "De haak" reads as a single hook; the English "bracket" means the whole bracketed expression. | "De uitdrukking tussen rechte haken is de **commutator**" |
| 3 | Een oneindige keten, "(De tekst van de aantekeningen … omdat $k$ het golfgetal (wave number) wordt. Dezelfde letter is ook de naam van de stijfheidsmatrix (stiffness matrix), …)" | minor | Two English brackets nested inside an aside in brackets (the same problem Lesson 5's review flagged). The English bolds "wave number" later, at "Welke $\beta$?". | In the aside: "… omdat $k$ het golfgetal wordt. Dezelfde letter is ook de naam van de stijfheidsmatrix, in het Engels stiffness matrix, waarvan …"; and at the bold term: "$k$ een **golfgetal** (wave number) blijkt te zijn" |
| 4 | Translatiesymmetrie, "Verschuif elke massa één onderlinge afstand $a$ langs de keten" | minor | "één onderlinge afstand" as a measure of a shift is awkward. | "Verschuif elke massa over de onderlinge afstand $a$ langs de keten" |
| 5 | Een oneindige keten, "Oneindig veel dingen die willekeurig met elkaar verbonden zijn, zou hopeloos zijn" | minor | Plural subject with "zou … zijn": ungrammatical. | "Met oneindig veel dingen die willekeurig met elkaar verbonden zijn, zou het hopeloos zijn" |
| 6 | De dispersierelatie, "Alleen drie termen raken rij $j$" | minor | Calque of "touch row j". | "Rij $j$ bevat maar drie termen" |
| 7 | Staande golven, item 4, "geeft $\omega = 0$, met alle massa's in dezelfde richting" | minor | The verb is missing ("moving the same way"). | "geeft $\omega = 0$: alle massa's bewegen dezelfde kant op" |

Overall: an accurate, careful translation; the symmetry argument, its conditions (distinct frequencies, distinct eigenvalues of $S$), the choice $|\beta| = 1$ and the standing-wave interpretation are all rendered correctly. The findings are language only, the most useful being the nested brackets of finding 3 and the grammar of finding 5. English page: no maths as plain text in titles, labels or captions (the two labels changed to `$j$` are valid TeX).

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "de verwisseling $x_1 \to -x_2$, $x_2 \to -x_1$ verandert niets aan de natuurkunde". |
| 2 | Applied: "De uitdrukking tussen rechte haken is de **commutator**". |
| 3 | Applied: in the aside "het golfgetal wordt" and "de stijfheidsmatrix, in het Engels stiffness matrix"; the bracket "(wave number)" moved to the bold "**golfgetal**" at "Welke $\beta$?". |
| 4 | Applied: "Verschuif elke massa over de onderlinge afstand $a$ langs de keten". |
| 5 | Applied: "Met oneindig veel dingen die willekeurig met elkaar verbonden zijn, zou het hopeloos zijn". |
| 6 | Applied: "Rij $j$ bevat maar drie termen". |
| 7 | Applied: "geeft $\omega = 0$: alle massa's bewegen dezelfde kant op". |

parity.py: OK. spotcheck.py: no hits. status: draft.
