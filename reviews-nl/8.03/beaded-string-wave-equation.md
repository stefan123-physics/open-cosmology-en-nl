Reviewer: Opus. Pair: content/year-2/8.03/beaded-string-wave-equation.mdx / content-nl/year-2/8.03/beaded-string-wave-equation.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the eleven Formula labels, translation symmetry once more, the forces on a bead, the dispersion relation, the finite string with fixed ends (including the notes' slip about $n < N$, open ends and the driven string), the five-step method, the continuum limit and the wave equation, the cosmology callout, the worked example and the summary. Meaning, order, maths and numbers match the English (parity.py OK; spotcheck.py: no hits); quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract: "de spankracht", "de veerconstante", "de proefoplossing", "de aandrijffrequentie", "de randvoorwaarden", "de beginvoorwaarden", "de Taylorontwikkeling", "de lineaire massadichtheid", "de fasesnelheid", "de kosmische achtergrondstraling", "zwartelichaamsstraling" as link text (decision), "reeksen van Fourier" (as the 18.03 pages and TERMEN).

Points the orchestrator asked about:
- "de snaar" for string: TERMEN has no row for string; the High School wave pages (hs-5, 25 uses in superposition-and-standing-waves) use "de snaar" for a vibrating string, and the 8.02 standing-waves page has no string at all (it is about electromagnetic waves). "het koord" appears only in 8.01 Problem Set 2 for a "cord" between blocks, and "het touw" for ropes. For a string under tension carrying waves "de snaar" is the usual Dutch physics word. Accepted; it should be added to the term list (see report).
- "de snaar met kralen" for beaded string: clear and natural; "kralen op een snaar (beads on a string)" in the intro gives the English. Accepted.
- "de onderlinge afstand" for spacing ("op onderlinge afstand $a$", "met gelijke onderlinge afstanden"): natural. Accepted.
- "de machtswet (power law)": the right term (TERMEN `power-law`), but its bracket sits inside an aside in brackets (finding 1).
- "vaste uiteinden" / "open uiteinden (open ends)": both standard (TERMEN has "het open uiteinde"). "vaste uiteinden" never gets its English bracket on the page (finding 3).
- "de verschuivingsmatrix (shift matrix)": consistent with Lesson 7.
- "de continuümlimiet": the heading carries the term and the body never names it before the Summary, so the translator put "(continuum limit; …)" in the Summary bullet, merged with the English bracket. Accepted: it is the first prose use.
- English Formula labels "Forces on bead $j$" and "Row $j$ as a function of $x$": valid TeX (plain-maths.mts: 0 plain-text formulas, 0 TeX errors); the Dutch labels keep the same maths.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Nog eens translatiesymmetrie, "(in het college ook een machtswet (power law) genoemd: $\beta^j$ is meetkundige groei in $j$), dus neem voor trillingen" | minor | Nested brackets. | "Met $|\beta| \neq 1$ groeien de amplitudes exponentieel langs de keten; het college noemt dat ook een machtswet (power law): $\beta^j$ is meetkundige groei in $j$. Neem dus voor trillingen (aantekeningen, …)" |
| 2 | Summary (frontmatter), "maakt een Taylorontwikkeling van −A(x − a) + 2A(x) − A(x + a) de uitdrukking −a²A″(x)" | minor | The word order makes the sentence hard to parse ("maakt … van X de uitdrukking Y"). | "wordt −A(x − a) + 2A(x) − A(x + a) door een Taylorontwikkeling −a²A″(x)" |
| 3 | Callout, "De voorwaarde van vaste uiteinden die …" | minor | First prose use of "vaste uiteinden" without the English term (open ends gets one). | "De voorwaarde van vaste uiteinden (fixed ends) die …" |
| 4 | De continuümlimiet, "laat een keten van 72 gekoppelde oscillatoren, …" | minor | First use on this page of "gekoppelde oscillatoren" without the English term. | "laat een keten van 72 gekoppelde oscillatoren (coupled oscillators), …" |
| 5 | Worked example, Problem, "de frequentie van een golf met lengte $0.50$ m" | minor | "a wave of length" means its wavelength; "een golf met lengte" can be read as the length of a wave train. | "de frequentie van een golf met een golflengte van $0.50$ m" |

Overall: an accurate and fluent translation; the force balance, the boundary-condition argument, the notes' slip, the order of the Taylor correction and Lee's remarks are all rendered correctly, and the numbers in the worked example match. The findings are language only: one nested bracket, one hard sentence in the summary, two missing English brackets and one loose phrase. English page: no maths as plain text in titles, labels or captions (the two labels changed to `$j$` and `$x$` are valid TeX).

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "…langs de keten; het college noemt dat ook een machtswet (power law): $\beta^j$ is meetkundige groei in $j$. Neem dus voor trillingen …". |
| 2 | Applied: "wordt −A(x − a) + 2A(x) − A(x + a) door een Taylorontwikkeling −a²A″(x)". |
| 3 | Applied: "De voorwaarde van vaste uiteinden (fixed ends) die …". |
| 4 | Applied: "72 gekoppelde oscillatoren (coupled oscillators)". |
| 5 | Applied: "een golf met een golflengte van $0.50$ m". |

parity.py: OK. spotcheck.py: no hits. status: draft.
