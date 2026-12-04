Reviewer: Claude Opus 5.5. Pair: content/year-3/8.06/8-06-problem-set-2.mdx / content-nl/year-3/8.06/8-06-problem-set-2.mdx. Date: 2026-12-04.

What I checked first: every statement still asks what its answer box checks. 1(a) `p1-e3` "$E^{(3)}$ van de onderste toestand", "die met de beginenergie $0$", $\Delta$ positive, $w_1$, $w_2$, $v$ real. 1(b) `p1-z` "$Z(\lambda)$ tot op orde $\lambda^2$ voor de onderste toestand van het testsysteem"; `p1-prob` choices unchanged, only "Zₙ" right. 2(a) `p2-me` "$\langle n+1|\,\delta H\,|n\rangle$"; 2(b) `p2-m11`, `p2-m12` with "typ `E1` … (niet $\hbar$ en $m$) en `Ef`"; 2(c) `p2-up` "De grootste $E^{(2)}$", `p2-down` "De kleinste $E^{(2)}$", `p2-state` only "cos φ/√π" right. 3: "Neem in de formulevakken $\epsilon_1$ en $\epsilon_2$ reëel en $E_1$ groter dan $E_2$"; `p3-count` only "Eén" right; `p3-exact` "Exacte eigenwaarde die van $E_1$ wegschuift"; `p3-s1`, `p3-s2` "bij $E_2$"; `p3-vec` choices unchanged, only "(ε₂*, −ε₁*, 0)/η" right; 3(b) `p3-m12` "(reële $\epsilon_1$ en $\epsilon_2$)". 4 `p4-r1`, `p4-r2`. 5(c) `p5-sum`, `p5-low` "Laagste waarde" with "de waarde die het dichtst bij $-\infty$ ligt" and "Typ `e`", `p5-c`. 5(d) `p5-levels` only "Drie" right, `p5-shift` "het hoogste ervan". 5(e) `p5-good`, `p5-dip` "in de goede toestand met de laagste energie" / "in de laagste toestand". 5(f) `p5-split` μeV, `p5-field` V/cm, `p5-house` only "De fijnstructuuropsplitsing" right; "Geen van beide" stays wrong. Variables, units and conventions match the English in every box. No negation added or lost.

Signs and directions, all checked against the English and the physics: "Hij ligt boven het niveau, dus hij duwt het omlaag" (p = 2 pushes the level down); "niveaus stoten elkaar af"; "met E₁ boven E₂ schuift deze eigenwaarde omhoog, weg van E₂"; "De cosinustoestand gaat omhoog omdat de grondtoestand, de enige toestand eronder, hem sterk afstoot" (subject and object right: de grondtoestand stoot hem af); "alleen de toestanden erboven duwen op hem, en hij gaat omlaag"; "wordt de afstoting in tweede orde … zwakker: een positieve correctie"; "Elke term wordt dan negatiever, of blijft gelijk"; "Elke term is minstens zo groot als dezelfde term met de laagste noemer"; "één term alleen geeft al een verschuiving waaronder de volledige som moet liggen"; "de laagste toestand heeft zijn dipoolmoment langs het veld"; "De toestand $|-\rangle$ heeft het tegen het veld in"; "tegen het veld in geduwd, zoals bij een negatieve lading hoort"; "De toestanden met $j = \frac32$ liggen hoger"; "De fijnstructuur is veel groter". Every ", die …" / "en die …" clause reads the right way round: "de toestanden in nulde orde waaruit de gestoorde toestanden voortkomen", "$H$ verbindt die met de derde basisvector" (H is the subject), "de centrifugaalterm, die gaat als $1/r^2$", "de grondtoestand, die zo'n moment niet heeft", "Die liggen ver van de grondtoestand" (die = de toestanden op de ionisatiedrempel).

Tools: `parity.py . 8-06-problem-set-2`: OK. `nl:hash`: translatedFrom "7f997b503d16" is current. No em dashes, no "Vind", "positie", "verzadigd", "in feite", "tempo"; "draagt" only as "draagt … bij" (contributes). Decimal commas in plain prose (1,1 cm; 3,5%; 45,28 μeV), points inside maths, as in the 8.05 and 8.06 sets.

Spotcheck: the six "bracket not at first use" hits are false or fine: "(twee toestanden)", "(zonder spin)" and the three "(onze toevoeging)" are the English's own brackets; "spoor (trace)" is right, its earlier use (line 444) is a mistake note, where no bracket is allowed. The "haar/die?" hit at 351 is false (haar = de matrix). The five "label has maths as plain text" hits: "Definitie van Z", "Gemiddeld kwadraat van z …", "Het matrixelement van z …" copy the English labels as they are (reported below for the English); "V/cm" is a unit.

Formula `\text{}` words (STIJL §3): `\text{ als }`, `\text{en anders nul}` (and zero otherwise), `\text{tenzij } … \text{ en } … \text{ alle even zijn}`, `\text{ voor }` are right and read naturally. `\text{Stark}` (a name), `\text{diag}` (notation) and the units are rightly kept. `\text{kloof}` for "gap" in $-\lambda^2v^2/\text{kloof}$: acceptable. In a short inline formula the one-word form reads well, and the prose around it (1(a) check, mistake note in 1(b), 5(f)) says "de kloof" too, as a short form of "de energiekloof". The settled term "de energiekloof (gap)" should however appear, with its bracket, at the first use (finding 1); after that, "de kloof" and `\text{kloof}` are fine. Writing `\text{energiekloof}` in the formula would also be correct but is not needed.

The translator's new choices:
- "tijdonafhankelijke storingstheorie (time-independent perturbation theory)": right (tijd- without s per the list; "tijdafhankelijk" is the model).
- "het testsysteem": right, transparent compound; see finding 16 for its bracket.
- "het Starkeffect / de Starkverschuiving / de Starkstoring": right and consistent with the main list's "het Zeemaneffect" and with the existing "Starkeffect (Stark effect)" (8.06 fine-structure lesson) and "Starkverschuiving" (8.05 ammonia-maser-nmr). "de Starkstoring" for "the Stark perturbation" follows the same pattern.
- "de fijnstructuuropsplitsing / de fijnstructuurverschuiving": right, regular compounds of "de fijnstructuur" (list) with "opsplitsing" / "verschuiving".
- "het eerste aangeslagen niveau (first excited level)": right; matches "aangeslagen niveau" in 8.044 and 8.05.
- "de goede toestanden (good states)": right; follows "de goede basis" (list) and "goede toestand" in the Dutch Lesson 3.
- "bolsymmetrisch (spherically symmetric)": right; used in the 8.06 fine-structure lesson and 8.05 hyperfine lesson.
- "de volledigheid (completeness)": right (8.05 wave-mechanics-eigenstates; list "de volledigheidsrelatie"); see finding 3 for the bracket.
- "de ionisatiedrempel": right, clear compound (list: "de drempel", "de ionisatie"); it occurs only in a mistake note, so no bracket.
- "de viriaalstelling (virial theorem)": right, as in 8.05 Sets 6 and 7.
- "de centrifugaalterm (centrifugal term)": right; follows "de centrifugaalbarrière" (list).
- "de veelterm (polynomial)": right, as in the 8.05 lessons and the 8.06 Pauli–Dirac lesson.
- "de knopen (nodes)": right, as in 8.05 ("knopenstelling", "knopen (nodes)").
- "de waterstofhamiltoniaan": right; "hamiltoniaan" lower case as in all pages.
- "het lemma van Feynman en Hellmann (Feynman–Hellmann lemma)": exactly as the 8.05 model lesson.
- "de bolfuncties" (spherical harmonics): as in 8.05; in a mistake note, so no bracket.
- "die menging is scheef": see finding 12.

Brackets: at the first use from the top in nearly every case (summary first, then intro and the body), none in choices or mistake notes, none stacked before a citation bracket (5(d) check rightly turns the English "(2s and 2p)" into commas after "pariteit (parity)"; 5(f) rightly makes "Zie de inleiding voor deze keuze." its own sentence after "fijnstructuuropsplitsing (fine-structure splitting)"), none for identical words. Exceptions in findings 1 to 4 and 16.

| # | Place (line, section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 10, intro: "hier wordt dat opgevat als de kloof tussen de toestanden met $j = \frac12$ …" | minor | First use of "gap" on the page; the settled term is "de energiekloof (gap)" (Lesson 3), here plain "de kloof" without bracket. Later "de kloof" (109, 144, 1035) and `\text{kloof}` are fine as short forms once the full term has been given. | "hier wordt dat opgevat als de energiekloof (gap) tussen de toestanden met $j = \frac12$ en die met $j = \frac32$ van $n = 2$, de enige kloof in de fijnstructuur van de les." |
| 2 | 194, Opgave 2: "Dat voegt de storing (perturbation) toe" | minor | The first use of "storing" is line 10 ("om reële storingen"), and 174 ("zonder storing") also comes earlier. | 10: "vragen de vakken om reële storingen (perturbations)"; 194: "Dat voegt de storing toe" |
| 3 | 855, Opgave 5(c), step (i): "Door de volledigheid (completeness) van de toestanden $\alpha$ (de gebonden toestanden samen met de ongebonden):" | minor | The first use is four lines earlier, in "Het idee" (851: "is eenvoudig, door de volledigheid"). Moving it also separates the term bracket from the English's own aside bracket that follows it here. | 851: "door de volledigheid (completeness)"; 855: "Door de volledigheid van de toestanden $\alpha$ (de gebonden toestanden samen met de ongebonden):" |
| 4 | 129, Opgave 1(b), first hint: "Welke kruistermen vallen weg …" | minor | First use of "kruistermen"; the 8.06 Set 1 review added "kruistermen (cross terms)" at its first use, so follow it. | "Welke kruistermen (cross terms) vallen weg omdat de correcties orthogonaal zijn op $\|n^{(0)}\rangle$?" |
| 5 | 20, "Het elektrische veld wordt geschreven als $\mathcal{E}$, om het uit elkaar te houden met de energieën $E$" | minor | "uit elkaar houden met" is not idiomatic ("uit elkaar houden" takes "en", or use "onderscheiden van"). | "om het te onderscheiden van de energieën $E$" |
| 6 | 214, Opgave 2(a), mistake note: "Maar één daarvan brengt n naar n + 1."; 917, Opgave 5(d), last hint: "Maar één paar toestanden is met elkaar verbonden." | minor | Sentence-initial "Maar één" first reads as "But one …". | "Slechts één daarvan brengt n naar n + 1."; "Slechts één paar toestanden is met elkaar verbonden." |
| 7 | 375 "Daarom geldt onder hen de gewone niet-ontaarde storingstheorie"; 395 "zonder hen bevat het niveau $E_1$ twee toestanden"; 1061 "de opsplitsing die de fijnstructuur tussen hen maakt" | minor | "hen" is for persons; here it stands for states and numbers. | "Daarom geldt voor die toestanden de gewone niet-ontaarde storingstheorie"; "zonder die getallen bevat …"; "de opsplitsing die de fijnstructuur daartussen maakt" |
| 8 | 375, Opgave 2(c), check: "Beide kloppen." | minor | "Both agree" means both match the results of the matrix route; "Beide kloppen" says only that both are correct. | "Beide komen overeen met de uitkomst hierboven." |
| 9 | 535, Opgave 3(b): "In nulde orde is zijn eigenvector $(0, 0, 1)$, net als die van $u_c$." | minor | The English says the eigenvector is (0, 0, 1), as $u_c$ is at zeroth order; "die van $u_c$" ("that of $u_c$") treats $u_c$ as something that has an eigenvector. | "In nulde orde is zijn eigenvector $(0, 0, 1)$, net als $u_c$." |
| 10 | 559, Opgave 3(b), check: "welke combinatie … met de derde toestand praat" | minor | Calque of "talks to". | "welke combinatie van de twee ontaarde toestanden aan de derde toestand gekoppeld is" |
| 11 | 964, Opgave 5(d), check: "Dat alleen laat al alleen het paar met $m = 0$ over." | minor | "alleen … al alleen" reads clumsily. | "Daardoor blijft al alleen het paar met $m = 0$ over." |
| 12 | 995, Opgave 5(e), mistake note: "De goede toestanden mengen 2s en 2p, en die menging is scheef." | minor | Understandable, but "scheef" next to "menging" can suggest unequal weights, while the weights are equal ($1/\sqrt2$ each); what is lopsided is the electron's distribution. A mistake note allows no bracket, so say it plainly. | "De goede toestanden mengen 2s en 2p, en in die menging ligt de elektronenwolk naar één kant." |
| 13 | 1001, Opgave 5(e), Het idee: "vertelt de energie in eerste orde zelf ons de gemiddelde plaats (mean position)" | minor | Word order: "zelf ons" is awkward. | "Voor de gemengde toestanden geeft de energie in eerste orde zelf al de gemiddelde plaats (mean position) van het elektron." |
| 14 | 1037, Opgave 5(f): "waarbij de Starkverschuiving $3e\mathcal{E}a_0$ van onderdeel (d) er even groot is als zij" | minor | "er" is superfluous and "zij" for the splitting is stiff. | "waarbij de Starkverschuiving $3e\mathcal{E}a_0$ van onderdeel (d) even groot is als die opsplitsing" |
| 15 | 1039, Opgave 5(f): "(Wat je ook vindt, probeer hier thuis geen enkele versie van.)" | minor | Calque of "do not try any version of this at home"; unnatural word order. | "(Wat je ook vindt, probeer hiervan thuis niets uit, in welke vorm ook.)" |
| 16 | 10, intro: "Daarom heeft Opgave 1 een klein testsysteem (test system) van onszelf (twee toestanden)" | minor | Two brackets three words apart; the term bracket is not needed for a transparent compound that differs from the English only in spelling. | "Daarom heeft Opgave 1 een klein testsysteem van onszelf (twee toestanden)" |

Overall: a faithful, careful translation with no errors. Every box asks what it checks, right and wrong choices are unchanged, all signs, factors and directions in hints, mistake notes and steps are intact, the `\text{}` words are translated correctly, and the new terms are well chosen and consistent with the term list and the models. The sixteen minor findings are bracket placement (1 to 4, 16), idiom and pronouns (5 to 15).

## Notes on the English page (not findings on the Dutch)

1. Problem 3(a), step "The eigenvectors" (English line 505): "To first order in the perturbation the other two eigenvectors are" is followed by a formula with three vectors, $u_a$, $u_b$ and $u_c$. $u_a$ was found exactly in the sentence before; the other two, $u_b$ and $u_c$, are the first-order ones. I checked them: from $Hu = E_1u + \eta e_3$, $He_3 = \eta u + E_2e_3$, first-order mixing gives $u_b = u + \frac{\eta}{E_1 - E_2}e_3$ (the third component of $\frac1\eta(\epsilon_1, \epsilon_2, \frac{\eta^2}{E_1-E_2})$ is $\frac{\eta}{E_1-E_2}$) and $u_c = e_3 - \frac{\eta}{E_1 - E_2}u$, as in the formula. Suggested English: "To first order in the perturbation the three eigenvectors are (the first one exact)" or "Together with $u_a$, the eigenvectors to first order in the perturbation are". The Dutch (line 481) copies the slip ("zijn de andere twee eigenvectoren"); after the English fix: "Tot op eerste orde in de storing zijn de drie eigenvectoren (de eerste exact)".
2. Three Formula labels have a symbol as plain text, copied as they are in the Dutch: "Definition of Z" (1(b)), "Mean square of z in the ground state" (5(c)), "The matrix element of z between the 2s and 2p states" (5(d)). They could become "$Z$" and "$z$".

## Resolution (2026-12-04, by the translator)

All 16 findings fixed in content-nl/year-3/8.06/8-06-problem-set-2.mdx; status stays draft.

1. Intro: "de energiekloof (gap) tussen de toestanden met $j = \frac12$ …"; later "de kloof" and `\text{kloof}` kept as short forms.
2. Bracket moved to the first use: "om reële storingen (perturbations)" in the intro; Opgave 2 now "Dat voegt de storing toe".
3. Bracket moved to "Het idee" of 5(c): "door de volledigheid (completeness)"; step (i) now without it.
4. 1(b) first hint: "Welke kruistermen (cross terms) vallen weg …".
5. "om het te onderscheiden van de energieën $E$".
6. "Slechts één daarvan …" (2(a) mistake note) and "Slechts één paar toestanden …" (5(d) hint).
7. "hen" removed: "voor die toestanden", "zonder die getallen", "daartussen".
8. "Beide komen overeen met de uitkomst hierboven."
9. "net als $u_c$."
10. "aan de derde toestand gekoppeld is".
11. "Daardoor blijft al alleen het paar met $m = 0$ over."
12. "en in die menging ligt de elektronenwolk naar één kant."
13. "geeft de energie in eerste orde zelf al de gemiddelde plaats (mean position) van het elektron."
14. "even groot is als die opsplitsing".
15. "(Wat je ook vindt, probeer hiervan thuis niets uit, in welke vorm ook.)"
16. "(test system)" bracket dropped.

English note 1 (coordinator's decision): Dutch line 481 now reads "Tot op eerste orde in de storing zijn de drie eigenvectoren (de eerste exact)"; the English page is being corrected the same way by the coordinator. English note 2 (plain-maths labels) is left for the English page.

parity.py: OK.

## Resolution (2026-12-04, by the orchestrator)

English page, Problem 3(a): "the other two eigenvectors are" corrected to "the three eigenvectors are (the first one exact)"; the Dutch follows. translatedFrom refreshed.
