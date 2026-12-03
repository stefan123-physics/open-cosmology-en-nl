Reviewer: Opus. Pair: content/year-2/18.03/sinusoids-and-linear-models.mdx / content-nl/year-2/18.03/sinusoids-and-linear-models.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the ten Formula labels, the three proofs, the mixing tank, the Plot labels and caption, the RC circuit and decay chain, the k < 0 section, the worked example and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way; numbers in prose use decimal commas ("±0,19 mg/L", "84,5°", "3,09 uur"). Terms follow the term extract, Lessons 1 to 7 and 8.02: "de faseachterstand (phase lag)", "de geleidbaarheid (conductivity)", "het inproduct (dot product)", "de RC-kring", "de capaciteit", "de condensator", "de elektromotorische kracht", "de spanningsvallen", "de beginvoorwaarde", "de demper" (dashpot), "de rechthoekszijden (legs)", "de schuine zijde".

The translator's new choices:
- "Cartesisch werken" for "going Cartesian": natural and used in heading, summary and Samenvatting, as on sinusoidal-input-response. Accepted, but the English bracket is missing on this page (finding 1). "cartesisch" in lower case inside a sentence is correct spelling.
- "de invoer" / "de respons": as on sinusoidal-input-response, accepted.
- "het debiet (flow rate)": the standard Dutch word for a volume flow rate, already used in 18.01 volumes and the High School pages. Accepted.
- "de relatieve uitstroomsnelheid (fractional rate of outflow)": not accepted as it is. "uitstroomsnelheid" is a speed in m/s on the Dutch rocket pages (8.01 rocket-equation, hs-3, "exhaust speed"), and the term extract warns against a bare "snelheid" for a rate; r/V has unit 1/time. Decision 26 handles the same case for H with "tempo" (finding 2).
- "de radioactieve vervalreeks (radioactive chain)": the standard Dutch term. Accepted.
- "$B$ krijgt erbij wat $A$ verliest": plain, correct Dutch for "B gains what A loses". Accepted.
- "de spanningswet van Kirchhoff (Kirchhoff's voltage law)": the 8.02 pages say "de lusregel van Kirchhoff (Kirchhoff's loop rule)" for the same law, but the English here names the voltage law, and "spanningswet" pairs with the main list's "de stroomwet van Kirchhoff". Accepted; worth adding to the term list.

Spot-check script: one hit, the caption's "mg/L" outside the maths. The English caption has the same unit outside `$...$` (units stay outside the maths, AGENTS.md), so no finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Cartesisch werken (the phrase never occurs in the section's prose; first body use is Samenvatting bullet 1) | minor | "Cartesisch werken" is a subject term new in Dutch and gets no English bracket on this page (STIJL §2). | Samenvatting: "Cartesisch werken (going Cartesian) geeft ..." |
| 2 | Summary "met k = r/V de relatieve uitstroomsnelheid"; quiz 2 choice 1; Een mengvat, "de **relatieve uitstroomsnelheid** (fractional rate of outflow)" and "Ze heeft als eenheid een omgekeerde tijd" | minor | "uitstroomsnelheid" reads as a speed (it is the exhaust speed on the rocket pages); k = r/V is a rate with unit 1/time. "een omgekeerde tijd" is also unidiomatic. | "het **relatieve uitstroomtempo** (fractional rate of outflow)"; "Het heeft als eenheid 1/tijd"; summary "met k = r/V het relatieve uitstroomtempo"; quiz "$r/V$, het relatieve uitstroomtempo" |
| 3 | Drie soorten ..., "het model voor temperatuur en concentratie (concentration), of het model voor geleiding en diffusie (conduction–diffusion model)" | minor | The first bracket sits on the ordinary word "concentratie" instead of on the model's name, which is the subject term. | "het model voor temperatuur en concentratie (temperature–concentration model), of het model voor geleiding en diffusie (conduction–diffusion model)" |
| 4 | De identiteit voor sinus en cosinus, "de amplitude (amplitude)" | minor | STIJL §2: no bracket when the Dutch and English words are the same. | "de amplitude en de faseachterstand (phase lag)" |

Overall: a faithful translation with no meaning, physics, maths or number errors, in natural Dutch. The one term that needs changing is "relatieve uitstroomsnelheid", which clashes with the exhaust speed of the rocket pages; the other findings are bracket points.

## Resolution (2026-12-03, by the translator)

1. Applied: Samenvatting "Cartesisch werken (going Cartesian) geeft ...".
2. Applied with the orchestrator's term "het relatieve uitstroomtempo" in the summary, quiz 2 choice 1 and the mixing-tank section (pronoun now "het"). For "een omgekeerde tijd" the suggested "1/tijd" was not used, because it adds a digit the parity check rejects; it reads "Het wordt uitgedrukt per tijdseenheid" instead.
3. Applied: "het model voor temperatuur en concentratie (temperature–concentration model)".
4. Applied: "de amplitude en de faseachterstand (phase lag)".

parity.py: OK. spotcheck.py: one hit (caption "mg/L", a unit outside the maths as in the English; no change). status: draft.
