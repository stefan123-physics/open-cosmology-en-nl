Reviewer: Opus. Pair: content/year-1/8.02/driven-rlc-circuits.mdx / content-nl/year-1/8.02/driven-rlc-circuits.mdx.

What I checked: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section, the five Formula labels, the Plot caption, the worked example with its four steps, and the summary, side by side with the English. Every sentence has its counterpart and quiz choices keep their order and truth. The physics wording is right: "de stroom loopt een kwart trillingstijd voor (leads) op de spanning", "een condensator houdt lage frequenties tegen, een spoel hoge", "de condensator raakt vol en houdt de stroom laag", "de spoel verzet zich tegen de snelle veranderingen", "gemiddeld neemt alleen de weerstand energie op", "liggen $\Delta\omega = R/L$ uit elkaar", "de kring gedraagt zich als een condensator, de stroom loopt voor". Terms follow the extract and today's 8.02 pages: "de aandrijffrequentie (driving frequency)", "de eigenfrequentie", "de capacitieve/inductieve reactantie", "de fasor", "de impedantie", "de arbeidsfactor (power factor)", "de kwaliteitsfactor", "Effectieve waarden (rms)" and "de effectieve spanning" (decision 23), "de topspanning (peak voltage)", "de trillingstijd" for a cycle (STIJL §5a), "de lading ... als plaats", "Experiment 11" with a capital; "de spoel ... haar stroom" is not needed here, and "de kring ... hem" is right. Numbers in prose are Dutch; maths, attributes and inline maths untouched; no em dashes.

spotcheck.py: no hits.

Translator's doubts:
- "Het vermogen is het grootst bij resonantie" for the ambiguous "It": accepted. Both the average power and the power factor are largest at resonance, so nothing becomes false, and the next sentence ("tot de helft van zijn maximum") is about the power, so this reading makes the paragraph flow.
- The bracket "(quality factor)" in the Plot caption: accepted. Counting from the top, the caption is the first use; the bold "**kwaliteitsfactor**" in the next section correctly has no second bracket.
- Leading verbs in the quiz choices ("is $Z = 0$", "is de stroom nul", "is de stroom in fase ..."): accepted. The Dutch stem ("Bij resonantie in een RLC-kring in serie…") needs the verb first, it is done for all four choices of each question, and no choice changes meaning or truth.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Gedwongen trillingen, "... de wisselspanningsbron als aandrijvende kracht"; Wisselspanningsbronnen en losse componenten, "Een **wisselspanningsbron** (AC source) geeft ..." | minor | The English bracket sits at the second use; the first use in the body is in the analogy sentence of the first section. | "... de wisselspanningsbron (AC source) als aandrijvende kracht" and drop the bracket in the next section (the bold may stay). |
| 2 | Wisselspanningsbronnen en losse componenten, "**Weerstand (resistor).** ... in fase (in phase) met de spanning" | minor | "de spanning" (voltage), a subject term, never gets its English term; the other 8.02 pages (dc-circuits, rc-circuits, conductors-and-capacitors) give "spanning (voltage)". The opening has only "wisselspanning (alternating voltage)". | "... in fase (in phase) met de spanning (voltage), $\varphi = 0$ ..." |
| 3 | Fasoren, "samen bij een weerstand, de stroom een kwartslag voor ..." | minor | "samen" for "together" is vague in Dutch (it reads as "jointly"); what is meant is that the two arrows point the same way. | "in dezelfde richting bij een weerstand, de stroom een kwartslag voor bij een condensator, ..." (or "gelijk op bij een weerstand") |
| 4 | Resonantie, "... het felst brandt als de frequentie langs $\omega_0$ loopt" | minor | "langs" (along, past) does not render "sweeps through"; it reads as the frequency running beside $\omega_0$. | "... het felst brandt als de frequentie door $\omega_0$ heen loopt" (or "als je de frequentie over $\omega_0$ heen laat lopen") |

Overall: an accurate, natural translation with no meaning, physics or number errors. The findings are one English bracket at the second use instead of the first, a missing bracket for "spanning", and two small wording points in the phasor and resonance paragraphs.

## Resolution (2026-12-02, by the translator)

All 4 findings applied:
1. Bracket moved to the first use: "de wisselspanningsbron (AC source) als aandrijvende kracht"; the later "**wisselspanningsbron** geeft ..." keeps the bold without bracket.
2. "in fase (in phase) met de spanning (voltage), $\varphi = 0$".
3. "de hoek ertussen: in dezelfde richting bij een weerstand, de stroom een kwartslag voor bij een condensator, ...".
4. "het felst brandt als de frequentie door $\omega_0$ heen loopt".

parity.py: OK. spotcheck.py: no hits. Status stays draft.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
