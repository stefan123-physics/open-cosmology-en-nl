Reviewer: Opus. Pair: content/year-4/8.09/symmetry-conservation-laws.mdx / content-nl/year-4/8.09/symmetry-conservation-laws.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, two leadsTo strings), the intro, all six sections, every Formula label, the three scaling bullets, the Plot (curve labels, point label, axis labels, caption), the worked example with its three Steps and the Summary. Every English sentence has its Dutch counterpart; quiz choices keep their order and stay right or wrong in the same way. The physics wording is right throughout: "neem aan dat er geen kracht, uitwendig of inwendig, op $\vec R$ werkt", "zodat de inwendige krachten elkaar paarsgewijs opheffen", "dan wijst de kracht ... (geen sommatie) langs $\vec r_{ij}$", "een uitproduct van evenwijdige vectoren", "elke beweging die je in de ruimte met $\lambda$ en in de tijd met $\lambda^{1-k/2}$ uitrekt, is weer een beweging", "wat het karretje met constante snelheid laat bewegen, verricht arbeid op het systeem", "De eerste twee zijn de energie die een passagier op het karretje aan de massa zou toekennen". Formulas and `at=` are unchanged; decimals inside `$…$` keep the point, prose and quiz choices use the comma ("1,0 s", "2,0 s"). Pronouns: "de coördinaat ... haar afwezigheid / haar kanonieke impuls / $L$ bevat haar niet", "de potentiaal ... wordt hij met $\lambda^k$ vermenigvuldigd", "de beweging ... haar afmeting", "de middelste term ... hij komt uit", "$H$ ... hij is behouden": right, apart from findings 1 and 9.

The English change made by the translator: the Plot caption ("multiplied by $\lambda$, computed from $\lambda^{1 - k/2}$"), the Formula labels "How $H$ changes in time", "$H$ equals $E$, but changes", "$H$ differs from $E$, but is conserved" and the Step title "Energy and $H$" now have their maths in `$...$` with single backslashes; the six `where:` lines of calcs/8.09/symmetry-conservation-laws.yaml that quote "Energy and H" were changed to match (they are descriptions, not `shown:` lines; no `shown:` line quoted the changed text). Correct and complete: the remaining plain maths is in the page title and summary (frontmatter, plain text by design), the flashcard front "When is H conserved" (flashcards are not in the rule-1 list) and the Plot curve and point labels, which stay plain text. `translatedFrom` "fd63017d2dec" equals the current `nl:hash`.

Flagged items, judged:
- ", een cyclische coördinaat (cyclic coordinate)," in the summary: replacing the English brackets by commas correctly avoids a term bracket inside a bracketed aside (house rule), but the apposition now follows "de lagrangiaan (Lagrangian)" and reads as if the Lagrangian were the cyclic coordinate: finding 2.
- "Coulomb of de zwaartekracht van Newton": "Coulomb" on its own is not a noun phrase for a force law in Dutch: finding 6.
- No bracket on "hamiltoniaan": its first uses are the heading "Energie en de hamiltoniaan" and the Step title "Lagrangiaan en hamiltoniaan", and the house rules give titles and headings no term bracket; no prose or Formula label on the page uses the word, so there is no place for the bracket without adding words. Acceptable as it is; the term will carry its bracket on hamiltonian-mechanics-review.
- "20 m tegen 5 m": "tegen" for "vs" is normal Dutch (as in a score), short enough for a point label. Keep.
- "quizvraag 2": right; "quiz 2" means the second quiz question, and 8.09/lagrangian-mechanics-review uses "quizvraag 3" the same way. Keep.
- "de kanonieke impuls": right; TERMEN's later rows (charged-particles-em-fields-gauge-invariance, position-momentum-stern-gerlach) settle "kanoniek" with k, as every Dutch page spells it, though the main list still says "canonieke impuls". Keep.

Consistency with content-nl/year-4/8.09/lagrangian-mechanics-review.mdx: "de lagrangiaan", "de vergelijking van Euler en Lagrange", "de gegeneraliseerde coördinaten", "de tijdsafgeleide", "het krachtmoment", "het impulsmoment", "de kraal": all as there. That page names the identity "Wegstrepen van punten" (Formula label); this page quotes it as "wegstrepen van de punten": finding 5.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, "Ze bevat weinig nieuw formalisme" | minor | The subject is "Paragraaf 1.3"; "de paragraaf" takes "hij". | "Hij bevat weinig nieuw formalisme en veel voorbeelden; ..." |
| 2 | Summary, first sentence "Een coördinaat die ontbreekt in de lagrangiaan (Lagrangian), een cyclische coördinaat (cyclic coordinate), is een symmetrie" | minor | The apposition directly after "de lagrangiaan (Lagrangian)" can be read as naming the Lagrangian; three brackets in a row also read heavily. Splitting keeps the meaning and the brackets. | "Een coördinaat die ontbreekt in de lagrangiaan (Lagrangian) heet een cyclische coördinaat (cyclic coordinate). Zo'n coördinaat is een symmetrie (symmetry), en haar kanonieke impuls (canonical momentum) is behouden." |
| 3 | Summary, "hangen niet af van de amplitude (amplitude)" | minor | Dutch and English word are the same: STIJL §2 says no bracket then. | "hangen niet af van de amplitude" |
| 4 | Summary, "Voor een lading in velden" | minor | First use of the subject term "lading" has no English bracket. | "Voor een lading (charge) in velden bevat ..." |
| 5 | Rotaties, "(het "wegstrepen van de punten" van de pagina over de lagrangiaan)" | minor | The quoted name differs from the label on the Lagrangian page ("Wegstrepen van punten"); a quoted name should match exactly. | "(het "wegstrepen van punten" van de [pagina over de lagrangiaan](/courses/8-09/lagrangian-mechanics-review))" |
| 6 | Schaling, bullet "Coulomb of de zwaartekracht van Newton, $k = -1$." | minor | "Coulomb" alone is not Dutch for "Coulomb (force)"; TERMEN has "de Coulombkracht". | "**De Coulombkracht of de zwaartekracht van Newton, $k = -1$.**" |
| 7 | Schaling, bullet "Tijden schalen als $\lambda^{3/2}$, dus voor gelijkvormige banen voldoet de omlooptijd aan" | minor | First use of "omlooptijd" on the page without the English bracket (the summary bracket "(oscillator periods)" sits on "trillingstijden", a different Dutch word). | "voldoet de omlooptijd (period) aan $T^2 \propto a^3$" |
| 8 | Schaling, bullet "de tijd om een hoogte $h$ te vallen, neemt toe evenredig met $\sqrt h$"; also summary "valtijden (fall times) nemen toe evenredig met √h" | minor | No comma between subject and verb in Dutch; "neemt toe evenredig met" is English word order. | "de tijd om een hoogte $h$ te vallen is evenredig met $\sqrt h$"; summary: "valtijden (fall times) nemen evenredig met √h toe" |
| 9 | Energie en de hamiltoniaan, "Anders kan elk van beide waar zijn terwijl het andere niet opgaat." | minor | The two things are "uitspraken" (de-words): "de andere". | "Anders kan elk van beide waar zijn terwijl de andere niet opgaat." |
| 10 | Energie en de hamiltoniaan, "De aantekeningen laten beide gevallen zien met één systeem" | minor | English "show both failures": "beide gevallen" loses that each statement is shown failing while the other holds. | "De aantekeningen laten met één systeem zien dat elk van beide kan misgaan:" (then the rest of the sentence as it is, starting "een massa $m$, ...") |
| 11 | Energie en de hamiltoniaan, "met een veer met veerconstante $k$ verbonden" | minor | First use of "veerconstante" without bracket. | "met een veer met veerconstante (spring constant) $k$ verbonden" |
| 12 | Energie en de hamiltoniaan, "Gebruik nu in plaats daarvan de uitwijking ten opzichte van het karretje" | minor | First use of "uitwijking" without bracket. | "de uitwijking (displacement) ten opzichte van het karretje" |
| 13 | Rotaties, "een uitproduct van evenwijdige vectoren" | minor | First use of "uitproduct" without bracket. | "een uitproduct (cross product) van evenwijdige vectoren" |
| 14 | Uitgewerkt voorbeeld, Problem "Een kraal met massa $50$ g glijdt" | minor | First body use of "kraal" (the quiz comes last) without bracket. | "Een kraal (bead) met massa $50$ g glijdt ..." |
| 15 | Translaties, "Voor een continu lichaam (continuous body) met massadichtheid (mass density) $\rho(\vec r)$, zoals later bij starre lichamen (rigid bodies)" | minor | English "used later for rigid bodies" says the continuous description is used later; "zoals later bij" ("as later for") blurs that. | "Voor een continu lichaam (continuous body) met massadichtheid (mass density) $\rho(\vec r)$, dat later bij starre lichamen (rigid bodies) wordt gebruikt, worden de sommen integralen: ..." |
| 16 | Energie en de hamiltoniaan, "heffen de eerste twee termen elkaar op, en blijft over" | minor | Missing "er"; reads as a fragment. | "heffen de eerste twee termen elkaar op, zodat overblijft" |
| 17 | Quiz 2, "Als een steen die van 5 m hoogte valt 1,0 s nodig heeft" | minor | Without a comma, "valt 1,0 s" runs two numbers together. | "Als een steen die van 5 m hoogte valt, 1,0 s nodig heeft om te landen, hoe lang ..." |

No error-level findings: meaning, signs, numbers ("4 keer zo groot", "meer dan 27 keer zo groot", "twee keer zo lang") and every quiz answer match the English. No em dashes, no abbreviations, no English words in stand-alone `\text{}` ("total" and "ext" are subscript/superscript labels). parity.py: OK. spotcheck.py: no hits. Control-character grep: nothing.

Overall: a faithful and readable translation with correct physics and terms consistent with the Lagrangian page and TERMEN. The findings are language and bracket matters: one apposition in the summary that attaches to the wrong noun, the bare "Coulomb", a few pronoun genders and word-order slips, and six subject terms (lading, omlooptijd, veerconstante, uitwijking, uitproduct, kraal) without their first-use bracket.

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Hij bevat weinig nieuw formalisme ..." |
| 2 | Applied: summary split into "... ontbreekt in de lagrangiaan (Lagrangian) heet een cyclische coördinaat (cyclic coordinate). Zo'n coördinaat is een symmetrie (symmetry), en ..." |
| 3 | Applied: "(amplitude)" bracket dropped. |
| 4 | Applied: "Voor een lading (charge) in velden ..." |
| 5 | Applied: "wegstrepen van punten", as the Formula label on the Lagrangian page. |
| 6 | Applied: "**De Coulombkracht of de zwaartekracht van Newton, $k = -1$.**" |
| 7 | Applied: "voldoet de omlooptijd (period) aan ..." |
| 8 | Applied: "de tijd om een hoogte $h$ te vallen is evenredig met $\sqrt h$"; summary "valtijden (fall times) nemen evenredig met √h toe". |
| 9 | Applied: "terwijl de andere niet opgaat". |
| 10 | Applied: "De aantekeningen laten met één systeem zien dat elk van beide kan misgaan: ..." |
| 11 | Applied: "veerconstante (spring constant)". |
| 12 | Applied: "de uitwijking (displacement)". |
| 13 | Applied: "een uitproduct (cross product)". |
| 14 | Applied: "Een kraal (bead) met massa $50$ g ..." |
| 15 | Applied: "..., dat later bij starre lichamen (rigid bodies) wordt gebruikt, worden de sommen integralen". |
| 16 | Applied: "heffen de eerste twee termen elkaar op, zodat overblijft". |
| 17 | Applied: "Als een steen die van 5 m hoogte valt, 1,0 s nodig heeft ..." |

Kept, as judged in the review: "20 m tegen 5 m", "quizvraag 2", "de kanonieke impuls", no bracket on "hamiltoniaan".

parity.py: OK. spotcheck.py: no hits. Control-character grep: nothing. status: draft.
