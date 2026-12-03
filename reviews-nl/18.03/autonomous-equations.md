Reviewer: Opus. Pair: content/year-2/18.03/autonomous-equations.mdx / content-nl/year-2/18.03/autonomous-equations.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the four Formula labels, the method, the bank account, the logistic equation, the Plot labels and caption (maths untouched), stability, harvesting with the bracketed note on $h_m$, the worked example (numbers in "ton", "per jaar") and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier pages: "autonoom (autonomous)", "het kritieke punt (critical point)" (decision 19; correctly not "stationair punt", since the quiz contrasts it with $f' = 0$), "stabiel / instabiel / semistabiel (stable / unstable / semi-stable)", "de integraalkromme (integral curve)", "het lijnelement (line element)", "de helling (slope)", "de isocline" (as on direction-fields), "de logistische vergelijking (logistic equation)", "de breuksplitsing (partial fractions)", "de onafhankelijke variabele (independent variable)". Pronouns are right ("de vergelijking ... haar", "het punt ... het naderen", "de populatie ... haar kritieke punten", "de parabool ... haar maximum", "de berekening ... laat haar liggen").

The translator's uncertain choices:
- "verschoven kopieën (translates)": clear and correct for a curve slid along the $t$-axis; Dutch has no everyday noun for "translate" (the formal "translaties van elkaar" is less readable for a student). Accepted.
- "de verduisteraar": a correct Dutch noun (someone who embezzles); with "een bankrekening waarvan geld wordt verduisterd" and the label "Bankrekening met verduistering" it is consistent. Accepted.
- "de maximale oogst per tijdseenheid (maximum harvesting rate)": correct, and "per tijdseenheid" keeps rate and amount apart (STIJL §5a); "oogst" alone would be an amount. Slightly heavy but clear, and it matches "met een constante hoeveelheid $h$ per tijdseenheid" in the body. Accepted.
- "continu bijgeschreven rente tegen rentevoet $r$": correct Dutch, but 18.01 definite-integrals already says "continu samengestelde rente (interest compounded continuously)" for the same idea; see finding 1.

Spot-check script: three hits, all false positives. "ton (stabiel)" and "instabiel (pijlen naar buiten)" are Dutch notes in brackets, not English term brackets; "beide kanten van de vergelijking dan nul zijn" uses no pronoun for "de vergelijking".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Kritieke punten, "Met continu bijgeschreven rente (continuous interest) tegen rentevoet $r$" | minor | 18.01 (definite-integrals) uses "continu samengestelde rente" for continuously compounded interest; use the same term across the courses. | "Met continu samengestelde rente (continuous interest) tegen rentevoet $r$ geldt ..." |
| 2 | Autonome vergelijkingen, "met lijnelementen (line elements) met helling (slope) $f(y_0)$" | minor | Two "met"s in a row. | "met lijnelementen (line elements) die helling (slope) $f(y_0)$ hebben" |
| 3 | De logistische vergelijking, "een parabool (parabola) met de opening naar beneden door deze punten" | minor | Word order makes "door deze punten" seem to hang on "de opening". | "een parabool (parabola) door deze punten, met de opening naar beneden," |
| 4 | De logistische vergelijking, "negatieve oplossingen, zonder fysische betekenis, dalen weg van 0" | minor | "dalen weg van 0" calques "fall away from 0". | "negatieve oplossingen, zonder fysische betekenis, dalen steeds verder van 0 weg" |
| 5 | Plot xLabel "t (eenheden van 1/a)" | minor | Dutch needs "in" before the unit. | "t (in eenheden van 1/a)" |
| 6 | Quiz 3 question, "(vanaf een begin dat groot genoeg is)" | minor | Calque of "from a large enough start". | "(bij een beginwaarde die groot genoeg is)" |
| 7 | Stabiliteit, "wijzen de pijlen aan beide kanten dezelfde kant op" | minor | "kant" twice with two meanings. | "wijzen de pijlen aan beide kanten dezelfde richting op" |
| 8 | Samenvatting, "semistabiel (één van elk)"; "Met oogsten $h$ vraagt overleven $h \le a^2/4b$." | minor | "één van elk" calques "one of each"; "vraagt overleven" calques "survival needs". | "semistabiel (van elk één)"; "Met oogsten $h$ is voor overleven $h \le a^2/4b$ nodig." |
| 9 | Summary, "en semistabiel als beide gebeuren aan verschillende kanten" | minor | Word order (the verb cluster belongs at the end of the subordinate clause). | "en semistabiel als beide aan verschillende kanten gebeuren" |

Overall: a faithful, clear translation with no meaning, maths or number errors; the critical-point and stability terms match the term list, and "verduisteraar", "verschoven kopieën" and "maximale oogst per tijdseenheid" are good choices. The findings are small: one term to align with 18.01 ("continu samengestelde rente") and a few calques and word-order points.

## Resolution (2026-12-03, by the translator)

1. Applied (orchestrator: binding, as 18.01): "Met continu samengestelde rente (continuous interest) tegen rentevoet $r$ geldt ...".
2. Applied: "met lijnelementen (line elements) die helling (slope) $f(y_0)$ hebben".
3. Applied: "een parabool (parabola) door deze punten, met de opening naar beneden,".
4. Applied: "dalen steeds verder van 0 weg".
5. Applied: xLabel "t (in eenheden van 1/a)".
6. Applied: "(bij een beginwaarde die groot genoeg is)".
7. Applied: "wijzen de pijlen aan beide kanten dezelfde richting op".
8. Applied: "semistabiel (van elk één)"; "Met oogsten $h$ is voor overleven $h \le a^2/4b$ nodig."
9. Applied: "en semistabiel als beide aan verschillende kanten gebeuren".

parity.py: OK. spotcheck.py: the same three false positives as in the review ("ton (stabiel)", "instabiel (pijlen naar buiten)", "de vergelijking" with no pronoun); nothing to change. status: draft.
