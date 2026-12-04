Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/8-07-problem-set-10.mdx / content-nl/year-4/8.07/8-07-problem-set-10.mdx.

**Answer boxes first.** I checked every Dutch statement part by part against what its box checks: 1(a) the size of $E$ on the plane $z = 0$; 1(b) $F_z$ on the upper charge, equal charges; 1(c) $F_z$ with the lower charge $-q$; 2(a) $\mathcal P_y$ in terms of $Q$, $B$, $d$ and in units of $10^{-10}$ kg m/s; 2(b) $F_y$ on the wire; 2(c) the impulse on the capacitor (choice order kept, "Q d B langs +ŷ, ..." second); 3(a) $m$ and $B_{\text{in}}$; 3(b) $E_\phi$ and $\tau_z$; 3(c) $I_{\text{mag}}$; 3(d) $U_{\text{mag}}$; 3(e) $L_z$; 4(a) and 4(b) $P$ in μPa; 4(c) the force in units of $10^8$ N; 5(a) $\langle T_{zz}\rangle$ and the other components (order kept, "allemaal nul: ..." fourth); 5(b) $\langle F_z\rangle$; 5(c) $|\langle T_{zz}\rangle|$ in μPa; 6(a) $R$; 6(b) $T$; 6(c) $R$ as a decimal; 7(a) the added term (order kept); 7(b) the power on one monopole (order kept); 7(c) energy conservation with the plus sign (order kept; the label "Met het plusteken geldt voor het behoud van energie:" with choices beginning "het faalt" / "het werkt nog steeds" reads correctly). Ids, values, units, tolerances, scale, expr, vars, names, choice order and mistake expressions are unchanged; every mistake note explains its own wrong expression and carries no English-term bracket. "Zo geef je antwoord" keeps the typing names (`pi`, `eps0`, `mu0`, `w`, `wd`, `th`, `b`, `E0`). The radiation-pressure formula translates its `\text{}` words ("volledige absorptie", "volledige reflectie").

Then the language: frontmatter, introduction, notation paragraph, every Exercise and Step title, Formula labels, hints, solutions and mistake notes. Terms follow the term extract and earlier pages: "de behoudswetten", "de impuls (momentum)", "het impulsmoment", "de stoot (impulse)" (decision 6), "de naar buiten gerichte normaal", "de puntlading", "de halve bol", "de wet van Coulomb", "de plaatcondensator", "de ontladingsstroom", "de hoeksnelheid", "het magnetisch dipoolmoment", "de randvoorwaarden", "het krachtmoment (torque)" (decision 18), "de arm" (TERMEN "lever arm"), "het traagheidsmoment", "de hoekversnelling", "de impulsdichtheid", "de intensiteit", "de stralingsdruk", "de impulsstroomdichtheid (momentum flux)" (TERMEN), "het grensvlak (interface)", "verliesvrij", "de brekingsindex", "de reflectiecoëfficiënt / transmissiecoëfficiënt", "de stelling van Poynting", "de rotatievergelijkingen", "de Kroneckerdelta", "de Aarde" and "de Zon" with capitals. Numbers in prose use the decimal comma (4,54 and 9,08 μPa; 3,00); numbers inside maths keep the point.

The translator's choices asked about:
- "de spanningstensor van Maxwell" for "the Maxwell stress tensor": right; TERMEN has "stress tensor: de spanningstensor", and decision 1 gives the "van" form for a named tensor. "De spanning op het vlak" (Step title) and "de gemiddelde spanning" for "stress" follow from it and read correctly in context.
- "de trekspanning" for "tension": right; TERMEN (cosmological-constant) has "tension (negative pressure): de trekspanning, not spankracht", and the pairing "een trekspanning, geen druk" keeps the physics.
- "de bolzone" for "a band of the sphere": right; an infinitesimal band between $\theta$ and $\theta + d\theta$ is a spherical zone (TERMEN, 18.01 Set 2), and it is used consistently in hint and Step.
- "de breedtecirkel" for "circle of latitude": right, as TERMEN (sphere-metrics).
- "ampère maal meter" for "ampere-metres": right and a good catch: "ampèremeter" is the instrument (TERMEN "ammeter: de stroommeter, ook: de ampèremeter"), so the written-out product avoids a misreading.
- The bracketed asides rewritten as sentences or colon clauses (Problem 7's notation remark, now a sentence before the colon; the 5(c) and 1 definitions): meaning and order are unchanged, and no term bracket sits inside a bracket or directly before another.

Plain maths in the English labels, titles and captions: none found.

spotcheck.py hits, judged:
- "bracket 'binnen (omdat …)' is not at the first use": the English page's own aside "(since ...)"; a false hit.
- Line 533 "after 'de integraal' (check haar/die?)": the sentence "De energie is de integraal van ...; het homogene veld binnen en de dipool buiten zijn elk eenvoudig te integreren" has no pronoun for "de integraal"; a false hit.
- Lines 208 and 721, "label has maths as plain text": the units kg m/s and N after the maths; false hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction, second paragraph, "een opmerking van MIT, die we aanhouden"; Opgave 4, intro, "met een opmerking die we hieronder aanhouden"; Opgave 5, intro, "en houdt die aanwijzing aan" | minor | "aanhouden" for keeping a remark or instruction is unidiomatic (Set 8, finding 2, resolved with "overnemen"). | "een opmerking van MIT, die we overnemen"; "met een opmerking die we hieronder overnemen"; "en houdt zich aan die aanwijzing" |
| 2 | Opgave 1(a), hint, "Wegens de symmetrie heffen hun $z$-componenten elkaar op het vlak op." | minor | "elkaar op het vlak op" is awkward with two "op"s and first reads as "elkaar op het vlak". | "Wegens de symmetrie heffen hun $z$-componenten op het vlak elkaar op." |
| 3 | Opgave 3(e), first hint, "dus alleen de buitenkant telt" | minor | "de buitenkant" is the outer surface; meant is the region outside the sphere. | "dus alleen het gebied buiten de bol telt" |
| 4 | Opgave 3(e), "Het idee", "staat het radiale elektrisch veld dwars op" | minor | With a second adjective the fixed term inflects: "het radiale elektrische veld". | "Buiten staat het radiale elektrische veld dwars op het $\hat\theta$-deel ..." |
| 5 | Opgave 3(e), Step "Waarom langs $z$", "die gaan als $\cos\phi$ en $\sin\phi$"; Opgave 6(a), mistake note, "De intensiteit gaat als het kwadraat van de amplitude." | minor | "gaan als" calques "go as". | "die evenredig zijn met $\cos\phi$ en $\sin\phi$"; "De intensiteit is evenredig met het kwadraat van de amplitude." |
| 6 | Opgave 4, intro, "(de waarde op het Earth Fact Sheet van NASA van nu)" | minor | "van nu" for "today" is clumsy. | "(de huidige waarde op het Earth Fact Sheet van NASA)" |
| 7 | Opgave 4(b), Step "Controleer de uitkomst", "Dit is het meeste waarmee zonlicht kan duwen op een vlak oppervlak dat ernaar gericht is" | minor | Awkward. | "Dit is de grootste druk die zonlicht kan uitoefenen op een vlak oppervlak dat ernaar gericht is" |
| 8 | Opgave 4(c), "Het idee", "De impulsstroom van licht is zijn energiestroom gedeeld door $c$", and Opgave 5(c), "impulsstroomdichtheid (momentum flux)" | minor | One English term, two Dutch words; the bracket sits at the second use. TERMEN and the lesson electromagnetic-plane-waves-reflection use "de impulsstroomdichtheid". | "De impulsstroomdichtheid (momentum flux) van licht is zijn energiestroomdichtheid gedeeld door $c$" (or keep "impulsstroom"/"energiestroom" there and move the bracket); drop the bracket in 5(c). |
| 9 | Opgave 5(b), second hint, "Alleen het vlak van het oppervlak vóór het scherm", and second mistake note, "De naar buiten gerichte normaal van het vlak vóór het scherm" | minor | "face" as "het vlak" clashes with "het vlak $z = 0$" (the screen's plane); the Step itself says "het voorvlak". | "Alleen het voorvlak van het oppervlak, vóór het scherm, waar de golf aankomt, heeft velden."; "De naar buiten gerichte normaal van het voorvlak is $-\hat z$" |
| 10 | Opgave 5(a), "Bepaal het tijdgemiddelde (time average)" | minor | The term is first used in the introduction ("met tijdgemiddelde grootheden"), so the bracket comes late. | Introduction: "met tijdgemiddelde grootheden (time-averaged quantities)"; drop the bracket in 5(a). |
| 11 | Opgave 6, intro, "treft een vlak grensvlak (interface)" | minor | "een vlak grensvlak" repeats "vlak" and reads oddly. | "treft een plat grensvlak (interface)" |
| 12 | Opgave 7(b), Step "Controleer de uitkomst", "wat het veld verliest, winnen de monopolen" | minor | TERMEN (2026-12-01) avoids "winnen" for gaining a quantity; "krijgen erbij" is the listed form. | "wat het veld verliest, krijgen de monopolen erbij" |

Overall: an accurate translation. Every statement asks exactly what its box checks, and the physics is intact: the signs of $T_{zz}$ and of the force for equal and opposite charges (pressure versus tension), the direction of the stored and delivered momentum, Lenz's sign of $E_\phi$, the positive $I_{\text{mag}}$, the energy split two thirds to one third, and the work argument for the monopole force. The translator's term choices are all sound; the findings are idiom, one term inconsistency (impulsstroom / impulsstroomdichtheid) and late brackets, with no meaning errors.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "die we overnemen" (introduction), "die we hieronder overnemen" (Opgave 4), "en houdt zich aan die aanwijzing" (Opgave 5). |
| 2 | Applied: "heffen hun $z$-componenten op het vlak elkaar op." |
| 3 | Applied: "dus alleen het gebied buiten de bol telt." |
| 4 | Applied: "het radiale elektrische veld". |
| 5 | Applied: "die evenredig zijn met $\cos\phi$ en $\sin\phi$"; "De intensiteit is evenredig met het kwadraat van de amplitude." |
| 6 | Applied: "(de huidige waarde op het Earth Fact Sheet van NASA)". |
| 7 | Applied: "Dit is de grootste druk die zonlicht kan uitoefenen op een vlak oppervlak dat ernaar gericht is". |
| 8 | Applied: 4(c) "De impulsstroomdichtheid (momentum flux) van licht is zijn energiestroomdichtheid gedeeld door $c$"; bracket dropped in 5(c). The introduction's "die de impulsstroom beschrijft" stays: it renders "the flow of momentum", not the term. |
| 9 | Applied: "Alleen het voorvlak van het oppervlak, vóór het scherm, ..." and "De naar buiten gerichte normaal van het voorvlak is $-\hat z$". |
| 10 | Applied: bracket moved to the introduction, "met tijdgemiddelde grootheden (time-averaged quantities)"; dropped in 5(a). |
| 11 | Applied: "treft een plat grensvlak (interface)". |
| 12 | Applied: "wat het veld verliest, krijgen de monopolen erbij." |

parity.py: OK. spotcheck.py: only the false hits judged in the review ("binnen (omdat …)" aside; line 533 has no pronoun; units kg m/s and N after maths in labels). status: draft.
