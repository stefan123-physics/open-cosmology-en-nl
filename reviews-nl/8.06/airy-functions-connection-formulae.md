Reviewer: Opus. Pair: content/year-3/8.06/airy-functions-connection-formulae.mdx / content-nl/year-3/8.06/airy-functions-connection-formulae.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the two leadsTo strings), every heading, all twelve Formula labels, the opening, "De vergelijking van Airy en haar oplossingen", "Hun gedrag ver van het keerpunt", "De afleiding van de aansluitformules", "Waarom de pijlen", "Tunnelen door een barrière", the worked example (problem and two steps), the cosmology callout and the summary. Meaning, order, physics and numbers match the English; no sentence is left out or added. Directions and comparisons are kept: "Ai neemt af aan de verboden kant … en oscilleert … aan de toegestane kant", "Bi groeit aan de ene kant en oscilleert als −sin(ξ − π/4) aan de andere", "weg van een afnemende exponentiële functie, of naar een groeiende exponentiële functie toe", "Bi groeit in plaats van af te nemen", "(neemt af voor $u > 0$) en Bi (groeit voor $u > 0$); beide oscilleren voor $u < 0$", "met het toegestane gebied links", "met het verboden gebied **links**", "rechts alleen de afnemende exponentiële functie … en links de cosinus", "een exponentiële functie die naar links groeit, en die vanuit $a$ gezien een afnemende exponentiële functie is", "waarvan WKB de voorfactor … mist", "Een twee keer zo grote breedte kwadrateert $T$". The quiz keeps its choices in order; the right one stays right and the wrong ones stay wrong ("Dat kan wel: beide richtingen zijn even betrouwbaar" stays the wrong choice).

Relative clauses checked for reversal: "George Biddell Airy, …, die in Greenwich werkte, waar de nulmeridiaan werd vastgelegd, en die deze functies in de optica tegenkwam", "Een tweede contour, die evenwijdig aan de reële as binnenkomt", "een component … die een groeiende exponentiële functie wordt; de voorspelde afnemende functie zou daardoor worden overweldigd", "een kleine, onzichtbare bijmenging …, en die wordt rechts een groeiende exponentiële functie; uiteindelijk wordt de afnemende functie daardoor overweldigd", "een afnemend stuk dat rechts onzichtbaar is, links een oscillatie zo groot als de sinus zou geven", "de exponentiële onderdrukking …, die door de hoogte en de breedte van de barrière wordt bepaald", "een veld dat vastzat in een lokaal minimum", "een deeltje dat achter een barrière gevangen zit". None is reversed.

`\text{}` in tex: `\text{for }` → `\text{voor }`, `\text{connects to}` → `\text{sluit aan op}`, `\text{decaying exponential}` → `\text{afnemende exponentiële functie}`, `\text{oscillation}` → `\text{oscillatie}`, `\text{growing exponential}` → `\text{groeiende exponentiële functie}`; all right. `\text{Ai}`, `\text{Bi}`, `\text{Im}` and `\text{eV}` stay. Nothing else in any tex or inline maths changed (checked by diff).

parity.py: `airy-functions-connection-formulae: OK`. spotcheck.py: one hit, line 115 "de vergelijking van Airy … ; haar oplossingen": "haar" refers to "de vergelijking", as the English "its solutions"; correct. No em dashes; no "Vind"; no "hen".

Numbers in prose: "0,5 nm en 1 nm", "voor 0,5 nm", "voor 1 nm" are in Dutch notation; numbers inside $…$ (`511.0`, `197.33`, `511{,}000`, `0.63`, `5.12`, `6.0`, `3.5`) are unchanged.

Terms asked about:
- "de aansluitformule (connection formula)", "het keerpunt (turning point)", "de Airyfunctie (Airy function)", "de vergelijking van Airy (Airy's equation)" (decision 1): accepted, brackets at first use (summary; "Airyfuncties (Airy functions)" in the opening, since the summary uses only "de vergelijking van Airy").
- "de stationaire fase (stationary phase)", "de contourintegraal (contour integral)", "de integraalvoorstelling (integral representation)", "het Stokesverschijnsel (Stokes phenomenon)", "de randterm (boundary term)", "de partiële integratie (integration by parts)": accepted. Recasting "a Stokes phenomenon (L8.2 transcript p. 2)" into "Dat heet een Stokesverschijnsel (Stokes phenomenon); zie transcript L8.2, pagina 2." avoids a bracket before a citation bracket: right.
- "tunnelen", "de tunnelkans (tunnelling probability)": accepted (main list `tunnel`; "tunnelkans per tijdseenheid" in TERMEN is the rate).
- "de afnemende / groeiende exponentiële functie (decaying / growing exponential)": accepted, as the previous lesson.
- "aansluiten", "op elkaar laten aansluiten" (TERMEN 8.05: match), "de aangesloten vormen", "de algemene aansluiting", "het aansluitprobleem": accepted.
- "het "slechte gebied"" (with quotes, as the English) and the step title "het slechte gebied": accepted.
- "de pijlregel": accepted as a word, but it needs its bracket (finding 5).
- "de doorgelaten golf (transmitted wave)", "de voorfactor (prefactor)" (TERMEN 8.044, canonical-ensemble), "de vervalsnelheid (decay rate)", "het ware vacuüm (true vacuum)", "het valse vacuüm (false vacuum)": accepted.
- Also accepted: "de vergelijking van Schrödinger (Schrödinger equation)", "de potentiaal (potential)", "de verboden / toegestane kant (forbidden / allowed side)", "het toegestane / verboden gebied (allowed / forbidden region)", "de Fouriertransformatie (Fourier transform)", "de reeks van Taylor (Taylor series)", "asymptotische vormen (asymptotic forms)", "de Gaussische functie (Gaussian)", "de bijmenging (admixture)", "de barrière (barrier)", "de potentiële energie (potential energy)", "inflatie (inflation)", "zonder eenheid", "de nulmeridiaan", "Astronomer Royal" kept as a title.
- Brackets: at the first use from the top, none in quiz choices or asides, none stacked, none before a citation bracket.

| # | Line | Kind | Dutch text | Problem | Suggested Dutch |
|---|---|---|---|---|---|
| 1 | 14, 79 | minor | quiz 3 choice "Een kleine fout in de oscillerende oplossing"; body "een kleine, onzichtbare bijmenging" | The English says "tiny" both times; the point of the argument is that even a very small error matters. "klein" weakens it. | "Een heel kleine fout in de oscillerende oplossing …"; "een piepkleine, onzichtbare bijmenging (admixture)" |
| 2 | 45 | minor | "de standaard tweede Airyfunctie $\text{Bi}$" | "standaard" as a loose adjective before "tweede" reads as a calque of "the standard second Airy function". | "de gangbare tweede Airyfunctie $\text{Bi}$" |
| 3 | 69 | minor | "In deze variabele zijn de WKB-integralen eenvoudig $\int_a^x\kappa\,dx' = …$" | "eenvoudig" can be read as "simple"; the English "simply" means "just". | "In deze variabele zijn de WKB-integralen eenvoudigweg $\int_a^x\kappa\,dx' = …$" |
| 4 | 79 | minor | "dus de aangesloten vormen geven alleen het gedrag in de hoogste orde" | "leading behaviour" is the lowest-order (dominant) term; "in de hoogste orde" can be read as the highest order of the expansion, which is the opposite. | "dus de aangesloten vormen geven alleen het gedrag in leidende orde" |
| 5 | 91 | minor | "haar sinusdeel sluit volgens de pijlregel aan op …" | "pijlregel" is a new term for Zwiebach's "arrow rule" and needs its English bracket at its only use. | "haar sinusdeel sluit volgens de pijlregel (arrow rule) aan op …" |
| 6 | 95 | minor | "die delen laten we aan de aantekeningen over" | The English is passive ("those parts are left to the notes"); "we" only where the English has it. | "die delen worden aan de aantekeningen overgelaten" or "voor die delen zie de aantekeningen" |
| 7 | 16, 99 | minor | quiz 4 "Een elektron met energie 1 eV treft een barrière"; problem (b) "Een elektron met $E = 1$ eV treft een barrière" | "treft" (hits, strikes) is not the usual verb for "meets a barrier". | "… stuit op een barrière …" (both places) |
| 8 | 110 | minor | "botsten de bellen tot een extreem inhomogeen heelal in plaats van een glad heelal" | "botsen tot" is not Dutch; the English "collided into" means the collisions produced the universe. | "botsten de bellen en ontstond er een extreem inhomogeen heelal in plaats van een glad heelal" |

## Resolution (2026-12-04, by the translator)

All eight findings fixed:
1. "tiny": "Een heel kleine fout in de oscillerende oplossing" (quiz 3) and "een heel kleine, onzichtbare bijmenging (admixture)" (body), per the coordinator's choice "heel kleine".
2. "de gangbare tweede Airyfunctie $\text{Bi}$".
3. "zijn de WKB-integralen eenvoudigweg".
4. "het gedrag in leidende orde".
5. "volgens de pijlregel (arrow rule)".
6. "die delen worden aan de aantekeningen overgelaten" (no "we").
7. "stuit op een barrière" in quiz 4 and in problem (b).
8. "botsten de bellen en ontstond er een extreem inhomogeen heelal in plaats van een glad heelal".

No tex, cite, at, digit or inline maths changed; status stays draft. parity.py: OK.
