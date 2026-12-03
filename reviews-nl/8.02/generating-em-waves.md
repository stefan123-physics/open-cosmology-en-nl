Reviewer: Opus. Pair: content/year-1/8.02/generating-em-waves.mdx / content-nl/year-1/8.02/generating-em-waves.mdx.

What I checked: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section, the two Formula labels, the worked example with its two steps and the summary, side by side with the English. Every sentence has its counterpart; quiz choices keep their order and truth. The physics wording is right: "de veldlijnen zitten vast aan de ladingen", "het nieuws dat de laag beweegt, verspreidt zich alleen met de lichtsnelheid naar buiten", "een knik die over $v/c$ gekanteld is", "Het wijst op de laag omhoog als de laag omlaag beweegt", "aan de twee kanten tegengesteld gericht, met $E_1 = cB_1$", "elk de helft van de verrichte arbeid per oppervlakte-eenheid", "het sterkst loodrecht op de antenne, nul langs de antenne", "naar de lengte van de twee staven samen", "laat de component loodrecht op de draden door". Terms follow the extract and earlier 8.02 pages: "de (geladen) laag (sheet)", "de stroomlaag (current sheet)", "de stationaire stromen (steady currents)", "de veldlijnen (field lines)", "de kwartgolfantenne", "de Poyntingvector", "de wisselspanning (alternating voltage)", "de condensator", "de spoel", "de weerstand", "de sessie, de dia's", "iemand of iets van buitenaf" (external agent, quiz). New terms are good and natural for a first-year student: "de vonkenbrug (spark gap)", "de vonkzender (spark-gap transmitter)", "geconcentreerd (lumped)" (the usual word for lumped elements), "doorslaan (breaks down)", "loodrecht op de antenne (broadside)", "de ontvangstantenne", "de dipoolstraling", "de oppervlaktelading (surface charge)" (the English also says "surface charge" here, not "density"), "de knik (kink)", "de halvegolfantenne", "zendmasten / radiomasten / AM-masten". Numbers in prose are Dutch ("0,75 m", "3,1 cm", "7,5 m"); maths, attributes and inline maths untouched; "tv-antennes", "AM-zender", "FM-antenne" spelled correctly; no em dashes, no abbreviations; "antenne ... ze" and "microgolf ... haar" fine.

spotcheck.py: no hits.

Translator's doubts:
- "de laag" with hij/hem/zijn: accepted. "laag" is not on the site's list of de-words treated as feminine, and "hij" is normal Netherlands usage for it; the page is consistent.
- "standing waves" and "Maxwell's equations" only as link text in the bracketed "zie ..." aside, without English: accepted. They are cross-references, not terms this page introduces, and a bracket there would nest brackets.
- "iemand of iets die de laag trekt": see finding 3.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Quiz 3, explanation, "... iemand of iets van buitenaf moet arbeid verrichten, en die arbeid voert de golf af"; flashcard 2, back, "de arbeid die tegen $E_1$ in wordt verricht, voert de golf af" | minor | Object-first word order makes both read most naturally as "the work carries off the wave", the reverse of the meaning. Put the wave first. | "... moet arbeid verrichten, en de golf voert die arbeid af."; "... de golf voert de arbeid af die tegen $E_1$ in wordt verricht." |
| 2 | Een geladen laag schudden, "Dus iemand of iets die de laag trekt, moet duwen met een kracht per oppervlakte-eenheid ..." | minor | "kracht" (force) is a subject term with no English bracket at its first body use. | "... moet duwen met een kracht (force) per oppervlakte-eenheid ..." |
| 3 | Same sentence, "iemand of iets die de laag trekt"; "en verricht arbeid (work) in het tempo $\sigma^2 v^2/2\varepsilon_0 c$" | minor | "iets die" is awkward (iets takes "dat"); "wie of wat" avoids the clash. "in het tempo" is a calque of "at the rate". | "Wie of wat de laag trekt, moet dus duwen met ..., en verricht per seconde een arbeid (work) $\sigma^2 v^2/2\varepsilon_0 c$ per oppervlakte-eenheid" |
| 4 | Een geladen laag schudden, "... dus hun voeten bewegen met de laag mee omlaag" | minor | "voeten" is a literal rendering of "feet"; Dutch says "voetpunten". | "... dus hun voetpunten bewegen met de laag mee omlaag" |
| 5 | Summary (frontmatter), "... wat Experiment 12 laat zien met microgolven, waarvan het de golflengte meet uit een staande golf." | minor | "waarvan het de golflengte meet" is clumsy (who is "het"?). | "... wat Experiment 12 laat zien met microgolven; het experiment meet hun golflengte uit een staande golf." |
| 6 | Summary (frontmatter), "de arbeid die daartegen wordt verricht, verdwijnt helemaal als straling"; Samenvatting, bullet 2, same phrase | minor | "verdwijnt" suggests energy is lost; the English "leaves as radiation" means it is carried away. | "... gaat helemaal weg als straling" or "... wordt helemaal uitgestraald" |

Overall: an accurate translation with no physics or number errors; the new terms are well chosen. The most important finding is the ambiguous word order in quiz 3 and flashcard 2, which can be read the wrong way round; the rest are small calques, one missing bracket and two clumsy phrasings.

## Resolution (2026-12-03, by the translator)

All 6 findings applied:
1. Quiz 3: "moet arbeid verrichten, en de golf voert die arbeid af." Flashcard 2: "de golf voert de arbeid af die tegen $E_1$ in wordt verricht."
2. and 3. "Wie of wat de laag trekt, moet dus duwen met een kracht (force) per oppervlakte-eenheid ..., en verricht per seconde een arbeid (work) ... per oppervlakte-eenheid". Following the orchestrator's note, I used "per seconde" instead of "in het tempo".
4. "hun voetpunten bewegen met de laag mee omlaag".
5. Summary: "wat Experiment 12 laat zien met microgolven; het experiment meet hun golflengte uit een staande golf."
6. "gaat helemaal weg als straling", in the frontmatter summary and in bullet 2 of the Samenvatting.

The orchestrator's own changes to the flashcards are kept as they are. parity.py: OK. spotcheck.py: no hits. Status stays draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.
