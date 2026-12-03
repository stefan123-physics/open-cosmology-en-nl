Reviewer: Opus. Pair: content/year-2/18.03/laplace-transform-of-derivatives.mdx / content-nl/year-2/18.03/laplace-transform-of-derivatives.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eight Formula labels, the four examples of exponential type, the Plot and its caption, the three-step plan, the integration by parts with its boundary terms, the second-derivative formula, the worked example in the body (cover-up, substitution $s = 0$, shift formula) and the three-part WorkedExample, and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 18.03 pages: "de homogene oplossing (complementary solution)", "de particuliere oplossing", "de karakteristieke wortel" (as in 13 earlier places), "breuksplitsing (partial fractions)", "de afdekmethode (cover-up method)" and "de inverse transformatie (inverse transform)" as in laplace-transform-introduction.

Points the orchestrator asked about:
- "van exponentiële orde (exponential type)": accepted. It is the usual Dutch textbook name for exactly this condition ($|f| \le ce^{kt}$), and the bracket keeps Mattuck's English word. Used consistently (heading, label, caption, quiz, flashcard, summary).
- "de klokkromme (bell curve)": accepted; a normal Dutch word for the Gauss curve, and the bracket makes it clear.
- "meereizigers" for "fellow travellers": accepted. It keeps Mattuck's image, is in quotation marks like the English, and avoids the negative "meelopers"; the sentence explains it at once ("de beginwaarden, die je niet mag vergeten").

Spot-check script: one hit, "vergelijking (algebraic equation)" not at first use of "vergelijking". False positive: the term is "algebraïsche vergelijking", and this is its first use in the body; the earlier "vergelijking" is a plain "equation". No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Title "Laplacetransformaties van afgeleiden ..." | minor | "Laplace transforms of derivatives" are the results; the decision of this run gives "de Laplace-getransformeerde" for the result, "de Laplacetransformatie" only for the operation (the body heading already has "Getransformeerden van afgeleiden"). | "Laplace-getransformeerden van afgeleiden en het oplossen van beginwaardeproblemen" |
| 2 | Flashcard "Exponentiële orde", back "Dat garandeert dat de Laplacetransformatie bestaat voor $s > k$" | minor | Same: what exists for $s > k$ is the result $F(s)$. | "Dat garandeert dat de Laplace-getransformeerde bestaat voor $s > k$." |
| 3 | Functies van exponentiële orde, bullet "$\frac1t$ niet: ... dus de functie heeft geen Laplacetransformatie" | minor | Same: the function has no transform (result). | "dus de functie heeft geen Laplace-getransformeerde" |
| 4 | Getransformeerden van afgeleiden, "Bij de ondergrens geeft de haak $-f(0)$" | minor | "de haak" is the bracket sign itself, not the evaluated boundary term (cf. damped-oscillations finding 5); the quiz on this page already says "de randterm". | "Bij de ondergrens geeft de randterm $-f(0)$" |
| 5 | Summary, "bepaal je de inverse transformatie met breuksplitsing" | minor | "find the inverse transform" is the result (a function $y(t)$), not the operation; "bepalen" of an operation reads oddly. | "bepaal je met breuksplitsing de functie waarvan $Y(s)$ de getransformeerde is" or "transformeer je terug met breuksplitsing" (as in the body summary) |

Overall: a faithful, readable translation with no meaning, maths or number errors. The findings are terminology (transform as result versus operation, per this run's decision) and one word choice; the three asked-about terms are good.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: title "Laplace-getransformeerden van afgeleiden en het oplossen van beginwaardeproblemen". |
| 2 | Applied: "Dat garandeert dat de Laplace-getransformeerde bestaat voor $s > k$." |
| 3 | Applied: "dus de functie heeft geen Laplace-getransformeerde". |
| 4 | Applied: "Bij de ondergrens geeft de randterm $-f(0)$". |
| 5 | Applied: "en transformeer je terug met breuksplitsing" (summary in the frontmatter). |

The orchestrator's label "Oplossen naar $Y$" and the new translatedFrom are kept. parity.py: OK. spotcheck.py: one hit, "vergelijking (algebraic equation)", a false positive (the term is "algebraïsche vergelijking", first used there), as the review says. status: draft.
