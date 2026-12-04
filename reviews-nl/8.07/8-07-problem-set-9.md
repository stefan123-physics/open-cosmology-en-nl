Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/8-07-problem-set-9.mdx / content-nl/year-4/8.07/8-07-problem-set-9.mdx.

**Answer boxes first.** I checked every Dutch statement part by part against what its box checks: 1(a) the flux through one turn; 1(b) the size of the emf at position $s$; 1(c) the direction in the nearer side (choice order kept, "met de stroom van de draad mee, zodat de draad de spoel terugtrekt" second); 1(d) $|\mathcal E|$ in millivolt; 2(a) $M$ from the large loop's field; 2(b) the size $A_\phi$ on the large loop; 2(c) $M$ in nanohenry; 3(a) the field inside afterwards (order kept, "nog steeds B₀, ..." fourth); 3(c) $m$ and $K_\phi$ as a function of $\theta$; 3(d) the largest pressure in kPa and the size of the force on the northern half; 4(a) $|\Delta v|$; 4(b) whether the radius changes to first order in $B$ (order kept); 4(c) $|\Delta v|$ in m/s; 5(a) $\mathcal C$; 5(b) $\mathcal L$; 5(c) $Z$ in ohm; 6(c) $B'$; 6(d) $B'$ in units of $10^7$ T; 7(a) $S_z$ with $\hat z$ from battery to resistor; 7(c) $|\vec S|$ at the surface; 7(d) $S_z$ in kW/m²; 8(c) $\frac{d}{dx}\theta^n$ as a distribution (order kept); 8(f) $G$ as a decimal. Ids, values, units, tolerances, scale, expr, vars, names, choice order and mistake expressions are unchanged; every mistake note explains its own wrong expression and carries no English-term bracket. "Zo geef je antwoord" keeps the typing names (`pi`, `mu0`, `eps0`, `th`, `B0`, `I2`, `me`, `log`). In the step function `\text{als }` is translated, as STIJL §3 asks.

Then the language: frontmatter, introduction, notation paragraph, every Exercise and Step title, Formula labels, hints, solutions and mistake notes. Terms follow the term extract, the 8.02 pages and earlier 8.07 pages: "de inductiewet van Faraday", "de zelfinductie", "de wederzijdse inductie", "de emk (emf)", "de magnetische veldconstante" (Set 7), "de windingen (turns)", "de inductiestroom", "de wet van Lenz", "de oppervlaktestroomdichtheid", "de stroomlaag (current sheet)" (Set 8), "het inproduct", "het uitproduct", "de omloopzin", "de diamagnetische stof", "de centripetale kracht", "de Bohrstraal", "de plaatcondensator", "de karakteristieke impedantie", "het laboratoriumstelsel", "de randkromme", "bestrijken" (TERMEN "to sweep out"), "de coaxiale kabel", "de binnendraad / de buitencilinder", "de stapfunctie", "de distributie", "de testfunctie", "partiële integratie", "de hoofdstelling van de integraalrekening", "de productregel", "de impuls (momentum)" (decision 6), "valt weg". Numbers in prose use the decimal comma (0,400 mV; 0,568 nH; 47,1 Ω; 5,00 cm; 0,442), numbers inside maths keep the point.

The translator's choices asked about:
- "het fluïdum" for the star's hot ionized gas: right. A plasma is not a liquid, so a "vloeistof" compound would be wrong here, and TERMEN already has "fluid (gas or liquid): het fluïdum (fluid)" (8.01, 18.02), with "de vloeistof" only for an incompressible liquid. Consistent all through Problem 6, with the bracket at the first body use.
- "het inwendige" for "the bulk": right and natural ("geen stroom in het inwendige, alleen aan het oppervlak"); it contrasts cleanly with "het oppervlak".
- "Nog meer plezier met $\delta$-functies" for "More fun with $\delta$-functions": right; it matches the Dutch lesson magnetic-dipole-force-torque-maxwell, which quotes Guth's slide 19 as "nog meer plezier met deltafuncties", and "nog" carries the "more" of a running joke.
- "de magnetische tegenhanger" for "the magnetic twin": right, the idiomatic Dutch for an analogue.
- "met een veld van grootte $B$ dwars door zijn midden" for "threaded by a field of size $B$ across its middle": right; "dwars door" says that the field passes through the ball's middle, which is what the equatorial loop of the hint needs. The relative clause "die krimpt tot de straal $r$" still clearly belongs to "een bol" (the nouns between are het-words).
- "de sprongvoorwaarde" for "the jump condition": right, as TERMEN (8.04 Set 9).
- "de ingevroren flux" for "frozen flux": right, and "de veldlijnen zijn in het fluïdum ingevroren" reads naturally. (TERMEN's "uitgevroren" is a different idea, freeze-out.)
- The bracketed asides rewritten as sentences (the Meissner effect in Problem 3, the standard result before the current-sheet force in 3(d), the transmission-line result in 5(c), the standard result in Problem 6): meaning and order are unchanged in each, and no term bracket sits inside a bracket or directly before another.

Plain maths in the English labels, titles and captions: none found.

spotcheck.py hits, judged:
- "bracket 'emk door beweging (motional emf)' is not at the first use": the earlier use is in the 1(b) mistake note, where no term bracket stands; the Step text is the first reader text. False hit.
- "bracket 'ideale geleider (geen supergeleider)'": the English page's own aside, not a term bracket. False hit.
- Lines 712 and 1029, "label has maths as plain text": the letters are the units m/s and T after the maths. False hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary, "de wederzijdse inductie van twee coaxiale lussen, langs beide kanten berekend" | minor | "langs beide kanten" is not idiomatic for "both ways round" (it reads as "along both sides"). | "..., in beide richtingen berekend" (as the body has "de twee richtingen dezelfde $M$ geven") |
| 2 | Introduction, second paragraph, "onze Opgave 3 houdt die opbouw aan" | minor | "aanhouden" for "keep" is unidiomatic (the same point as Set 8, finding 2, resolved there with "overnemen"). | "onze Opgave 3 neemt die opbouw over" |
| 3 | Opgave 3, intro, "de stroom per eenheid van breedte", and 3(c), Step "Controleer de uitkomst", "een stroom per eenheid van breedte" | minor | TERMEN (Set 8) has "stroom per breedte-eenheid" for "current per unit width", and the page itself writes "per lengte-eenheid", "per oppervlakte-eenheid". | "de stroom per breedte-eenheid"; "een stroom per breedte-eenheid" |
| 4 | Opgave 3(c), second hint, "en neem er van links het uitproduct met $\hat r$ van" | minor | "neem er ... van" is clumsy; "er ... van" has no clear referent. | "en neem van links het uitproduct met $\hat r$:" |
| 5 | Opgave 3(d), "Het idee", "De kracht komt langs de normaal uit" | minor | Calque of "comes out along the normal". | "De kracht blijkt langs de normaal gericht te zijn: een magnetische druk ..." |
| 6 | Opgave 5(b), first mistake note, "de flux per lengte is dat veld maal de spleet h" | minor | TERMEN: "per lengte-eenheid", never "per lengte". | "de flux per lengte-eenheid is dat veld maal de spleet h" |
| 7 | Opgave 6(c), hint, "Neem een lus rond de evenaar van de bol die met het fluïdum meebeweegt." | minor | "die" can attach to "de bol" (the ball also moves with the fluid), so the loop that moves with the fluid is not clearly named. | "Neem een lus die met het fluïdum meebeweegt, rond de evenaar van de bol." |
| 8 | Opgave 7(b), Step "Waar het stroomt", "en de draden geleiden haar alleen" | minor | "geleiden" means "conduct" in physics, which the wires do to the current but not to this energy; the English says they only guide it. | "en de draden leiden haar alleen" |

Overall: an accurate translation. Every statement asks exactly what its box checks, and the physics of the solutions (the sign of the induced current, the frozen field of a perfect conductor, the factor ½ in the induced field, the first-order balance on the orbit, the flux through the swept strip, the inward Poynting vector at a resistor, the distribution arguments) is intact. The translator's term choices are all sound; the findings are idiom and consistency points, with no meaning errors.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: summary "in beide richtingen berekend". |
| 2 | Applied: "onze Opgave 3 neemt die opbouw over". |
| 3 | Applied: "de stroom per breedte-eenheid" (Opgave 3 intro) and "een stroom per breedte-eenheid" (3(c), Step "Controleer de uitkomst"). |
| 4 | Applied: "en neem van links het uitproduct met $\hat r$:". |
| 5 | Applied: "De kracht blijkt langs de normaal gericht te zijn: een magnetische druk ...". |
| 6 | Applied: "de flux per lengte-eenheid is dat veld maal de spleet h". |
| 7 | Applied: "Neem een lus die met het fluïdum meebeweegt, rond de evenaar van de bol." |
| 8 | Applied: "en de draden leiden haar alleen". |

parity.py: OK. spotcheck.py: only false hits ("emk door beweging" first in a mistake note; "ideale geleider (geen supergeleider)" is an aside; line 548 "de kracht blijkt" has no pronoun; units m/s and T after maths in labels). status: draft.
