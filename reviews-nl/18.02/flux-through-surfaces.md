Reviewer: Opus. Pair: content/year-1/18.02/flux-through-surfaces.mdx / content-nl/year-1/18.02/flux-through-surfaces.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the five Formula labels (`\text{flux}` is the same word in Dutch), the list of vector fields, the definition of flux and orientation, the two sphere examples, the four surface formulas, the worked example, the cosmology Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier pages: "het vectorveld (vector field)", "het krachtveld (force field)", "het snelheidsveld (velocity field)", "het gradiëntveld (gradient field)", "de eenheidsnormaalvector (unit normal vector)", "het oppervlakte-element (area element)", "oriënteren (orienting)", "de divergentiestelling (divergence theorem)", "het inproduct (dot product)", "de mantel" (side of a cylinder, as gauss-law), "de wet van Gauss (Gauss's law)", "homogeen heelal". Pronouns are right: "$\hat n$ ... hij wijst", "het gravitatieveld ... het wijst ... zijn flux", "de wet ... Guth past haar toe", "het heelal ... het".

The translator's doubts and new terms:
- "de eenheidsbol" for "the unit sphere" in the flux quiz: a small finding (#1). The page otherwise keeps "het boloppervlak" for the surface, and the explanation's "$\vec F \cdot \hat n = 1$ op de eenheidsbol" then says the field is 1 on the ball. In the worked example "de bovenste halve eenheidsbol" for "the upper unit hemisphere" is acceptable: "halve bol" is the usual Dutch word for a hemisphere, also as a surface (divergence-theorem uses it too), but it lacks its bracket (#6).
- New terms: "het radiale veld (radial field)", "de naar buiten gerichte normaal (outward normal)", "de mantel", "de bovenste halve eenheidsbol": all good.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Quiz 3: "De flux van ... uit de eenheidsbol is…" and explanation "op de eenheidsbol, dus de flux is zijn oppervlakte" | minor | The page uses "het boloppervlak" for the sphere and "de bol" for the solid; here "eenheidsbol" stands for the surface, so "$\vec F \cdot \hat n = 1$ op de eenheidsbol" reads as "on the unit ball". | Question: "De flux van $\\vec F = \\langle x, y, z\\rangle$ uit het boloppervlak met straal 1 is…"; explanation: "$\\vec F \\cdot \\hat n = 1$ op het boloppervlak met straal 1, dus de flux is de oppervlakte ervan, $4\\pi$ (dat wil zeggen $4\\pi a^3$ met $a = 1$)." |
| 2 | Flux door een oppervlak: "is de flux de **stroming door $S$ per tijdseenheid**" (also summary and Samenvatting) | minor | "de stroming" is the motion, not an amount, so "stroming per tijdseenheid" is not a quantity. The 2D flux page says "de netto hoeveelheid vloeistof die C per tijdseenheid passeert". | Body: "is de flux de **hoeveelheid vloeistof die per tijdseenheid door $S$ stroomt**"; summary and Samenvatting: "de hoeveelheid vloeistof die per tijdseenheid door $S$ stroomt" |
| 3 | Same sentence: "een scheef blok met grondvlak $\Delta S$ en zijde $\vec F$" | minor | An edge of a three-dimensional box is "de ribbe" in Dutch (as determinants-and-cross-product); "zijde" is a side of a flat figure or reads as a face. | "een scheef blok met grondvlak $\Delta S$ en schuine ribbe $\vec F$" |
| 4 | After "Flux van het radiale veld": "waarbij alles alleen op het oppervlak wordt gebruikt, waar ..." | minor | Unclear: the English means that only points on the surface are used, where $x^2 + y^2 + z^2 = a^2$. | "waarbij je gebruikt dat je alleen op het oppervlak bent, waar $x^2 + y^2 + z^2 = a^2$ (pagina 2)." |
| 5 | Summary: "is 4πa³, door meetkunde; ... en grafieken z = f(x, y), waarvoor n̂ dS = ..." | minor | "door meetkunde" is a calque of "by geometry"; "waarvoor" with a bare formula lacks a verb. | "is 4πa³, meetkundig gezien; ... en grafieken z = f(x, y), waarvoor n̂ dS = ⟨−f_x, −f_y, 1⟩ dx dy geldt." |
| 6 | Worked example, Problem: "door de bovenste halve eenheidsbol ... door de schijf met straal 1" | minor | "de halve bol" (hemisphere) and "de schijf" (disc) are subject terms without their English bracket on this page (divergence-theorem brackets "halve bol (hemisphere)"). | "door de bovenste halve eenheidsbol (upper unit hemisphere) ... door de schijf (disc) met straal 1" |
| 7 | Grafiek bullet: "Verwijder eerst elke $z$" | minor | "Verwijder" (delete) for "remove every z", which means eliminating z by substitution. | "Werk eerst elke $z$ weg (vervang $z$ door $f(x, y)$)" or simply "Elimineer eerst elke $z$" |

Overall: a correct and clear translation with no meaning, maths or number errors; the orientation, the two sphere examples and the list of surface formulas read well. The main points are consistency: "eenheidsbol" for a surface in one quiz question, and "stroming per tijdseenheid", which should be an amount as on the 2D flux page; the rest is a missing bracket and small wording.

## Resolution (2026-12-03, by the translator)

1. Applied, with the orchestrator's decision (unit sphere as a surface "het boloppervlak met straal 1"), but written "met straal één": with the digit, parity.py fails (the English "unit sphere" has no digit 1, STIJL §4). Question: "uit het boloppervlak met straal één is…"; explanation: "op het boloppervlak met straal één, dus de flux is de oppervlakte ervan, $4\pi$ ...".
2. Applied: "de **hoeveelheid vloeistof die per tijdseenheid door $S$ stroomt**" in the body, and the same wording in the frontmatter summary and the Samenvatting.
3. Applied, with the orchestrator's decision "de ribbe": "een scheef blok met grondvlak $\Delta S$ en schuine ribbe $\vec F$".
4. Applied: "waarbij je gebruikt dat je alleen op het oppervlak bent, waar $x^2 + y^2 + z^2 = a^2$ (pagina 2)."
5. Applied: "is 4πa³, meetkundig gezien;" and "waarvoor n̂ dS = ⟨−f_x, −f_y, 1⟩ dx dy geldt."
6. Applied: "door de bovenste halve eenheidsbol (upper unit hemisphere)" and "door de schijf (disc) met straal 1".
7. Applied: "Elimineer eerst elke $z$".

Kept, as the orchestrator asked: the label "Flux van $z\,\hat k$ door het boloppervlak" and the updated translatedFrom.

parity.py: OK. spotcheck.py: no hits. status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.
