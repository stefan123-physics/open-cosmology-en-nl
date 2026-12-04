Reviewer: Claude Opus 5.5. Pair: content/year-3/8.06/8-06-problem-set-3.mdx / content-nl/year-3/8.06/8-06-problem-set-3.mdx. Date: 2026-12-04.

What I checked first: every statement still asks what its answer box checks. 1(a) `p1-p2` "$\langle f|\hat p^2g\rangle$" with "Typ in het vak `q` voor $k'$"; 1(b) `p1-p4` and `p1-1s` "$\langle\hat p^4\rangle$ in eenheden van $\hbar^4/a_0^4$" for the grondtoestand. 2(a) `p2-c` "bepaal de constante $C$"; 2(b) `p2-n` "in eenheden van $1/a_0^3$". 3(i) `p3-de` "Opsplitsing in eenheden van $10^{-5}$ eV", `p3-b` "het veld, in gauss, waarbij de twee spintoestanden van het vrije elektron even ver uit elkaar liggen"; 3(ii) `p3-bint` in gauss, with $|\vec L| = \hbar$ and $\langle 1/r^3\rangle$ as in English. 4(a) `p4-a1` to `p4-a5`: all fifteen choices compared one by one with the English, order unchanged; "een CSCO" / "geen CSCO: twee van de operatoren commuteren niet" / "geen CSCO: de operatoren commuteren, maar sommige lijsten eigenwaarden horen bij meer dan één toestand" map exactly onto the three English choices in every set, so the right answers (i, ii, iii, v a CSCO; iv not commuting) stay right and no negation is added or lost. 4(b)(i) `p4-j2` "in eenheden van $\hbar^2$", `p4-pp` "de kans $P_+$ op de uitkomst $j = l + \frac12$", `p4-inv`, `p4-n2` "in eenheden van $\alpha^4mc^2$", with "laat ze als letters staan (gebruik niet $m_s^2 = \frac14$)". 4(b)(ii) `p4-levels` "hoeveel verschillende energieën … voordat de fijnstructuur wordt toegevoegd". 5(c) `p5-jj` choices unchanged, "0, zoals het uitproduct van elke vector met zichzelf" stays wrong, "iħ J" right. 5(d) `p5-alpha`, `p5-sz` "$\langle S_z\rangle/\hbar$ … in de toestand $2P_{1/2}$ met $m_j = +\frac12$". Variables, units and conventions match the English in every box.

Mistake notes: all fourteen say what the English says, including "Dit verandert als je k en k′ verwisselt" (for "This is not the same when … swapped"), "De term 2k/r … heeft het tegengestelde teken van de term k²", "Er zit een factor 2 naast", "Een factor 2 te veel", "⟨1/r²⟩ neemt af als 1/n³", "De jouwe is kleiner", "Er gaat een factor 2 verloren of komt er een bij", and the three α notes ("elke keer brengt het een factor 2iħ mee, niet iħ").

Signs, factors and directions, checked against the English and the physics: "Hier is de kloof $\left(2/3\right)^3$ maal zo groot" for "smaller by (2/3)³" is right (factor 8/27, less than one, and the formula after it multiplies by 8/27); "De relativistische verschuiving is dan … $-\frac58\,\alpha^4mc^2$"; "Het verschil met de juiste uitkomst is precies $-8\pi k\hbar^4$" (a real difference here, so "verschil met" is right); "Ze neemt af als $1/n^3$: een hogere S-toestand is over een groter volume uitgespreid, dus er zit minder van bij het proton"; "De spin wijst grotendeels tegen het totale impulsmoment in"; "juist voor de bovenste toestand, die zuiver $j = l + \frac12$ is". Every ", die …" / "en die …" clause reads the right way round: "en die laat een delta achter die één index wegneemt" (die = de impuls, the subject, as in English "it leaves a delta"); "op termen na die onderdeel (c) wegwerkt" (singular verb, so onderdeel (c) is the subject: right); label "Geen menging tussen toestanden die een commuterende operator van elkaar onderscheidt" (singular verb, the operator tells the states apart: right); "omdat $\vec L^2$ en $J_z$ met de fijnstructuur commuteren en alle ontaarde toestanden van elkaar onderscheiden" (L² and J_z do the telling apart: right); "dat achter de spin-baankoppeling zit" (dat = het inwendige veld).

Tools: `parity.py . 8-06-problem-set-3`: OK. `nl:hash`: translatedFrom "51f124362d6d" is current. No em dashes; no "Vind", "positie", "verzadigd", "in feite", "tempo", "hen", "Herhaal", "vgl."; "draagt" and "positie" hits are "gedraagt" and "positief". Decimal comma and thousands space in plain prose ("0,1159 tesla", "ongeveer 7 800 gauss"), points and `{,}` inside maths as in the English, as in Sets 1 and 2. Four-digit field values ("1159 gauss", "2185 gauss") are written without a separator, as the English writes them; fine.

Spotcheck: the bracket hit "plaats (position) is not at the first use" is false: the earlier "plaats" are "in plaats daarvan" (instead, lines 10 and 184) and "verplaatst(e)". The eleven "label/title has maths as plain text" hits copy the English labels and titles as they are (noted below for the English).

Formula `\text{}`: only subscripts (`\text{fs}`, `\text{int}`) and units (`\text{eV}`, `\text{cm}`) occur; rightly unchanged.

The translator's choices asked about:
- "het projectielemma (projection lemma)": right; as in the Dutch Zeeman lesson ("het projectielemma (projection lemma) voor vectoroperatoren").
- "volledige verzameling commuterende observabelen" with CSCO kept: right. The English phrase is in the summary bracket ("(complete sets of commuting observables)", as in 8.05 hyperfine and Set 6), and the body introduces the abbreviation with "(CSCO)". Since the Dutch words do not give the letters C-S-C-O, keeping the English abbreviation after the English phrase in the summary is the right choice. "Verzameling (i)" for "Set (i)" is consistent and reads well.
- "de Landauniveaus (Landau levels)": main-list term, right.
- "het ruststelsel (rest frame)": right; as in the Dutch spin-orbit lesson of 8.05.
- "de stroomlus (current loop)": right; as in 8.05 position-momentum-stern-gerlach.
- "(on)gekoppelde toestanden ((un)coupled states)": right; as in the Zeeman and fine-structure lessons.
- "Formules met vectoroperatoren" for "Identities with vector operators": right; it follows the binding rule "identity of a formula: de formule" (identiteit only for the operator).
- "Gemengde vragen over waterstof" for "Hydrogen medley": good, natural Dutch for a mixed set of questions.
- "De laplaciaan van de afgeschermde 1/r" for "the screened 1/r": right ("afgeschermd" as in "afgeschermde Coulombpotentiaal").
- "combinatie" for a mix of two j values: right, as the 8.05 rule (never "mengsel"); used in the hint, the mistake note and "Het idee" of 4(b)(i).
- Also good: "de tolerantie (tolerance)", "het magneton van Bohr (Bohr magneton)", "de Bohrstraal", "de coëfficiënten van Clebsch en Gordan (Clebsch–Gordan coefficients)", "het Levi-Civitasymbool (Levi-Civita symbol)", "het uitproduct (cross product)", "een scalar" (as 8.05 Set 10), "de randterm (boundary term)", "partiële integratie (integration by parts)", "de ontaarde deelruimte (degenerate subspace)", "de multipletten (multiplets)", "het inwendige veld" (as "het inwendige spin-baanveld" in the Zeeman lesson), "het rechterlid / het linkerlid", "per lengte-eenheid".

Brackets: at the first use from the top in nearly every case (summary first: fijnstructuur, Zeemaneffect, hermitisch, S-toestanden, golffunctie, projectielemma; then intro and body), none in choices or mistake notes, none stacked, none before a citation bracket, none for identical words. Exceptions in findings 1 and 2.

| # | Place (line, section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 353, Opgave 3(i), Het idee: "De fijnstructuurformule geeft de kloof." | minor | First use of "gap" on the page; the settled term is "de energiekloof (gap)" at the first use, then "de kloof" (Set 2 review, finding 1). The later "de kloof bij $n = 2$" and "Hier is de kloof" (377) are then fine. | "De fijnstructuurformule geeft de energiekloof (gap)." |
| 2 | 667, Opgave 4(b)(ii), second hint: "als de storing geen matrixelementen (matrix elements) heeft" | minor | Not the first use: "Matrixelement van p² tussen twee exponentiële functies" (label, 100) and the same for p⁴ (182) come first. | 100: label "Matrixelement (matrix element) van p² tussen twee exponentiële functies"; 667: "als de storing geen matrixelementen heeft" |
| 3 | 427, Opgave 3(ii), check: "De twee velden van deze opgave zijn even groot, zoals het hoort" | minor | English "of the same size" means the same order of magnitude (1159 and 1545 gauss); Dutch "even groot" says they are equal, and the next sentences show they differ by a factor 3/4. | "De twee velden van deze opgave zijn van dezelfde grootte-orde, zoals het hoort" |
| 4 | 216, Opgave 2: "Een deeltje met massa $m$ is in een gebonden toestand (bound state)" | minor | "is in een toestand" is a calque of "is in a state". | "Een deeltje met massa $m$ bevindt zich in een gebonden toestand (bound state)" |
| 5 | 279, Opgave 2(b): "voor de $nS$-toestanden van waterstof, waar $V = -e^2/r$" | minor | "waar" is for a place; here it introduces a condition. | "voor de $nS$-toestanden van waterstof, met $V = -e^2/r$" |
| 6 | 283, Opgave 2(b), first hint: "Wat is $dV/dr$ voor de Coulombpotentiaal? Voor zijn gemiddelde …" | minor | "zijn" first reads as the potential's mean (de potentiaal: hij); the English "Its mean" is the mean of dV/dr. | "Voor het gemiddelde daarvan is alleen de gegeven $\langle 1/r^2\rangle$ nodig, met $l = 0$." |
| 7 | 289, Opgave 2(b), second hint: "Gebruik om op te ruimen $a_0 = \hbar^2/(me^2)$" | minor | "opruimen" is a calque of "clean up". | "Gebruik om te vereenvoudigen $a_0 = \hbar^2/(me^2)$" |
| 8 | 377, Opgave 3(i), check: "De baanbeweging van een vrij elektron geeft dezelfde afstand" | minor | "spacing" of levels; plain "afstand" can read as a distance in space. | "geeft dezelfde niveauafstand" |
| 9 | 198, Opgave 1(b), last step: "vermenigvuldig met het kwadraat van de normering (normalization)" | minor | "de normering" is the act of normalizing; the factor $1/\sqrt{\pi a_0^3}$ is the normalization constant. | "vermenigvuldig met het kwadraat van de normeringsconstante (normalization constant), $1/(\pi a_0^3)$" |
| 10 | 600, Opgave 4(b)(i), `p4-inv` mistake note: "houd de term met m_l m_s" | minor | "houd de term" is incomplete Dutch for "keep the term". | "laat de term met m_l m_s staan" |
| 11 | 723, Opgave 5, intro: "Deze formules zijn de formules achter het projectielemma van de les." | minor | Repeats "formules" and "achter" is a calque of "behind". | "Op deze formules berust het projectielemma van de les." |

Overall: a faithful, careful translation with no errors. Every box asks what it checks, the fifteen CSCO choices and all other choices keep their meaning and order, all signs, factors and directions are intact (including "(2/3)³ maal zo groot", which is right), and the translator's new terms are well chosen and consistent with the term list and the models. The eleven minor findings are bracket placement (1, 2), one loosened-to-equal statement (3) and idiom (4 to 11).

## Notes on the English page (not findings on the Dutch)

1. Several Formula labels and step titles have symbols as plain text, copied as they are in the Dutch: "The operator p² on functions of r alone", "The Laplacian of the screened 1/r", "Multiply by u′ and integrate", "The radial equation times u′, integrated", "Eigenvalues of L·S", "Probabilities of the two values of j", "Mean of 1/(j + ½) in an uncoupled state", "Position is a vector operator under L", "Commutator of J with a cross product" (and the p², p⁴, J² labels). They could put the symbols in $…$. The spotcheck hits "Set (v) is" and "Set (v): a CSCO" are false (a roman numeral).
2. Problem 3(ii), check (English line ~427): "The two fields of this problem are of the same size" could read "of the same order of magnitude", since they differ by a factor 3/4.

## Term-list additions (suggested for "Additions (Account B, 2026-12-04)")

| English | Nederlands | Note | Page |
|---|---|---|---|
| complete set of commuting observables (CSCO) | de volledige verzameling commuterende observabelen (CSCO) | English abbreviation kept; "Verzameling (i)" for "Set (i)" | 8-06-problem-set-3 |
| projection lemma | het projectielemma | | 8-06-problem-set-3 |
| rest frame; current loop; internal field | het ruststelsel; de stroomlus; het inwendige veld | | 8-06-problem-set-3 |
| Landau levels | de Landauniveaus | main list | 8-06-problem-set-3 |
| identities (formulas) with vector operators | formules met vectoroperatoren | "de formule", as the identity rule | 8-06-problem-set-3 |
| medley (problem title) | gemengde vragen over … | | 8-06-problem-set-3 |
| screened (1/r, potential) | afgeschermd | | 8-06-problem-set-3 |
| cross product; scalar (operator) | het uitproduct; een scalar | | 8-06-problem-set-3 |
| normalization constant | de normeringsconstante | "de normering" is the act | 8-06-problem-set-3 |
| of the same size (order) | van dezelfde grootte-orde | "even groot" only for equal | 8-06-problem-set-3 |

## Resolution (2026-12-04, by the translator)

All eleven minor findings fixed in content-nl/year-3/8.06/8-06-problem-set-3.mdx; no answer attribute, Formula tex, cite, at, digit or maths changed; status stays draft.

1. Opgave 3(i), Het idee: "De fijnstructuurformule geeft de energiekloof (gap)." Later uses stay "de kloof".
2. The bracket "(matrix element)" moved to the first use, the label "Matrixelement (matrix element) van p² tussen twee exponentiële functies"; the 4(b)(ii) hint now reads "als de storing geen matrixelementen heeft".
3. Opgave 3(ii), check: "zijn van dezelfde grootte-orde, zoals het hoort".
4. Opgave 2: "Een deeltje met massa $m$ bevindt zich in een gebonden toestand (bound state)".
5. Opgave 2(b): "voor de $nS$-toestanden van waterstof, met $V = -e^2/r$".
6. Opgave 2(b), first hint: "Voor het gemiddelde daarvan is alleen de gegeven …".
7. Opgave 2(b), second hint: "Gebruik om te vereenvoudigen …".
8. Opgave 3(i), check: "geeft dezelfde niveauafstand".
9. Opgave 1(b), last step: "het kwadraat van de normeringsconstante (normalization constant)".
10. `p4-inv` mistake note: "laat de term met m_l m_s staan."
11. Opgave 5, intro: "Op deze formules berust het projectielemma van de les."

Parity: `8-06-problem-set-3: OK`.
