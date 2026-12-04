Reviewer: Opus. Pair: content/year-4/8.09/calculus-of-variations-review.mdx / content-nl/year-4/8.09/calculus-of-variations-review.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, both leadsTo lines), every heading, the eleven Formula labels, the intro, the derivation, the great-circle section, the worked example (problem and three steps), the Plot (axis labels, curve labels, point label, caption), the phase-space section, the d'Alembert/Hamilton comparison and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way; numbers in prose and labels use the decimal comma ("1,09", "67,8° NB"), numbers inside maths keep the point. Terms follow the term extract and the reviewed Dutch 8.09 pages and the 8.033 page "Geodeten en de variatierekening": "de variatierekening (calculus of variations)", "de functionaal (functional)", "stationair (stationary)", "de vergelijking van Euler en Lagrange", "het principe van Hamilton", "het principe van d'Alembert", "de randterm (boundary term)", "partiële integratie (integration by parts)", "tot op de eerste orde (first order)", "holonome dwangvoorwaarden (holonomic constraints)", "de faseruimte (phase space)", "de grootcirkel", "de breedtecirkel", "het inproduct (dot product)", "het boloppervlak (sphere)", "elke uitdrukking tussen haakjes" for "every bracket" (no "de haak"). Term brackets sit at the first use from the top (the summary carries them, as on the other 8.09 pages).

The translator's doubts and the label they changed:
- Formula label "Booglengte met $\theta$ als parameter": accepted. The English label already has `$\theta$` in maths (no English change was needed), and the Dutch matches it; parity is OK.
- "de poolhoek" for colatitude: accepted. The colatitude here is exactly the polar angle θ of spherical coordinates, and "de poolhoek" is the term the 18.02 pages use (term extract: polar angle = de poolhoek). "de poolafstand" is mainly an astronomy term (distance from the celestial pole, for declination) and would be a new term; keep "de poolhoek (colatitude)".
- "° NB" for "° N": accepted. "60° NB" (noorderbreedte) is the standard Dutch notation, as in any atlas, and mirrors the English abbreviation "° N"; writing "noorderbreedte" in full in labels and the plot would be heavy. Only the preposition varies (finding #6).
- "[geodeten en de variatierekening](…) (geodesics)": accepted. It follows the house rule (no bracket inside link text, put it right after the link), and "variatierekening" already has its bracket earlier in the same paragraph, so "(geodesics)" can only gloss "geodeten".
- "De variatie (variation) in de eerste orde" as a Formula label: accepted. The house rules allow the first-use bracket in a Formula label, and this label is the first use of the noun "variatie" (earlier only "variatierekening" and the verb "variëren").
- "vergeleken met de kortste route (langs de grootcirkel)" in quiz 2: accepted. With choices of the form "1,09 keer zo lang" it asks exactly what "as a fraction of" asks; the bracket is the English "(great-circle)" aside, not a term bracket.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | leadsTo line 1, "… het uitgangspunt voor canonieke transformaties"; "De vergelijkingen van Hamilton uit een variatieprincipe", "De aantekeningen houden vol …" | minor | "canonieke" is spelt with a c; the site writes "kanonieke" on every Dutch page (59 pages, including lagrangian-mechanics-review and hamiltonian-mechanics-review). | "kanonieke transformaties en hun genererende functies"; "benut voor kanonieke transformaties (canonical transformations)." |
| 2 | "Een integraal stationair maken", "Als de $\delta y_i$ onafhankelijk zijn, bijvoorbeeld zodra …, en willekeurig, dan is dit …" | minor | The English bracketed aside became a comma aside, which leaves "en willekeurig" stranded far from "onafhankelijk"; the sentence is hard to follow. Split it (a term bracket may not go inside a bracketed aside). | "Onafhankelijk zijn de $\delta y_i$ bijvoorbeeld zodra holonome dwangvoorwaarden (holonomic constraints) zijn gebruikt om de afhankelijke coördinaten te verwijderen. Als ze onafhankelijk en willekeurig zijn, is dit alleen nul als elke uitdrukking tussen haakjes nul is:" |
| 3 | "Grootcirkels", "… ($dr = 0$, met de bolcoördinaten $\theta$ en $\phi$)" | minor | The English says "spherical angles θ and φ"; "de bolcoördinaten" are (r, θ, φ), three coordinates, and r is not meant here. | "($dr = 0$, met de hoeken $\theta$ en $\phi$ van de bolcoördinaten)" |
| 4 | "Grootcirkels", "(… de vergelijking van een vlak door het middelpunt van de bol, dat de bol in een grootcirkel snijdt.)" | minor | A plane through the centre cuts the ball in a disc; it cuts the sphere (the surface, "het boloppervlak" in the term extract and earlier on this page) in a great circle. | "… door het middelpunt van de bol, dat het boloppervlak in een grootcirkel snijdt.)" |
| 5 | Worked example, Step "De grootcirkel", "Vul de twee steden, bij … , in in $\sin(\phi - \alpha) = \beta\cot\theta$: …" | minor | "in in" with a long separable-verb split reads clumsily. | "Leg de twee steden bij $\phi = 0$ en $\phi = 90^\circ$, allebei bij $\theta = 30^\circ$. Invullen in $\sin(\phi - \alpha) = \beta\cot\theta$ geeft $-\sin\alpha = \beta\sqrt3$ en $\cos\alpha = \beta\sqrt3$." |
| 6 | Plot caption, "De grootcirkelroute tussen twee plaatsen bij 60° NB, …" | minor | The rest of the page says "op 60° NB" (title of the worked example, quiz 2 "op de breedtegraad"); "bij" for a latitude is less idiomatic. | "De grootcirkelroute tussen twee plaatsen op 60° NB, …" |
| 7 | Quiz 4 explanation, "… dat de uitdrukking tussen haakjes van Euler en Lagrange (met het omgekeerde teken, …) over het hele pad integreert" | minor | "de uitdrukking tussen haakjes van Euler en Lagrange" reads as if Euler and Lagrange owned a bracket; the English means the bracket of the Euler–Lagrange equation. | "… dat de uitdrukking tussen haakjes uit de vergelijking van Euler en Lagrange (met het omgekeerde teken, en zonder $R_j$) over het hele pad integreert" |

Overall: a faithful, accurate translation with the physics and maths right and the numbers in Dutch notation. There are no errors; the minor findings are the "kanonieke" spelling (twice), one clumsy sentence in the derivation, two small precision points about the sphere, and some smoothing. The translator's five doubts are all accepted.

parity.py: OK. spotcheck.py: no hits. Control-character grep: nothing. status: draft.

Note on the English page: no maths written as plain text in its titles, labels or captions (the Formula label already has `$\theta$`; "60° N" in titles and labels is a latitude, not maths).

## Resolution (2026-12-04, by the translator)

| # | What was done |
|---|---|
| 1 | Applied in both places: leadsTo "kanonieke transformaties en hun genererende functies"; body "benut voor kanonieke transformaties (canonical transformations)". |
| 2 | Applied: "Onafhankelijk zijn de $\delta y_i$ bijvoorbeeld zodra holonome dwangvoorwaarden (holonomic constraints) zijn gebruikt om de afhankelijke coördinaten te verwijderen. Als ze onafhankelijk en willekeurig zijn, is dit alleen nul als elke uitdrukking tussen haakjes nul is:" |
| 3 | Applied: "($dr = 0$, met de hoeken $\theta$ en $\phi$ van de bolcoördinaten)". |
| 4 | Applied: "… door het middelpunt van de bol, dat het boloppervlak in een grootcirkel snijdt.)" |
| 5 | Applied: "Leg de twee steden bij $\phi = 0$ en $\phi = 90^\circ$, allebei bij $\theta = 30^\circ$. Invullen in $\sin(\phi - \alpha) = \beta\cot\theta$ geeft $-\sin\alpha = \beta\sqrt3$ en $\cos\alpha = \beta\sqrt3$." |
| 6 | Applied: Plot caption "tussen twee plaatsen op 60° NB". |
| 7 | Applied: quiz 4 explanation "de uitdrukking tussen haakjes uit de vergelijking van Euler en Lagrange". |

parity.py: OK. spotcheck.py: no hits. Control-character grep: nothing. status: draft.
