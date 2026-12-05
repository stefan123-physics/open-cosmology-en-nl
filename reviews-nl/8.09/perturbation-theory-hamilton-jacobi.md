Reviewer: Opus. Pair: content/year-4/8.09/perturbation-theory-hamilton-jacobi.mdx / content-nl/year-4/8.09/perturbation-theory-hamilton-jacobi.mdx.

What I checked: frontmatter (title, summary with its inline maths, four quiz questions with choices in English order and the same right answers, explanations, flashcards, both leadsTo lines), every section, Formula label, the Plot caption and curve label, the worked example and the summary. Every sentence has a Dutch counterpart with the same meaning; signs, orders ("van orde $(n-1)$", "tot één orde lager"), and the claims about where the expansion fails ("hoe klein $\omega^2$ zelf ook is") are right. Prose numbers have the comma ("6,0 m", "5,0 kg m/s", "0,833 tegen 0,841"), maths keeps the point. No stand-alone English `\text{}`, no em dashes. English-term brackets checked from the top (summary included): hamiltoniaan, kleine parameter, vergelijkingen van Hamilton, vrij deeltje, vergelijking van Hamilton en Jacobi and kanonieke transformatie in the summary; bewegingsvergelijkingen, storingstheorie, banen, hoofdfunctie, impuls, partiële sommen, storing, beginvoorwaarde, reeks van Taylor, seculier, genererende functie, faseruimte, interactiebeeld, hemelmechanica, bewegingsconstanten, cyclisch and eenparig versnelde beweging each at their first use; none before another bracket or in link text.

spotcheck.py: no hits.

The translator's choices:
- "de partiële sommen (partial sums)": the standard term (TERMEN "de partiële som"); right.
- "De boekhoudregel": clear and natural for "the bookkeeping rule" (TERMEN "de boekhouding"); fine.
- "de 'variatie van de constanten' (variation of constants)": understandable, but the established Dutch name is "variatie van constanten" without the article (TERMEN row "variation of parameters: de variatie van constanten") (finding 2).
- "de hemelmechanica (celestial mechanics)": right.
- "verlopen" for the drift of the constants (four places): against the binding TERMEN row (drift of orbital constants = "langzaam verschuiven", never "verlopen"), and "verlopen" also reads as "expire"; the Dutch action-angle-variables-kepler page already says "verstoringen laten ze langzaam verschuiven" (finding 1).
- "De kernobservatie": a calque of "the key observation"; not Dutch usage (finding 3).
- "een rechttoe-rechtaan ontwikkeling": colloquial for a lesson text; "een directe ontwikkeling" says the same in the register of the page (finding 4).
- "seculiere (voortdurend groeiende)" in leadsTo: good, and "seculiere (secular)" in the body is the first use with bracket.
- "de impuls groeit in het tempo $F$": matches the earlier 8.09 lessons ("toeneemt in het tempo $\nu_i$"); fine.
- "de storing", "de storingstheorie", "het interactiebeeld", "onderindex", "de hoofdfunctie", "de reeks van Taylor", "de eenparig versnelde beweging": as in TERMEN and the earlier pages.
- "(Twee keer schrijven de aantekeningen op deze pagina's een Latijnse w in plaats van de omega.)": faithful.
- Pronouns: "haar" for de storingstheorie, de storing and de vergelijking, "ze" for de hoofdfunctie and de reeks, "zijn drie stukken" for de hamiltoniaan, "ze wordt negatief" for de kromme: all right.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "Gebruik de oplossing van Hamilton en Jacobi voor H₀", remark: "verlopen langzaam, en alleen $\Delta H$ laat ze verlopen"; "Het voorbeeld nog eens", last paragraph: "Merk op dat het verlopen van $\beta$ ertoe doet"; worked example, Step "Getallen": "De 'beginpositie' $\beta$ is verlopen tot $-2.0$ m" | minor | The binding term for the drift of the constants is "langzaam verschuiven", never "verlopen" (TERMEN, Account A 2026-12-05; also the Dutch Kepler lesson). | "... zouden zijn, verschuiven langzaam, en alleen $\Delta H$ laat ze verschuiven"; "Merk op dat het verschuiven van $\beta$ ertoe doet"; "De 'beginpositie' $\beta$ is verschoven naar $-2.0$ m" |
| 2 | Same remark: "en van de "variatie van de constanten" (variation of constants) uit de hemelmechanica" | minor | The Dutch name of the method is "variatie van constanten" (TERMEN). | "en van de "variatie van constanten" (variation of constants) uit de hemelmechanica (celestial mechanics)" |
| 3 | "Gebruik de oplossing ...", second paragraph: "De kernobservatie is dat een kanonieke transformatie ..." | minor | Calque of "key observation". | "Het belangrijkste inzicht is dat een kanonieke transformatie ..." |
| 4 | "Een eerste voorbeeld ...", last paragraph: "de grootste zwakte van een rechttoe-rechtaan ontwikkeling" | minor | Colloquial register. | "de grootste zwakte van een directe ontwikkeling" |
| 5 | Introduction, first sentence: "maar het probleem dicht bij een probleem ligt dat dat wel is" | minor | "dat dat wel is" makes the reader look back for "exact op te lossen"; clumsy. | "maar het probleem dicht bij een probleem ligt dat wel exact op te lossen is" |
| 6 | Worked example title: "Een vrij deeltje dat een constante kracht krijgt" | minor | "een kracht krijgen" is odd for "pushed by a constant force". | "Een vrij deeltje waarop een constante kracht gaat werken" |

Note for the orchestrator (English page): no maths as plain text in Formula labels, Step or WorkedExample titles, or the caption. Outside that list: the heading "Using the Hamilton-Jacobi solution of H₀" has the symbol as a Unicode subscript, not `$H_0$` (the Dutch heading follows it).

Overall: an accurate, fluent translation; every statement, quiz choice and explanation says what the English says, and the physics wording is right. The one binding-term problem is "verlopen" for the drift of the constants (finding 1, four places); the rest is wording.

## Resolution (2026-12-05, by the translator)

| # | Action |
|---|---|
| 1 | Applied (binding rule): "verschuiven langzaam, en alleen $\Delta H$ laat ze verschuiven"; "het verschuiven van $\beta$"; "$\beta$ is verschoven naar $-2.0$ m". No "verlopen" left. |
| 2 | Applied: "variatie van constanten" (variation of constants). |
| 3 | Applied: "Het belangrijkste inzicht is dat …". |
| 4 | Applied: "een directe ontwikkeling". |
| 5 | Applied: "dicht bij een probleem ligt dat wel exact op te lossen is". |
| 6 | Applied: WorkedExample title "Een vrij deeltje waarop een constante kracht gaat werken". |

parity.py: OK. spotcheck.py: no hits. Control characters: none. status: draft.
