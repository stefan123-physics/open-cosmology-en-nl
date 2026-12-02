Reviewer: Opus. Pair: content/year-1/8.02/transformers-and-magnetic-materials.mdx / content-nl/year-1/8.02/transformers-and-magnetic-materials.mdx.

What I checked: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section with its bullet list, the three Formula labels, the worked example with its three steps, and the summary, side by side with the English. Every sentence has its counterpart and says the same; quiz choices keep their order and their truth. Physics wording is right: "maar hij werkt de verandering altijd tegen: eerst stoot hij de magneet af, daarna trekt hij hem terug", "hun energie gaat verloren als joulewarmte, met een vermogen $\varepsilon^2/R$", "zodat zijn weerstand groter wordt", "in beide richtingen hetzelfde", "(De dia geeft de groottes, zonder de mintekens.)", "het verlies ... neemt af met het kwadraat van de stroom", "120 kW ... vraagt 500 A en kost 100 kW, 83% ervan", "een diëlektricum verzwakt $\vec E$ altijd", "het toegevoegde veld wijst langs de dipolen", "$\chi_m$ ligt tussen ongeveer $-10^{-5}$ en $-10^{-9}$", "de magnetisatie hangt af van de voorgeschiedenis van het materiaal". Terms follow the extract and hs-6: "de wervelstroom", "de wederzijdse inductie", "de transformator", "de primaire spoel (primary)" and "de secundaire spoel (secondary)" (as hs-6), "de magnetisatie", "het magnetisch dipoolmoment", "de magnetische susceptibiliteit", "de relatieve permeabiliteit", "het aangelegde veld", "de hysterese", "de supergeleider", "diamagnetische/paramagnetische/ferromagnetische stoffen" without brackets (as agreed in the ampere-law review), "de zelfinductie" in leadsTo. Numbers in prose are Dutch ("0,40 Ω", "24 000 V", "10 000 V", "0,05%"); four-digit "1000" and "2000" without a space are normal Dutch. Maths and attributes untouched; no em dashes, no abbreviations.

Translator's doubts:
- Quiz choice "24000 V" kept as in English: the prose of the same page writes "24 000 V", and STIJL §4 asks for the thousands space (the parity check reads both). Better "24 000 V" (finding 6).
- "pin magnetic flux" as "houden hem op zijn plaats vast": correct physics (flux pinning holds the flux lines in place), "hem" is right for "de flux", and it is clear. Acceptable as it is; "zetten hem vast" would be shorter, but this is not a finding.
- "zijn moment" for "de (stroom)lus": not right. "de lus" takes "haar" (hs-6 writes "de lus ... om haar as", "haar platte kant"), and "zijn" here points the reader to "het veld", which gives the wrong meaning (finding 3).

spotcheck.py: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary (frontmatter) "zetten de bewegingsenergie ... om" and Wervelstroomremmen: "Waar blijft de bewegingsenergie (kinetic energy) van de vallende magneet" | minor | The binding main list has kinetic energy = "de kinetische energie", and every other Year I Dutch page uses it; "bewegingsenergie" is a High School word. | "Waar blijft de kinetische energie (kinetic energy) van de vallende magneet ..."; summary "zetten de kinetische energie van een bewegende magneet of schijf om in warmte" |
| 2 | Een ring die langs een magneet beweegt: "de andere kant op zolang ze daalt" | minor | "de flux" is masculine (the page itself writes "houden hem op zijn plaats vast"); "ze" is the wrong pronoun, and "hij" would clash with "de inductiestroom". | "... en de andere kant op zolang de flux daalt, maar hij werkt de verandering **altijd** tegen ..." |
| 3 | Magnetische materialen, after the formula: "omdat het veld binnen een stroomlus langs zijn moment wijst" | minor | "de lus" is feminine ("haar", as in hs-6), and "zijn" reads as the moment of "het veld", which is not what the English says ("its" = the loop's). | "... omdat het veld binnen een stroomlus langs het moment van die lus wijst (pagina 29)." |
| 4 | Wederzijdse inductie (whole section) | minor | "de wederzijdse inductie" never gets its English term in the body (only the heading, the Formula label and the worked example use the word). | "De eenheid van de wederzijdse inductie (mutual inductance) is de **henry**, 1 H = 1 T m²/A (pagina 3)." |
| 5 | Wederzijdse inductie: "Voor een kleine lus met straal $R_2$ in het midden van een grote lus met straal $R_1$ in hetzelfde vlak, is het veld" | minor | First use of "de lus" on the page has no bracket; and the comma before the finite verb after a prepositional opening is not Dutch. | "Voor een kleine lus (loop) met straal $R_2$ in het midden van een grote lus met straal $R_1$ in hetzelfde vlak is het veld van de grote lus over de kleine lus bijna homogeen (uniform), wat ... geeft" |
| 6 | Quiz 1, fourth choice: "24000 V" | minor | Dutch notation needs the thousands space, as in the page's own prose ("bij 24 000 V"); the English has no separator, so this does not change the number. | "24 000 V" |
| 7 | Flashcard "Transformator": "meer windingen op de secundaire spoel transformeert de spanning omhoog, minder transformeert haar omlaag" | minor | Plural subject "meer windingen" with a singular verb. | "met meer windingen op de secundaire spoel gaat de spanning omhoog, met minder windingen omlaag." |
| 8 | Transformatoren: "langs een "Jacobsladder" (Jacob's ladder)" | minor | The Woordenlijst spells the common noun "jakobsladder" (small letter, k). Owner to check. Optional. | "langs een "jakobsladder" (Jacob's ladder)" |

Overall: a faithful translation with no errors of meaning or physics; numbers and terms are right except "bewegingsenergie", which departs from the binding "kinetische energie". The rest are pronouns ("ze" for de flux, "zijn" for de lus), missing first-use brackets (wederzijdse inductie, lus), a quiz choice without the thousands space, an agreement slip in a flashcard and an optional spelling check.

## Resolution (2026-12-02, by the translator)

Findings 1 to 7 applied, finding 8 not applied:
1. "kinetische energie" in the summary and in "Waar blijft de kinetische energie (kinetic energy) van de vallende magneet".
2. "en de andere kant op zolang de flux daalt, maar hij werkt ...".
3. "omdat het veld binnen een stroomlus langs het moment van die lus wijst (pagina 29)" (de lus feminine, orchestrator decision; the wording avoids the pronoun).
4. "De eenheid van de wederzijdse inductie (mutual inductance) is de **henry**, ...".
5. "Voor een kleine lus (loop) met straal $R_2$ ... in hetzelfde vlak is het veld ..." (comma removed).
6. Quiz choice now "24 000 V" (orchestrator decision).
7. Flashcard: "met meer windingen op de secundaire spoel gaat de spanning omhoog, met minder windingen omlaag."
8. Not applied: the orchestrator asked to keep "Jacobsladder" unless the Woordenlijst can be checked. Dutch sources may not enter an AI session (STIJL §7), so I could not check it. The owner can check "jakobsladder" by hand.

parity.py: OK. spotcheck.py: no hits. Status stays draft.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
