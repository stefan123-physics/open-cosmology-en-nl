Reviewer: Opus. Pair: content/year-5/8.962/riemann-symmetries-geodesic-deviation.mdx / content-nl/year-5/8.962/riemann-symmetries-geodesic-deviation.mdx.

I read the pair side by side: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, the two leadsTo lines), every heading, all seventeen Formula labels, the two worked examples (problems, step titles and steps), the Plot labels and caption, the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way, and no quiz choice, mistake note or aside carries a term bracket. Index positions, signs and index order are untouched; the only `\text{}` words are "(A)", "(B)" and the unit symbols, correctly left as they are, and the English `at` note on the Fermi formula stays English (an attribute). Pronouns are right: "de Riemanntensor ... zijn symmetrieën", "de Riccitensor ... Hij is symmetrisch", "de Weyltensor ... Hij heeft", "de vergelijking ... Ze geeft ook", "de tensorvergelijking ... geldt die", "de Bianchi-identiteit ... luidt ze", "de sterkte ... Ze neemt ... af". Who-does-what is right in the relative clauses I checked ("geodeten die evenwijdig beginnen", "de metriek, die vrij door covariante afgeleiden heen gaat", "de Weyltensor, die Hughes zonder afleiding opschrijft", "bij twee vrij vallende testmassa's ... verandert een passerende golf hun onderlinge afstand", which neatly avoids a "die" clause), with one exception in the quiz (finding 11). Lecture-1-to-4 terms are consistent (no slot, outer product or number density on this page; "de één-vorm (one-form)" as binding, "de benedenindex (lower index)", "de dummy-indices", "het feesttrucje uit college 9", "rond voeren" as on the Lecture 10 page). Citations follow the earlier pages: "(transcript, pagina's 1 en 20)" first, then "(pagina N)". No em dash, no abbreviation, "het MIT" with the article.

Liberties judged, all accepted:
- 'het Engelse "vile" (verachtelijk)': a needed gloss, since a Dutch reader would not hear the joke; it is a translation of a quoted word, not a term bracket.
- "terwijl Hughes de eerste symmetrie opschreef": the English "he" would be ambiguous after "Een student" in Dutch; naming Hughes is right (but see finding 5 for the verb).
- The Riemann-normal aside recast as a "terwijl" clause and the next sentence starting "De standaardvorm van de Ferminormaalcoördinaten is": same content, and it keeps the formula's lead-in; it also avoids a term bracket inside a bracketed aside.
- Moved citations ("Meetkundig is dat duidelijk (pagina 2):", "zijn eigen Riemannterm (pagina 17), met een minteken voor een benedenindex (lower index)", "in lege gebieden (pagina 9) en staat centraal bij zwaartekrachtstraling (gravitational radiation)"): each avoids stacking a source bracket on a term bracket; accepted, as on Lectures 1 to 10.
- "zijn sporen (traces), namelijk Ricci, en zijn spoorloze deel, namelijk Weyl": the English brackets "(Ricci)", "(Weyl)" would stack on the term bracket; "namelijk" twice is a little heavy but clear and correct.
- The worked example's bracketed note "(this page's addition, not worked in the lecture)" made its own opening sentence: right, since "de newtoniaanse limiet (Newtonian limit)" carries a term bracket.

parity.py: `riemann-symmetries-geodesic-deviation: OK`. Spot-check script: one hit, "caption has maths as plain text ['s']" on the Plot caption ("3,08 × 10⁻⁶ s⁻²", "m³/s²"): this is the English caption's plain-text maths, the orchestrator's matter, not counted. The other plain-text maths copied from the English (the summary, the Callout's (ȧ/a)², k/a², 6k/a², 2/a²) is likewise the orchestrator's matter and not counted.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary: "de Weyltensor (Weyl tensor), die spoorloos (traceless) is, bevat de andere 10, de kromming die in het vacuüm blijft bestaan" | minor | First use of "kromming" on the page is here, but its bracket "(curvature)" is in the first body paragraph ("de studie van de kromming (curvature)"). | Summary: "..., de kromming (curvature) die in het vacuüm blijft bestaan."; body: "Het rondt de studie van de kromming af: ..." |
| 2 | Summary: "∇_λ R_αβμν plus zijn twee cyclische permutaties is gelijk aan nul" | minor | First use of "permutatie"; the bracket "(permutations)" is only in the Bianchi section ("de even permutaties (permutations)"). | Summary: "... plus zijn twee cyclische permutaties (permutations) is gelijk aan nul"; Bianchi section: "als je de even permutaties optelt en de oneven aftrekt" |
| 3 | De symmetrieën van Riemann, Fermi paragraph: "terwijl de eigenlijke Riemann-normaalcoördinaten rond één gebeurtenis worden opgebouwd" | minor | First use of "gebeurtenis"; the bracket "(events)" comes later ("in de gebeurtenissen (events) A en A′"). | "... rond één gebeurtenis (event) worden opgebouwd ..."; later: "die bij $\lambda_0$ beginnen in de gebeurtenissen A en A′ (pagina 10)." |
| 4 | Samenvatting, third bullet: "waarop de detectie van zwaartekrachtgolven berust" | minor | First prose use of "zwaartekrachtgolven" on the page (the body has only "zwaartekrachtstraling" and "zwaartekrachtgolfdetector"); no bracket. Lecture 1 brackets it, and a term bracketed on an earlier page still gets its bracket here. | "..., de relativistische wet van de getijden, waarop de detectie van zwaartekrachtgolven (gravitational waves) berust." |
| 5 | De symmetrieën van Riemann: "(Een student ving een indexfout op het bord op terwijl Hughes de eerste symmetrie opschreef, pagina 4.)" | minor | "een fout opvangen" is a calque of "caught a slip"; in Dutch "opvangen" is catching a ball or a sound. | "(Een student zag een indexfout op het bord terwijl Hughes de eerste symmetrie opschreef, pagina 4.)" |
| 6 | Introduction: "voordat het MIT het onderwijs vanwege de COVID-19-pandemie online verplaatste" | minor | "het onderwijs online verplaatsen" is a calque of "moved teaching online". | "voordat het MIT vanwege de COVID-19-pandemie overstapte op online onderwijs" |
| 7 | Worked example "Riccikromming van een bol", step "Einsteintensor": "de ene krommingscomponent is helemaal spoor" | minor | "the single curvature component" is "de enige", not "de ene" (which reads as "the one ... (and the other)"). | "In twee dimensies is de Einsteintensor altijd nul: de enige krommingscomponent is helemaal spoor." |
| 8 | Geodetische deviatie, after the deviation equation: "De berekening in een speciaal stelsel doen voelt misschien onbevredigend" | minor | An infinitive phrase as subject without a comma reads clumsily. | "Dat de berekening in een speciaal stelsel gebeurt, voelt misschien onbevredigend; ..." |
| 9 | Worked example "Getijden op de hoogte van het ruimtestation", step "Betekenis": "gezien van binnen het vrij vallende station" | minor | "van binnen" means "on the inside"; "as seen from inside" is "vanuit". | "..., maar het is alles wat er van de zwaartekracht over is, gezien vanuit het vrij vallende station." |
| 10 | Geodetische deviatie, last paragraph: "Ze geeft ook de getijdenspanningen op een uitgebreid lichaam dat buiten zijn lokale Lorentzstelsel uitsteekt" | minor | Two subject terms at their first (and only) use without the English bracket. | "Ze geeft ook de getijdenspanningen (tidal stresses) op een uitgebreid lichaam (extended body) dat buiten zijn lokale Lorentzstelsel uitsteekt (pagina 16)." |
| 11 | Quiz 4, choices 2 and 4 ("en die duwt ze uit elkaar", "en die trekt ze naar elkaar toe") and the explanation ("en die rekt ze uit elkaar") | minor | "die ... ze" with both pronouns in the plural-neutral form can be read either way round ("they push it"), the word-order trap of the binding rules; also "en die" after a number reads loosely. | Choices: "Ongeveer $2.6\\times 10^{-6}\\ \\text{m/s}^2$, waardoor ze uit elkaar gaan" / "Ongeveer $2.6\\times 10^{-6}\\ \\text{m/s}^2$, waardoor ze naar elkaar toe gaan"; explanation end: "..., dus voor 1 m ongeveer $2.6\\times 10^{-6}$ m/s², zodat ze uit elkaar worden gerekt." |
| 12 | Quiz 3, choice 4: "Ja, omdat de Bianchi-identiteit Riemann dwingt nul te zijn" | minor | Calque of "forces Riemann to vanish". | "Ja, omdat de Bianchi-identiteit Riemann tot nul dwingt" |
| 13 | Quiz 1, question: "Welke van deze is GEEN symmetrie van de Riemanntensor ..." | minor | "Welke van deze" without a noun is colloquial. | "Welke van deze relaties is GEEN symmetrie van de Riemanntensor met alle indices beneden, $R_{\\alpha\\mu\\lambda\\sigma}$?" |

The translation is accurate and complete, with no meaning, physics or number problems: the long derivations (geodesic deviation, the antisymmetrised commutators) are rendered step by step with the right logic, and the liberties are well judged. The findings are first-use brackets placed too late (four), three calques, and small wording points in the quiz and worked examples.

## Term choices

Accepted for the 8.962 course standard (English → Dutch). Shared terms agree with Lectures 1 to 10 and the main list: de Riemanntensor, de krommingstensor (curvature tensor, following the English word), de Riccitensor, de Ricciscalar, de Weyltensor, de Einsteintensor, de Bianchi-identiteit, de holonomie, het lokale Lorentzstelsel, het vrij vallende stelsel, de Riemann-normaalcoördinaten (hyphen against three n's, decision 1), de Ferminormaalcoördinaten, de geodeet, de geodetische vergelijking, de raakvector (tangent), de affiene parameter, de gebeurtenis, de wereldlijn, de contractie, contraheren, de dummy-index, de benedenindex, de één-vorm (the English spells "one-form"), de signatuur, de energie-impulstensor, divergentievrij, de newtoniaanse limiet, de ruimtelijke doorsneden, de perfecte vloeistof, de vergelijkingen van Friedmann, het feesttrucje, de cyclische som, het Internationale Ruimtestation (as the other 11 uses in content-nl), het muon (as content-nl).

| English | Dutch | Note |
|---|---|---|
| geodesic deviation; geodesic deviation equation | de geodetische deviatie; de vergelijking van de geodetische deviatie | Accepted: settles the main list's "?" row. "deviatie" is the usual word in Dutch GR teaching and keeps "afwijking" free for ordinary deviations (as "de afwijkingen van de Minkowskimetriek" on this page) |
| trace; traceless; trace parts | het spoor (mv. de sporen); spoorloos; de spoordelen | Accepted (main list for the first two) |
| curvature scalar | de krommingsscalar | Accepted, matching "de Ricciscalar"; the main list's "de scalaire kromming" is not needed |
| Ricci curvature | de Riccikromming | Accepted (decision 1 compound) |
| pair of indices / index pair | het indexpaar | Accepted |
| reverse holonomy | de omgekeerde holonomie | Accepted |
| geodesic displacement vector | de geodetische verplaatsingsvector (hij) | Accepted (verplaatsingsvector as Lecture 1) |
| tidal rate (2GM/r³); radial tidal stretching rate | de getijdensterkte; de sterkte van de radiale uitrekking door de getijdenkrachten | Accepted ("uitrekking door de getijdenkrachten" as Account A's 8.033 row) |
| tidal stresses | de getijdenspanningen | Accepted ("spanning" as the 8.962 stress row) |
| gravitational-wave detector | de zwaartekrachtgolfdetector | Accepted (one compound; "detectoren van zwaartekrachtgolven" also fine in plural prose) |
| test masses | de testmassa's | Accepted (as 8.01, 8.02, 18.02, 8.286) |
| extended body | een uitgebreid lichaam | Accepted (mechanics usage; "het lichaam" per STIJL §5a) |
| conformal transformations | conforme transformaties | Accepted |
| frame-independent | stelselonafhankelijk | Accepted (Lecture 3 row) |
| antisymmetrise; antisymmetrised | antisymmetriseren; geantisymmetriseerd | Accepted (main list antisymmetrisatie) |
| commutator relations | de commutatorbetrekkingen | Accepted |
| "dressed in a suit and tie" | "in pak met stropdas worden gestoken" | Accepted: idiomatic, keeps the joke |
| "who ordered that?" (Rabi) | "wie heeft dat besteld?" | Accepted |
| the "crazy" step | de "gekke" stap | Accepted |
| posted notes | de aantekeningen die Hughes online heeft gezet / online gezette aantekeningen | Accepted |
| International Space Station; the Space Station (title) | het Internationale Ruimtestation; het ruimtestation | Accepted |

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: summary "de kromming (curvature) die in het vacuüm blijft bestaan"; body "Het rondt de studie van de kromming af:" without the bracket. |
| 2 | Applied: summary "plus zijn twee cyclische permutaties (permutations) is gelijk aan nul"; Bianchi section "als je de even permutaties optelt" without the bracket. |
| 3 | Applied: "rond één gebeurtenis (event) worden opgebouwd"; later "beginnen in de gebeurtenissen A en A′ (pagina 10)" without the bracket. |
| 4 | Applied: "waarop de detectie van zwaartekrachtgolven (gravitational waves) berust." |
| 5 | Applied: "(Een student zag een indexfout op het bord terwijl Hughes de eerste symmetrie opschreef, pagina 4.)" |
| 6 | Applied: "voordat het MIT vanwege de COVID-19-pandemie overstapte op online onderwijs;" |
| 7 | Applied: "de enige krommingscomponent is helemaal spoor." |
| 8 | Applied: "Dat de berekening in een speciaal stelsel gebeurt, voelt misschien onbevredigend; …" |
| 9 | Applied: "gezien vanuit het vrij vallende station." |
| 10 | Applied: "de getijdenspanningen (tidal stresses) op een uitgebreid lichaam (extended body) dat buiten zijn lokale Lorentzstelsel uitsteekt (pagina 16)." |
| 11 | Applied: choices "…, waardoor ze uit elkaar gaan" / "…, waardoor ze naar elkaar toe gaan"; explanation ends "…, zodat ze uit elkaar worden gerekt." |
| 12 | Applied: "Ja, omdat de Bianchi-identiteit Riemann tot nul dwingt". |
| 13 | Applied: "Welke van deze relaties is GEEN symmetrie van de Riemanntensor …". |
| English fix | Mirrored the English "Later fix": the summary ($n^2(n^2 - 1)/12$, $R_{\mu\nu}$, $R$, the geodesic deviation equation, $\nabla_\lambda R_{\alpha\beta\mu\nu}$, the Einstein tensor; doubled backslashes in YAML), the Plot caption ($3.08 \times 10^{-6}$ s⁻², TeX as in English, unit outside the maths) and the cosmology Callout ($(\dot a/a)^2$, $k/a^2$, $6k/a^2$, $2/a^2$) now have their maths between dollar signs; translatedFrom set to "c8daf678f3f4". |

parity.py: OK. spotcheck.py: one hit, the Plot caption's unit symbols (m³/s², s⁻²) outside the maths, as on the English page; no em dash. status: draft.
