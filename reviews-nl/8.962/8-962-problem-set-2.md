Reviewer: Opus. Pair: content/year-5/8.962/8-962-problem-set-2.mdx / content-nl/year-5/8.962/8-962-problem-set-2.mdx.

I checked the set part by part against the English: frontmatter (title, summary), the three introductory paragraphs, "Zo geef je antwoord", every exercise statement, every hint, every Answer box, every mistake note and alsoAccept note, every solution step and Formula label. First I checked that every Dutch statement still asks exactly what its box checks: 1 the density in particles per unit volume; 2 the lowest-order term of γ − 1 and the order of the dropped terms; 3(a) T⁰⁰, T⁰ˣ, Tˣˣ; 3(b) ρ₀, T⁰⁰ and the two ratios at a point (x, y) inside the ring; 3(c) the description choice and the trace divided by one ring's ρ₀; 4(b) the free-particle value and the reason choice for the rings; 4(c) either side at t = 2; 5(a) E_y and B_z; 5(b) which equations hold for every potential; 5(d) the freedom left; 6(a) u^t and u^x as functions of t̄; 6(b) U^x; 6(c) the reason choice; 6(d) t, x and A(x̄); 6(e) c²/g in units of 10¹⁵ m. All match, and every choice stays right or wrong in the same way (no choice reordered; no bracket in a choice or a mistake note). A script comparison of all 165 component tags shows every id, points, value, expr, vars, names, mistakes expr, alsoAccept expr, tolerance, scale, calc and answer index identical to the English; the only changed attribute text is unit="deeltjes per volume-eenheid" for "particles per unit volume", written-out unit words, as unit="graden" in Problem Set 1 (accepted; it matches the prose of the statement). Mistake notes and hints are faithful and keep their logic (one or two Lorentz factors, the sign of the curl, the sense of rotation, diameter versus radius, sinh/cosh swapped, A the other way up), and the solutions keep every step.

Meaning, numbers and maths match: prose numbers are in Dutch notation ("0,6", "3,083", "6,4", "0,97 lichtjaar"), inline and display maths are untouched, and "(de astronaut, $\bar x = 0$)" is the only translated `\text{}` phrase (stand-alone English, STIJL §3). Pronouns were checked: de 4-snelheid / de snelheid / de component ze/haar, de tensor hij/zijn, de vectorpotentiaal hij/zijn, de stelling ze/haar, de definitie haar, de functie A ze, de transformatie haar, de correctie haar, het stof / het deeltje zijn, de CSO zijn. The "die" clauses were checked one by one; the only harmful one is finding 1. No em dashes. "p. 1" to "p. 3" in the introduction quotes the citation text the reader sees (the `at=` values), so it is not the forbidden abbreviation of STIJL §5a.

parity.py: "8-962-problem-set-2: OK". Spot-check script: seven "bracket is not at the first use" hits (energiestroom, spanningen, impulsstroom, druk, rotatie, golfvergelijking, lijnelement): in each, the earlier use is in a mistake note or a choice, where no bracket may stand, or (druk) is the verb "druk op Controleren"; none is a finding. Two "haar/die?" hits on line 421 ("de integraal van $T^{00}$ zijn energie"): "zijn" refers to "het deeltje", right. The three "maths as plain text" hits are copied from the English (orchestrator's matter, not reported here).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 4(b), step "De twee ringen": "... integreert tot precies min de integraal van de $T^{xx}$ van de deeltjes, dus die integraal is negatief." | error | "die integraal" most naturally points back to the integral just named, that of the particles, which is positive; the English "so it is negative" means the hoop's $T^{xx}$. As written the sentence states a wrong sign for the reader who follows the nearest referent. | "..., dus de integraal over de hoepel is negatief." |
| 2 | Opgave 2, label of box p2-order: "Ten opzichte van de behouden termen krijgen de weggelaten termen een factor van de orde:" | minor | The English "smaller by a factor of order" loses "smaller"; "krijgen een factor" is vague (gets a factor where?). The solution's recast ("zijn ze klein: de verhouding is van de orde $v^2$") is fine; the label should say the same. | "De weggelaten termen zijn kleiner dan de behouden termen, met een factor van de orde:" |
| 3 | Brackets at first use: summary "De dichtheid van stof"; summary "bij lage snelheid"; introduction "als de straal van die cirkel"; Opgave 6(d) "De raakvector aan zijn wereldlijn" | minor | Basic subject terms without their English bracket (STIJL §2: also the basic ones): dichtheid, snelheid, straal, raakvector. | "De dichtheid (density) van stof ..."; "bij lage snelheid (velocity)" (the English summary says "low speed": "(speed)" is also fine); "als de straal (radius) van die cirkel"; "De raakvector (tangent) aan zijn wereldlijn is". |
| 4 | Opgave 3(a), step "De tensor": "(en de dichtheid van $x$-impuls)" | minor | "impuls" is used here first; its bracket "(momentum)" comes six lines later in "maal de impuls (momentum)". | Move the bracket here without stacking it inside the existing aside: "..., $T^{0x} = T^{x0} = \gamma^2\rho_0\beta$ de energiestroom (energy flux) langs $x$, en ook de dichtheid van de impuls (momentum) in de $x$-richting, en $T^{xx} = ...$"; then write "maal de impuls $\gamma m\beta$" without the bracket. (No digit or maths added.) |
| 5 | Opgave 6, Formula label "Opgave 6: de coördinatentijd en de eigentijd van een CSO"; 6(b) "op de coördinatentijd (coordinate time) $\bar t$" | minor | The first use of "coördinatentijd" is the Formula label; the bracket sits at the second use. | Label: "Opgave 6: de coördinatentijd (coordinate time) en de eigentijd van een CSO"; 6(b) without the bracket. |
| 6 | Opgave 6(b), statement: "op de coördinatentijd $\bar t$"; step "In het beginstelsel": "Op de coördinatentijd $\bar t$ heeft elke CSO" | minor | A moment is "bij", never "op" (STIJL §4: "bij t = …"). | "bij de coördinatentijd $\bar t$"; "Bij de coördinatentijd $\bar t$ heeft elke CSO dus ..." |
| 7 | Opgave 6(a), "Het idee": "ligt vast door één hyperbolische hoek"; 6(b), "Controleer de uitkomst": "een eenheidsvector ligt vast door zijn richting"; 6(c), "Wat dit betekent voor A": "Die verhouding ligt vast door de constructie" | minor | "vastliggen door" is not idiomatic (same finding as Problem Set 1, #2). | "wordt bepaald door één hyperbolische hoek"; "een eenheidsvector wordt door zijn richting bepaald"; "Die verhouding wordt door de constructie vastgelegd". |
| 8 | Opgave 6(e), "Onze toevoeging": "waar de factor voor $d\bar t^2$ verdwijnt" | minor | "voor" first reads as "for"; "in front of" needs the accent (Problem Set 1, #11). | "waar de factor vóór $d\bar t^2$ verdwijnt" |
| 9 | Opgave 6, introduction: "De richtingen $y$ en $z$ worden door dit alles niet geraakt" | minor | "geraakt" (hit, touched physically) is a calque of "not touched". | "Dit alles laat de richtingen $y$ en $z$ ongemoeid" or "De richtingen $y$ en $z$ spelen hierbij geen rol" |
| 10 | Opgave 4(c), first hint: "De eerste stap van onderdeel (b) gaat ongewijzigd over." | minor | "overgaan" means "pass over / turn into"; "carries over" is "neem je ongewijzigd over". | "De eerste stap van onderdeel (b) neem je ongewijzigd over." |
| 11 | Opgave 5(b), "Het idee": "geldt de helft van de vergelijkingen van Maxwell zonder bronnen identiek" | minor | "zonder bronnen" can attach to "geldt" ("holds identically without sources"), while the English means the source-free half. | "geldt de bronvrije helft van de vergelijkingen van Maxwell identiek." |
| 12 | Opgave 5(d), step "De vergelijkingen van Maxwell in deze ijk": "Vier golfvergelijkingen die niet mengen" | minor | Equations do not "mengen"; the usual Dutch is that they are not coupled. | "Vier golfvergelijkingen die niet aan elkaar gekoppeld zijn: ..." |
| 13 | Mistake notes of p6a-ut, p6a-ux, p6d-t, p6d-x: "De twee componenten zitten andersom" / "De twee hyperbolische functies zitten andersom" | minor | Colloquial; "zijn verwisseld" is the standard phrase. | "De twee componenten zijn verwisseld." / "De twee hyperbolische functies zijn verwisseld." |
| 14 | Mistake note of p6b-ux "sinh(g*tb*(1 + g*xb))": "Dat stopt de eigentijd van de CSO zelf in de formule van de astronaut" | minor | "stoppen in" is colloquial. | "Dat vult de eigentijd van de CSO zelf in de formule van de astronaut in, met de g van de astronaut." |
| 15 | Opgave 2, step "De limiet": "bestaat uit dezelfde twee soorten term" | minor | After "soorten" Dutch uses the plural. | "bestaat uit dezelfde twee soorten termen" |

Overall: a faithful, careful translation of a long set. Every answer box, attribute, choice, mistake note and solution keeps its meaning and logic, and the physics is right except for the one ambiguous "die integraal" in 4(b), which should be fixed because it can be read with the wrong sign. The other findings are small: a few missing basic-term brackets, "op" for a moment, "vastliggen door", and some calques.

## Term choices

Judged as asked; accepted unless the row says otherwise. Consistent with Lectures 1 to 4 (number density = de aantaldichtheid; this set has no slot or outer product) and with Account A's 8.033 rows (4-snelheid, 4-versnelling, 4-impuls with the digit).

| English | Dutch | Judgement |
|---|---|---|
| coordinate time | de coördinatentijd | **Use "de coördinatentijd" for the course.** It is the TERMEN row of 2026-12-01 (falling-into-a-black-hole) and is used about 20 times in the Dutch 8.286 lesson and Problem Set 6; it is also the established Dutch form (as in "barycentrische coördinatentijd"). The reviewed Lecture 10 page (conserved-momenta-riemann-tensor, line 83, one occurrence) and the Account B 8.962 row in TERMEN ("de coördinaattijd") should be changed to "de coördinatentijd". Note: the row is in the 2026-12-01 additions, not the glossary main list; other coördinaat- compounds (coördinaatafstand, coördinaatbasis, coördinaatsingulariteit, coördinaatdifferentialen, coördinaatstationair) stay as they are. |
| matter current | de materiestroom | good |
| rest-mass density | de rustmassadichtheid | good |
| continuous substance | een continu medium | good (later "een medium in rust" is consistent) |
| cross-section (of the torus) | de doorsnede | good |
| central circle | de middelste cirkel | acceptable; "de middencirkel" would avoid the hint of three circles, but the meaning is clear |
| surface term | de oppervlakteterm | good (follows the English word; "randterm" would also do) |
| integrate by parts | partieel integreren; de partiële integratie | good (main list) |
| fourth-moment identity | de identiteit voor het vierde moment | good |
| current 4-vector | de stroom-4-vector (current four-vector) | good (TERMEN 8.962 row) |
| gauge; gauge transformation; gauge condition; gauge function | de ijk; de ijktransformatie; de ijkvoorwaarde; de ijkfunctie | good (main list and 8.05 row) |
| retarded potential | de vertraagde potentiaal | good (main list "de vertraagde potentialen") |
| electric or magnetic constant | elektrische of magnetische veldconstante | good (TERMEN 8.06 row: "elektrische veldconstante", never "elektrische constante") |
| coordinate-stationary observers, CSOs | coördinaatstationaire waarnemers, kortweg CSO's | good |
| initial inertial frame / initial frame | het begininertiaalstelsel / het beginstelsel | good |
| surface of simultaneity | het gelijktijdigheidsoppervlak | good |
| hyperbolic angle | de hyperbolische hoek | good (as the Dutch 8.033 lorentz-transformation page) |
| rigid rod | de starre staaf | good (as 8.03 and 18.03) |
| drift away from (clocks) | uit de pas raken met | good |
| unit="particles per unit volume" | unit="deeltjes per volume-eenheid" | good (written-out unit words, as unit="graden") |
| runs fast by the factor 1 + gh | loopt een factor $1 + gh$ sneller | good: Dutch "een factor … sneller" means the rate is multiplied by it, as in the English |
| smaller by a factor of order | solution: "zijn ze klein: de verhouding is van de orde $v^2$" (good); box label: "krijgen … een factor van de orde" (finding 2) | |
| tension; stresses | de trekspanning; de spanningen | good (TERMEN) |
| plane wave; hyperbola; spacelike | de vlakke golf; de hyperbool; ruimteachtig | good |

## Resolution (2026-12-04, by the translator)

| # | What changed |
|---|---|
| 1 | Applied (error): "..., dus de integraal over de hoepel is negatief." |
| 2 | Applied: box label p2-order now "De weggelaten termen zijn kleiner dan de behouden termen, met een factor van de orde:". |
| 3 | Applied: "De dichtheid (density) van stof (dust)" and "bij lage snelheid (speed)" in the summary (the English says "low speed"); "als de straal (radius) van die cirkel"; "De raakvector (tangent) aan zijn wereldlijn is". |
| 4 | Applied: "de energiestroom (energy flux) langs $x$, en ook de dichtheid van de impuls (momentum) in de $x$-richting, en ..."; the later "maal de impuls $\gamma m\beta$" has no bracket. |
| 5 | Applied: label "Opgave 6: de coördinatentijd (coordinate time) en de eigentijd van een CSO"; bracket removed in 6(b). "de coördinatentijd" kept throughout. |
| 6 | Applied: "bij de coördinatentijd $\bar t$" (6(b) statement) and "Bij de coördinatentijd $\bar t$ heeft elke CSO dus ..." |
| 7 | Applied: "wordt bepaald door één hyperbolische hoek"; "een eenheidsvector wordt door zijn richting bepaald"; "Die verhouding wordt door de constructie vastgelegd". |
| 8 | Applied: "waar de factor vóór $d\bar t^2$ verdwijnt". |
| 9 | Applied: "Dit alles laat de richtingen $y$ en $z$ ongemoeid, ...". |
| 10 | Applied: "De eerste stap van onderdeel (b) neem je ongewijzigd over." |
| 11 | Applied: "geldt de bronvrije helft van de vergelijkingen van Maxwell identiek." |
| 12 | Applied: "Vier golfvergelijkingen die niet aan elkaar gekoppeld zijn: ..." |
| 13 | Applied in all four mistake notes: "De twee componenten zijn verwisseld." / "De twee hyperbolische functies zijn verwisseld." |
| 14 | Applied: "Dat vult de eigentijd van de CSO zelf in de formule van de astronaut in, met de g van de astronaut." |
| 15 | Applied: "bestaat uit dezelfde twee soorten termen". |

All Answer attributes are unchanged (only reader-text label and mistake notes edited). parity.py: "8-962-problem-set-2: OK". No em dashes. status: draft.
