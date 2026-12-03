Reviewer: Opus. Pair: content/year-1/18.02/18-02-problem-set-9.mdx / content-nl/year-1/18.02/18-02-problem-set-9.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(b) asks for the area under one arch "uitgedrukt in $a$", and the formula box is "Oppervlakte $=$". 2(a) asks for the function $N_x - M_y$ and then for the best curve. The choice label "De lijnintegraal is het grootst voor" and the four choices keep the English order, so `answer={2}` still points to the circle of radius 2, and the last choice ("geen enkele kromme: …") is still wrong in the same way. 2(b) asks for the largest value "als decimaal getal, in twee decimalen", and the box says "(2 decimalen)". 3(a) asks for $\vec F \cdot \hat n$ at $(\cos t, \sin t)$ "als functie van $t$". Its choice list keeps the English order (`answer={3}`, upper half positive). 3(b) asks for the flux across the whole circle and across the upper half from $(1, 0)$ counterclockwise to $(-1, 0)$, both exact. The two boxes are labelled "Flux door de bovenste helft:" and "Flux door de hele cirkel:". 3(c) asks for the divergence, and the box is $\operatorname{div}\vec F =$. All twelve listed-mistake hints say the same as in English (signs, "π, niet 0", "2πa breed en 2a hoog", "de normaal die de cirkel in wijst", "Jij nam de afgeleide naar y"). "Zo geef je antwoord" follows the earlier sets ("Controleren", the same typing example).

I also read the frontmatter (title, summary), every heading, Exercise and Step title, Formula label, the free-standing `\text{}` words ("oppervlakte", translated), the three Plot captions and curve label ("één boog"), and the hints, solutions and the "Meer oefening" section side by side. Meaning, order and maths match. Prose numbers are unchanged ("16 punten", "10 punten"), and maths is untouched. There are no em dashes and no abbreviations. Pronouns are right: "je doorloopt haar" and "die ze omsluit" (de kromme), "Een punt op zijn rand" (het wiel), "met het gebied aan zijn rechterkant" (de boog), "haar grootste positieve waarde" and "Geef haar" (de lijnintegraal), "ze is kleiner" (de dubbele integraal), "Ze hangt niet af … vermenigvuldigt haar" (de binnenste integraal), "waar ze van positief naar negatief gaat" (de afgeleide), "Haar dubbele integraal … Haar rand" (de halve schijf), "met haar teken" (de oppervlakte), "draagt het niets bij" (het veld).

Spotcheck hits:
- "bracket 'rand (boundary)' is not at the first use": a false alarm. The earlier "rand" (line 86) is the wheel's rim, a different meaning. The bracket stands at the first use of "rand" as a region's boundary.
- line 71, "de kromme … positief georiënteerd zijn": there is no pronoun there. False alarm.
- The plain-text maths in the Formula labels (lines 60, 68, 160, 298) and in the Plot caption (line 442) follow the known English labels and caption. They are already fixed in both languages, so they are not reported.

The translator's choices:
- "rand" for both the rim and the boundary: acceptable. The Dutch parametric-equations lesson already says "een punt $P$ op de rand" for the same cycloid. "velg" is the metal rim of a bicycle wheel that holds the tyre, too technical for a geometric wheel. If the owner wants to avoid the double use, "Een punt op de omtrek van het wiel" is the alternative, not "velg".
- "positief georiënteerd", "enkelvoudige gesloten kromme", "de boog" (arch, as "bogen" in parametric-equations), "de gemiddelde waarde", "de eenheidsschijf / de schijf / de halve schijf" (TERMEN: unit disc; polar-double-integrals), "het spiegelbeeld", "partiële integratie" (as in double-integrals) and "de bovengrens" are all right and standard.
- "de stroming zet uit / krimpt in": right. Both verbs are good Dutch for expanding and contracting flow, and they match the flux lesson ("laat uitzetten").
- "het studieboek": understandable, but 18.02 Problem Sets 1 to 8 all say "het leerboek van het vak". See finding 6.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, first paragraph: "[dubbele integraal in poolcoördinaten](…) (double integral in polar coordinates)" | minor | The bracket holds a whole English phrase rather than terms. Problem Set 8 brackets the two terms separately. | "een [dubbele integraal (double integral) in poolcoördinaten (polar coordinates)](/courses/18-02/polar-double-integrals)" |
| 2 | Intro, first paragraph: "[flux en de normaalvorm van de stelling van Green]" and 3(c): "de stelling van Green in normaalvorm (normal form)" | minor | "normaalvorm" is first used in the intro link but bracketed only in 3(c). The bracket belongs at its first use in the body. | Intro: "[flux en de normaalvorm (normal form) van de stelling van Green](/courses/18-02/flux)"; 3(c): "… nu met de stelling van Green in normaalvorm." |
| 3 | 1(a) Uitwerking, "De tweede integraal": "dus de stelling van Green geldt voor elke zulke kromme $C$" | minor | "elke zulke" is stiff Dutch. | "dus de stelling van Green geldt voor elke zo'n kromme $C$" |
| 4 | Opgave 2, statement: "Elke enkelvoudige gesloten kromme $C$ in het vlak, positief georiënteerd, geeft een waarde aan de lijnintegraal" | minor | "geeft een waarde aan" calques "gives a value to". In Dutch it reads as "assigns a value to" with an odd preposition. | "Elke enkelvoudige gesloten kromme $C$ in het vlak, positief georiënteerd, levert een waarde op voor de lijnintegraal" |
| 5 | 3(a) Uitwerking, "Het idee": "waar het veld het naar buiten oversteekt … waar het veld het naar binnen oversteekt" | minor | "oversteken" is crossing a road or a river. With the double "het" (veld, then the piece of curve), the sentence is hard to read. | "Een stuk van de kromme draagt positief bij waar het veld er naar buiten doorheen gaat, waar $\vec F \cdot \hat n > 0$, en negatief waar het veld er naar binnen doorheen gaat." |
| 6 | Meer oefening, last paragraph: "uit het studieboek van het vak (…, 6e editie) … Het studieboek heeft geen open licentie" | minor | The decided form is "6e druk" (Problem Set 7 already has it). "studieboek" differs from "het leerboek van het vak" in Problem Sets 1 to 8. | "De lijst van MIT bevat ook een paragraaf uit het leerboek van het vak (Edwards en Penney, *Multivariable Calculus*, 6e druk) om te lezen voor de stelling van Green. Het leerboek heeft geen open licentie …" |

Overall: a faithful, clear translation with no meaning, maths or number errors. Every statement, choice list, box label and listed-mistake hint asks and says exactly what the English does, and the pronouns are right throughout. The findings are small: two brackets (one phrase-length, one late), two calques ("elke zulke", "geeft een waarde aan"), the "oversteekt" wording, and "6e editie"/"studieboek" in the closing paragraph.

Note on the other 18.02 sets (not a finding on this page): Problem Sets 1, 2, 3, 4, 5 and 8 still say "6e editie". Only Problem Set 7 has the decided "6e druk".

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "een [dubbele integraal (double integral) in poolcoördinaten (polar coordinates)](/courses/18-02/polar-double-integrals)". |
| 2 | Applied: bracket moved to the intro link "[flux en de normaalvorm (normal form) van de stelling van Green]"; removed in 3(c). |
| 3 | Applied: "elke zo'n kromme $C$". |
| 4 | Applied: "levert een waarde op voor de lijnintegraal". |
| 5 | Applied: "waar het veld er naar buiten doorheen gaat … waar het veld er naar binnen doorheen gaat". |
| 6 | Applied in part, by orchestrator decision: "het leerboek van het vak" and "Het leerboek heeft geen open licentie"; "6e editie" kept (Sets 1 to 5 and 8 use it). |

"rand" kept for the wheel's rim (orchestrator decision).

English page changed (orchestrator's instruction), maths put between dollar signs, the same in the Dutch twin: the Formula labels "The integral of $x\,dy$", "The integral of $-y\,dx$", "The same area from the integral of $x\,dy$", "The line integral around a circle of radius $b$"; the Plot caption of 3(b) ("$(\cos t, \sin t)$", "$\sin t$", "$t$", "$0$", "$\pi$", "$2\pi$"); the choices of p2-a-curve ("$x^2 + y^2 = 1$", "$x^2 + y^2 = 16$", "$x^2 + y^2 = 4$") and p3-a-sign ("$x > 0$", "$xy > 0$", "$(1, 0)$", "$(-1, 0)$", "$y > 0$", "$y < 0$"). translatedFrom updated to "31ae85c74e7f". No calcs `shown` string was affected.

parity.py: OK. spotcheck.py: two false alarms ("rand (boundary)", the earlier "rand" is the rim; line 71 has no pronoun). check-content: 0 error(s), 0 warning(s). calc tests (-k problem-set-9): 1139 passed. status: draft.

Orchestrator, 2026-12-03: fix pass and English plain-maths changes checked (git diff, parity.py); `status: reviewed`.
