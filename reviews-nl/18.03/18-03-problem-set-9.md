Reviewer: Claude Opus 5.5. Pair: content/year-2/18.03/18-03-problem-set-9.mdx / content-nl/year-2/18.03/18-03-problem-set-9.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 34(a)(i): $p$ and $q$ of the eigenvalues $p \pm qi$ with $q > 0$, and the second entry of the eigenvector with first entry $1$ (choice); 34(a)(ii): $x(t)$, $y(t)$, the trend at $t = 0$ (choice) and the next time at the baseline "in drie decimalen"; 34(a)(iii): $x$ at $t = 2\pi/3$ "in drie decimalen"; 34(b): the eigenvectors for $b \ne 0$ and $b = 0$ (choices, "die niet nul zijn" keeps "nonzero") and $w_2$; 35(a): trace, determinant and $\det A$ in terms of $T$; 35(b): the four crossings, "kleinste/grootste waarde" in three decimals; 35(c): the seven kinds (choices; "stabiele spiraal, tegen de klok in" etc. keep every truth value); 35(d): the line of rest points; 36(a): the top left and top right entries and the comparison (choice); 36(b): $x_1$, $x_2$, the bottom left and bottom right entries; 36(c): the four entries of $\vec u_1$, $\vec u_2$, $\det e^{At}$, and $p, q, r, s$. All match the English, with the same conditions and precision, and every mistake hint says what the English one says (Dutch decimal commas in the plain-text hints: "+2,25", "−1,5"). parity.py: OK. plain-maths.mts: 0 plain-text formulas, 0 TeX errors on both pages.

The terms I was asked to judge:
- "het spoor-determinantvlak" (title): right for "trace-determinant plane", correctly spelled (coordinating compound with hyphen, like "kosten-batenanalyse"); the body follows the English "plane of trace and determinant" with "het vlak van spoor en determinant". predator-prey-volterra says "het spoor-determinantdiagram", but there the English is "trace–determinant picture", so the difference follows the English. Keep.
- "de defecte knoop (defective node)": consistent with "defect (defective)" of repeated-and-complex-eigenvalues, and it keeps "ontaard" free for the degenerate pictures. Keep.
- "ontaard (degenerate)": as decided (besluit 15). Keep.
- "anti-gedempt": the Dutch spelling is "antigedempt" (anti- is written together unless a vowel clash), and as MIT's own word it should carry the English (finding 3).
- "de scheidingswanden (walls)": keeps MIT's image and reads well; "scheidslijnen" would also do, but nothing requires a change. Keep.
- "de exponentiaal" for the matrix exponential: matrix-exponentials uses it the same way ("Inverse van de exponentiaal"). Keep.
- "(nodal sink)" / "(nodal source)" in the solution table: acceptable. In the English these brackets give the lessons' names; in Dutch they become the English terms. The first use of "stabiele knoop" is a choice of p35-c-1, where a bracket on only the right choice is ruled out, so the table is the first place it can go (spotcheck's "not at the first use" hits are therefore fine). But the bracket after the counterclockwise stable spiral sits after "tegen de klok in", and "(spiral source)" was dropped from the next row (finding 7).
- "Elk derde deel van $\pi$ in de tijd": understandable but a calque (finding 2).
- Also as decided or as in the reviewed lessons: "de normaalmode", "de begeleidende matrix", "de karakteristieke veelterm", "de fundamentaalmatrix", "volledig/defect", "het zadelpunt", "de stabiele/instabiele knoop", "put (sink)/bron (source)" (as sketching-linear-systems), "dominantie (dominance)", "genormeerd" (as linear-operators-and-wronskian), "de wronskiaan", "de exponentenregel (exponential law)", "de basisoplossingen", "gestreept", "de halfrechte (ray)".

Spot check: one pronoun hit, line 479 "beide zijn bekend als functie van $a$" (no pronoun): no finding. The three bracket hits: "klok (counterclockwise)" is a false hit ("met de klok mee (clockwise)" is a different term, and "tegen de klok in (counterclockwise)" is at its first use); "stabiele knoop (nodal sink)" and "instabiele knoop (nodal source)": see above.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Problem 34 intro: "Op zichzelf groeit elke soort met de groeiconstante $0.5$." | minor | "Op zichzelf" means "in itself", not "left alone" (without the other species). | "Zonder de andere soort groeit elk van beide met de groeiconstante $0.5$." |
| 2 | 34(a)(iii) Uitwerking "De baan": "Elk derde deel van $\pi$ in de tijd brengt het punt een kwartslag verder" | minor | Calque of "Every third of π in time". | "Telkens als de tijd met een derde van $\pi$ toeneemt, komt het punt een kwartslag verder, van de ene as naar de volgende." |
| 3 | 34(a)(iii) Uitwerking "Het idee": "(MIT noemt ze "anti-gedempt")" | minor | Spelling: "antigedempt"; MIT's own word without its English. | "(MIT noemt ze "antigedempt", anti-damped)" |
| 4 | 34(b) statement: "Bepaal voor elke waarde van $b$: de eigenwaarden; beschrijf alle eigenvectoren; schrijf …" | minor | The list mixes an object of "Bepaal" with new imperatives. | "Voor elke waarde van $b$: bepaal de eigenwaarden; beschrijf alle eigenvectoren; schrijf alle normaalmodes $e^{\lambda t}\vec v$ op; en als de matrix defect is, bepaal dan nog één oplossing, …" |
| 5 | 34(b) Uitwerking "De twee fasebeelden": "een rechte halfrechte (ray)"; 35(d) "Instabiele kam": "een rechte halfrechte die …" | minor | Pleonasm: a "halfrechte" is straight. | "een halfrechte (ray) vanuit de oorsprong"; "een halfrechte die in een punt van die lijn begint" |
| 6 | Problem 35 intro: "met $a$ lopend van $-5$ tot $4$" | minor | Participle construction is translation-ese. | "waarbij $a$ loopt van $-5$ tot $4$" |
| 7 | 35(c) Uitwerking "De negen soorten", table: "stabiele spiraal, tegen de klok in (spiral sink)"; "instabiele spiraal, tegen de klok in" | minor | The bracket now looks like the English for "tegen de klok in"; and the English "(spiral source)" of the next row is dropped, so the rows are no longer parallel with the English (and with "(nodal sink)"/"(nodal source)"). | "stabiele spiraal (spiral sink), tegen de klok in"; "instabiele spiraal (spiral source), tegen de klok in" |
| 8 | 35(d) "Stabiele spiraal": "De banen draaien de oorsprong in, tegen de klok in."; caption: "draait tegen de klok in de oorsprong in"; "Instabiele spiraal": "De banen draaien de oorsprong uit" | minor | "de oorsprong in/uit draaien" is unidiomatic, and the caption's double "in" is hard to read. | "De banen spiraleren tegen de klok in naar de oorsprong."; "en spiraleert tegen de klok in naar de oorsprong"; "De banen spiraleren tegen de klok in van de oorsprong weg" |
| 9 | 35(d) "Centrum": "één keer in de tijd $\dfrac{2\pi}{\sqrt 2} = 4.443$" | minor | Calque of "once in the time". | "met een omlooptijd van $\dfrac{2\pi}{\sqrt 2} = 4.443$" |
| 10 | 36(b) statement: "Een paar oplossingen $x_1(t)$, $x_2(t)$ … heet **genormeerd in $t = 0$**" | minor | "Een paar oplossingen" first reads as "a few solutions". | "Een oplossingspaar $x_1(t)$, $x_2(t)$ … heet **genormeerd in $t = 0$** (normalized) als" |

Overall: a faithful and accurate translation with no meaning, maths or number errors; every statement, choice and mistake hint asks and says what the English does, with the same conditions and precision. The requested terms are good ("spoor-determinantvlak", "defecte knoop", "ontaard", "scheidingswanden", "de exponentiaal", and the "(nodal sink)/(nodal source)" brackets); "anti-gedempt" should be spelled "antigedempt", and "Elk derde deel van $\pi$ in de tijd" is a calque. The other findings are style: a few calques and the unparallel spiral brackets in the solution table.

Note on the English page (not a finding on the Dutch): the titles, labels, captions and Step titles are correct TeX (plain-maths.mts: 0 plain-text formulas, 0 TeX errors) and mean what the content requires; I found no slip. Axis labels ("tr A", "det A") and point labels ("k = −2") stay plain text, as the rules allow for axis labels and as on earlier sets.

## Resolution (2026-12-03, by the translator)

- 1: applied: "Zonder de andere soort groeit elk van beide met de groeiconstante $0.5$."
- 2: applied: "Telkens als de tijd met een derde van $\pi$ toeneemt, komt het punt een kwartslag verder, van de ene as naar de volgende."
- 3: applied (orchestrator decision): "(MIT noemt ze "antigedempt", anti-damped)".
- 4: applied: "Voor elke waarde van $b$: bepaal de eigenwaarden; beschrijf …".
- 5: applied: "een halfrechte (ray) vanuit de oorsprong"; "een halfrechte die in een punt van die lijn begint".
- 6: applied: "waarbij $a$ loopt van $-5$ tot $4$".
- 7: applied (orchestrator decision): "stabiele spiraal (spiral sink), tegen de klok in"; "instabiele spiraal (spiral source), tegen de klok in".
- 8: applied: "De banen spiraleren tegen de klok in naar de oorsprong."; caption "en spiraleert tegen de klok in naar de oorsprong"; "De banen spiraleren tegen de klok in van de oorsprong weg".
- 9: applied: "met een omlooptijd van $\dfrac{2\pi}{\sqrt 2} = 4.443$".
- 10: applied: "Een oplossingspaar $x_1(t)$, $x_2(t)$ …".

Nothing an answer box checks was changed. The English edits and translatedFrom ("e194feaa2f35") are kept.

parity.py: OK. spotcheck.py: the pronoun hit at line 479 ("beide", no pronoun) and four bracket hits, all intended: "tegen de klok in (counterclockwise)" is at its first use (the earlier "klok" is "met de klok mee"); "(nodal sink)", "(nodal source)" and the new "(spiral sink)" stand in the solution table, as the English aliases do, because the earlier uses are answer choices or plain text that gets no bracket. plain-maths.mts: 0 plain-text formulas, 0 TeX errors. status: draft.
