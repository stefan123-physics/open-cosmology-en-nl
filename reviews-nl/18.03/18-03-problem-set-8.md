Reviewer: Claude Opus 5.5. Pair: content/year-2/18.03/18-03-problem-set-8.mdx / content-nl/year-2/18.03/18-03-problem-set-8.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 29(a): the four boxes (choice for diagram 1, $F(s)$ for $e^{-t}\sin 4t$, choice for diagram 3, $F(s)$ of the box function "voor $s \ne 0$" with $b > 0$); 29(b)(i) $p(s)$ and $W(s)$; 29(b)(ii) the real part of the poles and the imaginary part of the upper pole; 29(b)(iii) $\omega_r$ "in drie decimalen"; 29(b)(iv) the cut plane (choice) and the height over $s = i\sqrt2$ "in twee decimalen"; 32(a) the slowest exponential, the cosine solution, its derivative, the kinds of damping; 32(b) the companion matrix (choice) and the bottom left entry; 32(c) $y/x$ along both trajectories; 32(d) $x(t)$ and the zero "in drie decimalen"; 32(e) the first entry for the crossing at $t = a$; 32(f) $x(t)$, $y(t)$, the first later crossing (3 decimalen) and the turning (choice); 33(a), (b) the eigenvalues "grootste/kleinste", "negatieve/positieve" and the named eigenvector entries; 33(b) direction (choice); 33(c) the trajectory (choice). All match the English, with the same conditions and precision, and every choice keeps its truth value. Every mistake hint says what the English one says. parity.py: OK. plain-maths.mts: 0 plain-text formulas, 0 TeX errors on both pages.

The terms I was asked to judge:
- "de cirkelfrequentie": right here. The English page says "circular frequency" throughout and glosses it once as "(angular frequency, in radians per unit of time)"; the Dutch mirrors that with "cirkelfrequentie (circular frequency) $\omega$ (hoekfrequentie, in radialen per tijdseenheid)", which fits the decision (ω is de hoekfrequentie, "cirkelfrequentie" only to translate "circular"). Keep. Its first use is in the choices of p29-a-1 and a mistake hint; the bracket in the solution is acceptable, since putting it on the (right) first choice is ruled out.
- "de eigencirkelfrequentie (natural circular frequency)": understandable but a rare compound, and the same quantity $\omega_0 = \sqrt{k/m}$ is "de eigenfrequentie (natural frequency)" in damped-oscillations and resonance-and-beats. Finding 6.
- "de begeleidende matrix" (companion matrix): the standard Dutch term. Keep.
- "het pooldiagram": good, transparent, bracketed at first body use. Keep.
- "de amplituderesponskromme": long but regular, bracketed, reads well. Keep.
- "de terugblikopgave (throwback problem)": good; but "de terugblik" already appears unbracketed in the introduction (finding 1).
- "de haak" (hook): good, natural. Keep.
- "het voorwerp" (artifact): good and natural for a find at a dig; "het artefact" would also be right. Keep.
- "de exponentiële verschuivingsformule (exponential shift rule)": the Dutch term is right for what is meant (the Laplace rule $e^{-t/2}$: $s \to s + \frac12$ is the site's "exponential shift formula"; "verschuivingsregel" is the operator rule $p(D)(e^{at}u)$), but the bracket now quotes the English slip "rule". Finding 3 and the note on the English page.
- Also as decided or as in the reviewed lessons: "de demper", "de tik", "overgedempt/ondergedempt/kritisch gedempt", "de halfrechte (ray)", "de baan (trajectory)", "het fasevlak (phase plane)", "het spoor (trace)", "het zadelpunt (saddle)", "gestreept", "de stationaire respons", "de versterking (gain)", "sterft uit".

Spot check: four pronoun hits. Line 72 "de functie oneindig zijn" (no pronoun), line 154 "Differentieer w en kijk wat ze is" (ze = de snelheid, right), line 371 "gedeeld door zijn massa" (zijn = het systeem, right), line 863 "de grafiek van opgave 32(c). De oplossingen erlangs" (no pronoun): no findings. The hit "label has maths as plain text ['b']: b (iv)" is a Part label, not maths.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro: "(met de colleges 10 en 14 voor de terugblik in onderdeel (b))" | minor | First use of "terugblik" (throwback) from the top; the bracket only comes in the 29(b)(iii) hint. | "voor de terugblik (throwback) in onderdeel (b)"; the hint can keep "terugblikopgave (throwback problem)" or drop the bracket |
| 2 | 29(a) Answer p29-a-4 label: "De blokfunctie $f(t) = …$" | minor | Subject term without its English term at first use. | "De blokfunctie (box function) $f(t) = …$" |
| 3 | 29(b)(i) "De snelle manier": "de exponentiële verschuivingsformule (exponential shift rule) (de factor $e^{-t/2}$ maakt van $s$ het getal $s + \frac12$)" | minor | The bracket quotes "rule", which on this site is the operator rule (verschuivingsregel); two brackets in a row are also hard to read. "maakt van $s$ het getal $s + \frac12$" is stiff ($s + \frac12$ is an expression). Same phrase in the p29-a-2 hint "De factor e^(−t) maakt van s het getal s + 1". | "de exponentiële verschuivingsformule (exponential shift formula), waarbij de factor $e^{-t/2}$ $s$ vervangt door $s + \frac12$:" (after the English is corrected, see note); hint: "De factor e^(−t) vervangt s door s + 1." |
| 4 | 29(b)(i) "De snelle manier": "als een massa $m = \frac23$ aan een demper (dashpot) $b = \frac23$" | minor | The English says "damper" here, not "dashpot"; the bracket names a different English word. | "aan een demper (damper) $b = \frac23$" |
| 5 | 29(b)(ii) "Controleer de uitkomst": "het reële deel $-\frac12$ is de afnamesnelheid van $e^{-t/2}$"; Solution 29(a) "Het idee": "een groei- of afnamesnelheid" | minor | "decay rate" is "de vervalconstante (decay rate)" in the reviewed lessons; "afnamesnelheid" reads as the speed of a decrease. | "is de vervalconstante (decay rate) van $e^{-t/2}$"; "een groeisnelheid of een vervalconstante" |
| 6 | 29(b)(iii) "Controleer de uitkomst": "de eigencirkelfrequentie (natural circular frequency) $\sqrt{5/2} = 1.581$" | minor | Rare compound; the lessons call the same $\omega_0$ "de eigenfrequentie (natural frequency)". | "de eigenfrequentie (natural circular frequency) $\sqrt{5/2} = 1.581$" |
| 7 | 29(b)(i) mistake hint "De constante in de teller is de cirkelfrequentie 3/2 van de sinus, niet het omgekeerde ervan"; "Controleer de uitkomst": "En $p(1) = … = 3$, het omgekeerde." | minor | "reciprocal" is "de omgekeerde waarde"; "het omgekeerde" can also mean the opposite. | "…, niet de omgekeerde waarde ervan"; "…$= 3$, de omgekeerde waarde." |
| 8 | 29(a) "Diagram 1": "MIT maakt dat precies" | minor | Calque of "makes this precise". | "MIT maakt dat preciezer" or "MIT formuleert dat precies" |
| 9 | 29(b)(iv) statement: "een gele figuur als een doos … een groene figuur als een doos" | minor | Calque of "a figure like a box". | "een gele, doosvormige figuur … een groene, doosvormige figuur" |
| 10 | 29(b)(iv) Uitwerking "Het idee": "een tent die boven elke pool van $W$ door een paal wordt opgehouden" | minor | "opgehouden" also means delayed. | "… door een paal wordt omhooggehouden" |
| 11 | 29(b)(i) mistake hint: "Met kopcoëfficiënt 1"; 32(a) mistake hint: "De kettingregel levert …"; 32(a) Uitwerking "Het idee": "de basisoplossingen" | minor | Subject terms without their English term at first use. | "kopcoëfficiënt (leading coefficient)", "de kettingregel (chain rule)", "de basisoplossingen (basic solutions)" |
| 12 | 32(c) statement: "het $(x, y)$-vlak met een selectie van banen erin getekend" | minor | English word order; "selectie" is translation-ese. | "het $(x, y)$-vlak waarin een aantal banen is getekend" |
| 13 | 32(d) statement: "als het snijden gebeurt bij $t = 0$" | minor | Clumsy nominal "het snijden". | "als ze de $x$-as snijdt bij $t = 0$" |
| 14 | 32(d) "Controleer de uitkomst": "snijdt de $y$-as naar rechts gaand" | minor | Calque of "going right". | "gaat naar rechts door de $y$-as" |
| 15 | 32(e) first mistake hint: "moet de klok a terug worden gezet, niet vooruit" | minor | Split separable verb reads awkwardly. | "moet je de klok a terugzetten, niet vooruit" |
| 16 | 32(f) Answer label "Eerste latere doorgang door de $y$-as" and Formula `\text{eerste latere doorgang: }` | minor | "first later crossing" is "de eerstvolgende doorgang"; "eerste latere" is a calque. | "Eerstvolgende doorgang door de $y$-as: $t =$ (3 decimalen)"; `\text{eerstvolgende doorgang: }` |
| 17 | 32(f) "Door de $y$-as gaan": "dichter bij de oorsprong met de factor $e^{-2\pi/3} = 0.123$" | minor | "met de factor" after "dichter bij" is unclear (closer by adding?). | "een factor $e^{-2\pi/3} = 0.123$ dichter bij de oorsprong" |
| 18 | 33(a) and 33(b) "Controleer de uitkomst": "Werk uit:" | minor | "Multiply out" is a product to compute; "Werk uit" is vague. | "Vermenigvuldig uit:" |

Overall: a faithful and accurate translation with no meaning, maths or number errors; every statement, choice and mistake hint asks and says what the English does, with the same conditions and precision. The requested terms are good ("cirkelfrequentie" is right because the English says "circular frequency"; "begeleidende matrix", "pooldiagram", "amplituderesponskromme", "haak", "voorwerp" are fine); the exceptions are "eigencirkelfrequentie", where the lessons' "eigenfrequentie" is better, and the "(exponential shift rule)" bracket, which follows a slip on the English page. The other findings are style: a few missing English brackets, "afnamesnelheid" for decay rate, and some calques.

Note on the English page (not a finding on the Dutch): the titles, labels and captions are correct TeX (plain-maths.mts: 0 plain-text formulas, 0 TeX errors) and say what the content requires; answer choices (e^t, y = x/4, [0 1; 3 4], …) stay plain text as on earlier sets. One wording slip: 29(b)(i) "The quick way" says "the exponential shift rule" for the Laplace rule $\mathcal{L}(e^{at}f) = F(s - a)$, which the site elsewhere (laplace-transform-introduction, Problem Set 7) calls the "exponential shift formula"; "rule" is the operator rule $p(D)(e^{at}u)$. Suggest "the exponential shift formula" in English, and the Dutch bracket to match (finding 3).

## Resolution (2026-12-03, by the translator)

- 1: applied: "voor de terugblik (throwback) in onderdeel (b)"; the hint now says "terugblikopgave" without a bracket.
- 2: applied: "De blokfunctie (box function) $f(t) = …$".
- 3: applied, together with the English page ("the exponential shift rule" is now "the exponential shift formula" in 29(b)(i)): "de exponentiële verschuivingsformule (exponential shift formula), waarbij de factor $e^{-t/2}$ $s$ vervangt door $s + \frac12$:"; hint p29-a-2: "De factor e^(−t) vervangt s door s + 1."
- 4: applied: "aan een demper (damper)".
- 5: applied (orchestrator decision): "de vervalconstante (decay rate) van $e^{-t/2}$"; "een groeisnelheid of een vervalconstante".
- 6: applied (orchestrator decision): "de eigenfrequentie (natural circular frequency)". "cirkelfrequentie" stays where the English says "circular frequency".
- 7: applied: "niet de omgekeerde waarde ervan"; "$= 3$, de omgekeerde waarde."
- 8: applied: "MIT formuleert dat precies".
- 9: applied: "een gele, doosvormige figuur", "een groene, doosvormige figuur".
- 10: applied: "omhooggehouden".
- 11: applied: "kopcoëfficiënt (leading coefficient)", "de kettingregel (chain rule)", "de basisoplossingen (basic solutions)".
- 12: applied: "het $(x, y)$-vlak waarin een aantal banen is getekend, is het fasevlak".
- 13: applied, as "als ze die as snijdt bij $t = 0$" ("die as" refers to the $x$-as of the previous sentence; the suggested "$x$-as" would add inline maths that the English does not have, and parity.py fails on it).
- 14: applied: "gaat naar rechts door de $y$-as".
- 15: applied: "moet je de klok a terugzetten, niet vooruit".
- 16: applied: label "Eerstvolgende doorgang door de $y$-as" and `\text{eerstvolgende doorgang: }`.
- 17: applied: "een factor $e^{-2\pi/3} = 0.123$ dichter bij de oorsprong".
- 18: applied: "Vermenigvuldig uit:" (twice).

Nothing an answer box checks was changed. translatedFrom refreshed to "a73a4576c272".

parity.py: OK. spotcheck.py: the same four pronoun hits as in the review (all correct) and the Part label "b (iv)". plain-maths.mts: 0 plain-text formulas, 0 TeX errors (English and Dutch). status: draft.
