Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/electromagnetic-plane-waves-reflection.mdx / content-nl/year-4/8.07/electromagnetic-plane-waves-reflection.mdx.

I read the two files side by side, paragraph by paragraph. That covered the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, two leadsTo strings), the introduction, every section, every Formula label, the three bracketed editorial notes, the worked example with its four Steps, the cosmology Callout and the Summary. Every English sentence has a Dutch counterpart, and nothing is added, dropped, softened or strengthened. Quiz choices keep their order and stay right or wrong in the same way.

The physics of the Dutch wording is correct throughout:
- the curl of Faraday's law and the vanishing gradient term;
- the first-order Maxwell equations that relate $\vec E$ and $\vec B$;
- transversality from Gauss's law;
- the magnetic field "trilt in fase" and is "een factor $c$ kleiner";
- the check of the other two equations;
- the equal electric and magnetic energy;
- "de energiestroomdichtheid is $c$ maal zoveel" in the note on the slide's intensity;
- "optisch dichter" for $n_2 > n_1$;
- the sign argument in quiz 3 ("van het langzamere medium naar het snellere");
- the power balance;
- the $\cos^2\theta$ average in the Callout.

"(its polarization)" and "(the energy flux)" were asides in English. They are turned into appositions ("de richting van het veld is, de **polarisatie** (polarization) ervan"; "de Poyntingvector (Poynting vector), dat wil zeggen de energiestroomdichtheid (energy flux)"), so that no term bracket sits inside an aside. Several citations are moved into the sentence so that no term bracket stands directly before a source bracket. Both choices follow the bracket rules confirmed this run (finding 4 is about how two of these moves read). Decimals keep the point inside `$…$` and have the comma in prose ("0,02", "0,86"). spotcheck.py: no hits.

Terms follow the term extract and the Dutch 8.02 and 8.03 pages. They include "de inductiewet van Faraday", "de rotatie (curl)", "de wet van Gauss", "de vlakke golf", "de eenheidsvector", "de polarisatie", "transversaal" and "longitudinaal", "de energiedichtheid", "de Poyntingvector", "de energiestroomdichtheid" (TERMEN, energy flux, as in 8.03), "de impulsdichtheid", "de intensiteit", "de brekingsindex", "het grensvlak" (as in 8.03 em-waves-in-matter-brewster), "het pillendoosje (pillbox)" (TERMEN), "de lus", "de invallende / doorgelaten / gereflecteerde golf", "de faseverschuiving", "de stralingsdruk", "de antireflectielaag" (TERMEN, interference-and-diffraction), "de snaar" (8.03), "de kosmische achtergrondstraling" and "de zwartelichaamsstraling". The page writes "het elektrische / magnetische veld" (inflected) throughout, while TERMEN's main list has "het elektrisch veld". Both are correct Dutch, the page is consistent, and the Liénard-Wiechert page does the same, so this is not a finding.

Translator's choices, judged:
- "het grensvlak" (interface): correct and standard, as in 8.03.
- "omgekeerd" (inverted reflected field): acceptable and in line with 8.03 ("met omgekeerd teken"). It works well in "met omgekeerd veld", "en is omgekeerd" and the quiz choice. One place pairs it with "en", where it reads as "and vice versa" (finding 9).
- "een verschrijving" (slip on a slide): good, the right word for a written slip.
- "absolutewaardestrepen": correct compound, following the pattern of "singulierewaardenontbinding" in TERMEN. "absolutewaardetekens" is an alternative, but no change is needed.
- "het aardmagnetisch veld": correct and lower case, as an adjective compound (aardmagnetisme), not the Earth as a body. Here it stands as "een gewoon aardmagnetisch veld", which is correctly uninflected.
- "lenzen krijgen een antireflectielaag" for "lenses are coated": good. It makes explicit what "coated" means here, without adding a claim, and matches TERMEN.
- "de impulsstroomdichtheid" (momentum flux): correct (TERMEN main list, momentum flux density), and it parallels "de energiestroomdichtheid" on the same page.
- "de trillingstijd" (period, "over een trillingstijd"): correct per STIJL §5a.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction, "laat zien dat de vergelijkingen van Maxwell zulke golven hebben, ... welke energie en impuls ze dragen" | minor | The first use of "de vergelijkingen van Maxwell" and of "impuls" on the page has no English bracket. The bracket for Maxwell's equations only comes in the first section. | "laat zien dat de vergelijkingen van Maxwell (Maxwell's equations) zulke golven hebben, ... welke energie en impuls (momentum) ze dragen, ..." and drop the bracket in "luiden de vergelijkingen van Maxwell volgens dia 8". |
| 2 | Introduction, "behandelen veel van deze pagina op een eerder niveau" | minor | "op een eerder niveau" is a calque of "at an earlier level". | "behandelen veel van deze pagina op een inleidender niveau." |
| 3 | "De golfvergelijking uit de vergelijkingen van Maxwell", "dus elektromagnetische golven gaan met $c = ...$"; "Elektromagnetische golven in materie", "Dan gaat elke golf met (dia 13)" | minor | "gaan met" is loose for "travel at". In the second sentence, the formula follows on its own line, so "gaat ... met" can even be read as the separable verb "meegaan". | "dus elektromagnetische golven planten zich voort met snelheid $c = 1/\sqrt{\mu_0\varepsilon_0}$, ..."; "Dan beweegt elke golf met de snelheid (dia 13)" |
| 4 | "Probeer volgens dia 10 een vlakke golf (plane wave):"; "Definieer volgens dia 13 de **brekingsindex** (index of refraction)" | minor | An imperative with "volgens dia N" reads as if the slide gives the reader the order. | "Dia 10 probeert een vlakke golf (plane wave):"; "Dia 13 definieert de **brekingsindex** (index of refraction):" |
| 5 | "Vlakke golven zijn transversaal", "Om dit overal nul te laten zijn, is nodig (dia 10)" | minor | "is nodig" with no subject before a displayed formula is stiff. | "Dit is alleen overal nul als (dia 10)" |
| 6 | "Randvoorwaarden", "Bij een vlak grensvlak (interface)" | minor | "vlak grensvlak" repeats "vlak". | "Bij een plat grensvlak (interface)" |
| 7 | Same section, "een dun pillendoosje (pillbox) en een dunne lus (loop) die het oppervlak overspannen" | minor | "overspannen" means spanning over something. The English "straddling" means lying on both sides of the surface, which is what the derivation needs. | "een dun pillendoosje (pillbox) en een dunne lus (loop) die aan weerszijden van het oppervlak liggen" |
| 8 | Same section, "De opstelling (dia 15, in woorden beschreven, onze eigen beschrijving)"; "Reflectie en transmissie ...", "De randvoorwaarden moeten bij $z = 0$ ..." | minor | (a) "beschreven ... beschrijving" is redundant. (b) "de randvoorwaarden" never gets its English bracket: the heading and the Formula label come first, and this sentence is its first use in prose. | (a) "De opstelling (dia 15, hier in onze eigen woorden beschreven):" (b) "De randvoorwaarden (boundary conditions) moeten bij $z = 0$ op elk moment gelden, ..." |
| 9 | After eq. (36), "De gereflecteerde golf is in fase als $n_2 < n_1$ en omgekeerd, een faseverschuiving (phase shift) van $\pi$, als ..." | minor | "en omgekeerd" is the fixed phrase for "and vice versa", so the reader first reads the opposite of what is meant. The following clause only repairs it afterwards. | "De gereflecteerde golf is in fase als $n_2 < n_1$. Is het tweede materiaal optisch dichter (optically denser), $n_2 > n_1$, dan is hij omgekeerd: een faseverschuiving (phase shift) van $\pi$. Zo kaatst ook een puls op een snaar omgekeerd terug van een zwaardere snaar." |
| 10 | Same bracketed note, "Zonder de strepen draagt het teken echte informatie, dus wij houden het." | minor | Word order after "dus", and "het" is vague. | "Zonder de strepen draagt het teken echte informatie, dus houden we het teken." |
| 11 | Worked example, Step "De velden", "ongeveer een twintigste van een gewoon aardmagnetisch veld van 50 μT" | minor | "gewoon" is weaker than "typical". | "ongeveer een twintigste van een typisch aardmagnetisch veld van 50 μT" |
| 12 | Callout, "wat door een oppervlak dat er recht tegenover staat gaat als een impulsstroomdichtheid (momentum flux) $u$" | minor | The relative "wat ... gaat als" is hard to parse. "recht tegenover staat" is vague for a surface facing the wave. | "Een vlakke golf draagt een impulsdichtheid $u/c$ langs zijn richting; door een oppervlak loodrecht op die richting stroomt die impuls als een impulsstroomdichtheid (momentum flux) $u$." |
| 13 | Callout, "draagt een loodrechte impulsstroomdichtheid $u\cos^2\theta$" | minor | "een loodrechte impulsstroomdichtheid" leaves open what it is perpendicular to. The English means the component normal to the surface. | "draagt loodrecht op het oppervlak een impulsstroomdichtheid $u\cos^2\theta$" |
| 14 | Callout, "zoals de [zwartelichaamsstraling](…) die als kosmische achtergrondstraling het heelal vult" | minor | Two subject terms at their first use on the page have no English bracket. A bracket after link text is fine, as in the model review. | "zoals de [zwartelichaamsstraling](…) (black-body radiation) die als kosmische achtergrondstraling (cosmic microwave background) het heelal vult" |
| 15 | Worked example, Problem, "laat hem dan loodrecht invallen op glas" | minor | "de loodrechte inval" (normal incidence, TERMEN) never gets its English bracket on the page. It appears only in headings, the flashcard and the Summary, and here as a verb. | "laat hem dan bij loodrechte inval (normal incidence) op glas vallen" |

Overall: a faithful and accurate translation. The derivation of the wave equation, transversality, the energy and momentum relations, the boundary-value calculation, the editorial notes and the cosmology Callout all keep their physics. The findings are missing English brackets on a few terms, one ambiguous "en omgekeerd" and several stiff or calqued phrasings, none affecting meaning.

Note for the orchestrator (English page, not a finding on the Dutch): no plain-text maths in the English page's labels, captions or titles. The label "Continuity of the magnetic field over $\mu$" already has its maths in TeX.

## Resolution (2026-12-04, by the translator)

1. Applied: "(Maxwell's equations)" and "impuls (momentum)" at first use in the introduction; the later Maxwell bracket was dropped.
2. Applied: "op een inleidender niveau".
3. Applied: "planten zich voort met snelheid $c = …$"; "Dan beweegt elke golf met de snelheid (dia 13)".
4. Applied: "Dia 10 probeert een vlakke golf (plane wave):"; "Dia 13 definieert de **brekingsindex** (index of refraction):".
5. Applied: "Dit is alleen overal nul als (dia 10)".
6. Applied: "Bij een plat grensvlak (interface)".
7. Applied: "die aan weerszijden van het oppervlak liggen".
8. Applied: (a) "De opstelling (dia 15, hier in onze eigen woorden beschreven):"; (b) "De randvoorwaarden (boundary conditions) moeten …".
9. Applied: the sentence was split as suggested ("… in fase als $n_2 < n_1$. Is het tweede materiaal optisch dichter (optically denser), $n_2 > n_1$, dan is hij omgekeerd: een faseverschuiving (phase shift) van $\pi$. Zo kaatst ook een puls …").
10. Applied: "dus houden we het teken."
11. Applied: "een typisch aardmagnetisch veld".
12. Applied: "…langs zijn richting; door een oppervlak loodrecht op die richting stroomt die impuls als een impulsstroomdichtheid (momentum flux) $u$."
13. Applied: "draagt loodrecht op het oppervlak een impulsstroomdichtheid $u\cos^2\theta$".
14. Applied: "(black-body radiation)" after the link text and "kosmische achtergrondstraling (cosmic microwave background)".
15. Applied: "laat hem dan bij loodrechte inval (normal incidence) op glas met $n_2 = 1.50$ (en $\mu = \mu_0$) vallen:".

parity.py: OK. spotcheck.py: no hits. status: draft.
