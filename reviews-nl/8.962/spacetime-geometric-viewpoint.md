Reviewer: Claude Opus 5.5. Pair: content/year-5/8.962/spacetime-geometric-viewpoint.mdx / content-nl/year-5/8.962/spacetime-geometric-viewpoint.mdx.

I read the pair side by side: the frontmatter (title, summary, four quiz questions with choices and explanations, six flashcards, both leadsTo lines), every heading, the nine Formula labels, the Plot (axis, curve and point labels, caption), the five-condition list, the worked example (problem and three steps), the cosmology Callout and the summary. `parity.py . spacetime-geometric-viewpoint` reports OK and the page has no em dash. Meaning, order and maths match the English throughout; all four quiz questions keep their choices in order and stay right or wrong in the same way (Q1 "6 s; 4 lichtseconden", Q2 "6", Q3 the dummy/free statement, Q4 the transformation-law statement). Index conventions, bars and index order in every formula are untouched. Pronouns are right: "de verplaatsing ... haar" (summary, worked example, Formula label context), "de vector ... zijn representatie", "de variëteit ... ze / haar topologie", "de veldvergelijking ... ze", "de lichtsnelheid ... ze", "de index ... hij / zijn bereik", "het rooster ... het", "de mug ... hem". The "die ..." clauses were checked for who does what; the one that matters ("een fysische betekenis ... die ze via een Lorentztransformatie aan metingen koppelt") has the singular verb, so the meaning ties the components to measurements, as in English.

Spotcheck (`spotcheck.py`): two hits, line 82 (caption, "(1 + 9)/2 = 5 s" as plain text) and line 95 (Formula label "... volgens O"). Both copy plain-text maths of the English page (caption and the label "Components of the displacement according to O"); left to the orchestrator as instructed, not findings on the Dutch. The same holds for the heading "Eenheden met c = 1", the plot point labels "t = 1" etc. and the Unicode maths in the summary.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Wat een 4-vector is, "Een vector moet ook voldoen aan de lineariteitsregels van een vectorruimte (vector space) (transcript, pagina's 18–19)" | minor | A term bracket stacked directly before the transcript-citation bracket (binding rule: never stack them). | "Een vector moet ook (transcript, pagina's 18–19) voldoen aan de lineariteitsregels van een vectorruimte (vector space): de som van twee vectoren is een vector, en een vector vermenigvuldigd met een scalar is een vector." |
| 2 | Ruimtetijd: een variëteit ..., "De basis voor alles is de **ruimtetijd**" | minor | "The setting for everything" is the arena in which everything happens, not its basis; "de basis" shifts the meaning towards "foundation". | "Het kader voor alles is de **ruimtetijd**, ..." |
| 3 | De verplaatsingsvector ..., "Wald gebruikt een andere conventie, vroege Latijnse letters voor de ruimtetijd" | minor | "vroege Latijnse letters" is a calque and can be read as archaic Latin letters; the English means letters from the start of the alphabet. | "Wald gebruikt een andere conventie, Latijnse letters uit het begin van het alfabet voor de ruimtetijd, dus controleer altijd de eigen definities van een boek" |
| 4 | Speciale relativiteitstheorie ..., "een mug die op je hoofd landt of jij die hem doodslaat" | minor | "your slapping it" says nothing about killing it; "doodslaat" adds that. | "een mug die op je hoofd landt of jij die er een mep op geeft" |
| 5 | De Einsteinsynchronisatie, "en komt terug bij klok 1 op $t_{1r}$" | minor | A moment is "bij t = …" or "op tijdstip …", never "op t" (STIJL §4); the sentence already says "op tijdstip $t_{1e}$" for the first time. | "en komt terug bij klok 1 op tijdstip $t_{1r}$" |
| 6 | De Einsteinsynchronisatie, Plot caption, "Klok 2 staat 4 lichtseconden (light-seconds) van klok 1" | minor | "op" is missing: "staat 4 lichtseconden van" reads as a calque of "sits 4 light-seconds from". | "Klok 2 staat op 4 lichtseconden (light-seconds) van klok 1" |
| 7 | De Einsteinsynchronisatie, "het enige stuk natuurkunde dat tot nu toe is ingebracht" | minor | "ingebracht" is unusual for introducing a physical principle into a theory. | "het enige stuk natuurkunde dat tot nu toe is ingevoerd" |
| 8 | De verplaatsingsvector ..., "Waarnemer $O$ geeft haar vier componenten:" | minor | Right after "een 4-dimensionale vector" (de vector, hij) the pronoun "haar" is unclear and "geeft haar" reads like "gives her". | "Waarnemer $O$ kent de verplaatsing vier componenten toe:" |
| 9 | Hetzelfde object ..., "Dit elke keer uitschrijven is omslachtig, dus het gaat in een matrix" | minor | "het gaat in een matrix" is a calque of "it goes into a matrix". | "Dit elke keer uitschrijven is omslachtig, dus het wordt in een matrix samengevat (transcript, pagina 16):" |
| 10 | Hetzelfde object ..., "een index die in dezelfde term één keer boven en één keer beneden staat, wordt gesommeerd over zijn hele bereik" | minor | In Dutch one sums "over" an index; "een index wordt gesommeerd" is a calque (elsewhere the page writes it correctly: "wordt erover gesommeerd"). | "over een index die in dezelfde term één keer boven en één keer beneden staat, wordt gesommeerd, over zijn hele bereik van 0 tot 3 (transcript, pagina 16)." |
| 11 | Hetzelfde object ..., "afgeleiden van de ene set coördinaten naar de andere" | minor | "set" is English; Dutch says "stel" or "verzameling". | "afgeleiden van het ene stel coördinaten naar het andere" |
| 12 | Uitgewerkt voorbeeld, Opgave, "twee gebeurtenissen met tussenruimte $\Delta t = 5$ s en $\Delta x = 3$ lichtseconden" | minor | "tussenruimte" is a spatial gap and does not fit a time difference. | "twee gebeurtenissen die $\Delta t = 5$ s en $\Delta x = 3$ lichtseconden uit elkaar liggen, met $\Delta y = \Delta z = 0$." |
| 13 | Callout, "Het punt van al deze zorgvuldigheid is de opmerking" | minor | Calque of "The point of all this care". | "De reden voor al deze zorgvuldigheid is de opmerking op pagina 7 van het transcript: ..." |
| 14 | Quiz Q1, "om de twee klokken volgens Einstein gesynchroniseerd te laten zijn" | minor | Calque of "for the two clocks to be ... synchronised"; "te laten zijn" is stiff. | "Wat moet klok 2 bij de weerkaatsing aanwijzen als de twee klokken volgens Einstein gesynchroniseerd moeten zijn, en hoe ver staan ze uit elkaar?" |
| 15 | Quiz Q1 explanation, "De tocht heen en terug van 8 s legt de afstand twee keer af" | minor | A trip does not cover a distance in Dutch; the light does. | "Bij de tocht heen en terug van 8 s legt het licht de afstand twee keer af met snelheid 1, dus de klokken staan 4 lichtseconden uit elkaar." |
| 16 | Quiz Q2 explanation, "voor $\\bar O$ gebeuren beide gebeurtenissen op dezelfde plaats" | minor | "gebeurtenissen gebeuren" is a clumsy repetition; the worked example already has the better wording. | "voor $\\bar O$ liggen beide gebeurtenissen op dezelfde plaats." |
| 17 | Quiz Q3 explanation, "dus erover wordt gesommeerd en hij mag $\\alpha$ of anders heten" | minor | After "dus" Dutch inverts the verb ("dus wordt erover gesommeerd"); "of anders heten" misses "iets" ("or anything else"). | "dus wordt erover gesommeerd en hij mag $\\alpha$ of iets anders heten." |
| 18 | leadsTo 1, "Het volgende college introduceert basisvectoren" | minor | "introduceert" is an anglicism for a lecture bringing in concepts. | "Het volgende college voert basisvectoren in, het invariante scalair product van twee 4-vectoren, de metriek van de speciale relativiteitstheorie, en de 4-snelheid en de 4-impuls." |
| 19 | Summary, "als steiger (scaffold) voor de algemene relativiteitstheorie" | minor | "scaffold" is a metaphor, not a subject term; STIJL §2 brackets only subject terms (the same holds for "(quartet)" after "viertal", which may stay as it marks a course term in the flashcards). | "als steiger voor de algemene relativiteitstheorie" |

Plot point labels (asked about): "verzonden, t = 1", "weerkaatst, t = 5" and "ontvangen, t = 9" are 2 to 4 characters longer than the English ("weerkaatst" against "bounce" is the largest difference, and its point sits at $x = 4$, close to the right edge of the domain). They are correct Dutch and need no change unless `content:check` places one outside its graph or against a line; then use "uit, t = 1", "keerpunt, t = 5" and "terug, t = 9" (all no longer than the English). The curve labels "puls heen" / "puls terug" are fine.

## Term choices

Accepted as the 8.962 course standard (English → Dutch), with their English bracket at first use on each page:

- the geometric viewpoint → het meetkundige gezichtspunt (title; "gezichtspunt" is already used on 8.033 and 8.01 pages)
- geometric object → het meetkundig object (as in the next 8.962 page)
- spacetime → de ruimtetijd (main list); spacetime vector → de ruimtetijdvector; spacetime diagram → het ruimtetijddiagram (8.033 has "het Minkowskidiagram" for "Minkowski diagram"; keep both, by the English word)
- manifold → de variëteit (main list); event → de gebeurtenis (main list); topology → de topologie
- scaffold / conceptual scaffolding → de steiger / een denkbeeldige steiger (no bracket, see #19)
- inertial reference frame → het inertiaalstelsel (main list "inertial frame"; bracket "(inertial reference frame)" as on 8.033 lorentz-transformation); the abbreviation "(IRF)" is kept only where the English writes it
- lattice → het rooster (as 8.04 and 8.044 pages)
- measuring rods / rods → de meetlatten / de latten; tick marks → de maatstreepjes; uniformly marked → met een gelijkmatige maatverdeling
- Einstein synchronisation → de Einsteinsynchronisatie (main list); Einstein synchronisation procedure → de synchronisatieprocedure van Einstein ("van" form for a procedure, decision 1); light-pulse rule → de lichtpulsregel van Einstein; synchronised → gesynchroniseerd
- light pulse → de lichtpuls; bounce / reflect → de weerkaatsing / weerkaatsen op
- light-second, light-nanosecond → de lichtseconde, de lichtnanoseconde; conversion factor → de omrekenfactor; dimensionless → dimensieloos
- displacement → de verplaatsing (main list, she/her); displacement vector → de verplaatsingsvector (hij/zijn)
- representation → de representatie; "represented by" → "voorgesteld door"
- upstairs / downstairs index → bovenindex / benedenindex, "boven" / "beneden" in prose (note: the Dutch 8.286 geodesic-equation page writes "onderindex"; the brief fixes "benedenindex" for 8.962, so use it here and keep it course-wide); contravariant / covariant unchanged
- Einstein summation convention → de sommatieconventie van Einstein (as 8.286 and 8.07)
- dummy index → de dummy-index (as 8.07 rotations-index-notation; resolves the main list's "?"); free index → de vrije index (main list); placeholder → de plaatshouder (main list)
- quartet → het viertal; 4-vector → 4-vector (digit kept, no bracket because it is identical; Account A 8.033 rule); 4-velocity / 4-momentum → de 4-snelheid / de 4-impuls (where the English has the digit)
- transformation law → de transformatiewet; Lorentz transformation → de Lorentztransformatie; Lorentz factor → de Lorentzfactor; Lorentz matrix → de Lorentzmatrix (as 8.033)
- Lorentz invariant (noun) → de Lorentzinvariant (Account A row: noun with capital, adjective "lorentzinvariant")
- scalar (noun) → de scalar, plural scalars (main list, as 8.07 and 8.01; adjective "scalair": "het scalair product")
- vector space → de vectorruimte; rest mass → de rustmassa
- signature (of the metric) → de signatuur (as 8.286 spacetime-interval)
- Einstein field equation → de veldvergelijking van Einstein (singular where the English is singular; 8.033 has the plural "de veldvergelijkingen van Einstein" where the English says "equations")
- gravitational waves → de zwaartekrachtgolven (main list; used on 17 Dutch pages, never "gravitatiegolven")
- Newton's law of gravity → de gravitatiewet van Newton; classic tests → de klassieke toetsen
- Robertson–Walker metric → de metriek van Robertson en Walker (decision 2)

Overall: a faithful, accurate translation with no meaning, physics or number errors; every quiz item, formula and index convention matches the English. The findings are all small: one stacked bracket that the binding rules forbid, a few calques ("tussenruimte", "het gaat in een matrix", "vroege Latijnse letters", "het punt van"), one time phrase with "op", and some quiz wording. The term choices are sound and consistent with the Dutch 8.033, 8.07 and 8.286 pages, and can serve as the 8.962 standard.

## Resolution (2026-12-04, by the translator)

All 19 findings applied as proposed:

1. Stacked brackets removed: "Een vector moet ook (transcript, pagina's 18–19) voldoen aan de lineariteitsregels van een vectorruimte (vector space): …". Applied.
2. "Het kader voor alles is de **ruimtetijd**". Applied.
3. "Latijnse letters uit het begin van het alfabet voor de ruimtetijd". Applied.
4. "of jij die er een mep op geeft". Applied.
5. "komt terug bij klok 1 op tijdstip $t_{1r}$". Applied.
6. Caption: "Klok 2 staat op 4 lichtseconden (light-seconds) van klok 1". Applied.
7. "dat tot nu toe is ingevoerd". Applied.
8. "Waarnemer $O$ kent de verplaatsing vier componenten toe:". Applied.
9. "dus het wordt in een matrix samengevat (transcript, pagina 16):". Applied.
10. "… de **sommatieconventie van Einstein**: over een index die in dezelfde term één keer boven en één keer beneden staat, wordt gesommeerd, over zijn hele bereik van 0 tot 3 (transcript, pagina 16)." Applied.
11. "afgeleiden van het ene stel coördinaten naar het andere". Applied.
12. "twee gebeurtenissen die $\Delta t = 5$ s en $\Delta x = 3$ lichtseconden uit elkaar liggen". Applied.
13. "De reden voor al deze zorgvuldigheid …". Applied.
14. Quiz Q1: "… aanwijzen als de twee klokken volgens Einstein gesynchroniseerd moeten zijn, …". Applied.
15. Quiz Q1 explanation: "Bij de tocht heen en terug van 8 s legt het licht de afstand twee keer af …". Applied.
16. Quiz Q2 explanation: "voor $\bar O$ liggen beide gebeurtenissen op dezelfde plaats." Applied.
17. Quiz Q3 explanation: "dus wordt erover gesommeerd en hij mag $\alpha$ of iets anders heten." Applied.
18. leadsTo 1: "Het volgende college voert basisvectoren in, …". Applied.
19. Summary: "als steiger voor de algemene relativiteitstheorie" (bracket removed; "(quartet)" kept). Applied.

Plot point labels left as they are (the orchestrator's instruction; the review asks for a change only if content:check fails). English plain-text maths (caption, label "… volgens O", heading "Eenheden met c = 1", point labels, summary) left to the orchestrator.

parity.py: OK. spotcheck.py: 2 hits, both plain-text maths copied from the English (caption line, Formula label "… volgens O"). status: draft.

Addition (orchestrator, from the Lecture 2 review): "inertiale waarnemer(s)" replaced by TERMEN's "inertiaalwaarnemer(s)" in all 8 places (summary, quiz Q4 choice, flashcard 3, intro, Einstein synchronisation, displacement section, second observer, summary bullet). parity.py: OK.

