Reviewer: Opus. Pair: content/year-3/8.044/one-random-variable.mdx / content-nl/year-3/8.044/one-random-variable.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the eleven Formula labels, the Plot caption, the four parts of the main text, the cosmology Callout, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way; numbers in the prose are in Dutch notation ("0,1", "0,5 per seconde", "2,5", "1,6 tellen"), maths is untouched, and the stand-alone `\text{}` words are translated ("aantal systemen met", "kans"). Terms follow the term extract: "de stochastische variabele (random variable)", "de kansdichtheid (probability density)", "de cumulatieve verdeling (cumulative distribution)", "de variantie (variance)", "de standaardafwijking (standard deviation)", "de Gaussische kansdichtheid (Gaussian)", "het ensemble", "het thermisch evenwicht (thermal equilibrium)", "de foutfunctie (error function)". Pronouns are right throughout ("de stochastische variabele ... haar gedrag", "de deltafunctie ... Ze ... Haar belangrijkste eigenschap", "de kansdichtheid ... als ze bekend is").

The one systematic problem is "mean": the translator used "de verwachtingswaarde" everywhere, and the orchestrator's binding choice for 8.044 is "het gemiddelde" (finding 1). "toevalswandeling" must be "toevalsbeweging" (finding 2).

New terms, judged for a Dutch third-year student:
- "de zeefeigenschap" (sifting property): right; it is the term Dutch signal-theory and mathematics courses use. It has no English bracket on the page (finding 3).
- "de eenheidsstap (unit step)": recognisable (Dutch courses say "eenheidsstap" or "stapfunctie"); accepted.
- "het dummyargument (dummy argument)": understandable; Dutch lecturers more often say "dummyvariabele" or "integratievariabele", but ζ here is the function's argument, so "dummyargument" is fine with its bracket. Accepted.
- "de ruimtehoek (solid angle)": the standard Dutch term; good. "scherend" for grazing: good.
- "de eenheidsoppervlakte", "de monolaag (monolayer)", "de fysische adsorptie (physical adsorption)", "het ensemblegemiddelde (ensemble average)", "het gemiddelde kwadraat (mean square)", "het Gaussisch stochastisch veld (Gaussian random field)", "het dichtheidscontrast (density contrast)": all natural; accepted. "het aantal tellen" for detector counts is normal Dutch lab usage ("tellen per seconde").

Spot-check script: two hits, both false alarms. (1) "kansdichtheid (exponential density)" is the bracket for the phrase "exponentiële kansdichtheid", the first use of that term; the bracket for "kansdichtheid" itself is earlier, at "de **kansdichtheid** (probability density)". (2) "exponentiële (beide vastgelegd door ...)" is the summary's list, not a term bracket.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Throughout: summary "Gemiddelden zoals de verwachtingswaarde en de variantie"; quiz 3 question "met verwachtingswaarde 4" and explanation "gelijk aan de verwachtingswaarde"; flashcard 2 front "Verwachtingswaarde, gemiddelde kwadraat en variantie"; Gemiddelden "De **verwachtingswaarde** (mean) $\langle x\rangle$ geeft ..." and "de spreiding rond de verwachtingswaarde"; "De exponentiële kansdichtheid heeft daarentegen verwachtingswaarde $\tau$"; label "Verwachtingswaarde en variantie van Poisson"; "Eén enkele parameter, de verwachtingswaarde, legt alles vast."; Callout "met verwachtingswaarde nul"; worked example problem (a) "wat zijn de verwachtingswaarde en de standaardafwijking", (b) "Poissonverdeeld met verwachtingswaarde 2,5", (c) "binnen één standaardafwijking van de verwachtingswaarde"; step (a) "De verwachtingswaarde is $\tau = 2$ s" and "even groot als de verwachtingswaarde"; summary bullets 3 and 4 | minor | Binding 8.044 term for "mean" is "het gemiddelde" (het-word: "zijn", "het"), not "de verwachtingswaarde". 17 occurrences. | Summary: "Ensemblegemiddelden, zoals het gemiddelde en de variantie, vatten een kansdichtheid samen" (avoids "Gemiddelden zoals het gemiddelde"); quiz 3: "met gemiddelde 4", "gelijk aan het gemiddelde"; flashcard: "Gemiddelde, gemiddelde kwadraat en variantie"; body: "Het **gemiddelde** (mean) $\langle x\rangle$ geeft de ligging van de kansdichtheid aan; ... rond het gemiddelde"; "heeft daarentegen gemiddelde $\tau$"; label "Gemiddelde en variantie van de Poissonkansdichtheid"; "Eén enkele parameter, het gemiddelde, legt alles vast."; Callout "met gemiddelde nul"; problem "wat zijn het gemiddelde en de standaardafwijking", "met gemiddelde 2,5", "van het gemiddelde"; step "Het gemiddelde is $\tau = 2$ s", "even groot als het gemiddelde"; bullets "het gemiddelde, het gemiddelde kwadraat en de variantie", "(gemiddelde en variantie apart vastgelegd)". |
| 2 | Gemiddelden, Gaussian paragraph: "(een toevalswandeling (random walk))" | minor | Binding term is "de toevalsbeweging". | "(een toevalsbeweging (random walk))" |
| 3 | Deltafuncties: label "Zeefeigenschap van de deltafunctie" and "Haar belangrijkste eigenschap is" | minor | Subject term "zeefeigenschap" (sifting property) has no English bracket anywhere on the page. | "Haar belangrijkste eigenschap, de zeefeigenschap (sifting property), is (aantekeningen, pagina 7)" |
| 4 | Deltafuncties, second paragraph: "voor enkelvoudige, dubbele en drievoudige sterren" | minor | "dubbele sterren" is not the Dutch term; a binary star is "een dubbelster". | "voor enkelvoudige sterren, dubbelsterren en drievoudige sterren" |
| 5 | De voorbeelden van de dia's: "ook wel Bose–Einstein-kansdichtheid" | minor | Two names take the "van ... en ..." form (TERMEN decision 2; the 8.044 additions write "van Bose en Einstein"). | "ook wel de kansdichtheid van Bose en Einstein" |
| 6 | Gemiddelden, Gaussian paragraph: "Gemiddelden over de hoekverdeling hierboven geven bijvoorbeeld de gemiddelde weglengte $\langle L\rangle$ van een atoom dat vanaf zijn oppervlak in een rechte lijn een laag met dikte $d$ doorkruist" | minor | "zijn oppervlak" points to the atom; in English "its surface" is the layer's. Also "hoekverdeling" for the page's "angle density" changes the term. | "Gemiddelden over de kansdichtheid van de hoek hierboven geven bijvoorbeeld de gemiddelde weglengte $\langle L\rangle$ van een atoom dat een laag met dikte $d$ vanaf het oppervlak van die laag in een rechte lijn doorkruist" |

Note on the English page: no maths written as plain text in its titles, labels or captions.

Overall: a faithful, clear translation with no meaning, physics or number errors; the Dutch reads naturally at third-year level and the new terms (zeefeigenschap, eenheidsstap, dummyargument, ruimtehoek) are ones a Dutch physics student will recognise. The findings are terms: "verwachtingswaarde" must become "het gemiddelde" in 17 places, "toevalswandeling" becomes "toevalsbeweging", plus a missing bracket, "dubbelster", the two-name form and one ambiguous "zijn".

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: all 17 "verwachtingswaarde" now "het gemiddelde", with "het"/"zijn" agreement, worded as suggested (summary "Ensemblegemiddelden, zoals het gemiddelde en de variantie, …"; label "Gemiddelde en variantie van de Poissonverdeling", after the Poisson rule below). |
| 2 | Applied: "toevalsbeweging (random walk)". |
| 3 | Applied: "Haar belangrijkste eigenschap, de zeefeigenschap (sifting property), is". |
| 4 | Applied: "enkelvoudige sterren, dubbelsterren en drievoudige sterren". |
| 5 | Applied: "ook wel de kansdichtheid van Bose en Einstein". |
| 6 | Applied as suggested ("de kansdichtheid van de hoek", "vanaf het oppervlak van die laag"). |

Orchestrator rule applied as well: "Poisson density" is "de Poissonverdeling" everywhere (bracket "(Poisson density)" at its first use in the body); the frontmatter summary now reads "de Gaussische en de exponentiële kansdichtheid en de Poissonverdeling".

parity.py: OK. spotcheck.py: two hits, both the false alarms named in the review (exponential-density bracket; summary list). status: draft.

## Addendum (2026-12-03, by the orchestrator)

"foutfunctie" changed to "errorfunctie" (TERMEN main list; as in 8.044 Problem Set 8 and 18.01).
