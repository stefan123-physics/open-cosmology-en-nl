Reviewer: Opus. Pair: content/year-1/18.02/gradient.mdx / content-nl/year-1/18.02/gradient.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, two leadsTo lines), every heading, the seven Formula labels, the three examples, the proof, the hyperboloid example, the directional-derivative sections, the worked example (problem and three steps), the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep the English order and stay right or wrong in the same way. Terms follow TERMEN.md: "de gradiënt (gradient)", "het inproduct (dot product)", "de partiële afgeleiden (partial derivatives)", "het vectorveld (vector field)", "de differentiaal (differential)", "de niveaulijnen (level curves)", "de hoogtelijnenkaart (contour plot)", "de niveauoppervlakken (level surfaces)", "de normaalvector (normal vector)", "de lineaire benadering (linear approximation)", "de raakvlakken (tangent planes)", "de plaatsvector (position vector)", "de kromme (curve)", "de snelheid (velocity)", "de hyperboloïde (hyperboloid)", "de eenheidsvector (unit vector)", "de helling (slope)", "de doorsnede (slice)", "de potentiaal (potential)", "de multiplicatoren van Lagrange", "newtoniaans" (capital only at the start of the sentence). Pronouns are right: "hij/hem/zijn" for de gradiënt (masculine: "waar hij goed voor is", "Hij hangt af", "als je hem … verschuift", "zijn lengte"), "ze" for de richtingsafgeleide, "haar" for de functie, de kromme and de niveaulijn.

Points the orchestrator asked about:
- "met baansnelheid één" for "at unit speed": right under decision 8, because the speed here is exactly distance over time ("zodat $s$ de afgelegde afstand is"), and the word "één" keeps the English word "unit" as a word. It reads a little technical but is clear; no change needed.
- "het niveauoppervlak": right (het oppervlak, the surface, not de oppervlakte, the area; STIJL §5a), and the usual Dutch term next to "niveauvlak".
- "de richting van de snelste toename": right and natural for "the direction of fastest increase"; the summary's "de richting waarin $w$ het snelst toeneemt" is good too.
- Pronoun "hij/zijn" for de gradiënt: right, de gradiënt is masculine.

Spot-check script: one hit, line 71, the long paragraph with "met baansnelheid één" (the "baansnelheid" check). Judged above: correct use under decision 8, not a finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Loodrecht op de niveauoppervlakken: "Hij wijst naar **hogere** waarden van $w$, en dat volgt uit de richtingsafgeleide hieronder"; Richtingsafgeleiden: "De **richtingsafgeleide** (directional derivative) is" | minor | The English bracket sits at a later use; the first body use of "richtingsafgeleide" is in the earlier section. | "en dat volgt uit de richtingsafgeleide (directional derivative) hieronder"; drop the bracket at the bold definition |
| 2 | Richtingsafgeleiden: "$w_x$ en $w_y$ zijn veranderingssnelheden langs $\hat i$ en $\hat j$" | minor | First use of "veranderingssnelheid" (rate of change) without the English bracket; the other Year I pages bracket it. | "$w_x$ en $w_y$ zijn veranderingssnelheden (rates of change) langs $\hat i$ en $\hat j$" |
| 3 | Uitgewerkt voorbeeld, problem (a): "de raaklijn aan de niveaulijn door het punt" | minor | First use of "raaklijn" (tangent line) without the English bracket; the other 18.01 and 18.02 pages bracket it. | "de raaklijn (tangent line) aan de niveaulijn door het punt" |
| 4 | De richting van de snelste toename, first bullet: "is de snelheid van toename in die richting"; problem (c) "de grootste snelheid van toename"; summary "met snelheid $\lvert\nabla w\rvert$" | minor | "snelheid van toename" calques "rate of increase", and the bare "snelheid" in the summary can be read as a velocity, which the same page uses for $\vec v$. TERMEN.md has "de groeisnelheid / de afnamesnelheid" for rates of growth and decay. | "is de toenamesnelheid in die richting"; "de grootste toenamesnelheid"; summary "met toenamesnelheid $\lvert\nabla w\rvert$" |
| 5 | Richtingsafgeleiden: "Hoe zit het met elke andere richting" | minor | "elke" calques "any"; it reads as "every other direction at once". | "En in een willekeurige andere richting, gegeven door …?" |
| 6 | Callout: "In de theorie van hoe kleine dichtheidsrimpelingen … uitgroeiden tot sterrenstelsels, komt de zwaartekracht precies zo binnen" | minor | "de theorie van hoe" and "komt … binnen" (for "enters") are calques. | "In de theorie over hoe kleine dichtheidsrimpelingen … uitgroeiden tot sterrenstelsels, speelt de zwaartekracht precies zo een rol" |
| 7 | leadsTo, second line: "de vergelijkingen voor de vloeistof worden geschreven met ∇" | minor | "the fluid equations" are the equations of fluid dynamics in general, not of one particular liquid; "de vloeistof" suggests a specific fluid. | "en de stromingsvergelijkingen worden geschreven met ∇" |

Overall: a faithful and natural translation with no meaning, maths or number errors; the gradient's geometry, the tangent-plane example and the directional derivative read clearly, and the terms the orchestrator asked about ("met baansnelheid één", "het niveauoppervlak", "de richting van de snelste toename", hij/zijn for de gradiënt) are all right. The findings are style and terms: one misplaced and two missing English brackets, the calque "snelheid van toename", and a few small phrasings in the text, the Callout and the leadsTo line.

## Resolution (2026-12-02, by the translator)

1. Applied: "volgt uit de richtingsafgeleide (directional derivative) hieronder". The bracket at the bold definition is removed.
2. Applied: "zijn veranderingssnelheden (rates of change) langs $\hat i$ en $\hat j$".
3. Applied: "de raaklijn (tangent line) aan de niveaulijn door het punt".
4. Applied: "is de toenamesnelheid in die richting", "de grootste toenamesnelheid" (problem (c)) and "met toenamesnelheid $|\nabla w|$" (summary). For consistency, the start of step (c) now also reads "De grootste toenamesnelheid is" (it was "De grootste snelheid is").
5. Applied: "En in een willekeurige andere richting, gegeven door een eenheidsvector (unit vector) $\hat u = \langle a, b\rangle$?"
6. Applied: "In de theorie over hoe kleine dichtheidsrimpelingen … speelt de zwaartekracht precies zo een rol".
7. Applied: "en de stromingsvergelijkingen worden geschreven met ∇".

parity.py: OK. spotcheck.py: no hits. status: draft.
