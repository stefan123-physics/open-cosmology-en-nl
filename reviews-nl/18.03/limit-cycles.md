Reviewer: Opus. Pair: content/year-2/18.03/limit-cycles.mdx / content-nl/year-2/18.03/limit-cycles.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the five Formula labels (free-standing `\text{}` words translated: "overal in", "geen gesloten banen in", "heeft geen kritieke punten", "heeft geen gesloten banen"), the Plot labels and caption, the worked example and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way. parity.py: OK; spotcheck.py: no hits. Pronouns are right ("de baan ... ze", "de limietcyclus ... haar", "de flux ... hij", "de vraag ... haar", "het stelsel ... zijn").

Points the orchestrator asked about:
- "het criterium van het kritieke punt": good; the "van" form with "kritiek punt" fits decision 19 and this run's decision (equilibrium of an autonomous system).
- "de contrapositie": a correct Dutch logic term. "Je gebruikt het in de contrapositie" is understandable; "in de vorm van de contrapositie" reads a little smoother (optional, not listed).
- "de stelling van Green in normaalvorm": matches 18.02 ("de normaalvorm van de stelling van Green").

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Niet-bestaan: Bendixson, "Bereken de **flux** van $\vec F$ over $C$" and label "Flux over een baan"; quiz 2 explanation "Over een gesloten baan zou de flux nul zijn"; flashcard "de flux over een baan" | minor | 18.02 always writes "flux door" a curve ("Flux door een kromme"); "over" here is inconsistent and can be read as "about". | "de **flux** van $\vec F$ door $C$", label "Flux door een baan", "De flux door een gesloten baan zou nul zijn", "de flux door een baan is nul" |
| 2 | Niet-bestaan: Bendixson and the next section | minor | The two named criteria never get their English bracket, while "de stelling van Poincaré en Bendixson (Poincaré–Bendixson theorem)" does. | "gaf het eerste van twee criteria, het criterium van Bendixson (Bendixson's criterion; pagina 7):" and "Een tweede criterium, het criterium van het kritieke punt (critical point criterion; pagina 12):" |
| 3 | Gesloten banen, "waarvan er geen een boven de rest uitsteekt" | minor | "geen een" is colloquial. | "waarvan er geen enkele boven de rest uitsteekt" |
| 4 | Gesloten banen, "een gesloten kromme die steeds opnieuw rondgelopen wordt" | minor | "rondlopen" with a curve as object is odd; a curve is "doorlopen". | "een gesloten kromme die steeds opnieuw doorlopen wordt" |
| 5 | Niet-bestaan: kritiek punt, "sluit Bendixson alleen gesloten banen uit die die lijn vermijden" | minor | "die die" stumbles. | "sluit Bendixson alleen gesloten banen uit die de lijn $x = y$ niet raken" |
| 6 | Een open probleem, "die voor de MIT-faculteit geworven werd" | minor | "the MIT department" is the mathematics department; a Dutch "faculteit" is a larger unit. | "die voor de wiskundeafdeling van MIT geworven werd" |

Overall: a faithful, readable translation with no meaning, maths or number errors; the proof by contradiction and the two criteria read clearly. The findings are a preposition inconsistent with 18.02, two missing brackets and four style points.

Note on the English page: no maths written as plain text in titles, labels or captions.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied (orchestrator decision "flux door" a curve): "de **flux** van $\vec F$ door $C$", label "Flux door een baan", quiz 2 "De flux door een gesloten baan zou nul zijn", flashcard "de flux door een baan is nul". |
| 2 | Applied: "het criterium van Bendixson (Bendixson's criterion; pagina 7)" and "het criterium van het kritieke punt (critical point criterion; pagina 12)". |
| 3 | Applied: "waarvan er geen enkele boven de rest uitsteekt". |
| 4 | Applied: "die steeds opnieuw doorlopen wordt". |
| 5 | Applied in part: "gesloten banen uit die deze lijn vermijden". I did not add "$x = y$": that would put maths in the Dutch that the English sentence does not have ("that line"), and the parity check counts the maths. "deze" removes the "die die". |
| 6 | Applied: "die voor de wiskundeafdeling van MIT geworven werd". |

parity.py: OK. spotcheck.py: no hits. status: draft.
