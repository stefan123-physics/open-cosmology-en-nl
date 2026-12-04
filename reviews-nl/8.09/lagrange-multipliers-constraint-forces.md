Reviewer: Opus. Pair: content/year-4/8.09/lagrange-multipliers-constraint-forces.mdx / content-nl/year-4/8.09/lagrange-multipliers-constraint-forces.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, the leadsTo line), every heading and Formula label, the method (eqs. 1.85 to 1.91), the sphere example with the Plot labels and caption, the free flight after leaving, the rolling hoop with both slip notes, the wedge on ice, the worked example (problem and four steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms match the earlier 8.09 pages and 18.02: "de dwangvoorwaarde" (mechanics) next to "optimalisatie onder een nevenvoorwaarde" for the 18.02 link (as the 18.02 page), "de multiplicator (van Lagrange)", "holonoom / semiholonoom", "het principe van d'Alembert / van Hamilton", "de gegeneraliseerde dwangkracht", "de vergelijkingen van Euler en Lagrange", "de dissipatiefunctie", "de lagrangiaan" (lower case), "het slingergewicht", "het massamiddelpunt", "weight" as "de zwaartekracht" (besluit 24), "de spankracht" for the rod's tension (a force, so not "trekspanning"). Pronouns are right ("de massa ... ze", "de bol ... hij", "de radiale kracht ... ze", "de potentiële energie ... haar kracht", "de multiplicator ... hem / hij"), except finding 3.

Decimals: every decimal outside `$...$` uses a comma ("0,20 kg", "1,96 N", "3,92 N", "5,89 N", "laat los bij 48,2°"). The "1.96 N" in the last Step is `$1.96$` N, inside maths, as in the English, so it correctly keeps the point; no prose decimal has a point.

Tools: parity.py OK; control-character grep prints nothing; spotcheck.py has one hit, line 81 "de kracht van deze dwangvoorwaarde tot nul daalt" (haar/die?): no pronoun is involved, so it is fine.

The translator's questions:
- Second bracket "multiplicatoren van Lagrange (Lagrange multipliers)" after "multiplicatoren (multipliers)" in the summary: keep. It is a distinct, named term (the bold key term of the page), not a repeat, and the reviewed 18.02 Problem Set 5 carries both brackets the same way.
- No own bracket on "bol" and "dwangkracht": fine. "bol (sphere)" is already in the summary; "dwangkracht" is covered by "gegeneraliseerde dwangkracht (generalized force of constraint)" in the summary, and a second bracket would stack near-identical terms. "rechterlid" does need one: finding 2.
- Citation moved early ("Neem (aantekeningen, pagina 24) ..."): reads awkwardly; finding 1 places it after "dwangvoorwaarden", which still keeps it clear of the "(velocities)" bracket.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "De methode", "Neem (aantekeningen, pagina 24) $n$ coördinaten ..." | minor | The citation bracket right after "Neem" splits verb and object and reads oddly. Moving it to the end would put it straight after the term bracket "(velocities)"; put it after "dwangvoorwaarden" (already bracketed in the summary). | "Neem $n$ coördinaten en $k$ dwangvoorwaarden (aantekeningen, pagina 24), genummerd met $\alpha = 1, \dots, k$, die elk lineair zijn in de snelheden (velocities):" |
| 2 | Summary, "Voor holonome (holonomic) dwangvoorwaarden is het rechterlid ..." | minor | First use of "rechterlid" (English "right side") has no English bracket; the 18.02 and 18.03 pages bracket it ("rechterlid (right-hand side)"), and rule 2 asks for brackets on basic terms too. | "... is het rechterlid (right side) λ_α ∂f_α/∂q_j, ..." |
| 3 | "Een blok op een wig op ijs", "... van de wig boven zijn grondvlak" | minor | "de wig" is feminine: the possessive is "haar". | "... de hoogte is van het massamiddelpunt (centre of mass) van de wig boven haar grondvlak" |
| 4 | Worked example, Step "Opzet", "Houd $r$ als coördinaat ..." | minor | "Houd ... als coördinaat" for "Keep" is a calque (the note's rule 4: "laten staan" for keep). | "Laat $r$ als coördinaat staan, met de dwangvoorwaarde $f = r - \ell = 0$." |
| 5 | "Holonome dwangvoorwaarden", "... met een uitgebreide lagrangiaan (enlarged Lagrangian), waarin je zowel de $q_j$ als de $\lambda_\alpha$ varieert" | minor | "waarin" attaches the variation to the Lagrangian; in English the varying belongs to applying Hamilton's principle. | "... met een uitgebreide lagrangiaan (enlarged Lagrangian), waarbij je zowel de $q_j$ als de $\lambda_\alpha$ varieert:" |

Note on the English page: no plain maths in its titles, labels or captions (the Plot axis and curve labels are plain text by rule).

Overall: a faithful, accurate translation with 0 errors and 5 minor findings. The physics (signs of λ, the "up the slope" friction, the slips in the notes, the wedge checks) is carried over exactly and the Dutch reads naturally; the fixes are one missing bracket, one pronoun, one citation position and two small wording points.

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Neem $n$ coördinaten en $k$ dwangvoorwaarden (aantekeningen, pagina 24), genummerd met ...". |
| 2 | Applied: summary "is het rechterlid (right side) λ_α ∂f_α/∂q_j". |
| 3 | Applied: "van de wig boven haar grondvlak". |
| 4 | Applied: "Laat $r$ als coördinaat staan, met de dwangvoorwaarde $f = r - \ell = 0$." |
| 5 | Applied: "met een uitgebreide lagrangiaan (enlarged Lagrangian), waarbij je zowel de $q_j$ als de $\lambda_\alpha$ varieert". |

parity.py: OK. spotcheck.py: one hit (line 50, "de kracht ... met"), a false positive: "met" starts a new sentence, there is no pronoun. status: draft.
