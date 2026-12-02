Reviewer: Opus. Pair: content/year-1/18.02/double-integrals.mdx / content-nl/year-1/18.02/double-integrals.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the seven Formula labels, the free-standing `\text{}` words ("volume onder … boven", "volume": both Dutch), the Plot labels and caption, the worked example (problem and two steps), the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep the English order and stay right or wrong in the same way. Terms follow TERMEN.md: "de dubbele integraal (double integral)", "de herhaalde integraal (iterated integral)", "de integratievolgorde (order of integration)", "de sommen van Riemann (Riemann sums)" (decision 1), "de paraboloïde … met de opening naar beneden" (TERMEN.md 2026-12-02), "de primitieve (antiderivative)", "partiële integratie (integration by parts)", "de zwaartekrachtlenswerking (gravitational lensing)", "het sterrenstelsel (galaxy)". The English brackets are at the first use in the body (title and headings not counted). Pronouns after "de integraal" are right ("je berekent haar", "haar grenzen", "Niemand rekent haar zo uit").

The translator's doubt:
- "van het linkereindpunt tot het rechtereindpunt van de doorsnede" for "from the left end to the right end of the slice": acceptable. The slice's base is a segment in $y$, so "eindpunt" fits, and TERMEN.md (18-01-problem-set-5) has exactly these words and forbids "linkeruiteinde". No finding.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De dubbele integraal: "Net als bij één variabele definieer je haar door $R$ te verdelen … en de limiet (limit) te nemen waarin de stukjes krimpen" | minor | Right after "$dA$ staat voor een klein stukje oppervlakte", "haar" first reads as pointing at $dA$ or the stukje; the reader has to go back a paragraph to find "de dubbele integraal". "de limiet … waarin de stukjes krimpen" is a calque of "the limit as the pieces shrink". | "Net als bij één variabele definieer je de dubbele integraal door … op te tellen, en de limiet (limit) te nemen waarbij de stukjes steeds kleiner worden" |
| 2 | Voorbeeld: over een kwartschijf: "De buitenste vraagt de substitutie (substitution) $x = \sin\theta$ … Auroux laat het einde als oefening en kondigt $\pi/8$ aan" | minor | "vraagt de substitutie" lacks "om" ("needs"); "laat het einde als oefening" lacks "over" (overlaten). | "De buitenste vraagt om de substitutie (substitution) $x = \sin\theta$ …; Auroux laat het laatste stuk over als oefening en noemt alleen de uitkomst $\pi/8$" |
| 3 | De integratievolgorde omwisselen: "twee krommen die elkaar ontmoeten in $(0, 0)$ en $(1, 1)$"; Plot caption: "ze ontmoeten elkaar in (0, 0) en (1, 1)" | minor | "elkaar ontmoeten" for curves is a calque of "meet"; Dutch maths says "snijden". | "twee krommen die elkaar snijden in $(0, 0)$ en $(1, 1)$"; caption: "ze snijden elkaar in (0, 0) en (1, 1)" |
| 4 | Plot caption, last sentence: "Verticaal in doorsneden gesneden loopt $y$ van $x$ tot $\sqrt{x}$; horizontaal gesneden loopt $x$ …" | minor | The participle construction ("Sliced vertically, …") is translation-ese and stiff ("in doorsneden gesneden"). | "Bij verticale doorsneden loopt $y$ van $x$ tot $\sqrt{x}$; bij horizontale doorsneden loopt $x$ van $y^2$ tot $y$." |
| 5 | De integratievolgorde omwisselen: "omdat $e^y/y$ een constante is als functie van $x$" | minor | Slightly awkward for "is a constant in $x$". | "omdat $e^y/y$ niet van $x$ afhangt" |

Overall: a faithful, clear translation with no meaning, maths or number errors; the central point (inner bounds may depend on $x$, outer bounds are numbers) and the exchange of order read well in Dutch. The findings are style only: one pronoun whose referent is far away, two missing particles ("vraagt om", "laat … over"), the calque "elkaar ontmoeten" for curves, and a stiff caption sentence.

## Resolution (2026-12-02, by the translator)

1. Applied: "Net als bij één variabele definieer je de dubbele integraal door … op te tellen, en de limiet (limit) te nemen waarbij de stukjes steeds kleiner worden".
2. Applied: "De buitenste vraagt om de substitutie (substitution) $x = \sin\theta$ …; Auroux laat het laatste stuk over als oefening en noemt alleen de uitkomst $\pi/8$".
3. Applied: "twee krommen die elkaar snijden in $(0, 0)$ en $(1, 1)$"; caption "ze snijden elkaar in (0, 0) en (1, 1)".
4. Applied: "Bij verticale doorsneden loopt $y$ van $x$ tot $\sqrt{x}$; bij horizontale doorsneden loopt $x$ van $y^2$ tot $y$."
5. Applied: "omdat $e^y/y$ niet van $x$ afhangt".

parity.py: OK. spotcheck.py: no hits. status: draft.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
