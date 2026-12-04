Reviewer: Claude Opus 5.5. Pair: content/year-5/8.902/8-902-problem-set-1.mdx / content-nl/year-5/8.902/8-902-problem-set-1.mdx.

Checked first for the problem set: every Dutch statement still asks for what its answer box checks. 1(a) asks for the sky level $S$ "als het gemiddelde van de tellingen in de drie buitenste ringen … in DN per pixel" (labels keep "2 decimalen"). In 1(b) the number box asks for the pixels "uit de oppervlakte", and the median choice (index 1) is still the only right one. 1(c) asks for $\mu$ "in de bin van 10 tot 12 boogseconden" with the sky levels of (a). 1(d) asks for $r_s$ and $r_e$ "in boogseconden" by ordinary least squares on $\log_{10}(I - S)$, and the which-law choice (index 2) keeps its order. In 1(e), choice 3 ("door een centrale verdikking") is still right and choice 0 ("kromgetrokken en naar buiten toe dikker") still wrong for the same reason. 2(a) asks for $T$ in K with 5% and the type choice (index 3, K and F). 2(b) asks for the centroids with weights $F_i - 1$ and $1 - F_i$ over every row, then $v = cz$. 2(c) asks for $d$ in Mpc and $R$ in kpc "van de wet die het beter beschrijft". 2(d) asks for $m$ and for $L$ "in eenheden van de totale lichtkracht van de Zon" with the 90% band share. 3(a) asks for the Gaussian over "alle 31 rijen", continuum fixed at 1. 3(b) asks for the quadrature subtraction. 3(c) asks for the virial mass "binnen die straal" and $M/L$, with choice 0 still the right one.

Hints and solutions give away nothing the English does not. Ids, values, tolerances, units, calcs and choice order are identical. Parity: `8-902-problem-set-1: OK`. No em dashes. Prose numbers are in Dutch notation ("0,394", "206 265", "0,999; 1,000; 0,997" with semicolons). `\text{(exponentieel)}`, `\text{(De Vaucouleurs)}` and `\theta \text{ in boogseconden}` are rightly translated (one exception, #7).

Terms follow the main list and the Account B 8.902 additions: het sterrenstelsel (galaxy), de oppervlaktehelderheid, de lichtkracht, de terugwijksnelheid, de snelheidsdispersie, de gezichtslijn, het ruststelsel, de stationaire toestand, de centrale verdikking (bulge), het elliptische stelsel, de Schechterfunctie, de sterpopulatie, de rotatiekromme, de kleinstekwadratenmethode, de Gaussische functie, de fit / fitten. The translator's own choices are all accepted:
- **tellingen in bins / de bin**: "bin" is the loanword Dutch physicists use; consistent throughout (summary "tellingen in bins (binned counts)", table header "Bin (boogseconden)").
- **het hemelniveau, de pixelschaal, de voorgrondster, de schaallengte, het schijfstelsel, de residuen, de rustgolflengte, de snelheidsbreedte, de viriaalschatting / viriaalmassa**: regular, clear compounds; "schijfstelsel" matches orbits-and-epicycles, "schaallengte" is parallel to "schaalstraal" and "schaalhoogte" in TERMEN.
- **"de vervaging door de atmosfeer (seeing)"**: good; "seeing" is the word Dutch astronomers use, so the bracket helps.
- **(goed) opgelost (resolved)**: the usual Dutch for a spectrally resolved line.
- **"kromgetrokken en naar buiten toe dikker"** (warped and flared): accurate for both words.
- **"een kosmisch deeltje (cosmic ray)"**: understandable, but other Dutch pages say "kosmische straling (cosmic rays)"; see #9.
- **"arcsec" in `unit` and "mag/arcsec²"**: acceptable. The `unit` attribute is shown next to the box, and "arcsec" and "mag/arcsec²" are unit symbols (STIJL §3), so they stay; written out in prose and labels the unit is "boogseconden". The mixed label "… bij 10 tot 12 boogseconden (mag/arcsec²)" reads fine.
- **zwaartepunt (centroid)**: fine (as 18.02 uses it).

Spot-check script: all hits are false positives. "Bin (boogseconden)", "tabel (onze toevoeging)" and "zonseenheden (onze toevoeging)" are not term brackets. "centrale verdikking (bulge)" is at its first use outside a choice: the first use is choice 3 of p1e, where no bracket may stand, so the next use (solution of (e)) is right. The labels "(K)" and "(km/s)" are units, not maths. "Golflengte van pixel i" copies the English label (see the note on the English page).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, list of our choices, third item "de absolute magnitude van de Zon in de band van de opnamen, die de lichtkracht van Opgave 2(d) nodig heeft;" | error | Who needs whom is reversed in the natural reading: "die" reads as the subject, so the absolute magnitude needs the luminosity. The English says the luminosity of 2(d) needs the Sun's absolute magnitude. | "- de absolute magnitude van de Zon in de band van de opnamen, nodig voor de lichtkracht van Opgave 2(d);" |
| 2 | Intro, "Onze eigen sterrenstelsels", "OpenCourseWare markeert de opnamen … als auteursrechtelijk beschermd door de Sloan Digital Sky Survey" | minor | "beschermd door" says SDSS protects the images; the English says the copyright belongs to SDSS. | "… markeert de opnamen van de sterrenstelsels als auteursrechtelijk eigendom van de Sloan Digital Sky Survey, die alle rechten voorbehoudt, …" |
| 3 | Intro, "Twee stappen van opgave 1(A) …" | minor | The term bracket "boogseconden (arcseconds)" stands inside a bracketed aside ("(onze tabel begint bij bins van 2 boogseconden (arcseconds) breed, onderdeel B van het blad)"). That is a nested bracket, which the rules forbid. Make the aside its own sentence. | "Twee stappen van Opgave 1(A) van het blad zijn weggelaten. De eerste is de grafiek met bins van één pixel breed: onze tabel begint bij bins van 2 boogseconden (arcseconds) breed, onderdeel B van het blad. De tweede is het verfijnen van het centrum van elk sterrenstelsel (onze sterrenstelsels liggen precies op het centrum van de bins; onze keuze)." |
| 4 | Intro, "opgave 1(A)", "opgave 1(C)", "opgave 1(D)" (three times in one paragraph) | minor | Lower case, while the rest of the page (and the 8.286 sets) writes "Opgave 1(b)", "Opgave 2(d)". | "Opgave 1(A)", "Opgave 1(C)", "Opgave 1(D)" |
| 5 | Intro, "Sommige keuzes zijn van ons, elk gemarkeerd waar ze voorkomt:" and "Sommige antwoordvakken zijn toevoegingen van ons, elk gemarkeerd waar het voorkomt:" | minor | "elk" (neuter form) with the de-word "keuzes", and singular "voorkomt" after a plural subject: reads as translation-ese. | "Sommige keuzes zijn van ons; we markeren ze waar ze voorkomen:" and "Sommige antwoordvakken zijn toevoegingen van ons; we markeren ze waar ze voorkomen:" |
| 6 | Intro, list item "90 km/s; het blad van MIT heeft 95 km/s voor zijn eigen spectrograaf (spectrograph);" | minor | The English aside became a clause after a semicolon. In a list whose items end in semicolons, this reads as two items. | "- de breedte van de lijnen van nabije sterren in Opgave 3(b): 90 km/s, waar het blad van MIT 95 km/s heeft voor zijn eigen spectrograaf (spectrograph);" |
| 7 | Intro, "De oppervlaktehelderheid $I$ …", inline formula $\mu = -2.5\log_{10} I + \text{constant}$ | minor | A stand-alone English noun in `\text{}`. STIJL §3 and the earlier pages (8.044, 8.286 Problem Set 8, potential-density-pairs) translate it. | `$\mu = -2.5\log_{10} I + \text{constante}$` |
| 8 | 1(a) solution, "Waarom het ertoe doet", "… maar bij 30 boogseconden voegt het sterrenstelsel maar ongeveer 3 DN toe …" | minor | "maar … maar" in one clause. | "… maar bij 30 boogseconden voegt het sterrenstelsel slechts ongeveer 3 DN toe …" |
| 9 | 1(b) hint 2, choice 1 of p1b-median, solution "Waarom de mediaan": "een kosmisch deeltje (cosmic ray)" | minor | Understandable, but every other Dutch page uses "kosmische straling (cosmic rays)", and "kosmisch deeltje" is not the usual phrase. | Hint: "… een voorgrondster (foreground star), of een deeltje uit de kosmische straling (cosmic ray) dat de camera trof." Choice: "… van een ster of een deeltje uit de kosmische straling, …". Solution: "(een voorgrondster in de ring, een deeltje uit de kosmische straling)" |
| 10 | 1(b), choice 0 of p1b-median, "… terwijl het gemiddelde van dezelfde pixels die altijd houdt" | minor | "ruis houden" is unidiomatic, and "die" makes the clause read stiffly. | "De mediaan van veel pixels helemaal geen ruis heeft, terwijl het gemiddelde van dezelfde pixels altijd ruis behoudt" |
| 11 | 1(b) check "hun medianen spreiden maar een paar tienden van een DN, ook al spreidt één pixel ongeveer 11 DN"; 1(d) Sterrenstelsel 1 "De punten spreiden rond de exponentiële lijn met 0,17", "spreiden ze maar 0,036"; 1(e) Sterrenstelsel 2 "terwijl de andere bins een paar honderdsten spreiden" | minor | "spreiden" used intransitively with an amount is a calque of "scatter by". | "hun medianen hebben een spreiding van maar een paar tienden van een DN, ook al heeft één pixel een spreiding van ongeveer 11 DN"; "De spreiding van de punten rond de exponentiële lijn is 0,17 in $\log_{10}$ (…)"; "Rond de De Vaucouleurs-lijn is de spreiding maar 0,036."; "terwijl de andere bins maar een paar honderdsten afwijken" |
| 12 | 1(d) solution, Sterrenstelsel 1, "met een duidelijke knik: te hoog aan beide uiteinden en te laag in het midden" | minor | "knik" is a sharp kink. The English "bend" is a systematic curvature (high at both ends, low in the middle). | "met een duidelijke kromming: te hoog aan beide uiteinden en te laag in het midden" |
| 13 | 1(e) solution, "Het idee", "Schijfstelsels hebben in hun centrum een centrale verdikking (bulge)" | minor | "in hun centrum een centrale" is a tautology. | "Schijfstelsels hebben een centrale verdikking (bulge), met een profiel dat dicht bij De Vaucouleurs ligt (…)." |
| 14 | 1(e) solution, Sterrenstelsel 1, "Bij echte opnamen komt daar bij het eerste effect de vervaging … nog bij." | minor | Clumsy double "bij"; hard to parse. | "Bij echte opnamen versterkt de vervaging van het centrum door de atmosfeer (seeing) het eerste effect nog." |
| 15 | 2(a) check, "dus de piek is onzeker met ongeveer 100 Å, of 1,5%" | minor | "onzeker met" is a calque of "uncertain by". | "dus de piek heeft een onzekerheid van ongeveer 100 Å, of 1,5%" |
| 16 | 2(b) statement, "Hα (H-alfa)" | minor | "(H-alfa)" is not in the English. It adds a bracket that looks like a term bracket, and "Nothing added" applies. | "… een emissielijn (emission line): Hα, uitgezonden wanneer …" |
| 17 | 3(a) hint 1, "Begin dicht bij de diepste pixel, met een breedte van een paar pixels." | minor | The English "Start it" means start the fitting routine, not the reader. | "Laat de fit beginnen bij de diepste pixel, met een beginbreedte van een paar pixels." |
| 18 | 3(b) check, "deze pagina gebruikt voor beide dezelfde lijn, zoals de vergelijking vereist" | minor | "de vergelijking" here also reads as "the equation". | "… deze pagina gebruikt voor beide dezelfde lijn, want alleen dan kun je ze eerlijk vergelijken." |
| 19 | Missing English-term brackets at first use: 1(b) "de pixelschaal"; 2(c) "correcties voor de uitdijing"; 3(c) solution "de viriaalmassa is 3,54/1,11 = 3,2 keer zo groot" (first prose use after the step title "De viriaalmassa") | minor | Subject terms without their bracket at first use (STIJL §2). | "de pixelschaal (pixel scale)"; "correcties voor de uitdijing (expansion)"; "de viriaalmassa (virial mass) is …" |

Note on the English page (not a finding on the Dutch): the Formula label "Wavelength of pixel i" has the symbol $i$ as plain text. It could be "Wavelength of pixel $i$".

Overall: a careful, faithful translation of a long set. The answer boxes, choices and solutions match the English in substance, and the new astronomy terms are well chosen. One "die" clause reverses who needs what (#1). The rest is language polish: calques around "scatter" and "uncertain by", a nested bracket and a few missing term brackets.

## Resolution (2026-12-04, by the translator)

| # | What changed |
|---|---|
| 1 | Applied: "…, nodig voor de lichtkracht van Opgave 2(d);" |
| 2 | Applied: "als auteursrechtelijk eigendom van de Sloan Digital Sky Survey". |
| 3 | Applied: the aside is now split into "De eerste is …" and "De tweede is …" sentences, so the bracket "boogseconden (arcseconds)" is no longer nested. |
| 4 | Applied: "Opgave 1(A)", "Opgave 1(C)", "Opgave 1(D)". |
| 5 | Applied: "…; we markeren ze waar ze voorkomen:" in both sentences. |
| 6 | Applied: "90 km/s, waar het blad van MIT 95 km/s heeft voor zijn eigen spectrograaf (spectrograph);" |
| 7 | Applied: `\text{constante}`. |
| 8 | Applied: "slechts ongeveer 3 DN". |
| 9 | Applied in the hint, the choice and the solution: "een deeltje uit de kosmische straling (cosmic ray)" (bracket only in the hint, at first use). |
| 10 | Applied: "altijd ruis behoudt". |
| 11 | Applied in all four places. I also changed the same calque in 1(d) hint 2: "kijk je hoe groot de spreiding van de punten rond elke lijn is". |
| 12 | Applied: "kromming". |
| 13 | Applied: "Schijfstelsels hebben een centrale verdikking (bulge), …". |
| 14 | Applied: "Bij echte opnamen versterkt de vervaging van het centrum door de atmosfeer (seeing) het eerste effect nog." |
| 15 | Applied: "heeft een onzekerheid van ongeveer 100 Å". |
| 16 | Applied: "(H-alfa)" removed. |
| 17 | Applied: "Laat de fit beginnen bij de diepste pixel, met een beginbreedte van een paar pixels." |
| 18 | Applied: "want alleen dan kun je ze eerlijk vergelijken". |
| 19 | Applied: "de pixelschaal (pixel scale)", "correcties voor de uitdijing (expansion)", "de viriaalmassa (virial mass)". |

parity.py: OK. status: draft.
