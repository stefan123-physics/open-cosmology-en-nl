Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/magnetic-dipole-force-torque-maxwell.mdx / content-nl/year-4/8.07/magnetic-dipole-force-torque-maxwell.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, two leadsTo strings), the introduction, every section, every Formula label, the bracketed remarks ("een opmerking van ons", the permanent-magnet aside, "de dia streept het gewoon door"), the worked example with its four Steps, the cosmology Callout and the Summary. Every English sentence has its Dutch counterpart; nothing is added, dropped, softened or strengthened. Quiz choices keep their order and stay right or wrong in the same way. The physics of the Dutch wording is correct throughout: the expansion of the vector triple product, the integration by parts with no surface term, $m_i\,\nabla \cdot \vec B = 0$, the gradient taken with $\vec m$ held constant, the equivalence with $(\vec m \cdot \nabla)\vec B$ only where no current flows, "naar een sterker veld getrokken / naar een zwakker veld geduwd", the torque about the dipole and about another point, the directions in the worked example ("naar de draad toe", "dat $\vec m$ naar het veld toe draait", "tegen de richting van het veld in"), the hidden delta function in $\vec G$, the trace argument for $\frac{4\pi}{3}$, and the opposite sign and half size of the electric delta term. Numbers in prose use decimal commas ("0,2 A m²"), decimals inside maths keep the point.

Terms follow the term extract and earlier pages: "het krachtmoment (torque)", "het uitwendige veld (external field)" (as on the 8.02 and earlier 8.07 pages), "de stroomverdeling", "de potentiële energie", "de oppervlakteterm (surface term)", "Levi-Civitasymbolen", "gelijkgericht", "homogeen" (uniform), "de magnetostatica", "het spoor (trace)", "het linkerlid", "de divergentie", "de rotatie (curl)", "de wet van Ampère", "de hyperfijnopsplitsing", "grote geünificeerde theorieën", "de magnetische monopolen", "de inflatie", "het vroege heelal". spotcheck.py: no hits.

Translator's new terms, judged:
- "het uitwendige veld": correct and consistent with earlier pages.
- "Schrijf het dubbele uitproduct uit" for "Expand the triple product" $\vec B \times (\vec m \times \nabla\delta^3)$: correct and well chosen. This is the vector triple product, which Dutch calls "het dubbele uitproduct" (the form already used on several Dutch pages); "het gemengd product" (TERMEN's "triple product") would be wrong here, since that is the scalar one. Suggest a TERMEN line: "vector triple product: het dubbele uitproduct (not "het gemengd product", which is the scalar triple product)".
- "een rondlopende stroom" (circulating current): clear and correct; "een kringstroom" is the more established Dutch physics word (Ampère's "kringstromen") and could be preferred, but this is not an error.
- "het monopoolprobleem": matches TERMEN ("magnetic monopole problem: het monopoolprobleem").

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "De kracht op een magnetische dipool", "Een afgeleide van een deltafunctie werk je uit door partieel te integreren (integrating by parts) (dia 16):" | minor | A term bracket stacked directly before a source bracket; also "uitwerken" is better kept away from this sense ("uitwerking" is Solution). | "Een afgeleide van een deltafunctie bereken je volgens dia 16 door partieel te integreren (integrating by parts): ..." |
| 2 | "De energie", "(Dit is de energie voor het verplaatsen van een dipool met een vast moment, zoals een permanente magneet (permanent magnet). ..." | minor | A term bracket inside a bracketed aside (rule of this run). | Drop the English bracket: "(Dit is de energie voor het verplaatsen van een dipool met een vast moment, zoals een permanente magneet. ...)" |
| 3 | "De kracht op een magnetische dipool", "De tweede, geïntegreerd tegen de deltafunctie, is de afgeleide" | minor | TERMEN: "integrate against" is "vermenigvuldigen met … en integreren", never "integreren tegen". | "De tweede, vermenigvuldigd met de deltafunctie en geïntegreerd, is de afgeleide van $\vec m \cdot \vec B$ bij de dipool:" |
| 4 | Quiz 2 explanation, "het gelijkrichten haalt het krachtmoment weg, niet de kracht." | minor | "gelijkrichten" is the everyday word for rectifying a current (AC to DC), confusing on a page about currents; the English means the moment being aligned with the field. | "dat het moment langs het veld staat, haalt het krachtmoment weg, niet de kracht." |
| 5 | Same section, "Waar bij de dipool geen stroom loopt, is daar $\nabla \times \vec B = 0$" | minor | "Waar ... is daar" doubles the place word and reads clumsily. | "Als er bij de dipool geen stroom loopt, is daar $\nabla \times \vec B = 0$, en dan is dit gelijk aan ..." |
| 6 | "De elektrische dipool", "De twee dipolen hebben hetzelfde veld buiten de oorsprong en verschillende velden erin" | minor | "erin" ("inside it") does not fit a point; the English is "at it". | "... en verschillende velden in de oorsprong zelf, omdat de een uit ladingen bestaat en de ander uit stromen." |
| 7 | Callout, "Er is nooit een magnetische lading gevonden, toch voorspellen grote geünificeerde theorieën" | minor | Comma splice before "toch". | "Er is nooit een magnetische lading gevonden; toch voorspellen grote geünificeerde theorieën (grand unified theories) zware magnetische monopolen (magnetic monopoles)," |
| 8 | Introduction, "die de [vorige aantekeningen](…) alleen noemden" | minor | "only stated" means stated without derivation; "noemden" (mentioned) is weaker. | "die de [vorige aantekeningen](…) alleen vermeldden, zonder afleiding." or "alleen gaven" |

Overall: a faithful and accurate translation; the force, energy and torque derivations, the worked example with its directions and its check, and the delta-function test of Maxwell's equations for both dipoles keep their physics and signs exactly. The findings are two bracket placements, one forbidden calque ("integreren tegen"), one misleading word ("gelijkrichten") and some phrasing, none affecting meaning.

Note for the orchestrator (English page, not a finding on the Dutch): none; all labels, captions and Step titles keep their maths in `$…$`.

## Resolution (2026-12-04, by the translator)

1. Applied: "Een afgeleide van een deltafunctie bereken je volgens dia 16 door partieel te integreren (integrating by parts):".
2. Applied: the English bracket after "permanente magneet" inside the aside is dropped. Under the same rule I also dropped "(trace)" from the bracketed remark "(Waarom $\frac{4\pi}{3}$, een opmerking van ons: het spoor van het linkerlid …)".
3. Applied: "De tweede, vermenigvuldigd met de deltafunctie en geïntegreerd, is de afgeleide …".
4. Applied: "dat het moment langs het veld staat, haalt het krachtmoment weg, niet de kracht."
5. Applied: "Als er bij de dipool geen stroom loopt, is daar …".
6. Applied: "en verschillende velden in de oorsprong zelf".
7. Applied: semicolon before "toch" (the term brackets were already there).
8. Applied as "alleen vermeldden." (without the suggested "zonder afleiding", which the English does not say).
Also, at the orchestrator's request and as the review suggests: "een rondlopende stroom" became "een kringstroom".

parity.py: OK. spotcheck.py: no hits on this page. status: draft.
