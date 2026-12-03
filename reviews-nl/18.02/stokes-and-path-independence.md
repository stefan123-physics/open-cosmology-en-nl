Reviewer: Opus. Pair: content/year-1/18.02/stokes-and-path-independence.mdx / content-nl/year-1/18.02/stokes-and-path-independence.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the four Formula labels (the "$\nabla \cdot (\nabla \times \vec F) = 0$" label already handled by the orchestrator), the proof, the sections on loops, orientability and surface independence, the review of the three kinds of integrals, the worked example (problem and three steps), the Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier 18.02 pages: "enkelvoudig samenhangend (simply connected)", "de test voor gradiëntvelden (gradient fields)", "padonafhankelijk (path independent)", "de gemengde partiële afgeleiden (mixed partial derivatives)", "de hoofdstelling van de integraalrekening voor lijnintegralen", "de Möbiusband (Möbius strip)", "niet-oriënteerbaar (non-orientable)", "de eenheidsraakvector", "de tegenspraak", "rotatievrij / divergentievrij", "de randkromme". Pronouns are right: "de gesloten kromme ... ze begrenst", "de donut ... hij", "de Möbiusband / de band ... hij", "de normaal ... hij", "de torus ... Hij", "de flux ... ervan".

The translator's doubts and new terms:
- "een herhaling van het hoofdstuk" for "a review of the unit": accepted. MIT's "unit" is a block of the course, and "hoofdstuk" carries that sense for a Dutch student; "een herhaling van dit deel van de stof" would be a little closer, but the current wording is not wrong.
- "oriënteerbaar", "de normaalvector (normal vector)", "cartesische coördinaten", "de fluxintegralen (flux integrals)", "het fluxelement", "nabla (del)", "de halve slag": good. "Nabla (del)" is right: Dutch says "nabla", and the bracket keeps Auroux's word.
- "de vectorpotentiaal": good, but it needs its bracket (finding 6).

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary: "als elke gesloten lus erin een oppervlak erin begrenst" | minor | "erin ... erin" is clumsy and the second "erin" is easy to misread. | "als elke gesloten lus in het gebied een oppervlak begrenst dat ook in het gebied ligt" |
| 2 | Enkelvoudig samenhangende gebieden, first bullet: "in de ruimte is er plaats om om het gat heen te gaan" | minor | "om om" stumbles, also for read-aloud. | "in de ruimte kun je om het gat heen" |
| 3 | Lussen op oppervlakken: "en ze tellen voor oppervlakken met meer gaten is het begin van de classificatie" | minor | "ze tellen" as a subject (counting them) is hard to parse; it first reads as "they count". | "en het tellen van zulke lussen voor oppervlakken met meer gaten is het begin van de classificatie van oppervlakken" |
| 4 | Drie soorten integralen, item 1: "het onder- en bovenvlak van het lichaam" | minor | "vlak" suggests a flat face, while the English "bottom and top surfaces" are in general curved (e.g. a paraboloid). | "het onderste en het bovenste oppervlak van het lichaam" |
| 5 | Callout: "heeft de eerste een omkering ...; de tweede heeft er ook een" | minor | For a converse of a theorem Dutch says "het omgekeerde", as the page itself does earlier ("Het omgekeerde is de stelling"); "omkering" reads as an inversion. | "geldt voor de eerste ook het omgekeerde (rotatie nul geeft een potentiaal); voor de tweede geldt het omgekeerde ook op geschikte gebieden, zoals de hele ruimte" |
| 6 | Several places: "divergentie" (Waarom het oppervlak er niet toe doet / Stap (c) / Callout), "een tweede rand" (first bullet), "cartesische coördinaten" (item 1), "met primitieven" (Bruggen), "vectorpotentiaal" (Callout) | minor | Subject terms with no English bracket on this page: divergence, boundary, rectangular coordinates, antiderivatives, vector potential. | "de [divergentiestelling (divergence theorem)]" stays; add "de divergentie (divergence) daarvan" at Stap (c) or earlier at the first "divergentie" in the body; "een tweede rand (boundary)"; "in cartesische coördinaten (rectangular coordinates), cilindercoördinaten ..."; "met primitieven (antiderivatives)"; "een "vectorpotentiaal" (vector potential) $\vec A$" |

Overall: a faithful and clear translation with no meaning, maths or number errors; the topology and orientability sections and the review of the three kinds of integrals read well and match the English point for point. The findings are style and brackets only: two awkward constructions in the summary and first section, a hard-to-parse "ze tellen", "onder- en bovenvlak" for possibly curved surfaces, "omkering" for a converse, and five subject terms without their English bracket.

## Resolution (2026-12-03, by the translator)

The orchestrator's label "$\nabla \cdot (\nabla \times \vec F) = 0$" and the updated translatedFrom are kept.

1. Applied: "als elke gesloten lus in het gebied een oppervlak begrenst dat ook in het gebied ligt".
2. Applied: "in de ruimte kun je om het gat heen".
3. Applied: "en het tellen van zulke lussen voor oppervlakken met meer gaten is het begin van de classificatie van oppervlakken".
4. Applied: "het onderste en het bovenste oppervlak van het lichaam".
5. Applied: "geldt voor de eerste ook het omgekeerde (rotatie nul geeft een potentiaal); voor de tweede geldt het omgekeerde ook op geschikte gebieden, zoals de hele ruimte".
6. Applied: "zodra de divergentie (divergence) of de rotatie berekend is" (the first bare "divergentie" in the body, before Stap (c)); "een tweede rand (boundary)"; "in cartesische coördinaten (rectangular coordinates)"; "met primitieven (antiderivatives)"; "een "vectorpotentiaal" (vector potential) $\vec A$".

parity.py: OK. spotcheck.py: no hits. status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.
