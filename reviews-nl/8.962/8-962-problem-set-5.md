Reviewer: Opus. Pair: content/year-5/8.962/8-962-problem-set-5.mdx / content-nl/year-5/8.962/8-962-problem-set-5.mdx.

I checked the set part by part against the English: frontmatter (title, summary), the four introductory paragraphs, "Zo geef je antwoord" and the conventions, every exercise statement, hint, Answer box (label, choices, unit, mistake notes), every solution step, Formula label, and the Plot caption, curve and point labels. First I checked that every Dutch statement still asks exactly what its box checks: 1(a) $\Gamma^\theta_{\phi\phi}$ in `theta` and the kinds of coefficients with upper index $\theta$; 1(b) $\Omega$ to leading order ("in laagste orde") and the period in minutes (unit "minuten"); 1(c) the bracket on $\xi^z$ in the $\xi^z$ equation and the bracket on $\xi^x$ in the $\xi^x$ equation ("de factor tussen haakjes"), in `Omega` and `t`; 1(d) $\xi^z(t)$, the minutes until $\xi^z = 0$ first, and the fate choice; 2 $\Delta\phi$ in `G`, `M`, `b`, the share choice and the angle in arcseconds (unit "boogseconden"); 3 the final $A^\theta$, $A^\phi$, the magnitude and the angle in degrees between 0 and 180 (unit "graden"); 4(a) $R_{\theta\phi\theta\phi}$, the count of the 16 components that are not zero, the Ricci scalar; 4(c) the solid angle of the cap, the comparison choice, the triangle angle in degrees; 5(c) $\nabla_\theta\,\xi^\phi$; 6(a) $R^t{}_{xtx}$ with `p1`, `p2`, `q1`; 6(b) $\ell$ in `g` and `u`, and $\bar x$ at $t = 1$. All match, and every choice is still right or wrong as in English.

Numbers in prose are in Dutch notation ("92,4 minuten", "23,1 minuten", "1,75 boogseconden", "19 000 keer", "206 265 boogseconden", "zijden van 0,001"); maths is untouched except the translated stand-alone words `\text{draaihoek}` (4(c)) and `\text{dus}` (6(b)), as STIJL §3 asks; `\text{final}` stays because it is a subscript label. Pronouns were checked: de vergelijking / de functie / de cel / de integraal / de wig / de identiteit: ze/haar; de Riemanntensor / de gradiënt / de zak / de vector / de tensor $T_{\alpha\beta\gamma}$: hij/zijn; het parallellogram / het parallel transport / het vak: het/zijn. The ", die …" clauses were read one by one; one is misplaced (finding 1). No reversed comparison or reversed cause and effect was found.

I also checked the physics of every English hint and mistake note (signs, factors, the $-\delta_{ij}$ term, the integral $2/b$, the $1/\sin\theta_0$ amplitude, the decrease of $A^\phi$ for $\theta_0 < \pi/2$, the Riemann and Ricci terms, the coefficient $-\psi'$, the proper-distance factors): all are right. No English error was found.

parity.py: "8-962-problem-set-5: OK". spotcheck.py: three hits. "vlakke ruimtetijd (flat spacetime)" not at first use: the earlier use is in a choice of box p1d-fate, where no bracket may stand, so the bracket in 5(a) is right. "de vergelijking van een harmonische oscillator in $\phi$. De beginwaarden": false hit (new sentence). "De vergelijking van Killing maakt hem antisymmetrisch": "hem" is $T_{\alpha\beta\gamma}$ (a tensor, hij), right.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 1(c), Step "De deviatievergelijking voor langzame beweging": "op termen van de orde van de snelheid $v$ van de shuttle na, die ver onder 1 ligt" | minor | The ", die …" clause follows "de shuttle", so it reads as the shuttle lying below 1; the English "its speed v, which is far below 1" is about the speed. | "De shuttle is langzaam: zijn snelheid $v$ ligt ver onder 1, en $u^\alpha = (1, 0, 0, 0)$ op termen van de orde $v$ na." |
| 2 | Opgave 1(c), statement: "Een astronaut laat een zak afval los. Zijn positie verschilt …" | minor | "Zijn" can point to the astronaut (the subject of the sentence before); the English "Its position" is the bag's. | "De positie van de zak verschilt van die van de shuttle met de kleine verplaatsing (displacement) …" |
| 3 | Opgave 1(a), "Het idee": "Maar twee soorten connectiecoëfficiënten hebben …"; Opgave 6(a), second hint: "maar een paar van de termen zijn niet nul" | minor | "Maar" at the start of a sentence, and "maar een paar" after a semicolon, read as "but" before "only". | "Slechts twee soorten connectiecoëfficiënten hebben de bovenindex $\theta$."; "slechts een paar van zijn termen zijn niet nul." |
| 4 | Brackets at first use: "Op de evenaar, $\theta_0 = \pi/2$" (Opgave 3, "Controleer de uitkomst"; the earlier uses are in mistake notes); "Eén radiaal is 206 265 boogseconden" (Opgave 2); "een willekeurig enkelvoudig samenhangend gebied" (4(c)); "De covariante afgeleide van een vector is zijn partiële afgeleide" (5(c), first hint) | minor | Subject terms without their English bracket; the earlier Dutch 8.962 pages bracket "evenaar (equator)" and "partiële afgeleide (partial derivative)". | "Op de evenaar (equator), …"; "Eén radiaal (radian) is …"; "gebied (region)"; "zijn partiële afgeleide (partial derivative)". |
| 5 | Opgave 4(c), Step "Vergelijk met Opgave 3": "De zinnen passen bij elkaar" | minor | "zinnen" reads first as "sentences"; the English "senses" are directions of rotation, which the page calls "draaizin" elsewhere. | "De draaizinnen passen bij elkaar" |
| 6 | Opgave 2, statement: "Twee vakken meer zijn onze toevoeging." | minor | Calque of "Two more boxes". | "Nog twee vakken zijn onze toevoeging." |
| 7 | Opgave 2, Plot caption: "zodat je de knik kunt zien" | minor | "de knik" is a sharp kink; the path in the graph bends smoothly. | "zodat je de afbuiging kunt zien" |
| 8 | Opgave 4(b), Step "De lengte": "Dit is de antisymmetrie van $R_{ijkl}$ in zijn eerste twee indices aan het werk" | minor | Calque of "at work". | "Hier werkt de antisymmetrie van $R_{ijkl}$ in zijn eerste twee indices:" |
| 9 | Opgave 5(a), first hint: "door de indices $\alpha$, $\beta$, $\gamma$ in een kring rond te schuiven" | minor | The standard Dutch phrase is the cyclic permutation (TERMEN "cyclic permutation: de cyclische permutatie"); the solution itself speaks of "de cyclische som". | "door de indices $\alpha$, $\beta$, $\gamma$ cyclisch te verwisselen" |

Overall: a faithful and careful translation of a long, technical set. Every statement still asks what its box checks, the choices keep their logic, the physics is right throughout, and the English hints and mistake notes are correct. The findings are one misplaced ", die" clause, an ambiguous "Zijn", "maar" read as "but", four missing term brackets and a few calques.

Note for the orchestrator (English page): no maths written as plain text was found in the English titles, labels or captions, and no English error was found in the hints or mistake notes.

## Term choices and the translator's uncertain points

| English | Dutch | Judgement |
|---|---|---|
| Kepler's third law (Formula label of 1(b)) | "de derde wet van Kepler (Kepler's third law)" in the label | Good. The label is the first use from the top (the prose follows it), and earlier Dutch pages put term brackets in Formula labels ("De Levi-Civitatensor (Levi-Civita tensor)", "de ijkfunctie (gauge function)"); the prose after it rightly has none. |
| "the words 'simply connected'" (introduction) | 'de term "enkelvoudig samenhangend" (simply connected)' | Good: the bracket follows the quoted term, and the later uses in 4(c) have none. |
| The connection coefficients (Christoffel symbols) | "De connectiecoëfficiënten, ofwel Christoffelsymbolen (Christoffel symbols)" | Good. The English bracket is a second name, so it becomes Dutch text with its own term bracket; "connectiecoëfficiënten" already had its bracket in the introduction. |
| tide | de getijdenwerking | Good, by TERMEN ("het getijdeneffect / de getijdenwerking van de zwaartekracht"); "het getij" would suggest the ocean tide, and "de getijdenwerking rekt uit / drukt samen" reads well. |
| All four are one number | "Alle vier komen neer op één getal" | Good: natural Dutch, and like the English it leaves the sign aside (the formula above shows it). |
| boost (5(a), 6(b)) | "de *boosts* (overgangen naar een stelsel dat met constante snelheid beweegt)" in 5(a); "elke Lorentz-*boost* (Lorentz boost)" in 6(b) | Good: italics and a short Dutch explanation at first use (decision 21), no English bracket for the kept word; "Lorentz boost" gets its bracket once, as on Problem Set 1. |
| stretching / squeezing rate | de sterkte (van de uitrekking) | Good: matches the 8.962 row "tidal rate: de getijdensterkte"; "rate" here is a coefficient in 1/s², not a speed. |
| sideways kick; kicks | de zijwaartse duw; de duwtjes | Good: plain and clear. "de stoot" (decision 6, impulse) would also fit physically, but "duw" avoids a second technical term for a word the English uses loosely. Add to TERMEN. |
| rotation (4(b), 5(a)); turn | de rotatie (rotation), de rotaties; de draaiing / draaien for "turn" | Good. This page has no curl, so the TERMEN rule ("de draaiing" for the motion where curl occurs) does not apply; "rotatie" follows the English word and "draaiing" follows "turn". |
| impact parameter; bending angle; arcsecond | de botsingsparameter; de afbuigingshoek; de boogseconde | good (main list / earlier pages) |
| spherical cap; great circle; solid angle | de bolkap; de grootcirkel; de ruimtehoek | good (main list, 18.01 Problem Set 2) |
| space shuttle | de spaceshuttle (space shuttle) | acceptable; the bracket is close to superfluous (same word), not a finding |
| three-term symmetry; cyclic sum | de symmetrie met drie termen (three-term symmetry); de cyclische som (cyclic sum) | good |
| uniformly accelerated observers; proper acceleration; wedge | eenparig versnelde waarnemers; de eigenversnelling; de wig | good (8.962 row "uniform acceleration: de eenparige versnelling") |
| change of coordinates | de coördinatentransformatie | good (8.962 row, one form) |

## Resolution (2026-12-05, by the translator)

| # | What changed |
|---|---|
| 1 | Applied, reworded so that no maths is added (the suggested "op termen van de orde $v$" adds a `$v$` and fails parity.py): "De shuttle is langzaam: $u^\alpha = (1, 0, 0, 0)$ op termen van de orde van zijn snelheid $v$ na, en die snelheid ligt ver onder 1." |
| 2 | Applied: "De positie van de zak verschilt van die van de shuttle met de kleine verplaatsing (displacement) …". |
| 3 | Applied: "Slechts twee soorten connectiecoëfficiënten hebben de bovenindex $\theta$."; 6(a) hint "slechts een paar van zijn termen zijn niet nul." |
| 4 | Applied: "Op de evenaar (equator), …" (the earlier uses are mistake notes, where no bracket may stand); "Eén radiaal (radian) is …"; "enkelvoudig samenhangend gebied (region)"; "zijn partiële afgeleide (partial derivative)". |
| 5 | Applied, with the settled term (TERMEN, Account B decision 2026-12-04: "de draairichting", never "draaizin" or "zin"): "de draairichting van onderdeel (b). De draairichtingen passen bij elkaar", "wat dezelfde draairichting is". The other uses of "sense" on the page changed the same way: 4(b) "in deze draairichting"; 4(c) hint "in dezelfde draairichting", second hint "in de ene draairichting … in de andere draairichting", choice of p4c-compare "gemeten in tegengestelde draairichting", step "Verdeel het gebied in cellen" "in dezelfde draairichting", "Controleer de uitkomst" "in de ene draairichting of …". |
| 6 | Applied: "Nog twee vakken zijn onze toevoeging." |
| 7 | Applied: "zodat je de afbuiging kunt zien". |
| 8 | Applied: "Hier werkt de antisymmetrie van $R_{ijkl}$ in zijn eerste twee indices: …". |
| 9 | Applied: "door de indices $\alpha$, $\beta$, $\gamma$ cyclisch te verwisselen". |

No Answer attribute or maths changed.

parity.py: OK. spotcheck.py: 4 hits, none a finding: "evenaar (equator)" and "vlakke ruimtetijd (flat spacetime)" (earlier uses only in mistake notes or a choice), line 475 "de vergelijking … De beginwaarden" (new sentence), line 825 "maakt hem" (the tensor $T_{\alpha\beta\gamma}$). status: draft.
