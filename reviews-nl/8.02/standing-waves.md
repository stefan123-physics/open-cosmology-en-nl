Reviewer: Opus. Pair: content/year-1/8.02/standing-waves.mdx / content-nl/year-1/8.02/standing-waves.mdx.

What I checked: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section, the seven Formula labels, the Plot labels, the worked example with its two steps, the cosmology Callout and the summary, side by side with the English. Every sentence has its counterpart; quiz choices keep their order and truth. The physics wording is right: "een vast patroon waarvan de punten ter plaatse trillen", "met knopen op een halve golflengte van elkaar", "de knopen van het ene veld zijn de buiken van het andere, een kwart golflengte verderop", "het $\vec E$ van de golf die naar links loopt, is omgekeerd, zodat $\vec E \times \vec B$ langs $-x$ wijst", "in de tijd lopen ze een kwart trillingstijd uit de pas", "verwissel de volgorde van de gemengde afgeleiden", "het klassieke aandeel zou de onzin van een oneindige energie geven". Terms follow the extract and earlier 8.02 pages: "de knoop (node)", "de buik (antinode)", "de lopende golf (travelling wave)", "de trillingstijd (period)" (STIJL §5a), "de golfvergelijking (wave equation)", "de inductiewet van Faraday (Faraday's law)", "de wet van Ampère-Maxwell", "de lijnintegraal", "het linkerlid / het rechterlid" (extract row), "de sessie, de dia's", "de kosmische achtergrondstraling", "golflengten". New terms are good: "de magnetron (microwave oven)", "het draaiplateau" (the usual word for a microwave turntable), "de knoopvlakken / buikvlakken", "de groepsopgave", "de wet van de zwartelichaamsstraling (black-body law)", "de thermische straling". Numbers in prose are Dutch ("2,45 GHz"); maths, attributes and inline maths untouched; no em dashes, no abbreviations; "golf ... ze/haar" as the site treats golf.

spotcheck.py: no hits.

Translator's doubts:
- "lopende golf (travelling wave)" bracketed at its first prose use, the heading "Lopende golven, opnieuw" coming first: accepted (headings carry no brackets on this site).
- "het linkerlid / het rechterlid" without English: accepted. They are in the extract (planes-and-linear-systems), and "left side / right side" is ordinary maths vocabulary, not a subject term that needs the English.
- The English ", (" sentence about the standing EM wave smoothed to a bracket then "; dat geeft": accepted. The meaning is kept and the Dutch reads better than the English punctuation.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Van de vergelijkingen van Maxwell ..., "**De inductiewet van Faraday** ... en de flux erdoor verandert in het tempo $\ell\,dx\,\partial B_z/\partial t$" | minor | "in het tempo" is a calque of "at a rate"; the extract uses "de veranderingssnelheid" for a rate of change. | "... en de flux erdoor verandert met een snelheid $\ell\,dx\,\partial B_z/\partial t$, dus ..." |
| 2 | Staande golven, "Een golf die weerkaatst op een ideale geleider ... waar het veld moet verdwijnen" | minor | "verdwijnen" is a calque of "vanish"; Dutch physics says the field must be zero there. | "... aan het oppervlak van de geleider, waar het veld nul moet zijn; ..." |
| 3 | Lopende golven, opnieuw, "... en snelheid $v = \omega/k = \lambda f$"; Staande golven, "... is het veld altijd nul" | minor | Two basic subject terms never get their English term on this page: "de snelheid" (speed) and "het veld" (field), each at its first body use. | "... en snelheid (speed) $v = \omega/k = \lambda f$"; "... is het veld (field) altijd nul" |

Overall: an accurate, natural translation with no meaning, physics or number errors. The findings are two small calques ("in het tempo", "verdwijnen") and two missing English brackets for basic terms.

## Resolution (2026-12-03, by the translator)

All 3 findings applied:
1. "de flux erdoor verandert per seconde met $\ell\,dx\,\partial B_z/\partial t$". Following the orchestrator's note, I used neither "in het tempo" nor a bare "snelheid", which could read as speed.
2. "aan het oppervlak van de geleider, waar het veld nul moet zijn".
3. "en snelheid (speed) $v = \omega/k = \lambda f$"; "is het veld (field) altijd nul".

The orchestrator's own change to the Plot caption is kept as it is. parity.py: OK. spotcheck.py: no hits. Status stays draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.
