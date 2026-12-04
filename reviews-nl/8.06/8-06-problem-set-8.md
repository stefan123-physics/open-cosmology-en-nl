Reviewer: Claude Opus 5.5. Pair: content/year-3/8.06/8-06-problem-set-8.mdx / content-nl/year-3/8.06/8-06-problem-set-8.mdx. Date: 2026-12-04.

What I checked first: every statement still asks what its answer box checks, and every choice keeps its right/wrong status. 1(a) `p1-gamma` (three mistake notes, signs kept: "de bra geeft geen extra term"); 1(b) `p1-same` ("zijn dezelfde toestand, de fase inbegrepen: de twee veranderingen heffen elkaar op" right). 2(a) `p2-waves` ("de s-golf en de p-golf (l = 0 en 1)" right), `p2-tan0`, `p2-d1`; 2(b) `p2-dsdo` (four notes); 2(c) `p2-s0`, `p2-s1`; 2(d) `p2-peak`, `p2-why` ("δ₀ = π/2, dus σ₀ is zo groot als één partiële golf toelaat" right); 2(e) `p2-imf`. 3(a) `p3-tan` ("een aantrekking trekt de golf naar binnen, dus δ₀ moet daar positief zijn"); 3(b) `p3-a` ("een ondiepe aantrekkende put heeft een positieve faseverschuiving en een negatieve verstrooiingslengte"), `p3-zero`, `p3-unit` (choice 2 right); 3(c) `p3-thresh` ("γb = (n + 1/2)π, waar de verstrooiingslengte oneindig is" right), `p3-count`; 3(d) `p3-ab`; 3(e) `p3-c`. 4(a) `p4-tan` ("een afstotende schil duwt de golf naar buiten, dus δ₀ moet daar negatief zijn"; "Hier springt de helling omhoog"); 4(b) `p4-a` ("een afstoting heeft een positieve verstrooiingslengte"); 4(c) `p4-res`, `p4-sig` ("het de niveaus zijn van een deeltje dat in een bol met straal R is opgesloten" right). 5(a) `p5-f` ("een afstotende potentiaal (β positief) geeft een negatieve Bornamplitude"), `p5-sig`; 5(b) `p5-ruth`; 5(c) `p5-rate`; 5(d) `p5-n`, `p5-inc`, `p5-ds`, `p5-count`. 6(a) `p6-g` (choice 4 right); 6(c) `p6-born`, `p6-exact`, `p6-ten`. Choice counts (4, 4, 4, 4, 4, 4, 5) and the seven `answer` indices are identical to the English.

Directions checked against the English: attractive/repulsive (484, 513, 551, 601, 844, 847, 880, 904, 1051, 1097, 1483), "net onder $n\pi$ ... heel snel met $\pi$ stijgt als $kR$ naar $n\pi$ toe groeit" (931), "Net onder kR = nπ" (title 969), "iets onder $n\pi$" (975), "Ruim onder $\varepsilon_r$ ... klein en positief", "van onderen ... naar $+\infty$ ... terug vanaf $-\infty$" (975), "iets omlaag verschoven" (1005), "iets onder $3\pi/2$" (537), "net boven $\tfrac32\pi$" (677), "iets groter dan $\pi/2$" (745), "Ver onder de piek is de p-golf nog kleiner, maar ver erboven ..." (383), "ver onder één" (1205), "minder dan 10% te groot", "boven $10$ keer" (1413, 1477), "ongeveer 49 keer zo zwaar" (1285), "naar rechts aan de rechterkant en naar links aan de linkerkant" (1321), "een golf die naar de bron toe loopt" (1351). The ", die …" clauses read the right way round except the three ambiguous ones in findings 3 to 5.

Tools: `parity.py . 8-06-problem-set-8`: OK. A script count of choices and answer indices (above), the 872 inline formulas, 68 `tex` attributes and 69 mistake `expr`s gives the same numbers on both sides; parity checks values, tolerances, ids, points, cite and at. The only change inside maths-like text is the Plot point labels "4.49"/"7.73" → "4,49"/"7,73" (prose labels, decimal comma: right). Decimal comma in prose (1,57; 4,71; 7,85; 11,00 in the caption at 575; 4,6% at 804; 19,32 and 196,97 at 1217; 3,73 and 3,71 at 1279); no decimal comma inside maths. No em dashes, no "Vind" (1373 "vind je" is not an imperative), "hen" only for Alice and Bob (67), no "positie", "tempo", "draagt", "in feite"; "49 keer zo zwaar" right.

Spotcheck: the three bracket hits are false positives: "unitariteit per partiële golf (partial-wave unitarity)" (527) is the first use of the term (318 has only "één term per partiële golf"), "(onze keuze van normering)" (709) and "(onze toevoeging)" (1413) are asides, not term brackets. The nine "maths as plain text" hits (220 "Kleine k", 272 "Uitgedrukt in k", 276, 959, 963, 969, 973, 1003, 1331) are copied from the English titles and labels (250, 302, 306, 989, 993, 999, 1003, 1033, 1361): report to the English side, nothing to fix here.

The terms asked about:
- "de verstrooiingslengte (scattering length)" (summary, then 523 on): good, the standard Dutch term.
- "het effect van Ramsauer en Townsend (Ramsauer-Townsend effect)" (summary, 527): decision 2. Good.
- "de gebonden toestand aan de drempel" for "threshold bound state" / "bound states at threshold" (summary with bracket, 611, 627, 728, titles): good and consistent; "de toestand aan de drempel" for "threshold state" (629, 632, 661) follows it.
- "de deltaschil (delta shell)" (bracket in the label at 820, then 874, 915): good; the title and Exercise title keep MIT's "een schil van een deltafunctie" (shell of delta function), which is right for MIT's own wording.
- "het verstrooiingscentrum (scatterer)" (1154, then throughout 5(c)): follows the TERMEN row (phase-shifts-integral-scattering-equation). Good; "verstrooier" would be a coinage.
- "de elektrische constante (electric constant)" (notation paragraph): see finding 7; the other Dutch pages use "de elektrische veldconstante (electric constant)", the Binas name.
- "een frontale nadering" for "a head-on approach" (1144): good. The particle never touches the nucleus, so "nadering" is more accurate than "botsing"; 1285 says the same in words ("recht op een goudkern af gaat").
- "zoals een dunne laag dat doet bij licht van één kleur" for "as a thin coating does for light of one colour" (953, a wrong choice): understandable and faithful. "een antireflectielaag" would name the effect, but the choice is meant as a plausible-sounding distractor, so the plain rendering is fine. Keep.
- "de herschaalde potentiaal (rescaled potential)" (1299, label 1301): as phase-shifts-integral-scattering-equation and born-approximation. Good.
- Also good: "de momentane eigentoestanden (instantaneous eigenstates)", "het optisch theorema (optical theorem)", "de voorwaartse amplitude (forward amplitude)", "de partiële werkzame doorsneden (partial cross sections)", "de unitariteitsgrens (unitarity bound)", "de aansluitvoorwaarde (matching condition)" (bracket in the label at 503, its first use), "de logaritmische afgeleide (logarithmic derivative)", "de golfgetaloverdracht (wave-number transfer)", "de benadering van Born in eerste orde (first Born approximation)", "de Bornamplitude (Born amplitude)" (bracket in the label after the mistake note: right, no bracket in a note), "de botsingsparameter (impact parameter)", "de invallende flux (incident flux)", "de ruimtehoek (solid angle)", "het doelwit (target)", "de dwarsdoorsnede" only for the beam's area (1158, 1168, 1199: the settled use), "aantal(len) per seconde", "de Greenfunctie (Green's function) voor uitgaande golven", "de kansstroom (probability current)", "de reflectieamplitude (reflection amplitude)", "de reeks van Born (Born series)", "de meetkundige reeks (geometric series)", "barn per steradiaal".

Brackets: at the first use from the top (summary first: adiabatische stelling, verstrooiing, momentane eigentoestanden, verstrooiingsamplitude, s-golf, resonantie, p-golf, optisch theorema, bolvormige put, verstrooiingslengte, Ramsauer en Townsend, gebonden toestanden aan de drempel, schil, harde bol, benadering van Born, werkzame doorsnede van Rutherford, alfadeeltjes, reflectiecoëfficiënt; then intro, notation and body), basic terms too (hamiltoniaan, ontaard, impuls, golfgetal, potentiaal, radiale functie, eigenwaarde, vergelijking van Schrödinger, kinetische energie, kernen, deltafunctie, bindingsenergie). None in choice texts or mistake notes, none stacked; one inside an aside (finding 1).

| # | Place (line, section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 151, Problem 2 statement: "($\Gamma$ is een dimensieloos getal, $k_0$ een golfgetal (wavenumber) en $\beta$ een volume.)" | minor | A term bracket inside a bracketed aside (Linux note: never). | Make the aside its own sentence: "Hierbij is $\Gamma$ een dimensieloos getal, $k_0$ een golfgetal (wavenumber) en $\beta$ een volume." |
| 2 | 830, 4(a) hint: "Buiten de schil is het deeltje vrij: $u = A\sin(kr)$ binnen en $u = \sin(kr + \delta_0)$ buiten." | minor | "Buiten de schil" reads as "outside the shell", which clashes with "binnen" in the same sentence; the English "Away from the shell" means everywhere except on it. | "Behalve op de schil is het deeltje vrij: ..." (or "Overal behalve op de schil ...") |
| 3 | 359, 2(d) choice 4: "een oneindige werkzame doorsnede, die alleen de p-golf weer eindig maakt" | minor | "die" after two de-nouns can be read as "which makes only the p wave finite again"; the English is "which only the p wave makes finite". The choice stays wrong either way. | "een oneindige werkzame doorsnede, die pas door de p-golf weer eindig wordt" |
| 4 | 729, 3(d) solution: "het kenmerk van de ene gebonden toestand die de put inmiddels heeft" | minor | "die de put ... heeft" after two de-nouns can be read either way (Linux note: recast). | "het kenmerk van de ene gebonden toestand die er inmiddels in de put zit" |
| 5 | 562, 3(b) idea: "Ze is het punt waar de rechte lijn die $u$ buiten de put volgt, de as zou snijden." | minor, optional | "die $u$ ... volgt" can be read as "the line that follows $u$"; the English says $u$ follows the line. | "Ze is het punt waar de rechte lijn waarlangs $u$ buiten de put loopt, de as zou snijden." |
| 6 | 778, 3(e) solution: "en bij $qb = \pi/2$ heeft de functie $q\cot(qb)$ de helling $-\pi/2$" | minor | English "near $qb = \pi/2$"; the slope is used over a neighbourhood (the two values of $q$ differ), so "rond" keeps the sense. | "en rond $qb = \pi/2$ heeft de functie ..." |
| 7 | 20, notation paragraph: "de elektrische constante (electric constant) $\epsilon_0 = ...$" | minor | The other Dutch pages (two uses with the same bracket) write "de elektrische veldconstante (electric constant)", the Binas name for $\epsilon_0$. | "de elektrische veldconstante (electric constant) $\epsilon_0 = ...$" |
| 8 | 1138, 5(b) solution: "(Dat de benadering van Born in eerste orde het exacte antwoord geeft, is bijzonder voor de $1/r$-potentiaal.)" | minor | "bijzonder voor" is a calque of "special to". | "(... is eigen aan de $1/r$-potentiaal.)" or "(... geldt alleen voor de $1/r$-potentiaal.)" |
| 9 | 959, step title "Weg van kR = nπ: een harde bol" | minor | "Weg van" is a calque of "Away from" (reads as "gone from"). | "Ver van kR = nπ: een harde bol" |
| 10 | 1215, 5(d): "en dat elk maar één keer verstrooit" | minor | "maar" for "only": the course's rule is "slechts" (PS6 finding 3, PS7 finding 8). ("maar net gebonden" at 677, 745, 804 is the idiom for "barely" and may stay.) | "en dat elk slechts één keer verstrooit" |
| 11 | 1011, 4(c) check: "Bij de wortel van $\tan x = -x/\lambda$" | minor, optional | "de wortel van" a transcendental equation reads as a square root to many readers; "de oplossing" is the usual word here. | "Bij de oplossing van $\tan x = -x/\lambda$" |

Counts: 0 errors, 11 minor (2 of them optional).

Note to the term list: TERMEN has two rows for "Gaussian units" that disagree: the main list (965) and the row at 3311 give "de Gausseenheden" ("not Gaussische eenheden"), while Account B's 8-05-problem-set-11 row (3601) gives "Gaussische eenheden". This page writes "de Gaussische eenheden" (1107, 1144), following Account B's row; not flagged as a finding, but the owner should settle one form.

Proposed TERMEN rows (Account B, 8-06-problem-set-8):
| scattering length; Ramsauer-Townsend effect | de verstrooiingslengte; het effect van Ramsauer en Townsend | decision 2 | 8-06-problem-set-8 |
| threshold bound state / bound state at threshold; threshold state | de gebonden toestand aan de drempel; de toestand aan de drempel | | 8-06-problem-set-8 |
| delta shell; shell of delta function (MIT's title) | de deltaschil; een schil van een deltafunctie | | 8-06-problem-set-8 |
| rescaled potential | de herschaalde potentiaal | as the lessons | 8-06-problem-set-8 |
| head-on approach | een frontale nadering | | 8-06-problem-set-8 |
| electric constant (ε₀) | de elektrische veldconstante | Binas; as the other Dutch pages | 8-06-problem-set-8 |
| incident flux; counting rate; thin target | de invallende flux; het aantal per seconde; het dunne doelwit | | 8-06-problem-set-8 |
| cross-sectional area (of a beam) | de dwarsdoorsnede | "de werkzame doorsnede" for the scattering quantity | 8-06-problem-set-8 |
| reflection amplitude; probability current | de reflectieamplitude; de kansstroom | | 8-06-problem-set-8 |
| Gaussian units | owner to settle: "de Gausseenheden" (main list, 3311) or "Gaussische eenheden" (3601) | | 8-06-problem-set-8 |
| away from (a value) | ver van | never "weg van" | 8-06-problem-set-8 |

## Resolution (2026-12-04, by the translator)

All 11 findings fixed in content-nl/year-3/8.06/8-06-problem-set-8.mdx as suggested, the two optional ones included; no tex, inline maths, value, expr, id, cite, at or digit changed; status stays draft. Parity: OK.

1. Problem 2 statement: the aside became its own sentence: "Hierbij is $\Gamma$ een dimensieloos getal, $k_0$ een golfgetal (wavenumber) en $\beta$ een volume."
2. 4(a) hint: "Buiten de schil is het deeltje vrij" → "Behalve op de schil is het deeltje vrij".
3. 2(d) choice 4: "die pas door de p-golf weer eindig wordt".
4. 3(d) solution: "de ene gebonden toestand die er inmiddels in de put zit".
5. 3(b) idea: "de rechte lijn waarlangs $u$ buiten de put loopt".
6. 3(e) solution: "en rond $qb = \pi/2$ heeft de functie ...".
7. Notation paragraph: "de elektrische veldconstante (electric constant)".
8. 5(b) solution: "is eigen aan de $1/r$-potentiaal."
9. 4(c) step title: "Ver van kR = nπ: een harde bol".
10. 5(d): "en dat elk slechts één keer verstrooit".
11. 4(c) check: "Bij de oplossing van $\tan x = -x/\lambda$".

TERMEN rows proposed by the review are left for the orchestrator (TERMEN.md not edited).
