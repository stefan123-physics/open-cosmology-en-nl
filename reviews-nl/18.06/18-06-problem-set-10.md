Reviewer: Claude Opus 5.5. Pair: content/year-2/18.06/18-06-problem-set-10.mdx / content-nl/year-2/18.06/18-06-problem-set-10.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. All 33 answer boxes keep their id, `value`, `tolerance`, `calc`, `expr`, `vars`, `names` and listed-mistake `expr` unchanged, and every choice list keeps its English order and its `answer` index: 1(b) "$a > 1$" (index 2); 2(c) "$(1, 0, -1, 0)$" (3); 3(a) "$i$" (1); 4(b) "$(1, 0)$" (2); 4(c) Ja/Nee/Ja; 5(a) "rijen $(3, 1)$ en $(0, 3)$" (3); 5(c) "$K_1$ en $K_2$ zijn gelijkvormig, en $K_3$ niet" (2); 5(d) "Ja, want haar twee eigenwaarden verschillen" (0); 6(b) "langs $(-2, 1)$" and "langs $(-1, 2)$" (2, 3); 7(c) the first pair (0); 7(d) "Nee, want $Ax = 0$ …" (1). The statements ask for the same quantity in the same form: 1(a) real and imaginary part of $y^Hz$, 1(b) the larger eigenvalue as a formula in $a$ and the smaller one for $a = 3$, 3(c) the count "als formule in $k$" and the ratio "een geheel getal: typ al zijn cijfers", 6(a) "het element van $A^TA$ buiten de diagonaal", 6(b) $v_1$ "met lengte één" with its second entry positive, 7(a) "haar enige singuliere waarde die niet nul is". The six listed-mistake hints say the same as in English. Decimals inside `$…$` are left as in English (STIJL §4, §3); there are no decimals in Dutch prose outside maths. No em dashes.

Scripts: parity.py reports only the inline maths that the English now has in its labels and Step titles and the Dutch not yet (finding 1). spotcheck.py: the four "haar/die?" hits are false positives (line 347 "die" refers to "de kolommen"; lines 650, 972, 1076 have no pronoun for "de determinant"); the four "maths as plain text" hits (z, x, y, k) are part of finding 1.

The points I was asked to judge:
- Combined brackets "(positive semidefinite; transcript van college 28, pagina's 4–5)" and "(left nullspace; pagina's 17–18)": fine; the orchestrator note allows a term-and-source bracket, and both are first uses.
- The Jordan block sentence ("met één Jordanblok (Jordan block) voor elke onafhankelijke eigenvector (één eigenwaarde op de diagonaal van het blok, enen er direct boven)"): fine. The aside moved to the end of the sentence, so the term bracket is not inside it and the two brackets are not stacked; the meaning is unchanged.
- 'de "factor 200" van Strang': fine, natural Dutch for "Strang's 'factor of 200'", and it matches "een factor van ongeveer 200" in complex-matrices-fft.
- Bracket placements: "positief definiete matrices (positive definite matrices)" at its first use in the intro, "de diagonaalmatrix (diagonal matrix) $D$" at its first use in "Wat je nodig hebt", "eenheidsvectoren (unit vectors)" at the first prose use in 6(b) (the earlier quiz choices may not carry brackets): all correct.
- `\text{trace}` → `\text{spoor}` and `\text{something}` → `\text{iets}`: correct (STIJL §3: stand-alone English words in `\text{}` are translated); `\text{spoor}` matches Sets 7 and 9.
- Terms: "de Fouriermatrix voor vier punten" (good, Fouriermatrix as in the term list and complex-matrices-fft), "de eenheidswortel (root of unity)" (as in complex-matrices-fft), "het element buiten de diagonaal" (as in Sets 5, 6 and 9), "het uitproduct (cross product)" (main 18.02 term), "Het criterium" (7(d)) and "De voorwaarden" (7(c)) for "The test(s)": all good. "De correctie" for "the fix-up" is fine in context.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Labels and Step titles throughout | minor | The English now has its maths in `$…$` in 15 labels and Step titles; the Dutch still has the old plain forms. Mirror them: "Lengte en inproduct in Cⁿ", "Lengte in het kwadraat van z", "Eigenwaarden van A", "De transformatie van x", "Lengte in het kwadraat van y", "Lengten onder F4", "De derde macht van W8", Step "Het aantal in k", Step "AᵀA", "AᵀA voor deze matrix", Step "v₁ en v₂", Step "u₁ en u₂", "De u's uit de v's", "AAᵀ voor deze matrix", Step "Controle voor deze A". | "Lengte en inproduct in $\mathbf{C}^n$", "Lengte in het kwadraat van $z$", "Eigenwaarden van $A$", "De transformatie van $x$", "Lengte in het kwadraat van $y$", "Lengten onder $F_4$", "De derde macht van $W_8$", Step "Het aantal in $k$", Step "$A^TA$", "$A^TA$ voor deze matrix", Step "$v_1$ en $v_2$", Step "$u_1$ en $u_2$", "De $u$'s uit de $v$'s", "$AA^T$ voor deze matrix", Step "Controle voor deze $A$" |
| 2 | Opgave 7(b) Uitwerking: "De vier deelruimten hebben de dimensies …" | minor | First use of "deelruimte" on the page without its English bracket (STIJL §2; the earlier 18.06 sets bracket it). | "De vier deelruimten (subspaces) hebben de dimensies …" |
| 3 | Opgave 5(c) Controle: "… en beslisten de blokgrootten ($3 + 1$ tegen $2 + 2$) (transcript van college 28, pagina's 17–20)." | minor | Two brackets stacked; the English separates them with "decided". | "… en beslisten de blokgrootten: $3 + 1$ tegen $2 + 2$ (transcript van college 28, pagina's 17–20)." |
| 4 | Opgave 3(c): "Met de FFT kost vermenigvuldigen met $F_n$ $\frac12n\log_2n$ vermenigvuldigingen." | minor | Two formulas back to back ("met $F_n$ $\frac12 …$") read as one expression and are hard to follow, also in read-aloud. | "Met de FFT kost het vermenigvuldigen met $F_n$ in totaal $\frac12n\log_2n$ vermenigvuldigingen." |
| 5 | Opgave 5(c) Uitwerking, Blokken: "De basisvectoren herordenen als $(e_2, e_3, e_1)$, met de permutatiematrix $M$ met kolommen $e_2$, $e_3$, $e_1$, maakt van $K_2$ de matrix $K_1$" | minor | An infinitive clause as subject with "met … met" reads as translation-ese. | "Als je de basisvectoren herordent als $(e_2, e_3, e_1)$, met de permutatiematrix $M$ waarvan de kolommen $e_2$, $e_3$, $e_1$ zijn, wordt $K_2$ de matrix $K_1$: $M^{-1}K_2M = K_1$." |

Overall: a faithful and careful translation. Every statement asks exactly what its answer box checks, all values, choices and listed mistakes are unchanged, and the maths and physics wording is correct throughout. The findings are a pending mirror of the English label change, one missing term bracket and three small style points.

Note on the English page (not a finding on the Dutch): the formula label "The Jordan form of A" (Problem 5(a), Step "The Jordan form") still has its maths as plain text; it should be "The Jordan form of $A$" (Dutch: "De Jordannormaalvorm van $A$").

## Resolution (2026-12-04, by the translator)

1. Applied: all 15 labels and Step titles now have their maths in `$…$` as in the English. "De Jordannormaalvorm van A" also became "De Jordannormaalvorm van $A$", following the reviewer's note on the English page.
2. Applied: "De vier deelruimten (subspaces) hebben de dimensies …".
3. Applied: "… en beslisten de blokgrootten: $3 + 1$ tegen $2 + 2$ (transcript van college 28, pagina's 17–20)."
4. Applied: "Met de FFT kost het vermenigvuldigen met $F_n$ in totaal $\frac12n\log_2n$ vermenigvuldigingen."
5. Applied: "Als je de basisvectoren herordent als $(e_2, e_3, e_1)$, met de permutatiematrix $M$ waarvan de kolommen $e_2$, $e_3$, $e_1$ zijn, wordt $K_2$ de matrix $K_1$: $M^{-1}K_2M = K_1$."

translatedFrom refreshed to "4d02531a7815". No TAB characters.

parity.py: OK. spotcheck.py: the four "haar/die?" hits are false positives, as the review says, and there are no plain-maths hits. status: draft.
