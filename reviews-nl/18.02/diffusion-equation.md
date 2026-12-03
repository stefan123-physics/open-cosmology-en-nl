Reviewer: Opus. Pair: content/year-1/18.02/diffusion-equation.mdx / content-nl/year-1/18.02/diffusion-equation.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the six Formula labels (the free-standing `\text{}` words of "Natuurkundige betekenis" are translated: "netto hoeveelheid die $D$ per tijdseenheid verlaat"), the del notation, the physical meaning, the proof (components, vertically simple region, the three flux parts, other regions), the diffusion equation with its two inputs, the worked example (problem and two steps), the cosmology Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier 18.02 pages: "de bronsterkte (source rate)", "onsamendrukbaar (incompressible)", "bronnen (sources)" and "putten (sinks)", "verticaal eenvoudig gebied (vertically simple region)", "de drievoudige integraal (triple integral)", "de stelling van Green (Green's theorem)", "de diffusievergelijking (diffusion equation)", "de laplaciaan (Laplacian)", "de rand (boundary)", "de veranderingssnelheid (rate of change)", "de stromingsvergelijkingen" (fluid equations). Pronouns are right for "de stelling ... haar bewijs", "de vergelijking ... Ze is ook", "het patroon houdt zijn vorm", "de continuïteitsvergelijking ... drukt ze ... uit".

The translator's doubts and new terms:
- Doubt (1), 'uitgesproken als "nabla" (del)' for 'read "del"': accepted. Dutch readers call ∇ "nabla", and the bracket gives the English name as STIJL §2 asks for a term; the meaning (∇ is a notation with a spoken name) is kept. The link on line-integrals-in-space, "de nabla-operator (del operator)", matches it.
- Doubt (4), "twee ingrediënten" for "two inputs": accepted; natural and clear. "de totale hoeveelheid bronnen (sources), min putten (sinks), binnen $D$" for "the total amount of sources (minus sinks) inside $D$": accepted; the commas keep the aside and the brackets are the English terms.
- New terms: "de nabla-operator" (hyphen right, vowel clash) and "de nablanotatie" good; "de warmtevergelijking (heat equation)" right; "de behoudswet (conservation law)" right; "de structuurvorming (structure formation)" right; "differentiaaloperatoren (differentiation operators)" good.

Spot-check script: one hit, a false alarm: "after 'de functie': … Ze komen overeen": "Ze" refers to the two sides $k\nabla^2 u$ and $u_t$, a plural.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De diffusievergelijking: "**Diffusie** (diffusion) is de manier waarop een stof zich verspreidt in een stilstaande vloeistof: rook in lucht, ..." | error | Air is not a "vloeistof" (a liquid); the English "fluid" covers gases and liquids, and the first example is smoke in air, so the Dutch sentence is wrong. 8.01 pages translate fluid in this general sense as "het fluïdum (fluid)". | "**Diffusie** (diffusion) is de manier waarop een stof zich verspreidt in een stilstaand fluïdum (fluid), een gas of een vloeistof: rook in lucht, inkt die in water is gedruppeld" |
| 2 | Quiz 2, choices: "ze stroomt van hoge naar lage concentratie ...", "de zwaartekracht trekt haar omlaag", "ze stroomt naar een hogere concentratie" | minor | "de rook" is masculine (Van Dale: de (m)), so "hij/hem", not "ze/haar". | "hij stroomt van hoge naar lage concentratie, sneller waar de concentratie sneller verandert", "de zwaartekracht trekt hem omlaag", "hij stroomt naar een hogere concentratie" |
| 3 | Wat de stelling natuurkundig zegt: "Denk aan een **onsamendrukbare** (incompressible) vloeistof (fluid), zoals water, waarin ... (gassen zijn samendrukbaar), die stroomt met snelheid (velocity) $\vec F$." | minor | The relative clause "die stroomt" stands far from "vloeistof", after another relative clause and a bracket; the sentence is hard to follow. | "Denk aan een **onsamendrukbare** (incompressible) vloeistof (fluid) zoals water, waarin een gegeven massa altijd hetzelfde volume inneemt (gassen zijn samendrukbaar). Ze stroomt met snelheid (velocity) $\vec F$." |
| 4 | Bewijs: "de fluxen door de sneden vallen tegen elkaar weg" | minor | "de sneden" for the cuts through a solid is unusual; the cuts are surfaces. | "de fluxen door de snijvlakken vallen tegen elkaar weg" |
| 5 | Callout: "In beschrijvingen van materie als vloeistof, zoals in de theorie van de structuurvorming" | minor | In structure formation matter is described as a fluid (gas, dark matter), not as a liquid; same issue as #1, milder. | "In beschrijvingen van materie als fluïdum, zoals in de theorie van de [structuurvorming](...) (structure formation), ..." |

Note on the English page (not a finding on the Dutch): no maths written as plain text in titles, labels or captions.

Overall: a careful, readable translation; the proof and the derivation of the diffusion equation say exactly what the English says, and the terms match the term extract. One error: "een stilstaande vloeistof: rook in lucht" makes air a liquid; "fluïdum" (as in 8.01) fixes it, and the Callout should follow. The other findings are a pronoun for "de rook" in the quiz and three style points.

## Resolution (2026-12-03, by the translator)

1. Error, applied with the orchestrator's decision: "in een stilstaand fluïdum (fluid): rook in lucht, inkt die in water is gedruppeld". I left out the reviewer's added "een gas of een vloeistof", which the English does not say (STIJL §1); the examples make it clear.
2. Applied: quiz 2 choices "hij stroomt ...", "de zwaartekracht trekt hem omlaag", "hij stroomt naar een hogere concentratie" (de rook: hij/hem, orchestrator).
3. Applied: "Denk aan een **onsamendrukbare** (incompressible) vloeistof (fluid) zoals water, waarin een gegeven massa altijd hetzelfde volume inneemt (gassen zijn samendrukbaar). Ze stroomt met snelheid (velocity) $\vec F$." ("vloeistof" stays here: an incompressible liquid such as water, per the orchestrator's rule.)
4. Applied: "de fluxen door de snijvlakken vallen tegen elkaar weg".
5. Applied: "In beschrijvingen van materie als fluïdum, zoals in de theorie van de structuurvorming ...".

parity.py: OK. spotcheck.py: one false alarm ("Ze komen overeen": plural, as the review says). status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.
