Reviewer: Claude Opus 5.5. Pair: content/year-2/8.03/8-03-problem-set-3.mdx / content-nl/year-2/8.03/8-03-problem-set-3.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a): $\ddot\theta_1$ and $\ddot\theta_2$ in $\theta_1$, $\theta_2$, $\omega_0$, $\alpha$; 1(b): $\omega_1^2$ the lower, $\omega_2^2$ the higher, amplitude ratios not asked; 1(c): the limit of $\omega_1^2/\omega_0^2$; 1(d): the choice (four choices, order kept, answer 0 = "Beide frequenties naderen tot ω₀"); 2(a): $\omega_1^2$ for equal charges, $\omega_2^2$ for opposite charges, with the sign conventions of $M$ and of the currents kept; 2(b): the choice for the lower-frequency mode (answer 0 = "Gelijk en in dezelfde omloopzin"); 2(c) self-marked; 3(a): $\ddot x_1$; 3(b): $\omega^2$ of the oscillating modes, then the count of different values with zero included (answer 1 = "2"); 3(c): the choice (answer 1 = the whole ring turning at constant speed); 4(a): $\ddot y_1$ with $h$ as $A\cos\omega t$, $\ddot y_2$; 4(b): $B_1$, $B_2$; 4(c): the two values of $\omega^2/\omega_0^2$ and $B_2/B_1$ of the lower mode; 5(a), 5(b), 5(c): as in English, with $B_1$, $B_2$ in $\omega_0$, $\omega_d$, $\Delta$. All match, and every mistake hint says what the English one says. parity.py: OK. translatedFrom "30e35abea4bf" equals `nl:hash`. plain-maths.mts: 0 plain-text formulas, 0 TeX errors on both pages.

spotcheck.py: one hit, line 110 "de matrix zijn (1 + α)": false alarm, "zijn" is the verb of "De diagonaalelementen", not a possessive.

The terms I was asked to judge:
- "de omloopzin (sense)" (Problem 2, statement, hints and choices): TERMEN has "sense of circulation: de omloopzin" (8-02-problem-set-7), and it is the usual Dutch word for the sense in which a current goes round a loop. The decision "draairichting, never de zin" is about the sense of a rotation, and Problem 3 does use "dezelfde draairichting". Keep.
- "de inschakelbeweging (start-up motion)" (4(b) hint 1): see finding 3.
- "een mathematische slinger (simple pendulum)" (1(a) check, 1(d)): the standard Dutch term for a point mass on a massless rod or string; first use in 8.03, bracket present. Keep.
- "een trillingsdemper (vibration absorber)" (4(b) "De schets"): the usual Dutch name (also "dynamische trillingsdemper") for exactly this device, even when it has no damping. Keep.
- "de verwisselingsmatrix (swap matrix)" and "de spiegelmatrix" (2(c)): "verwisselingsmatrix" is clear and fits "de verwisseling" of Lesson 7; "spiegelmatrix" differs from Problem Set 4's "spiegelingsmatrix" (and the decision "reflection: de spiegeling"): finding 5.
- "het modenummer (mode number)" (5(b) check): finding 4.
- Units arguments: "Elke term heeft de dimensie van hoek per seconde in het kwadraat" (1(a)) and "Deze verhouding heeft de dimensie van één gedeeld door een frequentie in het kwadraat" (5(c) mistake hint): both correct and as unambiguous as the English. Keep.
- "De bovenste staaf houdt beide massa's omhoog" (1(a) mistake hint, English "carries the weight of both masses"): same physics, natural Dutch, and the first hint already says "die beide massa's draagt". Keep.
- "als de andere bijna niets weegt" (1(d) hint, "has almost no weight"): faithful and natural. Keep.
- "Een dubbele slinger (double pendulum)" as the Exercise title: it is the first use in the body (problem-set summaries carry no brackets, as in Sets 1, 2 and 4), and Problem Set 1 has the same pattern ("De slinger (pendulum)"). Keep.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 2(b) Step "Controleer de uitkomst": "Als het teken van $M$ omkeert, wisselt de koppeling tussen eigentrilling en frequentie om." | minor | "pairing" rendered as "koppeling", the word this page uses for the coupling of the circuits; a reader can take it as "the coupling swaps". | "Als het teken van $M$ omkeert, wisselen de twee eigentrillingen van frequentie." |
| 2 | 2 statement: "Beide stromen tellen positief in dezelfde omloopzin rond hun lus" | minor | "tellen positief" reads as "count as positive (matter)"; the English is "are counted positive". | "Beide stromen worden positief geteld in dezelfde omloopzin rond hun lus" |
| 3 | 4(b) hint 1: "Nadat de inschakelbeweging (start-up motion) is weggestorven" | minor | The 8.03 decision for this motion is "het inschakelverschijnsel" (Lesson 3, driven-oscillators-resonance); a second coinage for the same thing. | "Nadat het inschakelverschijnsel (start-up motion) is weggestorven" |
| 4 | 5(b) Step "Controleer de uitkomst": "voor het modenummer (mode number) $n = 1, 2$" | minor | Problem Set 4 renders "mode number" as "het nummer van de eigentrilling", in line with the decision "eigentrilling" for mode; "modenummer" brings back "mode". | "voor het nummer $n = 1, 2$ van de eigentrilling (mode number)" |
| 5 | 2(c) Step "De symmetrie": "(Daar heeft de spiegelmatrix mintekens" | minor | Problem Set 4 has "de spiegelingsmatrix", and the decided term for the symmetry is "de spiegeling". | "(Daar heeft de spiegelingsmatrix mintekens" |
| 6 | 2 hint 1: "De spoel $L$ en de koppeling maken allebei een emk" | minor | First use of "koppeling" without "(coupling)", as Lesson 5 and Problem Set 4 have it. | "De spoel $L$ en de koppeling (coupling) maken allebei een emk (emf)" |
| 7 | 2(a) Step "De vergelijkingen": "de analogie (analogy) met een massa aan een veer" | minor | First use of "veer" without "(spring)" (Problem Set 1, Lessons 3 and 5 bracket it); "analogie" is an ordinary word and needs no bracket. | "de analogie met een massa aan een veer (spring)" |
| 8 | 4(c) statement: "Lees zonder het probleem zonder aandrijving op te lossen de eigenfrequenties af" | minor | Two "zonder" in a row and no commas make the sentence hard to parse. | "Lees, zonder het probleem zonder aandrijving op te lossen, de eigenfrequenties af" or "Lees de eigenfrequenties af zonder het onaangedreven probleem op te lossen" |
| 9 | 4(c) Step "Controleer de uitkomst": "Vul de vorm $(1, 1.618)$ in de vergelijking zonder aandrijving van massa 2 in" | minor | Word order makes "van massa 2" attach to "aandrijving". | "Vul de vorm $(1, 1.618)$ in de vergelijking van massa 2 zonder aandrijving in" |
| 10 | 1(d) Solution "Het idee": "vergelijk met wat de twee slingers, één met een lichte massa, elk afzonderlijk zouden doen" | minor | "één met een lichte massa" is an added interpretation of "light-mass pendulums" and reads awkwardly. | "vergelijk met wat de twee slingers elk afzonderlijk zouden doen" |
| 11 | 2(c) Solution "Het idee": "De twee identieke kringen verwisselen verandert de vergelijkingen niet." | minor | An infinitive group as subject without "het" reads clumsily. | "Het verwisselen van de twee identieke kringen verandert de vergelijkingen niet." |
| 12 | 2(a) Step "De twee eigentrillingen": "Elk is de vergelijking van een harmonische oscillator" | minor | "Elk" alone as subject is a calque of "Each is". | "Beide zijn de vergelijking van een harmonische oscillator" |
| 13 | 5(a) mistake hint 2: "Deel de kracht door m en houd de 1/a." | minor | "houd de 1/a" is a calque of "keep the 1/a". | "Deel de kracht door m en laat de factor 1/a staan." |

Overall: a faithful and accurate translation; every statement, choice and mistake hint asks and says what the English does, and the physics wording (signs of the spring and rod forces, "tegengesteld aan het ophangpunt", the stretches, "in fase / in tegenfase", the limits of Problem 1) is right throughout. No errors; the findings are one ambiguous word ("koppeling" for pairing), three terms against earlier 8.03 pages (inschakelverschijnsel, nummer van de eigentrilling, spiegelingsmatrix), two missing term brackets and seven small wordings.

Note on the English page (not a finding on the Dutch): the one change, the 4(b) Plot caption "The amplitude of the upper mass ($B_1$, solid) and the lower mass ($B_2$, dashed) in units of $A$, as functions of the driving frequency in units of $\omega_0$, …", is correct TeX, uses the page's own symbols ($B_1$, $B_2$ as in the Formula "Hanging masses: steady-state amplitudes", $A$, $\omega_0$) and does not change the meaning; the curve labels "B1"/"B2" and the axis labels rightly stay plain. No calcs `shown` string copies the caption. plain-maths.mts reports 0 plain-text formulas and 0 TeX errors on the English page; the Dutch caption carries the same maths.

Term-list note: add "simple pendulum: de mathematische slinger", "vibration absorber: de trillingsdemper", "swap matrix: de verwisselingsmatrix", "mirror matrix: de spiegelingsmatrix", "mode number: het nummer van de eigentrilling", "golden ratio: de gulden snede".

## Resolution (2026-12-03, by the translator)

- 1: applied: "Als het teken van $M$ omkeert, wisselen de twee eigentrillingen van frequentie."
- 2: applied: "Beide stromen worden positief geteld in dezelfde omloopzin (sense) rond hun lus"; "de omloopzin" stays (orchestrator decision).
- 3: applied (orchestrator decision): "Nadat het inschakelverschijnsel (start-up motion) is weggestorven".
- 4: applied (orchestrator decision, as Problem Set 4): "voor het nummer $n = 1, 2$ van de eigentrilling (mode number)".
- 5: applied (orchestrator decision): "(Daar heeft de spiegelingsmatrix mintekens".
- 6: applied: "De spoel $L$ en de koppeling (coupling) maken allebei een emk (emf)".
- 7: applied: "de analogie met een massa aan een veer (spring)".
- 8: applied: "Lees, zonder het probleem zonder aandrijving op te lossen, de eigenfrequenties af".
- 9: applied: "in de vergelijking van massa 2 zonder aandrijving in".
- 10: applied: "vergelijk met wat de twee slingers elk afzonderlijk zouden doen".
- 11: applied: "Het verwisselen van de twee identieke kringen verandert de vergelijkingen niet."
- 12: applied: "Beide zijn de vergelijking van een harmonische oscillator".
- 13: applied: "Deel de kracht door m en laat de factor 1/a staan."

Nothing an answer box checks was changed; the English caption edit and translatedFrom "30e35abea4bf" are kept.

parity.py: OK. spotcheck.py: two hits, both false: line 110 "de matrix zijn (1 + α)" (the verb of "De diagonaalelementen"), and "bracket 'eigentrilling (mode number)' is not at the first use" (the bracket belongs to the phrase "het nummer … van de eigentrilling", not to "eigentrilling", which is bracketed in the intro). status: draft.
