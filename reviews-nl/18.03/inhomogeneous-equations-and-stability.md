Reviewer: Opus. Pair: content/year-2/18.03/inhomogeneous-equations-and-stability.mdx / content-nl/year-2/18.03/inhomogeneous-equations-and-stability.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the nine Formula labels (including the translated `\text{als}`, `\text{voor alle}`, `\text{voor elke karakteristieke wortel}`), the two models, the main theorem and its two-step proof, the first-order case, the stability definition and the three cases with the bracketed transcript note, the Plot labels and caption ("2,42"), the worked example and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier pages: "de invoer / de respons" (orchestrator), "de homogene oplossing" (TERMEN), "de particuliere oplossing", "het transiënte deel (transient)", "de stationaire oplossing / toestand", "het systeem van veer, massa en demper", "de demper", "de zelfinductie", "de capaciteit", "de spanningswet van Kirchhoff", "de wisselspanningsbron", "ondergedempt", "reeksen van Fourier", "asymptotisch stabiel".

Points the orchestrator asked about:
- "de stoorterm (forcing term)": Dutch ODE texts call the right-hand side "stoorfunctie" / "storingsterm", so "stoorterm" is recognisable and correct, and it is kept apart from "de aandrijvende term". It loses the visible link with "gedwongen (forced)" later on, but "dwingende term" is not Dutch. Accepted.
- "de aandrijvende term (driving term)": matches "de aandrijffrequentie" and "de aandrijvende kracht/amplitude" of 8.02. Accepted.
- "de uitvoer (output)": the natural partner of "de invoer" and already used in 18.03 Problem Set 2 ("Sinusvormige invoer en uitvoer"). Accepted.
- "de gereduceerde vergelijking (reduced equation)": a literal but understandable rendering, used consistently three times, always next to or after "de bijbehorende homogene vergelijking". Accepted; only its first use lacks an article (finding 1).
- Plot label "stationair": an adjective standing alone for the noun "steady state"; it is short, and next to the caption's "de stationaire toestand" the meaning is clear. Accepted; "stationaire toestand" would read better if it fits the graph's label layout.

Spot-check script: no hits. parity.py: OK.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De inhomogene vergelijking, "ook gereduceerde vergelijking (reduced equation)" | minor | Missing article and verb; reads as a note. | "(ook wel de gereduceerde vergelijking (reduced equation) genoemd)", or "..., ook wel de gereduceerde vergelijking (reduced equation), met nul in het rechterlid, ..." |
| 2 | Twee modellen, RLC, "heen en weer slingerend als hij ondergedempt (underdamped) is" | error | "hij" refers to "de condensator"; it is the circuit that is underdamped, not the capacitor. | "heen en weer slingerend als de kring ondergedempt (underdamped) is" |
| 3 | Twee modellen, RLC, "Een zelfinductie (inductance) $L$ (een spoel, coil)" | minor | English word squeezed into a Dutch aside. | "Een zelfinductie (inductance) $L$ (een spoel (coil))" or "... $L$, in de vorm van een spoel (coil), ..." |
| 4 | Twee modellen, "Differentiëren haalt $q$ weg" | minor | Loose; the maths verb is "elimineren". | "Differentiëren elimineert $q$ (pagina 5):" |
| 5 | De structuur van de oplossingen, "elke oplossing is goed" | minor | Can be read as "every solution of the equation is fine"; the English means any single solution of $Ly = f$ will do. | "elke oplossing van $Ly = f$ volstaat" |
| 6 | De structuur van de oplossingen, proof step 2, "voor zekere bepaalde constanten" | minor | "zekere bepaalde" is a doubled calque of "some particular". | "voor zekere constanten" |
| 7 | De structuur van de oplossingen, "operatormethoden voor standaardinvoeren" | minor | "invoer" has no usual plural. | "operatormethoden voor gangbare invoerfuncties" |
| 8 | Stabiliteit, "In één adem" | minor | Calque of "In one breath"; in Dutch "in één adem" means saying things in the same breath, not "summed up". | "Samengevat in één regel" |
| 9 | Plot caption, "Ze schiet door tot ongeveer 2,42" | minor | "Ze" points back to "de homogene oplossing" or "de vergelijking"; it is the solution $y$ that overshoots. | "De oplossing schiet door tot ongeveer 2,42 bij $t = \pi/2$" |

Overall: a faithful, natural translation with sound terms; the five term choices the orchestrator asked about are all acceptable. One wording error (finding 2: "hij" makes the capacitor underdamped) must be fixed; the rest are small style points.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "..., ook wel de gereduceerde vergelijking (reduced equation), met nul in het rechterlid, ...". |
| 2 | Applied: "heen en weer slingerend als de kring ondergedempt (underdamped) is". |
| 3 | Applied (second suggestion): "Een zelfinductie (inductance) $L$, in de vorm van een spoel (coil), een weerstand ...". |
| 4 | Applied: "Differentiëren elimineert $q$ (pagina 5):". |
| 5 | Applied in another wording: "elk van die oplossingen volstaat". The suggested "elke oplossing van $Ly = f$ volstaat" adds an inline formula that the English sentence does not have, and parity.py fails on it; "die oplossingen" points back to the solutions of $Ly = f$ just named. |
| 6 | Applied: "voor zekere constanten". |
| 7 | Applied: "operatormethoden voor gangbare invoerfuncties". |
| 8 | Applied: "Samengevat in één regel (pagina's 15–16):". |
| 9 | Applied: "De oplossing schiet door tot ongeveer 2,42 bij $t = \pi/2$". |

Plot label kept as "stationair": "stationaire toestand" is about twice as long. The orchestrator's `\ne` fix and translatedFrom "0ac94a545049" are kept.

parity.py: OK. spotcheck.py: no hits. status: draft.
