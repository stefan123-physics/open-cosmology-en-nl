Reviewer: Opus. Pair: content/year-4/8.09/8-09-problem-set-7.mdx / content-nl/year-4/8.09/8-09-problem-set-7.mdx.

What I checked first: every statement still asks what its answer box checks. 1(a) $H(\theta, p_\theta)$ with `theta`, `p`, `m`, `a`, `k`, `b`; 1(b) $\Delta H$ (first correction only) and $\omega_0^2$; 1(c) $\nu' - \nu$ "in cycli per tijdseenheid" in terms of $J_0$, and $(\nu' - \nu)/\nu$ in terms of $E = \nu J_0$. 2(a) $\Delta H_1$, $\Delta H_2$; 2(b) $\nu_1$, $\beta_1(t)$, $J_1(t)$ with $\beta_1(0) = J_1(0) = 0$; 2(c) the average of $\dot\beta^{(2)}_b$ and the choice for $\dot J^{(2)}_b$ (order kept, `answer={1}` "nul in deze orde"); 2(d) the new $J_0^2$ term of $\overline{\dot\beta^{(2)}_a}$, the total new term after adding (c), and the choice for $\dot J^{(2)}$ (`answer={3}` "nul in deze orde"). 3(a) $v_e$; 3(b) speed and pressure at the top, and $H_2$ "in meter" for the numeric box; 3(c) $A(y)$; 3(d) $H_3$; 3(e) $y(x)$. 4(a) $J_{xy}$ with the index order of $(\nabla\cdot\hat J)_i = \partial J_{ij}/\partial x_j$, and the choice for $\vec Q$ (`answer={2}` "ρg (ẑ × r)"); 4(b) $\dot\theta(r)$ with `w1`, `r1`, `r`; 4(c) $C$ with `lz`, `rho`, and $\dot\theta$ at $r = 2.0$ cm "in rad/s". All Exercise/Part/Answer ids, points, vars, names, values, tolerances and expr are unchanged (parity.py: OK). Hints, solutions and every mistake note say what the English says (spot checks: the sign hints of p2a and p2b-beta1, the J₁/β₁ notes of p2d-betaa, the index-order note of p4a-jxy). Maths keeps the point; prose numbers fine; the stand-alone `\text{}` words ("const", "constant") are now "constante". No em dashes, no control characters. "Problem Set 7 van MIT" and "druk op Controleren" match the earlier Dutch 8.09 sets and the interface.

Terms: storingstheorie, werking-hoekvariabelen, de werking, de fase, seculier / periodiek, de hamiltoniaan, de lagrangiaan, de veerconstante, de natuurlijke lengte, de mathematische slinger, "veranderingssnelheid" for rate (never "tempo"), de hevel, "de uitstroomsnelheid" for the exit speed (orchestrator decision), de uitstroomopening, de stroomlijn, de baanlijn, de volumestroom, het fluïdum / de ideale vloeistof / het vloeistofelement, het Levi-Civitasymbool, het uitproduct, de impulsmomentdichtheid, de krachtmomentdichtheid, de vorticiteit, de circulatie, de stelling van Stokes, vortex (no bracket, TERMEN): as in TERMEN and the earlier 8.09 pages. "de fluxtensor (flux tensor)" follows the Dutch Section 6.2 lesson ("de symmetrische fluxtensor (flux tensor)"), though TERMEN's 6.1/6.2 additions list "momentum flux tensor: de impulsstroomtensor" (term question in the report, no finding here).

spotcheck.py:
- brackets "(calcs-bestand)", "(onze keuze)" (three hits), "(onze toevoeging)": Dutch asides, not English terms. No finding.
- "impulsmoment (angular momentum flux tensor)": the bracket belongs to "de fluxtensor van het impulsmoment", a new term at its first use; "impulsmoment (angular momentum)" has its own bracket in the summary. No finding.
- "baanlijn (path line)" (hint of 3(e)): the only earlier use is inside the bracketed aside of the 3(e) statement, where the binding rule allows no English-term bracket; the hint is the first allowed place. No finding.
- labels "Hoogste top van de hevel (m):" and "Hoeksnelheid bij $r = 2.0$ cm (rad/s):": units, as in English. No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction, first bullet "in Opgave 1 ... gaat de constante term van de hamiltoniaan in $H_0$"; bracket now in "De afspraken zijn ...": "als hun hamiltoniaan (Hamiltonian)" | minor | The English-term bracket is not at the first use from the top (the spot check missed it because the bracket starts with a capital). | "gaat de constante term van de hamiltoniaan (Hamiltonian) in $H_0$"; later "met de storing (perturbation) $\Delta H$ als hun hamiltoniaan" |
| 2 | 1(b) statement "waarbij je $\theta$ en $p_\theta$ als even klein telt" | minor | "of the same size" in a perturbation count is an order of magnitude: TERMEN "van dezelfde orde" (never "even groot"). | "waarbij je $\theta$ en $p_\theta$ als grootheden van dezelfde orde telt" |
| 3 | 2(d), mistake notes of p2d-betaa: "Dit houdt de verandering $J_1$ van de werking mee, maar niet ..." and "Dit houdt de verschuiving $\beta_1$ van de fase mee, maar niet ..." | minor | "meehouden" is not Dutch; a calque of "keeps". | "Dit neemt de verandering J₁ van de werking mee, maar niet de verschuiving β₁ van de fase binnen sin⁴." and "Dit neemt de verschuiving β₁ van de fase mee, maar niet de verandering J₁ van de werking vóór sin⁴." |
| 4 | 3(d), mistake note of p3d-h3 (`H1*cos(theta)^2`): "Dit haalt de gewonnen hoogte uit de kinetische energie die in de top overblijft. De gewonnen hoogte komt uit ..." | minor | "gewonnen hoogte" is the calque STIJL §5a lists ("wint hoogte" is "stijgt"). | "Dit haalt de hoogte waarover het water stijgt uit de kinetische energie die in de top overblijft. Die stijging komt uit de kinetische energie die verloren gaat." |
| 5 | Opgave 4 statement "... het Levi-Civitasymbool (Levi-Civita symbol) $\epsilon_{ijk}$, waarmee een uitproduct (cross product) luidt als ..." | minor | "luidt als" with a product as subject is awkward. | "..., waarmee je een uitproduct (cross product) schrijft als $(\vec r\times\vec f)_i = \epsilon_{ijk}x_jf_k$." |
| 6 | 4(c) Solution, Step "De divergentie": "met de afgeleide die het fluïdum volgt uit de aantekeningen:" | minor | Reads as "the derivative that follows the fluid out of the notes". | "met de afgeleide die het fluïdum volgt, zoals in de aantekeningen:" |

Note for the orchestrator (English page): no maths as plain text in Formula labels, Step or Exercise titles, Answer labels or captions.

Overall: a faithful translation that keeps every box, choice order and mistake note intact; the statements ask exactly what the boxes check, and the physics wording (signs, "per volume-eenheid" vs "per massa-eenheid", the even/odd argument, the order of the indices) is right. The findings are one late bracket, one "same size" wording against TERMEN, and four small wording points.

## Resolution (2026-12-05, by the translator)

1. Applied: bracket moved to the first use, "gaat de constante term van de hamiltoniaan (Hamiltonian) in $H_0$"; removed from "als hun hamiltoniaan" in the conventions.
2. Applied: "waarbij je $\theta$ en $p_\theta$ als grootheden van dezelfde orde telt".
3. Applied: both p2d-betaa notes now read "Dit neemt ... mee, maar niet ...".
4. Applied: "Dit haalt de hoogte waarover het water stijgt uit de kinetische energie die in de top overblijft. Die stijging komt uit de kinetische energie die verloren gaat."
5. Applied: "waarmee je een uitproduct (cross product) schrijft als ...".
6. Applied: "met de afgeleide die het fluïdum volgt, zoals in de aantekeningen:".

Term note: "de fluxtensor" stays (orchestrator decision; the English says "flux tensor").

parity.py: OK. No control characters, no em dashes. translatedFrom unchanged ("19898d67a87b", equal to nl:hash). status: draft.
