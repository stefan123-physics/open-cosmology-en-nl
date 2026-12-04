Reviewer: Opus. Pair: content/year-4/8.09/moment-of-inertia-tensor.mdx / content-nl/year-4/8.09/moment-of-inertia-tensor.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, three leadsTo lines), every heading and Formula label, the kinetic-energy split, the definition of the tensor, angular momentum, the tilted dumbbell, the parallel axis theorem (tensor form and one-axis form), rotated axes, principal axes (eigenvalue problem, symmetry examples), the cube about a corner with the notes' misprint, the worked example (problem and three steps), the Plot (axis labels, curve label, point labels, caption) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the reviewed Dutch 8.09 and 8.01 pages: "de traagheidstensor", "de hoofdassen", "de hoofdtraagheidsmomenten", "de deviatiemomenten", "de verschuivingsstelling van Steiner" (main list rows 119 to 123 and the 8.09 additions), "het starre lichaam" (here indefinite "een star lichaam", correct), "het impulsmoment", "het krachtmoment (torque)", "het massamiddelpunt", "de plaats (position)", "het dubbele uitproduct", "de lichaamsdiagonaal", "ontaard" (decision 15), "homogeen" for a uniform body, "genormeerd". Pronouns are right ("de tensor ... hij / hem", "de factor tussen haakjes ... hem", "de stelling ... ze", "de plaat ... haar", "de correctie ... haar", "de halter ... hem"). Numbers: prose and Plot labels have no decimals; maths untouched; the Plot caption's number fractions are in `$...$` as in the English.

Scripts: parity.py says OK; spotcheck.py prints no hits; the control-character grep prints nothing on either file.

Points the translator asked about, judged:
- Formula label "De karakteristieke vergelijking (characteristic equation) van de kubus": accepted. The label is the first use of the term on the page (the later prose mention would put the bracket right before "(2.61)"), and reviewed pages put a first-use bracket in a Formula label (8.09 calculus-of-variations-review, Problem Set 2).
- "omdat $I_{xz}$ en $I_{yz}$ de factor $z = 0$ bevatten": accepted; it says exactly what the English says (each integrand carries the factor $z$, which is zero). "een factor $z = 0$" would read a little lighter, but no change is needed.
- "een moment nul": see finding 4.
- "willekeurige drie onderling loodrechte assen": see finding 5.
- "de deviatiemomenten" for products of inertia: correct; it is the usual Dutch engineering and mechanics term and the main-list entry. Keep it ("traagheidsproducten" exists but is rarer).
- The 19 brackets in the summary: acceptable under the house rule (first use from the top, the summary counts, basic terms too); none is stacked or inside an aside. Three are on ordinary words rather than subject terms (finding 8).
- "orthogonale eigenvectoren (eigenvectors) en reële eigenwaarden" (order swapped): accepted. The meaning is unchanged, and the swap keeps the first-use bracket of "eigenvectoren" from standing right before "(zie ook ...)".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Impulsmoment, "Meet de $\vec r_i$ nu vanaf een willekeurig punt van het lichaam dat in rust blijft" | minor | "punt" and "lichaam" are both het-words, so "dat in rust blijft" attaches to the nearest noun and reads as "the body that stays at rest"; the point is meant (house rule 5). | "Meet de $\vec r_i$ nu vanaf een willekeurig stilstaand punt van het lichaam, niet per se het massamiddelpunt." |
| 2 | Impulsmoment, last sentence of the dumbbell: "Daarom laat een onevenwichtig wiel zijn as trillen." | minor | "onevenwichtig" is mostly said of people or situations; a wheel with uneven mass is "ongebalanceerd" (wielen balanceren). | "Daarom laat een ongebalanceerd wiel zijn as trillen." |
| 3 | De oorsprong verplaatsen, "Om te gaan tussen twee punten $P$ en $Q$ die geen van beide ..." | minor | "Om te gaan tussen" is a calque of "To go between". | "Voor twee punten $P$ en $Q$ die geen van beide het massamiddelpunt zijn, pas je de stelling twee keer toe, via het massamiddelpunt." |
| 4 | Hoofdassen, bracket "(... heeft om die lijn een moment nul.)"; Step "Controle ...", "en het deviatiemoment nul zegt dat ..." | minor | "een moment nul" and "het deviatiemoment nul zegt" are clipped; "moment" alone can also read as "instant". | "heeft om die lijn een traagheidsmoment van nul."; "en dat het deviatiemoment nul is, betekent dat om het middelpunt ook de richtingen van de randen hoofdassen zijn." |
| 5 | Hoofdassen, "Voor een bol (sphere) om zijn middelpunt zijn **willekeurige** drie onderling loodrechte assen hoofdassen"; cube section, "voldoen elke twee richtingen die loodrecht staan op de diagonaal en op elkaar" | minor | Word order: Dutch puts the numeral before "willekeurige"; "elke twee richtingen voldoen" is awkward. | "zijn drie **willekeurige** onderling loodrechte assen hoofdassen"; "voldoet elk paar richtingen dat loodrecht staat op de diagonaal en op elkaar, bijvoorbeeld" |
| 6 | Formula label "De ontaarde hoofdtraagheidsmomenten van de kubus (gecorrigeerd)" | minor | First (and only) use of "ontaard" (degenerate, decision 15) without its English term. | "De ontaarde (degenerate) hoofdtraagheidsmomenten van de kubus (gecorrigeerd)" |
| 7 | Kinetische energie, "(de kruisterm valt weg omdat ...)" | minor | "kruisterm" (cross term) is a subject term without its English term. It sits in a bracketed aside, where no term bracket may go, so make the aside its own sentence and add the bracket there (or leave it, as a borderline case). | "... en de beweging eromheen. De kruisterm (cross term) valt weg omdat $\sum_i m_i\vec r_i = 0$:" |
| 8 | Summary: "evenwijdig aan (parallel to)", "een kubus (cube) om een hoekpunt (corner)" | minor | Brackets on ordinary words, not subject terms; they make an already heavy summary heavier. | "niet evenwijdig aan ω", "zoals voor een kubus om een hoekpunt:" |
| 9 | Quiz 1, explanation: "pikt de derde kolom van de tensor eruit" | minor | Calque of "picks out". | "haalt de derde kolom uit de tensor: ..." |
| 10 | Summary bullet 3: "de bepalende eigenschap van een tensor" | minor | "bepalend" means decisive; "defining property" is the property that defines a tensor. | "de eigenschap die een tensor definieert" |

Overall: a faithful and accurate translation with no meaning, physics or number errors; terms match the term list and the reviewed 8.09 pages, and the brackets sit at the first use from the top. The findings are small matters of wording (one ambiguous relative clause, a few calques and clipped phrases) and two missing or superfluous term brackets.

Note on the English page: no plain maths remains in its Formula labels or the Plot caption. The Plot point labels "diagonal, 1/12" and "across, 7/12" are plain text, like curve labels, which the house rules leave as plain text.

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Meet de $\vec r_i$ nu vanaf een willekeurig stilstaand punt van het lichaam, niet per se het massamiddelpunt." |
| 2 | Applied: "Daarom laat een ongebalanceerd wiel zijn as trillen." |
| 3 | Applied: "Voor twee punten $P$ en $Q$ die geen van beide het massamiddelpunt zijn, pas je de stelling twee keer toe, via het massamiddelpunt." |
| 4 | Applied: "heeft om die lijn een traagheidsmoment van nul."; "en dat het deviatiemoment nul is, betekent dat om het middelpunt ook de richtingen van de randen hoofdassen zijn." |
| 5 | Applied: "zijn drie **willekeurige** onderling loodrechte assen hoofdassen"; "voldoet elk paar richtingen dat loodrecht staat op de diagonaal en op elkaar, bijvoorbeeld". |
| 6 | Applied: Formula label "De ontaarde (degenerate) hoofdtraagheidsmomenten van de kubus (gecorrigeerd)". |
| 7 | Applied: the aside is now its own sentence: "... en de beweging eromheen. De kruisterm (cross term) valt weg omdat $\sum_i m_i\vec r_i = 0$:" (same inline maths; parity OK). |
| 8 | Applied: summary "niet evenwijdig aan ω" and "zoals voor een kubus om een hoekpunt:" without brackets. |
| 9 | Applied: quiz 1 explanation "haalt de derde kolom uit de tensor: ...". |
| 10 | Applied: summary bullet 3 "de eigenschap die een tensor definieert". |

The English Plot caption change ($1/12$, $7/12$ in `$...$`) is kept.

parity.py: OK. spotcheck.py: no hits. Control-character grep: nothing. status: draft.
