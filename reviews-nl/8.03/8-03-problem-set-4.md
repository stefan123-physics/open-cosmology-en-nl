Reviewer: Claude Opus 5.5. Pair: content/year-2/8.03/8-03-problem-set-4.mdx / content-nl/year-2/8.03/8-03-problem-set-4.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a): the vertical force of the wall piece on bead 1 in $T$, $a$, $y_1$, with the condition $A_0 = -A_1$ (and MIT's $A_1 = -A_0$) kept; 1(b): $A_{N+1}$ in $A_N$; 1(c): $ka$, the number of modes, $\omega_n$ and $A_j$ as a sine with amplitude 1, sign making bead 1 positive, modes numbered from the lowest frequency; 2(a): the number of modes; 2(b): $A_1/A_2$ per mode, labelled by the eigenvalue $\beta$ of $S$, both labels with the same $\beta$ as in English; 3(a): $k_m$, $\omega_m$ and the shape with amplitude 1, positive at $x = 0$, oscillating modes only; 3(b): the number of points at rest in mode 3; 3(c): the slope; 4(a): the choice (four choices translated, order kept, answer 3 = "Oneindig veel"); 4(b): $\omega_m$, the choice (five choices, answer 3 = "Alleen m = 2, 6, 10, …"), $A_2/A$ and $A_6/A$ with the shape $\sin[k_m(x + L)]$ "nul bij de linkermuur en net rechts daarvan positief"; 4(c) has no box. All match the English, and every mistake hint says what the English one says. parity.py: OK. translatedFrom "3b4e9a2fd2ff" equals `nl:hash`. plain-maths.mts: 0 plain-text formulas, 0 TeX errors on both pages. spotcheck.py: no hits. Every calcs `shown` string is still found in the English page.

The terms I was asked to judge:
- "(MIT noemt het de *angular wave vector*)": the aside reports MIT's own name for $k$, which the page itself calls "het golfgetal (wave number)"; translating it would invent a Dutch term nobody uses, and the italics mark it as a quoted name, not a term bracket, so the "no term bracket inside an aside" decision is respected. Keep.
- "geëxciteerd" (4(a) check, 4(c) "Wat het laat zien"): follows the 8.03 decision "excitation: de excitatie (never aanslag)", correct spelling. Keep.
- "de knik (corner)" at the first corner in 4(b), then "knikken" in 4(c): the decided term for a corner of a graph (18.03, 8.03 decisions), bracket at first use. Keep.
- "de amplitudeverhouding (amplitude ratio)": correct compound, as in Problem Set 2 ("haar vaste amplitudeverhouding"). Keep.
- "(de knopen, nodes)": see finding 1; the comma form avoids a bracket inside a bracket but reads oddly.
- "Kracht van het stuk bij de muur op kraal 1 $=$" (answer label, also the Formula label): clear and natural for "the wall piece"; "het stuk snaar tussen de muur en kraal 1" is introduced just above. Keep.
- Units arguments: "de wortel uit μ/T heeft de eenheid seconde per meter, het omgekeerde van een snelheid" (3(a) hint), "dit heeft de eenheid seconde per meter" (3(c) hint), "de wortel uit μ/T is het omgekeerde van een snelheid" (4(b) hint): correct, unit words written out in Dutch, and the apposition after "seconde per meter" reads as "the reciprocal of (the unit of) a speed", which is the English "one over a speed". Keep. "$\pi/L$ heeft de eenheid 1/m … dus $\omega_m$ heeft de eenheid 1/s" (3(a) check) follows the 8.03 decision for rates. Keep.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 3(b) Step "Punten in rust": "De punten in rust (de knopen, nodes) zijn de nulpunten van de cosinus." | minor | The comma inside the bracket reads as a list of two things; the usual pattern on 8.02 and 8.03 pages is "de knopen (nodes)". Taking the aside out of brackets lets the term bracket stand normally. | "De punten in rust, de knopen (nodes), zijn de nulpunten van de cosinus." |
| 2 | 2(b) Step "De eigenvectoren": "draaien de twee slingers over gelijke hoeken in dezelfde zin. In de andere draaien ze over gelijke hoeken in tegengestelde zin." | minor | TERMEN: "sense (of a vector): de richting, never de zin"; for a rotation the Dutch word is "draairichting". | "draaien de twee slingers over gelijke hoeken in dezelfde draairichting. In de andere draaien ze over gelijke hoeken in tegengestelde draairichting." |
| 3 | 3(b) Plot caption: "Een halve trillingstijd later staat elke vorm op zijn kop." | minor | First use of "trillingstijd" on the page without "(period)", as Problem Set 2 and the 8.03 lessons have it. | "Een halve trillingstijd (period) later staat elke vorm op zijn kop." |
| 4 | 4(b) Step "Controleer de uitkomst": "de snaar is weer in rust, in de omgekeerde zigzag." | minor | "omgekeerde" can mean reversed left to right; the English is "upside-down", and the 3(b) caption already says "op zijn kop". | "de snaar is weer in rust, in de zigzag op zijn kop." |
| 5 | 2(b) statement: "Benoem de eigentrillingen met de eigenwaarde (eigenvalue) $\beta$ van $S$" | minor | "benoemen" means to name or appoint; "label by" is "aanduiden met". | "Duid de eigentrillingen aan met de eigenwaarde (eigenvalue) $\beta$ van $S$ die erbij hoort ($SA = \beta A$)." |
| 6 | 1(a) Step "Met een denkbeeldige kraal 0": "De twee krachten zijn op elk moment gelijk precies als $y_1 - y_0 = 2y_1$" | minor | "precies als" is a calque of "exactly when"; Dutch says "precies dan als". | "De twee krachten zijn op elk moment gelijk precies dan als $y_1 - y_0 = 2y_1$" |

Overall: a faithful and accurate translation; every statement, choice and mistake hint asks and says what the English does, and the physics wording (signs, "tegengesteld", "horizontaal aankomen" for arriving level, "fasesnelheid", the symmetry arguments) is right throughout. No errors; the findings are one term against TERMEN ("zin" for the sense of rotation), one missing "(period)", one awkward term bracket and three small wordings.

Note on the English page (not a finding on the Dutch): the maths the translator put in dollars in the English titles and labels ("Force of the wall piece on bead 1 $=$", "Number of modes $=$", "Number of normal modes $=$", "The right-hand wall fixes $ka$", "Why the modes are eigenvectors of $S$", "$S$ turns a mode into a mode of the same frequency", "The case $m = 0$", "Shape of mode $m$ $=$", "Points at rest in mode 3 $=$", "Slope $=$", "Modes of the string of length $2L$ with fixed ends", and the three captions) is correct TeX, uses the page's own symbols and does not change the meaning; the Dutch carries the same maths. No calcs `shown` string copies a changed label. plain-maths.mts reports 0 plain-text formulas and 0 TeX errors on the English page. One plain-text formula remains in English prose (not a title, label or caption): 4(c) Step "Check the result", last words "as are those of m = 8, 12, …" (Dutch "net als die van m = 8, 12, …"); for consistency with the rest of the sentence it could become "$m = 8, 12, \dots$" in both.

Term-list note: none new; "corner: de knik", "excitation: de excitatie" and "amplitude ratio: de amplitudeverhouding" are applied as decided.

## Resolution (2026-12-03, by the translator)

- 1: applied: "De punten in rust, de knopen (nodes), zijn de nulpunten van de cosinus."
- 2: applied (orchestrator decision "draairichting" for sense): "in dezelfde draairichting" and "in tegengestelde draairichting".
- 3: applied: "Een halve trillingstijd (period) later staat elke vorm op zijn kop."
- 4: applied: "de snaar is weer in rust, in de zigzag op zijn kop."
- 5: applied: "Duid de eigentrillingen aan met de eigenwaarde (eigenvalue) $\beta$ van $S$ die erbij hoort ($SA = \beta A$)."
- 6: applied: "precies dan als $y_1 - y_0 = 2y_1$".

Nothing an answer box checks was changed. The English edits and translatedFrom "3b4e9a2fd2ff" are kept. The plain-text "m = 8, 12, …" in the 4(c) prose is left as it is in both files, for the orchestrator.

parity.py: OK. spotcheck.py: no hits. status: draft.
