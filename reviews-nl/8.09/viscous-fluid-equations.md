Reviewer: Opus. Pair: content/year-4/8.09/viscous-fluid-equations.mdx / content-nl/year-4/8.09/viscous-fluid-equations.mdx.

What I checked: title, summary, quiz (choices in English order, still right or wrong in the same way), flashcards, leadsTo, every paragraph of the body, Formula labels, the plot's labels and caption, the worked example and the cosmology callout, side by side with the English. The physics wording is right: "de *symmetrische* combinaties van gradiënten zijn nul, de antisymmetrische (de vorticiteit) niet", "elk is een vermomde divergentie van $\vec v$", "zowel de normale als de tangentiële component", "$\hat n$ de normaal die uit het oppervlak wijst (het fluïdum in)", "het water sleept de bodem mee", "in de helft van de integrand de indices $i$ en $j$ waarover wordt gesommeerd, verwisselt", "at the rate" as "per tijdseenheid" (never "tempo"). Numbers in prose in Dutch notation ("vijftien keer"); maths keeps the point (0.1 Pa, $1.8 \times 10^{-5}$). `\text{wall}` is a subscript label and stays. No em dashes, no control characters. parity.py: OK.

Terms: de viskeuze spanningstensor, de afschuifviscositeit (orchestrator decision), de volumeviscositeit, de kinematische viscositeit, de vergelijking van Navier en Stokes, de no-slipvoorwaarde, de impulsstroom, spoorloos / het spoor, de weerstandskracht, het zog (wakes), de Silkdemping, de toevalsbeweging (random walk), "de vloeistof van fotonen en baryonen" (orchestrator decision), het linkerlid / het rechterlid, het getal van Reynolds: as in TERMEN. Brackets checked from the top (summary included); "[ideale vloeistof](…) (ideal fluid)" has the bracket outside the link text, which is allowed. Pronouns: de spanningstensor ... hij/zijn, de afschuifstroming ... haar/ze, de vergelijking ... haar, lucht ... haar, de energie ... ze: all right.

spotcheck.py:
- "bracket 'is (onze opmerking)'" and "bracket 'viscositeit (onze opmerking)'": these are the translated "(our remark)" asides, not term brackets. No finding.
- line 3 "after 'de grafiek': ... zijn van onszelf": plural verb. No finding.
- line 71 "after 'de snelheid': ... moet gelijk zijn aan die van het oppervlak": "die" refers to "de component" and is right. No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary "een starre rotatie (rigid rotation)", body "Een starre rotatie om $x$", quiz 1 choices "Omdat rotatie geen kinetische energie heeft", "voor een rotatie", next to "de rotatie (curl)" and quiz 4 "de rotatie van de ... vergelijking" | minor | The page uses "rotatie" both for the motion and for curl; the 8.09 6.1/6.2 rule keeps "de rotatie" for curl and "de draaiing" for the motion (see the term question). | "een starre draaiing (rigid rotation)", "Een starre draaiing om $x$", "Omdat een draaiing geen kinetische energie heeft", "voor een draaiing" (or keep "starre rotatie" if the owner prefers; then note it in TERMEN) |
| 2 | Randvoorwaarden: "(Een ideale vloeistof hoefde alleen de normale component gelijk te hebben.)" (also quiz 3 explanation) | minor | "gelijk hebben" is the idiom "to be right"; the sentence reads oddly. | "(Bij een ideale vloeistof hoefde alleen de normale component overeen te komen met die van het oppervlak.)"; quiz 3: "... alleen de normale component overeen te komen met die van de wand." |
| 3 | Callout: "voeren fotonen een toevalsbeweging (random walk) uit de kleinste warme en koude gebieden en mengen die" | minor | The particle of "uitvoeren" doubles as the preposition "uit de gebieden": the sentence cannot be parsed cleanly. | "ontsnappen fotonen met een toevalsbeweging (random walk) uit de kleinste warme en koude gebieden en mengen ze die" |
| 4 | Heading "Dissipatie van energie en entropie" | minor | Reads as "dissipation of energy and of entropy". | "Energiedissipatie en entropie" |
| 5 | De vergelijking van Navier en Stokes, last paragraph: "zou hij snelheidsverschillen laten uitvloeien en vereffenen" | minor | "uitvloeien" (flow out) is not "spread out". | "zou hij snelheidsverschillen laten uitsmeren en vereffenen" |
| 6 | De viskeuze spanningstensor: "De laatste keuze is boekhouding (pagina 128)" | minor | Bare "is boekhouding" is a calque. | "De laatste keuze is een kwestie van boekhouding (pagina 128)" |

A faithful translation: every sentence is there, the index manipulations and the boundary-condition physics are stated exactly, and the terms follow the earlier fluid pages. The findings are the double use of "rotatie" and a few points of idiom.

## Resolution (2026-12-05, by the translator)

1. Applied, following the orchestrator's decision: the motion is now "de starre draaiing" (summary "een starre draaiing (rigid rotation)", quiz 1 question "dat star draait", choices "Omdat een draaiing geen kinetische energie heeft" and "voor een draaiing", explanation "Bij een starre draaiing", flashcard 1, body "Een starre draaiing om $x$", summary bullet 1). "de rotatie" is kept only for curl (summary, quiz 4, body "de **rotatie** van (6.113)", summary bullet 3).
2. Applied in the body ("overeen te komen met die van het oppervlak") and in the quiz 3 explanation ("overeen te komen met die van de wand").
3. Applied: "ontsnappen fotonen met een toevalsbeweging (random walk) uit de kleinste warme en koude gebieden en mengen ze die".
4. Applied: heading "Energiedissipatie en entropie".
5. Applied: "laten uitsmeren en vereffenen".
6. Applied: "De laatste keuze is een kwestie van boekhouding (pagina 128)".

parity.py: OK. No control characters, no em dashes. translatedFrom equals nl:hash. status: draft.
