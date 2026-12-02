Reviewer: Opus. Pair: content/year-1/8.02/lc-and-rlc-circuits.mdx / content-nl/year-1/8.02/lc-and-rlc-circuits.mdx.

What I checked: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section, the six Formula labels, the Plot labels and caption, the worked example with its three steps, and the summary, side by side with the English. Every sentence has its counterpart; quiz choices keep their order and their truth ("nergens: ze is nul" for "zero" only completes the Dutch question "zit de energie…"). The physics wording is right: "in de richting van de stroom is haar emk $-L\,dI/dt - IR_L$", "uit de spanning over de spoel vlak voordat de schakelaar wordt omgezet, wanneer de stroom constant is", "de stroom die van de positieve plaat wegloopt", "De lading en de stroom lopen een kwart trillingstijd uit de pas", "zet energie om in warmte met een vermogen $I^2R$", "De demping verlaagt ook de frequentie een beetje", "trilt hij helemaal niet", "de tijd waarin de amplitude een factor $e$ kleiner wordt", "een half procent lager". Terms follow the extract and earlier pages: "de harmonische trilling (simple harmonic motion)", "de trillingstijd (period)" (STIJL §5a), "de kinetische energie (kinetic energy)" (orchestrator decision), "de veerconstante", "de hoekfrequentie", "de omhullende (envelope)", "de gedempte oscillator", "kritisch gedempt", "overgedempt", "de dempingsconstante" (as hs-5), "plaats" for position (Account B list), "wisselspanningsbron". Numbers in prose are Dutch ("1,6 trillingen"); maths and attributes untouched; no em dashes, no abbreviations.

Translator's doubt, "Experiment 10" with a capital: the reviewed 8.02 pages are split, "Experiment 3" (capacitors-and-dielectrics), "Experiment 4" (rc-circuits) and "Experiment 5" (magnetic-fields) against "experiment 6" (biot-savart-law) and "experiment 9" (transformers-and-magnetic-materials). The capital should win: it is the majority, and "Experiment 10" is the name of a numbered MIT lab assignment (it is in the session title), like "Opgavenset 2" in STIJL §5, not a running count like "college 8" or "sessie 25". So keep "Experiment 10" here and change biot-savart-law and transformers-and-magnetic-materials to "Experiment 6" and "Experiment 9".

spotcheck.py: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Frontmatter summary, "Een echte spoel heeft naast zelfinductie ook wat weerstand, en Experiment 10 meet die." | minor | "die" points only to the resistance; the body says the experiment measures both $L$ and $R_L$ (the English "which" is ambiguous, the Dutch narrows it). | "... ook wat weerstand, en Experiment 10 meet ze allebei." |
| 2 | Frontmatter summary "terwijl het totaal vast ligt"; A mass on a spring, "terwijl het totaal $\frac12 kx_0^2$ vast ligt" | minor | Separable verb in a subordinate clause is written as one word. | "terwijl het totaal vastligt" (both places) |
| 3 | A mass on a spring, "Haar energie gaat heen en weer tussen de kinetische energie van de massa en de potentiële energie van de veer" | minor | "Haar" points to the mass alone, but the energy is that of mass and spring together (it includes the spring's potential energy). | "De energie gaat heen en weer ..." |
| 4 | Damping, "Bij kleine $R$ (ondergedempt, underdamping)" | minor | The bracket mixes a Dutch adjective with an English noun. | "Bij kleine $R$ (onderkritische demping, underdamping)" or "(de kring is dan ondergedempt: underdamped)" |
| 5 | Worked example, Problem (c), "bepaal de dempingsconstante" | minor | Subject term without its English term at first use (the bracket goes on "de hoekfrequentie" in the same sentence). | "bepaal de dempingsconstante (damping rate), de nieuwe hoekfrequentie (angular frequency) ..." |

Overall: an accurate and natural translation with no meaning, physics or number errors. The findings are a narrowed "die" in the summary, the spelling of "vastligt" and three small term and wording points.

## Resolution (2026-12-02, by the translator)

All 5 findings applied:
1. The summary now reads "... ook wat weerstand, en Experiment 10 meet ze allebei."
2. "vast ligt" is now "vastligt" in both places.
3. "Haar energie" is now "De energie".
4. Now reads "Bij kleine $R$ (onderkritische demping, underdamping)".
5. Now reads "bepaal de dempingsconstante (damping rate), de nieuwe hoekfrequentie (angular frequency) ...".

"Experiment 10" keeps its capital (orchestrator decision). For the same reason "experiment 6" in biot-savart-law.mdx, "experiment 9" in transformers-and-magnetic-materials.mdx and "experiment 2" in conductors-and-capacitors.mdx now have capitals too. parity.py: OK for all of these pages. spotcheck.py: no hits.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
