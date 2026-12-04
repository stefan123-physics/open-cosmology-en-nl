Reviewer: Claude Opus 5.5. Pair: content/year-3/8.05/8-05-problem-set-1.mdx / content-nl/year-3/8.05/8-05-problem-set-1.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a) asks to normalize with $N$ "reëel en positief", then $\langle\hat x\rangle$ and $\langle\hat x^2\rangle$; 1(b) $\langle\hat p\rangle$ and $\langle\hat p^2\rangle$; the four choices of 1(c) keep their right/wrong contrast ("van geen van beide operatoren" is still the only correct one); 1(d) $\langle\hat H\rangle$ with $V = 0$; 1(e) $V(x)$ and $E$ with $V(0) = 0$, and the ground-state choice (only "Nee: ze heeft een knoop bij x = 0" is right). 3(a) asks for "de verhouding" of the jump to $\psi(na)$, the quantity in the box label; 3(b) keeps the four sub-questions with the same regions and the same choices; 3(c) "voor willekeurig grote $V_0$", with "Steeds meer naarmate V₀ groeit, zonder grens" as the wrong option; 3(d) "typ $F$ in het eerste vak" and "De toestand bestaat voor $V_0 >$". 4(a) asks for the leading term proportional to $z_0$ and the exact count for $z_0 = 20$; 4(b) $E$ in $V_0$ and $z_0$ as $z_0 \to 0$. 5(b) "de functie $f(\alpha)$ in $\langle\hat p\rangle = f(\alpha)\,\hbar\int\phi_1\frac{d\phi_2}{dx}dx$" and "zeker nul ... wat $\phi_1$ en $\phi_2$ ook zijn" (choice "een geheel veelvoud van π" against "een oneven veelvoud van π/2"); 5(c) $\langle\hat p\rangle$; 6(a) the units choice (all four Dutch unit phrases match); 6(b) $dP_{ab}/dt$ with "nul, voor elke a en b"; 6(c) $J$ itself, with `phi` and `da`; 6(d) $J$ with `A2`, `B2`, and the cross-term choice. Every listed-mistake note says what its English twin says; prose numbers are Dutch ("4,095; 3,999 en 3,885", "1,3%", "van 0,3 tot 1,2 op het tijdstip 0,7"). No em dashes. parity.py: OK.

Spotcheck: the bracket hit "ontwikkel (expand)" is by design (see below). "de grafiek ... haar/die?" (line 5) and "de functie" (line 845) are false hits; "die zijn vlakke golven" (line 223) refers to the energy eigenstates and is right; "Haar oplossingen" (line 486) refers to "de vergelijking" and is right. The label "Kans om tussen a en b gevonden te worden" (line 1042) has plain-text maths inherited from the English: see the note at the end.

The points the orchestrator asked me to judge:
- "het vrij deeltje": it does not occur. Line 213 has "een vrij deeltje (free particle)", which is correct (an indefinite het-word takes no -e), and line 217 "het vrije deeltje", also correct and as in TERMEN ("het vrije deeltje"). No finding.
- "de afnameconstante (decay constant)" for $\kappa$: good. It is the Account A term for a fall-off with distance (8.03 Set 9), keeps "vervalconstante" for decay in time and "dempingsconstante" for damping. The label "Afnameconstante van de ondiepe put" for the pure number $\eta$ follows the English label. Accept.
- "met een impulsverschuiving" for "boosted" (label, line 942): good. The 8.033 choice, italic *boost*, is for a change of frame; here the wavefunction is multiplied by $e^{ikx}$, which shifts every momentum by $\hbar k$ (the very next sentence of the page says so), and "impulsverschuiving" says exactly that without English jargon in a label. Accept; add to the term list.
- "aansluiten" for matching: the verb is right ("op elkaar aansluiten" is the usage of 8.03 and 8.286), but two places need fixing: the caption has "aan elkaar aangesloten" (finding 8), and "hoef je maar in één punt aan te sluiten" has no object (finding 10).
- "klotst heen en weer" for "sloshes from side to side": acceptable. It keeps the English image of a liquid, and "met de trillingstijd" is the STIJL word for an oscillation. "schommelt heen en weer" would be more neutral, but no change is needed.
- "in de laagste orde (to leading order)": correct, and it is the TERMEN main-list term ("leading order: de laagste orde"); for $z_0 \to 0$ leading order is lowest order. "in laagste orde" without the article is slightly more idiomatic, but either is fine. The noun "leading term" is a different matter (finding 12).
- "ontwikkel (expand)" (line 748, hint of 4(b)) after an earlier use in the mistake note of 3(d) (line 612): correct placement under the orchestrator rule (no bracket in a mistake note; the bracket goes at the next use in a hint, solution or prose). The spotcheck hit is expected. Keep.
- Every ", die ..." / "en die ..." clause: I checked all of them (lines 49, 163, 223, 270, 384, 396, 482, 497, 499, 505, 537, 567, 577, 604, 605, 613, 647, 675, 702, 710, 734, 762, 834, 868, 877, 964, 1044, 1072, 1204). Most are right ("een rechthoekige put, die steeds meer toestanden bevat naarmate hij dieper wordt"; "Die merkt helemaal niets van de middelste deltafunctie"; "de term met exp(−2η), die van de andere put komt"). Two read with subject and object reversed (findings 4 and 7), and one moves "it" from the momentum to the interference (finding 17).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 1(a), second hint: "is $x\,|\psi(x)|^2$ een even of een oneven functie"; Uitwerking, "De twee verwachtingswaarden": "is oneven (odd)" | minor | The bracket is not at the first use: "oneven functie" already appears in the hint (hints are reader text, unlike mistake notes). | Hint: "een even of een oneven functie (odd function) van $x$?"; drop "(odd)" in the solution. |
| 2 | Same Step: "dus $x|\psi|^2$ is oneven (odd) en haar integraal over alle $x$ is nul" | minor | "haar" can only point back to "De dichtheid", whose integral is 1, not 0. | "dus $x|\psi|^2$ is oneven en de integraal ervan over alle $x$ is nul" |
| 3 | Opgave 1(a), Formula label "Gemiddeld kwadraat van de plaats" and "Controleer de uitkomst": "het gemiddelde kwadraat drie keer zo groot" | minor | "het gemiddelde kwadraat" (mean square, 8.044 term) never gets its bracket. | "maakt het gemiddelde kwadraat (mean square) drie keer zo groot" (or in the label: "Gemiddeld kwadraat (mean square) van de plaats") |
| 4 | Opgave 1(c), hint: "Een eigentoestand van een operator is een functie die de operator omzet in een getal maal dezelfde functie." | minor | Subject/object trap: the default reading of "die de operator omzet" is "that converts the operator". Only plausibility saves it, in a definition. | "... is een functie die door de operator wordt omgezet in een getal maal dezelfde functie." |
| 5 | Opgave 1(d), "Controleer de uitkomst": "en $\psi$ loopt in de loop van de tijd uit" | minor | "loopt ... in de loop" is a clumsy repetition. | "en $\psi$ loopt met de tijd uit" |
| 6 | Opgave 1(e), mistake note for `3*hbar^2*alpha/(4*m)`: "Hier is de potentiaal niet nul en draagt ze bij aan de energie." | minor | de potentiaal is hij/zijn (binding; line 267 has "in zijn laagste punt"). | "en draagt hij bij aan de energie" |
| 7 | Opgave 2, "Controleer de uitkomst": "als de kinetische energie die de opsluiting (confinement) kost" | minor | Same trap as finding 4: "die de opsluiting kost" reads first as "that costs the confinement". | "als de kinetische energie die nodig is voor de opsluiting (confinement)" |
| 8 | Opgave 3(c), Plot caption: "aan elkaar aangesloten bij de drie deltafuncties ... De tweede is oneven: ze gaat zonder knik door nul" | minor | "aan elkaar aangesloten" is not the usual phrase (8.03 and 8.286 write "op elkaar aansluiten"); "De tweede" is a toestand (hij). | "op elkaar aangesloten bij de drie deltafuncties ... De tweede is oneven: hij gaat zonder knik door nul" |
| 9 | Opgave 3(d), mistake note for `0`: "maar F(η) van de oneven toestand komt nooit onder zijn waarde bij η = 0" | minor | $F$ is a functie (ze/haar), as in the solution ("ze begint bij 1"); "komt nooit onder" is weak. | "maar F(η) van de oneven toestand zakt nooit onder haar waarde bij η = 0, en die is niet nul." |
| 10 | Opgave 3(d), Uitwerking, "Het idee": "Bij de oneven toestand hoef je maar in één punt aan te sluiten, $x = a$." | minor | "aansluiten" without an object does not say what is matched; the term "matching point" gets no bracket. | "Bij de oneven toestand is er maar één aansluitpunt (matching point), $x = a$." |
| 11 | Opgave 4, intro: "(In deze opgave zijn $V_0$ en $a$ de diepte en de halve breedte (half-width) van de put. Het zijn niet de constanten van Opgave 3.)" | minor | A term bracket inside a bracketed aside (binding rule). | Drop the outer brackets: "In deze opgave zijn $V_0$ en $a$ de diepte en de halve breedte (half-width) van de put. Het zijn niet de constanten van Opgave 3." |
| 12 | Opgave 4(a), statement: "Geef de leidende term (leading term)"; 4(a) mistake note and 4(b) statement "de leidende term" | minor | The reviewed 8.03 and 8.044 sets write "de hoofdterm (leading term)". | "Geef de hoofdterm (leading term), die evenredig is met $z_0$"; likewise "de hoofdterm" in the mistake note and in 4(b). |
| 13 | Opgave 4(a), Uitwerking, "De hoogste gebonden toestand": "Binnen de put heeft een toestand met energie $E$ dat $\hbar^2k^2/(2m) = E + V_0$." | minor | Calque of "has"; "heeft ... dat" is not Dutch. | "Voor een toestand met energie $E$ geldt binnen de put $\hbar^2k^2/(2m) = E + V_0$." |
| 14 | Opgave 4(b), Uitwerking, "Het idee": "hij oscilleert binnen heel weinig ($\xi$ klein)" | minor | "binnen heel weinig" reads as "within very little". | "hij oscilleert binnen de put nauwelijks ($\xi$ klein)" |
| 15 | Opgave 5(a), Uitwerking, "De integraal": "van het soort dat de les toestaat aan beide uiteinden naar nul gaat" | minor | Without a comma the two verbs collide. | "van het soort dat de les toestaat, aan beide uiteinden naar nul gaat" |
| 16 | Opgave 5(b), mistake note for `-2*sin(alpha)`: "De twee integralen verschillen een teken." | minor | Calque. | "De twee integralen verschillen in teken." |
| 17 | Opgave 5(b), Uitwerking, "Het idee": "De impuls komt uit de interferentie (interference) van de twee, en die vraagt om een relatieve fase die niet reëel is." | minor | "die" now points to the interference; the English "it" is the momentum. | "De impuls komt uit de interferentie (interference) van de twee, en daarvoor is een relatieve fase nodig die niet reëel is." |
| 18 | Opgave 5(b), "Controleer de uitkomst": "de functies $\phi_1$ en $\phi_2$ als reële en imaginaire deel heeft" | minor | Without an article the adjectives take no -e (het deel). | "de functies $\phi_1$ en $\phi_2$ als reëel en imaginair deel heeft" |
| 19 | Opgave 5(c), "Controleer de uitkomst": "Opgave 6(c) laat hetzelfde punt voor punt zien." | minor | Reads as "the same point" followed by "voor punt". | "Opgave 6(c) laat hetzelfde zien, punt voor punt." |
| 20 | Opgave 6(c), statement: "Bereken de kansstroom (probability current)" | minor | Not the first use: "kansstroom" is already in the exercise title and the Formula label "Kansdichtheid en kansstroom" (Opgave 6(a)). | Bracket the label: "Kansdichtheid en kansstroom (probability current)", and drop it in 6(c). |
| 21 | Opgave 6(a), Uitwerking, "De eenheden": "In $J$ vermenigvuldigt dat $\Psi^*\Psi'$, dat één gedeeld door een lengte in het kwadraat is." | minor | Two "dat"s, and the reader must work out which one multiplies which. | "In $J$ staat het vóór $\Psi^*\Psi'$, en dat is één gedeeld door een lengte in het kwadraat." |
| 22 | Opgave 6(b), Uitwerking, "Interpretatie": "door zijn linker uiteinde ... door het rechter uiteinde" | minor | Compounds are one word (STIJL §2). | "door zijn linkeruiteinde ... door het rechteruiteinde" |
| 23 | Opgave 6(b), "De normering blijft behouden": "is hij op alle tijdstippen 1"; Opgave 1(a), mistake note: "Vermenigvuldig hem met N²" | minor | de integraal is ze/haar (REVIEWER-UNI; the page itself writes "haar integraal" twice). | "is ze op alle tijdstippen 1"; "Vermenigvuldig haar met N²." |
| 24 | Opgave 6(c), Uitwerking, "Een lokale snelheid": "Voor een stroom van klassieke deeltjes, of van lading, is de stroom de dichtheid maal ..." | minor | "stroom" means both "stream" and "current" in one sentence, which blurs the definition being made. | "Voor een bundel klassieke deeltjes, of voor stromende lading, is de stroom de dichtheid maal de snelheid van de stroming: $J = \rho\,v$." |

Overall: a faithful, careful translation with no meaning, physics or number errors. Every statement, answer-box label, choice and listed-mistake note asks and says what its English twin does, and the terms agree with the reviewed 8.05 lessons and TERMEN (verwachtingswaarde, plaats, de hamiltoniaan, grondtoestand and aangeslagen toestand with their brackets, de deltafunctieput, de eindig diepe rechthoekige put, kwadratisch integreerbaar, het golfpakket, de knopenstelling). The findings are style: two "die" clauses whose first reading reverses subject and object, a few pronoun genders (potentiaal, $F$, integraal, toestand), the matching phrases, "leidende term" against the established "hoofdterm", and some bracket placement.

Note on the English page (not a finding on the Dutch): maths written as plain text outside `$...$` in the English Formula label "Probability to be found between a and b" (Problem 6(b); spotcheck hit on the Dutch line 1042), the Step titles "Position and momentum acting on ψ", "All three exist for large V₀", "The smallest V₀" and "Small ξ and η" (Unicode ψ, V₀, ξ, η instead of `$...$`), and the Answer choices that write "⟨x⟩", "V₀", "α", "cos α" and "J(b, t) − J(a, t)" as Unicode text (choices take plain text, so this may be intended).

## Resolution (2026-12-04, by the translator)

1. Applied: bracket moved to the hint, "oneven functie (odd function)"; "(odd)" dropped in the solution.
2. Applied: "de integraal ervan".
3. Applied: "het gemiddelde kwadraat (mean square)" in the check step.
4. Applied: "die door de operator wordt omgezet in".
5. Applied: "loopt met de tijd uit".
6. Applied: "draagt hij bij".
7. Applied: "die nodig is voor de opsluiting (confinement)".
8. Applied: "op elkaar aangesloten"; "hij gaat zonder knik".
9. Applied: "zakt nooit onder haar waarde".
10. Applied: "is er maar één aansluitpunt (matching point)".
11. Applied: outer brackets removed.
12. Applied: "de hoofdterm (leading term)" in 4(a), and "de hoofdterm" in the 4(a) mistake note and in 4(b).
13. Applied: "Voor een toestand met energie $E$ geldt binnen de put ...".
14. Applied: "oscilleert binnen de put nauwelijks".
15. Applied: comma added.
16. Applied: "verschillen in teken".
17. Applied: "en daarvoor is een relatieve fase nodig die niet reëel is".
18. Applied: "als reëel en imaginair deel".
19. Applied: "laat hetzelfde zien, punt voor punt".
20. Applied: bracket moved to the Formula label "Kansdichtheid en kansstroom (probability current)"; dropped in 6(c).
21. Applied: "In $J$ staat het vóór $\Psi^*\Psi'$, en dat is ...".
22. Applied: "linkeruiteinde", "rechteruiteinde".
23. Applied: "is ze op alle tijdstippen 1"; "Vermenigvuldig haar met N²".
24. Applied: "Voor een bundel klassieke deeltjes, of voor stromende lading, ...".

parity.py: OK. spotcheck.py: "ontwikkel (expand)" by design (first use in a mistake note); pronoun hits on lines 5, 218, 481 and 845 are false hits; line 1042 plain-text label inherited from the English. status: draft.

Orchestrator, 2026-12-04: "deltafunctieput(ten)" changed to "deltaput(ten)" (five places), the term-list form used on Lesson 2 and Problem Set 2.
