Reviewer: Claude Opus 5.5. Pair: content/year-3/8.05/8-05-problem-set-3.mdx / content-nl/year-3/8.05/8-05-problem-set-3.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a) $\theta$ and $\phi$ "in graden, met $\phi$ tussen $0°$ en $360°$", "op een constante factor na"; 1(b) the three fractions "als functies van `theta`" of "alle atomen die de tweede magneet binnenkomen" (see finding 1 for the third question); 2 "het linkerlid, geschreven in de hoeken" with `t`, `tp`, `d`, and the example; 3(a) the four `p3-series` choices (only "het kwadraat van n·σ de eenheidsmatrix is" is right; "spoor nul ... zodat al zijn even machten nul zijn", "hermitisch, zodat elke macht gelijk is aan n·σ zelf" and "commuteert met elk van de drie Paulimatrices" stay wrong); 3(b) "uitgedrukt in $\hat S_x$, $\hat S_y$ en $\hat S_z$" with `Sx`, `Sy`, `Sz`, `alpha`; 3(c) the two amplitudes "uitgedrukt in `alpha`" and the `p3-op` choices; 4(a) $\lambda$ and the smallest value of $f$ "voor $\vec b \ne 0$" with `ab`, `aa`, `bb`, and the `p4-sat` choices (the fourth still has "en in geen ander geval"); 4(b) the `p4-clam` choices and "bepaal de kleinste waarde van $f$"; 4(c) "de waarde van $|a + b|$"; 5(a) the `p5-same` choices and "de $x$-component van $w$"; 5(b) the `p5-list` choices (choice 2 "geen rij ... met maar één element dat niet nul is" keeps its single negation, no double negation); 5(c) the `p5-shift` choices (choice 3 "er is helemaal geen rij die naar (1, 0, 0, …) wordt gestuurd" is wrong in both languages; choice 4 "en meer vraagt injectief niet" says what the English says); 6(a) to 6(d) the matrix entries and the `p6-rel` choices. Every mistake note says what its English twin says. Prose numbers are in Dutch notation where the prose has them; no em dashes. parity.py: OK.

Spotcheck: the two bracket hits are right as they stand. "scalair product (dot product)" has an earlier use only in the `p2-angles` mistake note (line 202), and "nulruimte (null space)" only in the `p5-shift` choices; neither takes a bracket, so the brackets sit at the first prose use. The "haar/die?" hits at lines 931 ("De kolommen van de matrix van $A$ zijn") and 1063 ("Voor deze $T$ zijn de eigenwaarden") are false. The three plain-maths labels are inherited from the English (note at the end).

The points the orchestrator asked me to judge:
- "de eenheidsmatrix (identity matrix)" for "the identity" ("Het idee" of 3(a)): keep. The reviewed Lesson 5 (vector-spaces-dimensionality) writes "Het kwadraat van elke Paulimatrix is de eenheidsmatrix (identity matrix)" for the English "squares to the identity", and Lesson 4 has "de eenheidsmatrix (identity)". "de identiteit (identity)" in Lessons 7 to 10 is the operator 1 in Dirac notation (sum of ket-bras, the commutator as a multiple of it). Here $\vec n\cdot\vec\sigma$ is a 2×2 matrix and the choice box and Problem 6 say "identity matrix" in English, so "eenheidsmatrix" is the right word, and the bracket "(identity matrix)" matches the page's own choice wording.
- "de azimut (azimuthal angle)": correct, and the form of the term list (8.033 Set 4, "de azimut"). "de azimutale hoek" would also be right; keep.
- "de opspannende lijst (spanning list)": as Lesson 5 ("opspannende lijsten (spanning lists)"), with "opspannen" and decision 19 ("het opspansel"). Keep.
- "het beeld (image)": as Lesson 6 (linear-operators-matrices, "elk beeld (image)"). Keep.
- "de nulrij (zero sequence)" and "de eenheidsrijen" (Formula label for "unit sequences"): correct Dutch ("rij" = sequence throughout the page) and clear. Keep.
- "haar grens bereiken (saturated)" (4(a), 4(b), the two Step titles "Wanneer de grens bereikt wordt"): follows the binding rule ("de grens bereiken", never "verzadigd"); "haar" is right for "de ongelijkheid". In 4(a) the English adds "that is, when does equality hold?", and the Dutch keeps that, so nothing is doubled. Keep.
- "het kwadraat afsplitsen (complete the square)": the standard Dutch school term. Keep.
- "Zo prepareert hij een bundel (beam) spin-½-atomen": correct ("geprepareerd", never "voorbereid", term list), "hij" is the first magnet, and "bundel (beam)" matches Lesson 3. Keep.
- Every ", die ..." / "en die ..." clause (lines 10, 106, 162, 164, 327, 489 and the others with "die" after a noun): all read the right way round ("de atomen die hem verlaten"; "de atomen door die omhoog langs $-z$ zijn"; "Dit is de loodrechte vector die de aantekeningen voor hun bewijs gebruiken", plural verb, so the notes use the vector; "elke deelruimte die samen met $W$ elke vector bereikt"). One has an unclear antecedent (finding 5). The real subject/object trap on this page is a main clause, not a "die" clause (finding 1).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 1(b), statement: "Welke fractie bereikt de derde magneet nooit?" and box label `p1-lost` "Bereikt de derde magneet nooit:" | minor | Subject and object can be read either way, and the two questions before it make the magnet the subject ("vindt de derde magneet", "vindt hij"), so the first reading is "which fraction does the third magnet never reach". The box checks the atoms that never arrive. Context saves it, but the question should be clear on its own. | "Welke fractie komt nooit bij de derde magneet aan?"; label "Komt nooit bij de derde magneet aan:" |
| 2 | Opgave 1(b), item 3: "en werkt op de atomen die over zijn" | minor | "over zijn" is colloquial for "remain". | "en werkt op de atomen die overblijven" |
| 3 | Opgave 3(a), Uitwerking, "Unitair": "De geadjungeerde (adjoint) nemen verandert alleen $-i$ in $+i$" | minor | A bare infinitive group as subject is stiff. | "Als je de geadjungeerde (adjoint) neemt, verandert alleen $-i$ in $+i$." |
| 4 | Opgave 3(b), mistake note for `Sz*cos(alpha) + Sy*sin(alpha)`: "Ze kan geen y-component binnenbrengen." | minor | Calque of "bring in". | "Ze kan geen y-component opleveren." |
| 5 | Opgave 4(a), first hint: "... een positieve coëfficiënt heeft als $\vec b \ne 0$, en die heeft dus een laagste punt" | minor | The nearest antecedent of "die" is "coëfficiënt"; the English "it" is the function. | "..., zodat de functie een laagste punt heeft." |
| 6 | Opgave 4(c), statement: "Bewijs haar, uitgaande van $\|a + b\|^2$ uitgewerkt." | minor | The trailing participle is ungrammatical in Dutch. | "Bewijs haar door $\|a + b\|^2$ uit te werken." (or "uitgaande van de uitgewerkte vorm van $\|a + b\|^2$") |
| 7 | Opgave 5(b), Uitwerking, "Onafhankelijke lijsten van elke lengte": "Zij $e_k$ de rij ..." | minor | "Zij" is old-fashioned textbook Dutch; the page elsewhere writes "Laat nu $T$ ..." and "Noem $\gamma$ ...". | "Noem $e_k$ de rij waarvan het $k$-de element 1 is en alle andere elementen 0 zijn." |

(In finding 6 the bars are written $|a + b|^2$ on the page; the backslashes are for the table only.)

Overall: a faithful and careful translation. Every statement asks what its box checks, every wrong choice stays wrong (no double negation anywhere), and the terms agree with the reviewed 8.05 Lessons 4 to 8 (eenheidsmatrix for matrices, opspannende lijst, nulruimte, bereik, beeld, geconjugeerd lineair, de ongelijkheid van Cauchy-Schwarz, de geadjungeerde, rechts- and linksverschuiving, spin omhoog/omlaag with brackets). No errors; seven small language findings, the most useful being the reversible question in 1(b).

Note on the English page (not a finding on the Dutch): maths written as plain text outside `$...$` in three Formula labels: "The square of the spin matrix along n", "Two direct sums with the same W" and "A combination of the first n unit sequences" (spotcheck hits on Dutch lines 299, 710 and 796). The Answer choices also write "n·σ", "Sz cos α", "⟨a|b⟩", "T({u})", "e₁" as plain text (choices take plain text, so this may be intended).

## Resolution (2026-12-04, by the translator)

1. Applied: "Welke fractie komt nooit bij de derde magneet aan?"; box label "Komt nooit bij de derde magneet aan:" (the box still checks the atoms that never arrive).
2. Applied: "en werkt op de atomen die overblijven".
3. Applied: "Als je de geadjungeerde (adjoint) neemt, verandert alleen $-i$ in $+i$:".
4. Applied: "Ze kan geen y-component opleveren."
5. Applied: "..., zodat de functie een laagste punt heeft."
6. Applied: "Bewijs haar door $|a + b|^2$ uit te werken."
7. Applied: "Noem $e_k$ de rij ...".

parity.py: OK. spotcheck.py: the brackets "scalair product (dot product)" and "nulruimte (null space)" are by design (earlier uses only in a mistake note and a choice); pronoun hits on lines 931 and 1063 are false hits (verb "zijn"); labels on lines 299, 710 and 796 have plain-text maths inherited from the English. status: draft.
