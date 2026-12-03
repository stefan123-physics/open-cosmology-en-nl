Reviewer: Opus. Pair: content/year-2/18.03/second-order-constant-coefficients.mdx / content-nl/year-2/18.03/second-order-constant-coefficients.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the twelve Formula labels, the spring–mass–dashpot model, the three cases with their examples, the theorem and proof, the bracketed notes on the transcript (lower-case coefficients, the 70° estimate, the incomplete equation), the Plot caption ("na $t \approx 2.7$", maths untouched), the worked example ("26,6°") and the summary. Meaning, order and maths match the English apart from finding 1; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 18.03 pages: "de karakteristieke vergelijking (characteristic equation)", "de karakteristieke veelterm (characteristic polynomial)" (TERMEN main list), "overgedempt / ondergedempt / kritisch gedempt", "de dempingsconstante (damping constant)", "de veerconstante (spring constant)", "de demper (dashpot)" (TERMEN), "de evenwichtsstand", "de wet van Hooke", "het reële / imaginaire deel", "complex geconjugeerd", "homogeen / inhomogeen". Pronouns are right ("de vergelijking ... haar algemene oplossing", "$e^{rt}$ ... valt ze weg", "de massa ... ze").

Points the orchestrator asked about:
- "de deurdranger" for "the closer at the top of a door": the correct Dutch word for a door closer, and it is what the English means. Accepted.
- "dubbele wortel (double root)": the term first appears in the summary, the quiz, the flashcard, the heading "Geval 3: een dubbele wortel" and the label "Reductie bij de dubbele wortel"; the section's prose says "De wortels zijn gelijk" and never names the term, so the bracket now sits in the worked example (c). As with "complexificeren" in complex-exponentials, the heading and label count as earlier uses, so the bracket should come into Case 3's prose (finding 2).
- "karakteristieke vergelijking (characteristic equation)": heading and label come first, but the bracket sits at the first prose use, in the same section. Accepted.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Geval 1, "Met een andere beginhelling kan de massa één keer door het evenwicht gaan, maar ze kan niet nog eens terugkomen" | error | English "it cannot cross back again" means it cannot cross equilibrium a second time. "niet nog eens terugkomen" says it cannot come back, which contradicts the next clause "op den duur keert ze gewoon terug". | "..., maar ze kan er niet nog een keer terug doorheen; op den duur keert ze gewoon terug, zonder te trillen." |
| 2 | Geval 3, "De wortels zijn gelijk; noem de wortel $-a$" (bracket now in worked example (c)) | minor | Heading and Formula label use "dubbele wortel" first; the bracket reaches the reader only in the worked example (STIJL §2, as in earlier reviews). | "De wortels zijn gelijk; noem deze dubbele wortel (double root) $-a$ met $a > 0$." and drop the bracket in (c). |
| 3 | Quiz 1, "en wat is haar algemene oplossing?" | minor | "haar" points to the characteristic equation; the general solution belongs to the differential equation. | "Wat is de karakteristieke vergelijking van $y'' + 6y' + 8y = 0$, en wat is de algemene oplossing van die differentiaalvergelijking?" |
| 4 | Summary "De poging y = e^(rt) geeft" and flashcard 1 "uit de poging $y = e^{rt}$" | minor | Calque of "Trying"; "de poging" is an attempt, not a trial function. | Summary: "Proberen met y = e^(rt) geeft ..."; flashcard: "door $y = e^{rt}$ te proberen." |
| 5 | Geval 3, "waar men naar streeft om ongewenste beweging uit te dempen" | minor | Stiff: "men" (STIJL §1 prefers "je"), and "uitdempen" is not the usual verb. | "het geval dat je nastreeft als je ongewenste beweging wilt dempen" |
| 6 | Geval 1, "Laat de massa vanuit rust los op één eenheid van het evenwicht" | minor | "op één eenheid van" is not idiomatic for a distance. | "Laat de massa vanuit rust los op één eenheid afstand van de evenwichtsstand" |
| 7 | Geval 2, "Maak de veer stijver, 5:" | minor | Unclear what the 5 is. | "Maak de veer stijver, met veerconstante 5:" |
| 8 | De veer, de massa en de demper, "(de wet van Hooke (Hooke's law))" | minor | Nested brackets read badly. | "met kracht $-kx$ (de wet van Hooke, Hooke's law)" |
| 9 | De veer, de massa en de demper, "een zuiger in een kamer" | minor | "kamer" is first read as a room. Optional. | "een zuiger in een cilinder" (or "in een afgesloten ruimte") |

Overall: a careful translation whose terms match TERMEN and the earlier 18.03 pages, with correct maths, numbers and pronouns. One sentence in Case 1 contradicts itself in Dutch (finding 1) and must be fixed; the "double root" bracket should move into Case 3's prose; the rest are small style points.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "maar ze kan er niet nog een keer terug doorheen; op den duur keert ze gewoon terug, zonder te trillen." |
| 2 | Applied: "noem deze dubbele wortel (double root) $-a$ met $a > 0$"; bracket removed from worked example (c). |
| 3 | Applied: "en wat is de algemene oplossing van die differentiaalvergelijking?" |
| 4 | Applied: summary "Proberen met y = e^(rt) geeft ..."; flashcard "door $y = e^{rt}$ te proberen." |
| 5 | Applied: "het geval dat je nastreeft als je ongewenste beweging wilt dempen". |
| 6 | Applied: "op één eenheid afstand van de evenwichtsstand". |
| 7 | Applied: "Maak de veer stijver, met veerconstante 5:". |
| 8 | Applied: "(de wet van Hooke, Hooke's law)". |
| 9 | Applied: "een zuiger in een cilinder". |

Orchestrator's rule: the English Formula label is now "Complex roots $a \pm bi$"; the Dutch label is "Complexe wortels $a \pm bi$". translatedFrom refreshed to "0654f4396635".

parity.py: OK. spotcheck.py: no hits. status: draft.
