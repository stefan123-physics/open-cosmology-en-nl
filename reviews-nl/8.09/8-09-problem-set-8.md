Reviewer: Opus. Pair: content/year-4/8.09/8-09-problem-set-8.mdx / content-nl/year-4/8.09/8-09-problem-set-8.mdx.

What I checked first, part by part: every Exercise and Part id, label and points (12, 16, 10, 10, 6, 6; parts 4+4+4, 6+4+6, 3+4+3, 6+4, 3+1+2, 3+3), all 32 Answer ids, `value`, `expr`, `tolerance`, `vars`, `names`, `calc`, `answer` indexes and the order of every choice list: identical to the English (checked by script and by eye). `unit="degrees"` → `unit="graden"` follows the 35 earlier Dutch pages that do the same. Every Dutch statement still asks exactly what its box checks: the angle of the second wall in degrees, the speed $|\vec v|$ typed with `C` and `r`, $\phi$, $v_r$, $v_\theta$ with the listed letters, "de laagste druk op het oppervlak min $P_\infty$, in pascal" (negative value), $dy/dx$ (the slope, not $dx/dy$), $K$, "de hoogte $y$ in eenheden van $R$ ... als decimaal getal", $v_r$ with `f`, `g`, `r`, `rho`, `c`, the forces with "positief langs $+\hat z$", "per meter lengte, in newton per meter", the number of ratios "de verhouding met $f$ meegeteld", $V_2/V_1$, $f_2/f_1$, $D'/D$, $\omega'/\omega$, $F_D'/F_D$. The choices keep their meaning ("op de bissectrice θ = 22,5°", "geen: de duwkrachten heffen elkaar op", "−2r̂/r⁴, naar binnen gericht", "een som van twee functies", "een product"; "weerstand" for the English placeholder "drag"). Hints, mistake feedback and solutions are translated faithfully, with the signs and directions right ("het fluïdum houdt ... tegen", "stroomafwaarts van de top ... komt het fluïdum weer omlaag", "een overdruk ver van de bron duwt de lucht naar buiten, met de golf mee"). Numbers in prose use the decimal comma; maths keeps the point. No em dashes, no control characters. parity.py: OK.

Terms: het stuwpunt, de stroomlijn, de stroomfunctie, de snelheidspotentiaal, de potentiaalstroming, rotatievrij, onsamendrukbaar, de circulatie, de paradox van d'Alembert, de puntbron, de golfvergelijking, de vectorlaplaciaan / de laplaciaan, de no-slipvoorwaarde, de schuifspanning, het getal van Reynolds (as in TERMEN), het getal van Mach, het getal van Strouhal, de kinematische viscositeit, het zog, de grenslaag, gelijkvormig, de weerstandskracht (drag), het fluïdum / de ideale vloeistof (orchestrator decision), "Controle" as Step title, "Opgavenset", "Het blad" as in Sets 1 to 7: all consistent.

spotcheck.py:
- "bracket 'blad (paragrafen uit drie leerboeken)'": a content aside, not an English-term bracket. No finding.
- "bracket 'dezelfde lucht (onze keuze)'": not an English-term bracket. No finding.
- line 677 "label has maths as plain text ['N', 'm']: Kracht op de binnenste cilinder (N/m):": a unit, as in the English label. No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 3, intro: "en $\vec v$ voldoet aan dezelfde golfvergelijking (wave equation) (vergelijking (6.104) van de aantekeningen, pagina 126)" | minor | English-term bracket directly before another bracket. | "en $\vec v$ voldoet aan dezelfde golfvergelijking (wave equation): vergelijking (6.104) van de aantekeningen (pagina 126)." |
| 2 | Opgave 1(b), Stap "Stroomlijnen": "(de stroomfunctie (stream function); haar niveaukrommen liggen langs $\vec v$, ...)" | minor | English-term bracket inside a bracketed aside. | Drop "(stream function)" here, or move the term out of the aside: "Dit is de stroomfunctie (stream function): haar niveaukrommen liggen langs $\vec v$, omdat ..." as its own sentence. |
| 3 | Opgave 1(c), Stap "Geen stuwpunt": "(Een echt fluïdum ... daar doet de viscositeit (viscosity) ertoe, ...)" | minor | English-term bracket inside a bracketed aside. | Drop "(viscosity)" here and put it at the next use outside an aside (Opgave 5 intro: "de kinematische viscositeit (kinematic viscosity)" already carries the term), or simply leave viscosity unbracketed. |
| 4 | Opgave 4, intro: "de buitenste ... schuift langs haar as"; Opgave 4(b), mistake hint: "en het fluïdum houdt haar tegen" | minor | "de cilinder" is masculine: "zijn", "hem". | "schuift langs zijn as"; "en het fluïdum houdt hem tegen" |
| 5 | Opgave 1(b) and 1(c), Stap "Controle": "$\phi$ is het reële deel van ..., dus ze voldoet aan de vergelijking van Laplace" | minor | "ze" for $\phi$ (de potentiaal, masculine) reads wrong. | "dus voldoet $\phi$ aan de vergelijking van Laplace" |
| 6 | Opgave 4(b), Stap "De twee wanden": "Op de binnenste cilinder is de normaal het fluïdum in $\hat n = \hat r$" | minor | Word order makes the sentence hard to parse. | "Op de binnenste cilinder is de normaal die het fluïdum in wijst $\hat n = \hat r$" |
| 7 | Opgave 5(c), Stap "Controle": "is bij de tweede schoorsteen vier keer korter" | minor | Calque of "four times shorter". | "is bij de tweede schoorsteen vier keer zo kort" |
| 8 | Summary: "Zes opgaven over ideale (ideal) en viskeuze (viscous) fluïda (fluids)." | minor | Three brackets in five words read choppily. | "Zes opgaven over ideale en viskeuze fluïda (ideal and viscous fluids)." |
| 9 | Opgave 3(b): "Laat $g(x) = \int^x dx'\,f(x')$, zodat $g' = f$" | minor | Calque of "Let g(x) = ..."; in Dutch "laat" needs a verb. | "Stel $g(x) = \int^x dx'\,f(x')$, zodat $g' = f$" |

Overall: the set is translated faithfully and every statement still asks exactly what its answer box checks; ids, points, values, expressions, tolerances and choice orders are untouched, and hints, mistake notes and solutions keep their physics. The findings are bracket placement (three), pronoun gender (two) and small style points.

Note on the English page: no maths as plain text in Formula labels, Exercise/Step titles, captions or Answer labels (the plain-text symbols in choices, mistake hints and Plot curve labels are by design).

## Resolution (2026-12-05, by the translator)

1. Applied: "aan dezelfde golfvergelijking (wave equation): vergelijking (6.104) van de aantekeningen (pagina 126)."
2. Applied: the aside is now its own sentence, "Dit is de stroomfunctie (stream function): haar niveaukrommen liggen langs $\vec v$, omdat ...".
3. Applied: "(viscosity)" dropped inside the aside of 1(c) and placed at the next use outside an aside, in 2(b) "De nettokracht": "door de viscositeit (viscosity) een weerstandskracht".
4. Applied: "schuift langs zijn as"; "en het fluïdum houdt hem tegen".
5. Applied, in a slightly different form: "dus voldoet de potentiaal aan de vergelijking van Laplace" (in 1(b) and 1(c)). The suggested "dus voldoet $\phi$ aan" adds an inline formula that the English does not have, which parity.py rejects.
6. Applied: "is de normaal die het fluïdum in wijst $\hat n = \hat r$".
7. Applied: "vier keer zo kort".
8. Applied: "Zes opgaven over ideale en viskeuze fluïda (ideal and viscous fluids)."
9. Applied: "Stel $g(x) = \int^x dx'\,f(x')$, zodat $g' = f$".

parity.py: OK. No control characters, no em dashes. translatedFrom unchanged ("a04bb8787f24", equal to nl:hash). status: draft.
