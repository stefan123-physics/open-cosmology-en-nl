Reviewer: Opus. Pair: content/year-2/8.033/symmetry-galilean-invariance.mdx / content-nl/year-2/8.033/symmetry-galilean-invariance.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the six Formula labels and the translated `\text{}` words of the spacetime-transformations formula ("translatie", "rotatie", "gecombineerd"), the opening, translation, rotation, reflection, the symmetry paragraph with its LHC note, the Galilean boost, what changes and what does not, the slide-12 slip, the callout, the worked example and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way; numbers and units (newton, meter, J) agree. Terms agree with the term extract and earlier Dutch pages: "de Galileitransformatie" and "Galilei-invariant" (TERMEN 8.033), "de gebeurtenis (event)", "het inertiaalstelsel (inertial frame)" and "het referentiestelsel (frame)" (8.01, 8.03), "de zwakke wisselwerking (weak interactions)" (as 8.286), "de wet van arbeid en energie" (decision 25), "de impuls (momentum)" (decision 6), "de behoudswet", "de ijksymmetrie" (as TERMEN "de ijkvrijheid"), "de gravitatiewet van Newton" (High School pages), "de wet van Hubble", "het sterrenstelsel". *boost* is in italics throughout (decision 21) and explained at its first prose use with the same words as the Dutch 8.286 page spacetime-interval; the summary, the first use on the page, has the explanation too ("naar een stelsel dat met constante snelheid v beweegt"). The slide-12 slip stays as a bracketed note; the slide quote of slide 16 is translated, as it is not a slip. Pronouns agree ("de wet ... ze", "de spiegeling ... haar", "de dia ... haar eigen", "de zaklamp ... haar licht", "de Large Hadron Collider ... hij", "het ruimteschip ... het"); "wier" for Emmy Noether is correct. No em dashes, no abbreviations.

spotcheck.py: one hit, "de versnelling, de massa en $\vec F = m\vec a$ zijn invariant" (summary bullet 2): false positive, "zijn" is the verb.

Points the orchestrator asked about:
- "E&M" in the slide-16 quote written out as "het elektromagnetisme": accepted. Dutch has no current abbreviation E&M, STIJL §1 bars abbreviations a screen reader stumbles over, and the quote is the slide's question, not a slip, so it is translated.
- "de vraag van een miljoen dollar": accepted. The phrase is known in Dutch and keeps the slide's own label; "de hamvraag" would be more idiomatic but drops the image. "de miljoenenvraag" is a possible shorter alternative.
- "Galilei" for Galileo (opening): correct, STIJL §3.
- "Galilei-*boost(s)*" (heading, quiz choice, slide-15 sentence): accepted, as on relativity-course-overview.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary (frontmatter), "Een lab verschuiven (translatie) ...; het draaien (rotatie) laat lengten gelijk" | minor | "het draaien" has no object and is not parallel to "Een lab verschuiven". | "het lab draaien (rotatie) laat lengten gelijk" |
| 2 | Wat is een symmetrie?, "Symmetrie staat in het hart van de moderne natuurkunde" | minor | Calque of "is at the heart of". | "Symmetrie staat centraal in de moderne natuurkunde (dia 8)" |
| 3 | Galilei-boosts, "een stelsel waarin een voorwerp waarop geen kracht werkt niet versnelt" | minor | Two finite verbs meet; Dutch wants a comma. | "een stelsel waarin een voorwerp waarop geen kracht werkt, niet versnelt" |
| 4 | Galilei-boosts, slide note, "wat het andere stelsel beschrijft als bewegend met $-\vec v$" | minor | "beschrijft als bewegend met" is translation-ese. | "waarbij het andere stelsel met $-\vec v$ beweegt" |
| 5 | Wat verandert, "Snelheden tellen op en trekken af zoals je verwacht" | minor | Intransitive "trekken af" is a calque of "subtract". | "Snelheden worden opgeteld en afgetrokken zoals je verwacht" |
| 6 | Wat verandert, "De wet van arbeid en energie (work-energy theorem) volgt alleen uit $F = ma$" | minor | "volgt alleen uit" reads as "only follows from"; the English means "from F = ma alone". | "volgt uit $F = ma$ alleen" |
| 7 | Formula label "Niet-invariante grootheden bij Galilei" | minor | "bij Galilei" can read as "in Galilei's work". | "Niet-invariante grootheden bij een Galileitransformatie" |
| 8 | Callout, "ziet elk sterrenstelsel (galaxy) de andere wijken" | minor | "wijken" alone is not used for receding galaxies; the Dutch 8.286 pages write "zich verwijderen". | "ziet elk sterrenstelsel (galaxy) de andere zich verwijderen met snelheden die evenredig zijn met de afstand" |
| 9 | leadsTo 2, "Elk sterrenstelsel ziet dezelfde uitdijing volgens Hubble" | minor | "volgens Hubble" can read as "according to Hubble"; the Dutch 8.286 pages use "de Hubble-expansie". | "Elk sterrenstelsel ziet dezelfde Hubble-expansie: ..." |

Overall: a faithful translation with no errors of meaning, physics or numbers; the symmetries, the Galilean transformation, the invariants and non-invariants, the work-energy argument and the worked example in two frames all say what the English says. The nine findings are points of idiom and one ambiguous label. English page: no maths as plain text in titles, labels or captions (the summary's plain maths is frontmatter, as on every page).

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "het lab draaien (rotatie) laat lengten gelijk". |
| 2 | Applied: "Symmetrie staat centraal in de moderne natuurkunde (dia 8)". |
| 3 | Applied: "een stelsel waarin een voorwerp waarop geen kracht werkt, niet versnelt". |
| 4 | Applied: "waarbij het andere stelsel met $-\vec v$ beweegt". |
| 5 | Applied: "Snelheden worden opgeteld en afgetrokken zoals je verwacht". |
| 6 | Applied: "volgt uit $F = ma$ alleen". |
| 7 | Applied: label "Niet-invariante grootheden bij een Galileitransformatie". |
| 8 | Applied: "ziet elk sterrenstelsel (galaxy) de andere zich verwijderen met snelheden die evenredig zijn met de afstand". |
| 9 | Applied: "Elk sterrenstelsel ziet dezelfde Hubble-expansie: ...". |

parity.py: OK. spotcheck.py: one hint, a false positive ("de massa en $\vec F = m\vec a$ zijn invariant": "zijn" is the verb). status: draft.
