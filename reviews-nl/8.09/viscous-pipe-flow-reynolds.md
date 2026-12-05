Reviewer: Opus. Pair: content/year-4/8.09/viscous-pipe-flow-reynolds.mdx / content-nl/year-4/8.09/viscous-pipe-flow-reynolds.mdx.

What I checked: title, summary, quiz (choices in English order, still right or wrong in the same way), flashcards, leadsTo, every paragraph of the body, Formula labels, the plot's curve labels and caption, both worked examples and the two bracketed notes on slips in the notes (the incomplete remark about the logarithm, $R = (u/a)\nu$), side by side with the English. The physics wording is right throughout: the sign of $k$ and the direction of flow, "de druk daalt langs $+x$", the no-slip conditions, "neemt af met een factor $2^4 = 16$", "zestien keer zo groot", the order-$1/R$ remark marked as ours, velocities twice and pressures four times as large. Numbers in prose use the decimal comma ("1,2 g/s", "12,5", "12 500"); maths keeps the point. `\text{at}` → `\text{bij}` and `\text{discharge rate}` → `\text{debiet}` (orchestrator decision). No em dashes, no control characters. parity.py: OK.

Terms: het getal van Reynolds (as in TERMEN, also in the title, headings, quiz and flashcards), de Poiseuillestroming, het debiet, de no-slipvoorwaarde, advectief, de viskeuze spanning, laminair, het getal van Mach, de laplaciaan, de dimensieanalyse, gelijkvormig, de stationaire stroming, het fluïdum / de ideale vloeistof (orchestrator decision), de weerstandskracht (drag), de windtunnel: all as in TERMEN. Brackets checked from the top (summary included): none directly before another bracket, none inside an aside or the link text; one late bracket (finding 1). Pronouns: de leiding ... ze, de buis ... haar, de snelheid ... ze, de viscositeit ... ze, $r_0$ ... hem: right, except finding 2.

spotcheck.py:
- line 68 "after 'de snelheid' ... moet op de as eindig zijn, dus (een bu...": no pronoun follows that refers to "de snelheid"; the clause is fine. No finding.
- line 105 "after 'de snelheid' ... die van de druk": "die" refers to "de eenheden" ("de eenheden van de snelheid en ... die van de druk"). No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Body, opening: "Bij een stationaire stroming (steady flow) zonder uitwendige kracht" | minor | The first use of "stationair(e) ... stroming" is in the summary ("Een stationaire viskeuze stroming (viscous flow)"), so the bracket for "steady flow" comes late. | Summary: "Een stationaire (steady) viskeuze stroming (viscous flow) ..." or rephrase so "stationaire stroming (steady flow)" appears in the summary; then drop the body bracket. |
| 2 | "Stroming in een ronde buis", bracketed note: "lijkt ze de voorwaarde te geven om de logaritme te houden in plaats van om haar weg te laten" | minor | "de logaritme" is masculine: "hem", not "haar". | "... in plaats van om hem weg te laten" |
| 3 | "Stroming tussen evenwijdige platen": "Met $k < 0$ is de snelheid positief, de buis af" | minor | "de buis af" (down the pipe) reads oddly in Dutch; it suggests leaving the pipe. | "Met $k < 0$ is de snelheid positief, in de stroomrichting door de buis" or "..., stroomafwaarts" |
| 4 | "Stroming in een ronde buis": "Het gaat met de vierde macht van de straal" | minor | Calque of "it goes as"; the summary bullet already uses "groeit als". | "Het debiet groeit met de vierde macht van de straal, en daarom ..." |
| 5 | "Stroming in een ronde buis": "telt de stroming op door ringen met straal $r$ en breedte $dr$" | minor | Word order makes "op door ringen" read as one phrase. | "telt de stroming door ringen met straal $r$ en breedte $dr$ bij elkaar op" |

Overall: a faithful, accurate translation; every sentence, number and quiz choice matches the English and the physics wording is correct. The findings are one late bracket, one pronoun and three small style points.

Note on the English page: no maths as plain text in Formula labels, captions or Step/WorkedExample titles. (Flashcard fronts "top plate moving at u" and "round pipe of radius L" carry plain-text symbols; flashcards are outside the list, mentioned only for completeness.)

## Resolution (2026-12-05, by the translator)

1. Applied: summary now "Een stationaire (steady) viskeuze stroming (viscous flow)"; the body bracket "(steady flow)" is dropped.
2. Applied: "in plaats van om hem weg te laten".
3. Applied: "is de snelheid positief, stroomafwaarts (...)".
4. Applied: "Het debiet groeit met de vierde macht van de straal".
5. Applied: "telt de stroming door ringen met straal $r$ en breedte $dr$ bij elkaar op".

parity.py: OK. No control characters, no em dashes. translatedFrom unchanged ("c78bd55964b7", equal to nl:hash). status: draft.
