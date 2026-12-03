Reviewer: Opus. Pair: content/year-2/8.03/quantum-and-gravitational-waves.mdx / content-nl/year-2/8.03/quantum-and-gravitational-waves.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the seven Formula labels, the opening, the photoelectric effect, the two-slit electrons, the three thought experiments, the single slit and the δ-function limit, "Only probabilities", the particle in a box, Schrödinger's equation, the group velocity, "Living with probability", gravitational waves and LIGO, the cosmology callout, the worked example and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way; every "billion" is "miljard". Terms agree with the term extract and earlier pages: "de onbepaaldheidsrelatie van Heisenberg" (decision 29), "de golffunctie", "de verborgen variabele", "de eigentrilling" and "het nummer van de eigentrilling" (8.03 usage), "het weglengteverschil", "de omhullende", "de vergelijking van Schrödinger", "het quark-gluonplasma", "de quantumveldentheorie", "de oerknal" (decision 17), "de kosmische achtergrondstraling", "de primordiale zwaartekrachtgolven" (as the Dutch 8.286 pages), "de zwaartekrachtgolf". Lee's slip "h bar" stays an English quote; his other quotes are translated. No em dashes, no abbreviations, Maan with a capital; pronouns agree ("de golf ... haar amplitude", "de ring ... hem", "de vergelijking ... ze", "de oerknal ... zijn", "de ruimte ... haar"). spotcheck.py: no hits.

Points the orchestrator asked about:
- `\delta\text{-functie}`: accepted. The stand-alone English word in `\text{}` is translated (STIJL §3), and a compound with a symbol takes a hyphen (STIJL §2), so δ-functie is the right form of TERMEN's "de deltafunctie".
- Four moved citations: all keep their meaning. "Het laatste volledige college van de cursus (aantekeningen, pagina 1; transcript, pagina 1)" and "Er blijven er nog twee over (aantekeningen, pagina 1; transcript, pagina 2)" still cover the same sentences; "Nu volgt (...) een reeks gedachte-experimenten (thought experiments):" still introduces the whole list; "Zonder een dispersierelatie (dispersion relation) is $\omega_m$ onbekend (aantekeningen, pagina's 5–6; ...)" now cites the paragraph's first content sentence, which the same pages support. The one in "is (aantekeningen, pagina 6; transcript, pagina 13) de groepssnelheid (group velocity)" is correct but splits the verb from its subject; see finding 4.
- "kristallen geven diffractie van elektronen": understandable but not idiomatic; see finding 6.
- "midden jaren 2020 was er nog geen waargenomen": the later development is marked with the standard phrase "(een latere ontwikkeling: ...)" (STIJL §5), so the date claim is handled; only the elided noun after "geen" is vague; see finding 7.
- "particle in a box" without bracket: accepted. The English uses the phrase only in the heading, a flashcard front and the summary list, and headings and frontmatter carry no brackets; "deeltje in een doos" is the literal and usual Dutch term. A bracket at the summary bullet "Een deeltje in een doos (particle in a box)" would be allowed but is optional. Suggest adding "particle in a box | het deeltje in een doos" to TERMEN.
- "de diffractie-omhullende (diffraction envelope)": accepted; the hyphen is required by the vowel clash (as "energie-opslag"), and it agrees with "de omhullende (envelope)" on diffraction-resolution.
- "de LIGO-samenwerking (LIGO collaboration)": accepted; "samenwerking" is the usual Dutch word in this sense, and the hyphen after the acronym is right.
- "promovendi" for "graduate students": accepted; the Dutch equivalent of the US graduate student, and the joke still works.
- "het higgsboson": accepted, lower case as the Dutch 8.286 pages and TERMEN (higgs-field row; owner still to confirm against decision 1).
- "het Standaardmodel": accepted with a capital, as the name of the theory and as the Dutch 8.286 pages (grand-unified pages); the one lower-case "standaardmodel" on 8.286 is the standard cosmological model, a different thing.
- "de lagrangiaan (Lagrangian)": accepted; TERMEN main list, lower case like "de hamiltoniaan".
- "3 000 km" (summary and LIGO paragraph): follows STIJL §4 to the letter; diffraction-resolution writes four-digit numbers closed ("2500"). Both are correct Dutch; the owner may want one form for four-digit numbers.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary (frontmatter), "Twee soorten sluiten de cursus af" | minor | "more" is dropped: the English says two further kinds, after matter waves and field waves. | "Nog twee soorten sluiten de cursus af." |
| 2 | Opening, "het patroon van meerdere spleten onder zijn diffractie-omhullende" | minor | First body use of "spleet"; the bracket "(slits)" comes only in the next section ("door twee spleten (slits)"). | "het patroon van meerdere spleten (slits) onder zijn diffractie-omhullende (diffraction envelope)", and drop "(slits)" later |
| 3 | Alleen waarschijnlijkheden, "en de waarschijnlijkheid (probability) om het te vinden" | minor | The run-in bold lead "**Alleen waarschijnlijkheden**" of the same paragraph is the first use of the plain term; run-in leads may carry the first-use bracket. Optional. | "**Alleen waarschijnlijkheden** (probabilities) (...)" and drop the later bracket; or leave as is |
| 4 | Een deeltje in een doos, "Met de materiegolven (matter waves) van De Broglie, $p = \hbar k$, is (aantekeningen, pagina 6; transcript, pagina 13) de groepssnelheid" | minor | The citation between "is" and its subject reads awkwardly. | "Met de materiegolven (matter waves) van De Broglie, $p = \hbar k$ (aantekeningen, pagina 6; transcript, pagina 13), is de [groepssnelheid] (group velocity)" |
| 5 | Alleen waarschijnlijkheden, "Wie hier een uitweg voor vond, zegt Lee, zou de quantummechanica omverwerpen" | minor | Tense mismatch in a hypothetical; also "Kan elk elektron ... hebben gekozen" reads a little flat for "Could ... have secretly decided". | "Wie hier een uitweg voor zou vinden, zegt Lee, zou de quantummechanica omverwerpen." and "Zou elk elektron vooraf in het geheim zijn weg al gekozen kunnen hebben, ...?" |
| 6 | Uitgewerkt voorbeeld (b), "en daarom geven kristallen diffractie van elektronen" | minor | "geven diffractie van" is not idiomatic for "diffract". | "en daarom veroorzaken kristallen diffractie van elektronen" |
| 7 | Callout, "(een latere ontwikkeling: midden jaren 2020 was er nog geen waargenomen)" | minor | "geen" has no clear noun (English "none" = the background); reads as unfinished. | "(een latere ontwikkeling: midden jaren 2020 was die achtergrond nog niet waargenomen)" |
| 8 | Samenvatting, "licht met een lange golflengte kan het niet zien" | minor | Light does not "see"; English "cannot tell". | "licht met een lange golflengte kan dat niet laten zien" (as quiz 2) |
| 9 | Summary (frontmatter) "3 000 km van elkaar"; LIGO "ongeveer 3 000 km van elkaar" | minor | A distance between two places reads better with "uit elkaar" or "op ... van elkaar". | "op 3 000 km van elkaar"; "ongeveer 3 000 km uit elkaar" |
| 10 | Uitgewerkt voorbeeld title, "Een elektron in een eigen doos" | minor | Reads as "an electron in its own box"; the English means a box you set up yourself. | "Een elektron in je eigen doos" |

Overall: a faithful translation with no errors of meaning, physics or numbers; the thought experiments, the δ-function limit, Schrödinger's equation with the mass/mode-number note, the group-velocity argument, the LIGO description and the callout's later-development note all say what the English says. The ten findings are small points of wording, bracket placement and idiom. English page: no maths as plain text in titles, labels or captions (the summary's plain maths is frontmatter, as on every page).

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Nog twee soorten sluiten de cursus af." |
| 2 | Applied: "het patroon van meerdere spleten (slits) onder zijn diffractie-omhullende (diffraction envelope)"; the later "(slits)" in "Elektronen als golven" removed. |
| 3 | Applied: "**Alleen waarschijnlijkheden** (probabilities)." and the later "(probability)" removed. A term bracket may not stand directly before a citation bracket, so the paragraph's citation moved to the end of its first sentence: "... resultaten in de natuurkunde" (aantekeningen, pagina 4; transcript, pagina's 9–11)." |
| 4 | Applied: "Met de materiegolven (matter waves) van De Broglie, $p = \hbar k$ (aantekeningen, pagina 6; transcript, pagina 13), is de [groepssnelheid] (group velocity)". |
| 5 | Applied: "Wie hier een uitweg voor zou vinden, zegt Lee, ..." and "Zou elk elektron vooraf in het geheim zijn weg al gekozen kunnen hebben, ...?" |
| 6 | Applied: "en daarom veroorzaken kristallen diffractie van elektronen". |
| 7 | Applied: "(een latere ontwikkeling: midden jaren 2020 was die achtergrond nog niet waargenomen)". |
| 8 | Applied: "licht met een lange golflengte kan dat niet laten zien". |
| 9 | Applied, with the four-digit number closed as on the other 8.03 pages (orchestrator): summary "op 3000 km van elkaar"; LIGO "ongeveer 3000 km uit elkaar". |
| 10 | Applied: title "Een elektron in je eigen doos". |

parity.py: OK. spotcheck.py: no hits. status: draft.
