Reviewer: Opus. Pair: content/year-1/18.02/velocity-and-keplers-second-law.mdx / content-nl/year-1/18.02/velocity-and-keplers-second-law.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eight Formula labels, the worked example, the cosmology Callout and the summary. Meaning, order and maths match the English. The quiz choices keep the English order and stay right or wrong in the same way; quiz 2 keeps the velocity/speed contrast ("nul, want de baansnelheid is constant" against "de snelheid verandert van richting"). Decision 8 is applied consistently: velocity is "de snelheid", speed "de baansnelheid", also in the flashcards and the Summary. The stand-alone words in `\text{}` are translated (`\text{oppervlakte}`, `\text{constante vector}`). The terms follow TERMEN.md: "de plaatsvector (position vector)", "de eenheidsraakvector (unit tangent vector)", "de centrale kracht (central force)", "het uitproduct (cross product)", "de booglengte (arc length)", "de verticale raaklijn (vertical tangent)", "de halvehoekformule", "het impulsmoment (angular momentum)", "bestrijken" for sweeping out an area, "in gelijke tijden gelijke oppervlakten" (STIJL §5a), and "de Zon" with a capital. Pronouns are right: "ze is nul", "haar lengte" (de snelheid), "Haar veranderingssnelheid" (de booglengte), "Om haar te gebruiken", "ze geldt" (de wet), "Zijn lengte" (het uitproduct), "zijn snelheid" (het punt), "haar baansnelheid" (de ster), "Zijn versnellingsvector" (de auto).

Spot-check script: three hits. (a) and (b) line 82, "after 'de snelheid' / 'de versnelling' … zijn vectoren": false hits, "zijn" is the verb ("are vectors"). (c) line 84, "label has maths as plain text ['r', 'v']: r × v differentiëren": not a translation finding; the English label "Differentiating r × v" has the same plain-text maths. Both labels should put it in `$…$` ("$\vec r \times \vec v$ differentiëren") when the English is fixed.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Versnelling: "Hier is ze de afgeleide van de snelheids**vector**" | minor | First use of "afgeleide" on the page, without the English bracket; the 18.01 pages bracket it ("de afgeleide (derivative)"). | "Hier is ze de afgeleide (derivative) van de snelheids**vector**" |
| 2 | Booglengte en de eenheidsraakvector: "(Strikt genomen met een absolute waarde links, voor bewegingen die langs de kromme heen en weer gaan" | minor | First use of "kromme" (curve), no bracket. | "… die langs de kromme (curve) heen en weer gaan …" |
| 3 | Booglengte en de eenheidsraakvector, last paragraph: "(de koorde is iets korter dan de boog" | minor | First use of "koorde" (chord), no bracket. | "(de koorde (chord) is iets korter dan de boog …" or "(de koorde, chord, is iets korter …" |
| 4 | De tweede wet van Kepler: "De productregel (product rule) werkt voor inproducten en uitproducten" | minor | First use of "inproduct" (dot product), no bracket ("uitproduct" is bracketed one paragraph earlier). | "werkt voor inproducten (dot products) en uitproducten" |
| 5 | De tweede wet van Kepler, end: "is behouden als het krachtmoment nul is" | minor | First use of "krachtmoment" (torque, decision 18), no bracket; "is behouden" is also less idiomatic than "blijft behouden". | "blijft behouden als het krachtmoment (torque) nul is" |
| 6 | De tweede wet van Kepler: "De wet van Kepler geldt dus precies dan als" | minor | "de tweede wet van Kepler" never gets its English name in the body (only the heading, title and summary use it). | "De tweede wet van Kepler (Kepler's second law) geldt dus precies dan als …" (or "De wet van Kepler (Kepler's second law) …") |
| 7 | Snelheid en baansnelheid: "per component (component by component) (pagina 1; …)"; Booglengte: "Volgens de kettingregel (chain rule) (pagina 2; …)"; De tweede wet van Kepler: "met zijn gravitatiewet (law of gravitation) (pagina 3)", "een **centrale kracht** (central force) (pagina 4; …)" | minor | Two bracket pairs in a row, hard to read (flagged before in parametric-equations). "component by component" is not a subject term, so that bracket can simply go. | "Een vector differentieer je per component (pagina 1; …)"; "Volgens de kettingregel (chain rule) geldt (pagina 2; …):"; "Newton verklaarde dat aan het eind van de 17e eeuw met zijn gravitatiewet (law of gravitation), pagina 3." or move the page reference; same for "central force" |
| 8 | Booglengte en de eenheidsraakvector: "zoals de kilometerteller (mileage counter) van een auto" | minor | An everyday word, not a subject term; STIJL §2 asks for brackets only for terms. | "zoals de kilometerteller van een auto" |
| 9 | Snelheid en baansnelheid, last paragraph: "elk met een baansnelheid van één eenheid, daar optellen" | minor | Intransitive "optellen" calques "add up". | "… daar bij elkaar optellen, terwijl ze elkaar onderaan opheffen" |
| 10 | Booglengte en de eenheidsraakvector: "(De halvehoekformule (half-angle identity) $1 - \cos t = 2\sin^2(t/2)$ doet het:" | minor | "doet het" calques "does it"; also two brackets nested. | "(Met de halvehoekformule (half-angle identity) $1 - \cos t = 2\sin^2(t/2)$ lukt het:" |
| 11 | De tweede wet van Kepler: "Een constant tempo van bestrijken betekent dat" | minor | Clumsy nominalisation. | "Als de oppervlakte in een constant tempo wordt bestreken, is $|\vec r \times \vec v|$ constant." |
| 12 | Uitgewerkt voorbeeld, step (b): "$\hat T = \langle 1, 1\rangle/\sqrt 2$, onder 45° omhoog" | minor | "onder 45° omhoog" is terse; Dutch names the angle. | "onder een hoek van 45° omhoog" |
| 13 | Callout: "een ster die een baan beschrijft in de zwaartekracht van een bolvormig sterrenstelsel" | minor | "in de zwaartekracht van" calques "in the gravity of". | "een ster die een baan beschrijft onder invloed van de zwaartekracht van een bolvormig sterrenstelsel …" |

Overall: a faithful translation with no meaning, physics, maths or number errors; the velocity/speed distinction, which the page is about, is carried over exactly with "snelheid" and "baansnelheid", and the pronouns are right throughout. The findings are style: six missing English brackets (afgeleide, kromme, koorde, inproduct, krachtmoment, the law's name), double brackets in four places, two unneeded brackets, and a few calques ("daar optellen", "doet het", "in de zwaartekracht van").

## Resolution (2026-12-02, by the reviewer, because the translator's session had ended)

All thirteen findings applied:
1. "Hier is ze de afgeleide (derivative) van de snelheids**vector**".
2. "langs de kromme (curve) heen en weer gaan".
3. The bracketed aside became its own sentence, which avoids a bracket inside a bracket: "… langs de kromme. De koorde (chord) is iets korter dan de boog en niet precies rakend."
4. "werkt voor inproducten (dot products) en uitproducten".
5. "blijft behouden als het krachtmoment (torque) nul is".
6. "De tweede wet van Kepler (Kepler's second law) geldt dus precies dan als …".
7. The double brackets are merged: "per component (pagina 1; aantekeningen, pagina 1)" (the "component by component" bracket was removed), "Volgens de kettingregel (chain rule; pagina 2; aantekeningen, pagina 1)", "gravitatiewet (law of gravitation; pagina 3)", "**centrale kracht** (central force; pagina 4; aantekeningen, pagina 1)". The same merge was made in a fifth place the table did not list: "uitproduct (cross product; pagina 3; aantekeningen, pagina 1)".
8. "zoals de kilometerteller van een auto" (bracket removed).
9. "… daar bij elkaar optellen, terwijl ze elkaar onderaan opheffen".
10. "(Met de halvehoekformule (half-angle identity) … lukt het:". The English bracket stays inside the aside's bracket. It is that term's only possible place, and the page's other nested brackets ("(8.01 zegt hetzelfde … (angular momentum) …") are of the same kind.
11. "Als de oppervlakte in een constant tempo wordt bestreken, is $|\vec r \times \vec v|$ constant."
12. "onder een hoek van 45° omhoog".
13. "een baan beschrijft onder invloed van de zwaartekracht van een bolvormig sterrenstelsel".

Not changed: the label "r × v differentiëren". Its plain-text maths matches the English label "Differentiating r × v", and it should follow when the English is fixed.

parity.py: OK. spotcheck.py: three hits, as before: two false hits at line 82 ("zijn" is the verb), and the label above.
