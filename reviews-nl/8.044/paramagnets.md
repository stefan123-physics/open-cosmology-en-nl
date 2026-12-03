Reviewer: Opus. Pair: content/year-3/8.044/paramagnets.mdx / content-nl/year-3/8.044/paramagnets.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the nine Formula labels, the Plot labels and caption, the worked example (problem and four steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. `T_{\text{initial}}` and `T_{\text{final}}` correctly stay English (subscript labels). Terms follow the term extract and earlier pages: "de toestandssom (partition function)", "het kanonieke ensemble", "de inwendige energie", "de hamiltoniaan (Hamiltonian)", "het magneton van Bohr", "de Gausseenheden" (TERMEN main list), "de Brillouinfunctie", "de wet van Curie", "de energiekloof", "de relatie van Maxwell", "de vrije energie van Helmholtz", "het warmtebad", "de weg" (path), "het aangelegde veld" (8.02). Pronouns are right: "de paramagnetische stof ... haar ... zuigt ze", "het zout ... Zijn warmtecapaciteit", "de afstand ... van elkaar". Numbers in prose use decimal commas (1,9 mK; 1,343; 0,586; 0,672; 0,01 T); numbers inside maths are untouched.

The terms the orchestrator asked about:
- "de paramagnetische stof" vs "paramagneet": the page is consistent ("de paramagnetische stof" in title, body, quiz and flashcards; "het paramagnetische zout" for "paramagnetic salt"), it follows TERMEN (8.02: "de paramagnetische / ferromagnetische stof"), and the leadsTo line of thermal-radiation ("Paramagnetische stoffen") matches. Accepted. "De quantummechanische paramagnetische stof" as title is a little heavy; "De quantumparamagneet" would break the page's term, so keep it.
- "preparaat" for "sample": finding #6.
- "eerste koeltrap" for "initial cooling stage": accepted. "trap" is the usual word for a stage of a cooling chain; "voorkoeltrap" would also do, but the page's choice is clear and used once.
- "millikelvins/microkelvins": finding #4.

spotcheck.py, two hits:
- "bracket 'bij hoge temperatuur (alle niveaus even waarschijnlijk)' is not at the first use": a false positive. The bracket is the English page's explanatory aside ("(all levels equally likely)"), not a term bracket.
- "caption has maths as plain text ['J', 'J', 'J']": the Dutch caption mirrors the English one, which has the same plain-text η, J and (J + 1)/3; see the note on the English page at the end. Not a finding on the Dutch.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | § Het model, "is de toestandssom van één moment een meetkundige reeks (geometric series) (dia 2b):" | minor | Stacked brackets: term bracket directly followed by the slide bracket. | "is volgens dia 2b de toestandssom van één moment een meetkundige reeks (geometric series):" |
| 2 | § Het model, "(De dia's gebruiken Gausseenheden (Gaussian units), met $\mu_B = e\hbar/2m_ec$; …)" | minor | Nested bracket: term bracket inside the English page's bracketed aside. | Make the aside its own sentences: "De dia's gebruiken Gausseenheden (Gaussian units), met $\mu_B = e\hbar/2m_ec$. Lees in SI overal $H$ als $\mu_0H$, het veld in tesla." |
| 3 | § Entropie, "(als warmte, als er een warmtebad (bath) aan vastzit)" | minor | Nested bracket; also two "als" in a row. | "als je haar met een veld samenknijpt, drijf je er entropie uit; is er een warmtebad (bath) aan gekoppeld, dan gaat die als warmte weg. Als je het veld weghaalt, zuigt ze de entropie weer op." |
| 4 | Summary, "tot temperaturen van millikelvins en microkelvins"; Summary list, "koelt tot millikelvins (CMN) en microkelvins (koperkernen)" | minor | Dutch unit names normally take no plural ("2 kelvin"); "millikelvins" reads as an anglicism. | "tot temperaturen van enkele millikelvin en microkelvin" or "tot in het millikelvin- en microkelvingebied"; list: "koelt tot in het millikelvingebied (CMN) en het microkelvingebied (koperkernen)" |
| 5 | § Koelen, "is de entropie van de spins alleen al bijna constant"; Step (c), "Als de entropie van de spins alleen constant blijft" | minor | "the spins' entropy alone" means "the entropy of the spins by itself". "alleen al" adds "even"; in Step (c) "alleen" can be read as "only stays constant". | "is de entropie van de spins op zich bijna constant"; "Als de entropie van de spins op zich constant blijft (niets anders bevat entropie)" |
| 6 | Quiz 4 choice "Het veld verwarmt het preparaat"; § Koelen, "het preparaat (sample)" (three times); "preparaten daarin" | minor | "het preparaat" is understandable but is the word for a prepared specimen (microscopy, chemistry). For the sample being cooled, Dutch physics says "het monster", which earlier Dutch pages already use for a sample (radioactive decay). | "het monster (sample)", "monsters daarin"; quiz: "Het veld verwarmt het monster" |
| 7 | Quiz 4 explanation "bij de ordeningstemperatuur overneemt"; § Koelen "het overneemt bij hun ordeningstemperatuur (ordering temperature)"; "met ordening bij ongeveer 1,9 mK", "met ordening bij ongeveer 1 μK" | minor | "near the ordering temperature" / "ordering near" became "bij" (at); the English says the take-over happens close to it, and "met ordening bij" is clipped. | "in de buurt van de ordeningstemperatuur"; "dat rond 1,9 mK ordent", "die rond 1 μK ordenen" |
| 8 | § Het model, "(opgebouwd uit de elektronmassa)", "opgebouwd uit de protonmassa" | minor | Calque of "built from": a constant is not "opgebouwd uit" a mass. | "(waarin de elektronmassa staat)", "waarin de protonmassa staat" |
| 9 | Plot caption, "Een grotere J geeft een steilere start, omdat de helling van Curie, (J + 1)/3, met J groeit." | minor | "de helling van Curie" reads like a place name; "een steilere start" is a calque. | "Een grotere J geeft een steiler begin, omdat de helling van de wet van Curie, (J + 1)/3, met J groeit." |

Overall: an accurate translation; the energy puzzle, the magnetic Gibbs function and the demagnetization argument all keep their physics, and the page's term for the paramagnet is consistent with TERMEN and the previous page. The findings are minor: three stacked or nested brackets, "millikelvins/microkelvins", "preparaat", "bij" for "near", and two calques.

Note on the English page (not a finding on the Dutch): the Plot caption has maths as plain text ("rises linearly in η", "Larger J", "the Curie slope (J + 1)/3 grows with J"), and the Step title "(a) η" has a plain η; these should be `$\eta$`, `$J$`, `$(J + 1)/3$`, and the Dutch caption and title then follow.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "is volgens dia 2b de toestandssom van één moment een meetkundige reeks (geometric series):". Also fixed the same stacking in § Magnetisatie: "vertoont volgens de dia's 5 en 16 het gedrag van een systeem met een **energiekloof** (energy gap)." |
| 2 | Applied: the Gaussian-units aside is now two sentences without brackets around it. |
| 3 | Applied: "…drijf je er entropie uit; is er een warmtebad (bath) aan gekoppeld, dan gaat die als warmte weg. Als je het veld weghaalt, zuigt ze de entropie weer op." |
| 4 | Applied (orchestrator decision): summary "tot temperaturen van enkele millikelvin en microkelvin"; summary list "koelt tot in het millikelvingebied (CMN) en het microkelvingebied (koperkernen)". |
| 5 | Applied: "op zich" in both places. |
| 6 | Applied (orchestrator decision): "het monster" / "monsters" everywhere, quiz 4 included. |
| 7 | Applied: "in de buurt van (hun) ordeningstemperatuur" in quiz 4 and § Koelen; "dat rond 1,9 mK ordent", "die rond 1 μK ordenen". |
| 8 | Applied: "(waarin de elektronmassa staat)", "waarin de protonmassa staat". |
| 9 | Applied: "Een grotere J geeft een steiler begin, omdat de helling van de wet van Curie, (J + 1)/3, met J groeit." The plain-text maths stays as in the English caption (orchestrator decision). |

parity.py: OK. spotcheck.py: two hits, both not errors (the Dutch aside "(alle niveaus even waarschijnlijk)" is not a term bracket; the plain-text J in the caption mirrors the English). status: draft.
