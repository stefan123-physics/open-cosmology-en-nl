Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/8-07-problem-set-7.mdx / content-nl/year-4/8.07/8-07-problem-set-7.mdx.

**Answer boxes first.** Part by part, every Dutch statement asks what its box checks: 1(a) $v$ in terms of the sizes $E$ and $B$; 1(b) $e/m_e$ in $E$, $B$, $R$; 1(c) $e/m_e$ in units of $10^{11}$ C/kg; 2(a) the size of the field opposite the middle of the piece; 2(b) $B$ at the centre of the triangle in μT with the given $\mu_0$; 2(c) $B_z$ on the axis of the ring; 3(a) $B_z$ at the origin and, for the worked case, $B_z/(\mu_0 nI)$; 3(b) the $z$ component for the infinite solenoid; 4(a) $|\vec A|$ at distance $s$; 4(b) $\lambda$ with $\vec A' = \vec A + \nabla\lambda$ and $\lambda = 0$ at the origin (the direction of the difference is kept, so the "$-Bxy/2$" mistake note still fits); 5(a) the choice about the kinetic energy (order kept, "blijft constant: de kracht staat loodrecht op v" third); 5(b) $C$ in $d\vec L/dt = C\,d\hat r/dt$; 5(d) $\cos\theta$ for $\vec Q$ as defined in (c); 6(a) $m_z$; 6(b) the $z$ component of $\vec B_{\text{avg}}$; 6(c) $A_\phi$; 6(d) the choice (order kept, "exact in elk punt buiten de bol" first); 7(d) $\int\cos^2\theta\,d\Omega$ as a decimal ("als decimaal getal"); 7(e) the outward normal of the region $r > \epsilon$ on the small sphere (order kept, "−r̂, naar de oorsprong toe gericht" second). Ids, values, units, tolerances, expr, vars, names, choice order and mistake expressions are unchanged; every mistake note still explains its own wrong expression and carries no English-term bracket. "Zo geef je antwoord" keeps the typing names (`pi`, `mu0`, `w`, `th`, `qe`, `qm`, `z1`, `z2`).

Then the language: frontmatter, the three introductory paragraphs, "Zo geef je antwoord", the notation paragraph, every Exercise and Step title, Formula labels, hints, solutions and mistake notes. Terms follow the term extract, the 8.02 pages and the earlier 8.07 pages: "de wet van Biot en Savart (Biot–Savart law)", "de specifieke lading" (TERMEN, 8.02 magnetic-fields), "de magnetostatica", "de vectorpotentiaal" with "zijn/hij" throughout, "de ijkfunctie (gauge function)", "de dipoolbenadering", "de centripetale kracht", "de Lorentzkracht", "de stationaire stroom", "het uitproduct", "de gelijkzijdige driehoek", "de ingeschreven / omgeschreven cirkel", "de wet van Ampère", "de stelling van Stokes", "de grote geünificeerde theorieën" (TERMEN), "het impulsmoment", "het krachtmoment", "de poolhoek", "de halve tophoek" (8.07 term list), "de hoofdterm", "de magnetische multipoolontwikkeling", "begrensde stroomverdeling" for "localized current" (8.07 term list), "de bolfuncties", "het spoor", "de divergentiestelling", "de primitieve", "de productregel", "partieel integreren", "het voorschrift" for the rule of a distribution (Problem Set 2), "de factor tussen haakjes" and "tussen de haakjes" for "the bracket" (orchestrator note), "valt weg", and "de zwaartekracht erop" for "its weight" (decision 24).

The translator's choices asked about:
- "de magnetische veldconstante (magnetic constant)" for $\mu_0$: right; it pairs with "de elektrische veldconstante" (TERMEN, 8.06) and TERMEN lists it as the alternative for "permeability of free space". Problem Set 8 uses it too.
- "gekruiste velden (crossed fields)": the standard Dutch term; consistent with the summary and Problem Set 1(a).
- "de schroeflijn (helix)": right, the Dutch geometric term.
- "een bewegingsconstante (constant of the motion)": right.
- "de naar buiten gerichte eenheidsnormaal (outward unit normal)": right and clear; it matches "de naar buiten gerichte normaal" of Problem Set 6 and Set 8.
- "uitwendig vermenigvuldigd met $\vec r$" for "crossed with $\vec r$" (Step "De rotatie", its Formula label and 7(c) "Het idee"): correct Dutch ("het uitwendig product" is a recognised synonym of "het uitproduct") and avoids a heavy noun phrase; acceptable. "het uitproduct met $\vec r$" would also do.
- "de singuliere integraal": right.
- `\text{RHS}`/`\text{LHS}` as `\text{RL}`/`\text{LL}` with "Het rechterlid, hier RL" and "Het linkerlid, hier LL": acceptable. STIJL §3 translates stand-alone English words in `\text{}`, the abbreviation is introduced in the sentence before each formula, and "het linkerlid (left-hand side)" and "het rechterlid (right-hand side)" are already bracketed in 7(a). In an electromagnetism course "RL" can recall "de RL-kring"; writing `\text{rechterlid}` and `\text{linkerlid}` in full would avoid that, but the present choice is not wrong.
- "getoetst" ("Het getoetste rechterlid", "Het getoetste linkerlid", "getoetst met $\varphi$"): see finding 13.

Plain maths in the English labels, titles and captions: none found.

spotcheck.py hits, judged:
- line 392 "geef zijn $z$-component" after "de limiet": "zijn" refers to $\vec B$ in the same question; a false hit.
- line 742 "over zijn volume. Hij draait" after "de lading": both refer to "een massieve bol" (masculine); a false hit.
- line 24 title "J. J. Thomson": initials, not maths; a false hit.
- line 139 label "C/kg": a unit outside the maths, as the rules allow; a false hit.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction, second paragraph, "(de specifieke lading van het elektron, voorbeelden ...)" and the rest of the page | minor | "de specifieke lading" never gets its English bracket; its first body use is inside a bracketed aside, where a term bracket may not stand. | Put it at the first use outside the aside, for example in Opgave 1, first paragraph: "De opgave hieronder is onze eigen opgave, over hetzelfde onderwerp: de specifieke lading (charge-to-mass ratio) van het elektron." |
| 2 | Introduction, third paragraph, "veel windingen (turns) per lengte", and Opgave 3, intro, "met veel windingen per lengte" | minor | "per lengte" is not Dutch for a rate per unit length (TERMEN: "per lengte-eenheid"); the same intro already uses "per lengte-eenheid". | "veel windingen (turns) per lengte-eenheid"; "met veel windingen per lengte-eenheid" |
| 3 | Opgave 1(c), statement, "wordt de straal van de cirkel gemeten als $R = 10.4$ cm", and Step "Controleer de uitkomst", "de cirkel werd gemeten als 10,4 cm" | minor | "gemeten als" calques "measured as". | "meet men voor de straal van de cirkel $R = 10.4$ cm"; "de gemeten straal was 10,4 cm" |
| 4 | Opgave 1(c), Hint, "Houd het veld in tesla en de straal in meter." | minor | "Houd ... in tesla" calques "Keep ... in tesla". | "Druk het veld uit in tesla en de straal in meter." |
| 5 | Opgave 3, intro and onwards, "solenoïde" | minor | Subject term without its English bracket on the page (first body use in "Het idee" of 3(a), "Een dicht gewikkelde solenoïde is ..."). | "Een dicht gewikkelde solenoïde (solenoid) is een stapel ringen, ..." |
| 6 | Opgave 3(b), Step "Controleer de uitkomst", "De twee wegen komen overeen." and Opgave 6(a), Step "Controleer de uitkomst", same sentence | minor | "wegen" reads as paths (a loop, a route in space), not methods; "komen overeen" without object is weak. | "De twee methoden geven hetzelfde." |
| 7 | Opgave 5(b), Formula label "Het krachtmoment (torque) van de kracht van de monopool" | minor | The bracket stands in a label and not at the first use: "krachtmoment" already appears in "Het idee" two lines earlier. | Move it: "**Het idee.** Het krachtmoment (torque) van de magnetische kracht blijkt ..."; label "Het krachtmoment van de kracht van de monopool". |
| 8 | Opgave 5(c), Step "Controleer de uitkomst", "die meedraait terwijl het deeltje beweegt, terwijl de som vast blijft" | minor | Two "terwijl" in one sentence; the first means "as", the second "while". | "die meedraait als het deeltje beweegt, terwijl de som vast blijft." |
| 9 | Opgave 5(d), first Hint, "Wat maakt dat van $\vec L \cdot \hat r$?" | minor | Calque of "What does that make ...". | "Wat betekent dat voor $\vec L \cdot \hat r$?" |
| 10 | Opgave 5(d), "Het idee", "langs de bewegende richting $\hat r$" | minor | "de bewegende richting" suggests the direction of motion; meant is the direction $\hat r$ that moves with the particle. | "langs de meebewegende richting $\hat r$" |
| 11 | Opgave 6(b), "Het idee", "Het gemiddelde ligt vast door alleen het dipoolmoment." | minor | "vastliggen door" is not idiomatic for "is fixed by". | "Het gemiddelde wordt alleen door het dipoolmoment bepaald." |
| 12 | Opgave 7(a), Step "Controleer de uitkomst", "voor een puntlading met eenheidslading" | minor | Clumsy doubling of "lading". | "voor een puntlading met lading 1" (or "voor een eenheidspuntlading") |
| 13 | Opgave 7(e), Formula labels "Het getoetste rechterlid", "Het getoetste linkerlid", and Step "Controleer de uitkomst", "getoetst met $\varphi$" | minor | "toetsen" means to examine or verify (and "de toets" is an MIT quiz in this course's term list), so "het getoetste rechterlid" reads as "the right-hand side that has been checked". Meant is the side applied to a test function. | "Het rechterlid, toegepast op een testfunctie"; "Het linkerlid, toegepast op een testfunctie"; "... van onderdeel (a), toegepast op $\varphi$." |
| 14 | Opgave 7(e), intro, "De overgebleven integraal is singulier in de oorsprong; hij wordt gedefinieerd als een limiet" | minor | "de integraal" takes "ze" (REVIEWER-UNI; the same page uses "ze/haar" for the integral in 7(d) and in the trace check of 7(e)). | "...; ze wordt gedefinieerd als een limiet," |

Overall: an accurate and careful translation; every statement asks exactly what its box checks, the signs, directions and limits of the solutions (the monopole cone, the gauge function, the outward normal of the cut-out region) are intact, and the new terms are well chosen. The findings are wording points: two missing term brackets and one misplaced one, a few calques, one pronoun for "de integraal", and "getoetst", which suggests checking rather than applying a test function.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: Opgave 1, first paragraph, "... over hetzelfde onderwerp: de specifieke lading (charge-to-mass ratio) van het elektron." (spotcheck still notes the earlier use inside the introduction's bracketed aside, where no term bracket may stand.) |
| 2 | Applied: "veel windingen (turns) per lengte-eenheid" (introduction) and "met veel windingen per lengte-eenheid" (Opgave 3). |
| 3 | Applied: "meet men voor de straal van de cirkel $R = 10.4$ cm"; "de gemeten straal was 10,4 cm". |
| 4 | Applied: "Druk het veld uit in tesla en de straal in meter." |
| 5 | Applied: "Een dicht gewikkelde solenoïde (solenoid) is een stapel ringen" (3(a), "Het idee"). |
| 6 | Applied in both places: "De twee methoden geven hetzelfde." |
| 7 | Applied: bracket moved to "Het krachtmoment (torque) van de magnetische kracht blijkt ..."; label now "Het krachtmoment van de kracht van de monopool". |
| 8 | Applied: "die meedraait als het deeltje beweegt, terwijl de som vast blijft." |
| 9 | Applied: "Wat betekent dat voor $\vec L \cdot \hat r$?" |
| 10 | Applied: "langs de meebewegende richting $\hat r$". |
| 11 | Applied: "Het gemiddelde wordt alleen door het dipoolmoment bepaald." |
| 12 | Applied as "voor een eenheidspuntlading" (the alternative given); "met lading 1" would add a digit that parity.py rejects. |
| 13 | Applied (orchestrator's wording): labels "Het rechterlid, toegepast op een testfunctie" and "Het linkerlid, toegepast op een testfunctie"; "..., toegepast op $\varphi$." `\text{RL}`/`\text{LL}` kept. |
| 14 | Applied: "...; ze wordt gedefinieerd als een limiet," |

parity.py: OK. spotcheck.py: only the false hits judged in the review (lines 392, 742, title "J. J.", unit C/kg) plus the "specifieke lading" note of finding 1. status: draft.
