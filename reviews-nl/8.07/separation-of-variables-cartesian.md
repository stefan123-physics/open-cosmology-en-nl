Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/separation-of-variables-cartesian.mdx / content-nl/year-4/8.07/separation-of-variables-cartesian.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the ten Formula labels, the three-case list, the worked example (problem and three Step titles), the Plot (curve labels "reeks" and "eerste term", caption with its maths in dollars, matching the English), the classification list, the two separability conditions and the summary. Quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier pages: "het scheiden van variabelen (separation of variables)", "de scheidingsconstanten" (label only), "de eigentrillingen (normal modes)", "de reeksen van Fourier (Fourier series)" after the link, "cartesische coördinaten (Cartesian coordinates)", "de partiële / gewone differentiaalvergelijking", "de doorsnede (cross-section)", "de dubbele sinusreeks van Fourier (double Fourier sine series)", "de orthogonaliteit (orthogonality)", "de kegelsneden (conic sections)", "hyperbolisch / parabolisch / elliptisch", "de Cherenkovstraling", "de normaalafgeleide (normal derivative)", "randvoorwaarden van Dirichlet en van Neumann", "de laplaciaan" and "de bolfuncties" (as 8.05). "dies away" is "wegvalt" as the note asks. Numbers in prose use the decimal comma; numbers inside maths keep the point.

parity.py: OK. plain-maths.mts (English and Dutch): 0 plain-text formulas, 0 TeX errors. No English maths left as plain text in Formula labels, captions or Step/WorkedExample titles.

spotcheck.py hits, judged:
- line 95 "de vergelijking en de tabel ervoor in de aantekeningen zijn ... moeilijk te lezen": plural subject, no pronoun issue: correct.
- line 106 caption "maths as plain text ['V', 'V']": the unit volt in "100 V": false positive.

The translator's open question:
- (3) "decays at the rate π√(1/4 + 1) per cm" as "neemt exponentieel af met de constante ... per cm": accepted for the first Step (it avoids "tempo" and is exact). The next Step drops "exponentieel" (finding 3).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction: "De rest van de handgeschreven aantekeningen ... begint (aantekeningen, pagina's 64–65) aan de nuttigste" | minor | The source bracket splits "begint ... aan"; the English puts it after the method's name. | Putting the source bracket right after the term would stack two brackets, so: "De rest van de handgeschreven aantekeningen van Guth voor dit college, pagina's 64–65, begint aan de nuttigste, het **scheiden van variabelen** (separation of variables), en ..." |
| 2 | Drie mogelijkheden: "dat een oplossing van de vergelijking van Laplace buiten de rand geen maximum of minimum heeft" | minor | "buiten de rand" first reads as "outside the boundary" (the wrong region); the English means "away from the boundary", that is, inside. | "nergens een maximum of minimum heeft, behalve op de rand" |
| 3 | Worked example, Step "De volgende termen": "neemt af met $\pi\sqrt{9/4 + 1}$ per cm" and "neemt veel sneller af, met $\pi\sqrt{1/4 + 9}$ per cm" | minor | Without "exponentieel" or "de constante" this reads as a linear fall of that many volts per cm. | "neemt exponentieel af met de constante $\pi\sqrt{9/4 + 1}$ per cm" and "neemt veel sneller af, met de constante $\pi\sqrt{1/4 + 9}$ per cm" |
| 4 | Worked example, Steps 1 and 2 ("dus bij $x = 1.0$ cm is ze", "ze draagt ongeveer") and quiz 3 explanation ("dus ze neemt af") | minor | Pronoun gender: "de term" is masculine. | "is hij", "hij draagt", "dus hij neemt af" |
| 5 | Het voorbeeld: "Example 3.5 van Griffiths" | minor | A stand-alone English word in prose (only `at=` keeps "Example 3.5"). | "voorbeeld 3.5 van Griffiths" |
| 6 | Twee vragen: "genoemd naar de kegelsneden (conic sections) die dezelfde toets hebben" | minor | "de toets" is a school test; for a mathematical test Dutch uses "het criterium". | "die hetzelfde criterium hebben" |

Overall: a faithful translation that reads well; meaning, order and physics match the English, including the sonic-boom paragraph and the separability conditions. The findings are small: one ambiguous phrase about the boundary, one decay rate that could be misread, one pronoun, one English word and two phrasing points.

## Resolution (2026-12-04, by the translator)

1. Applied: "De rest van de handgeschreven aantekeningen van Guth voor dit college, pagina's 64–65, begint aan de nuttigste, het **scheiden van variabelen** (separation of variables), en ..."
2. Applied: "nergens een maximum of minimum heeft, behalve op de rand."
3. Applied: Step 2 now uses the same wording as Step 1: "neemt exponentieel af met de constante $\pi\sqrt{9/4 + 1}$ per cm" and "neemt veel sneller af, met de constante $\pi\sqrt{1/4 + 9}$ per cm".
4. Applied: "is hij", "hij draagt", "dus hij neemt af" ("de term" takes hij). Also made "de potentiaal" masculine everywhere on the page: "veranderen de weggelaten termen hem" in the Plot caption, and "de tweede zijn normaalafgeleide".
5. Applied: "voorbeeld 3.5 van Griffiths" (`at=` keeps "Example 3.5").
6. Applied: "die hetzelfde criterium hebben".

The labels "$XYZ$" and "$X$" stay in dollars, as the orchestrator set them. parity.py: OK. spotcheck.py: only the hits already judged correct or false. Control characters: 0. translatedFrom matches nl:hash. status: draft.
