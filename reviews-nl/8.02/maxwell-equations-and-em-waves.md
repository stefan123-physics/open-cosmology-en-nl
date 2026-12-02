Reviewer: Opus. Pair: content/year-1/8.02/maxwell-equations-and-em-waves.mdx / content-nl/year-1/8.02/maxwell-equations-and-em-waves.mdx.

What I checked: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section, the eight Formula labels, the worked example with its three steps, the cosmology Callout and the summary, side by side with the English. Every sentence has its counterpart; quiz choices keep their order and truth. The physics wording is right: "een oppervlak dat tussen de platen uitbolt, waar geen lading stroomt", "door het uitgebolde oppervlak is $I_d = I$", "magnetische velden door bewegende ladingen (nooit door magnetische ladingen)", "de velden kunnen elkaar in stand houden", "loodrecht op elkaar en op de bewegingsrichting, die de richting van $\vec E \times \vec B$ is", "de twee velden trillen in fase", "de energie die per seconde door een oppervlakte-eenheid stroomt", "Het tijdgemiddelde ervan is de intensiteit", "een spoel in terwijl haar stroom toeneemt, en eruit terwijl die afneemt". Terms follow the extract: "de verschuivingsstroom (displacement current)", "de wet van Ampère-Maxwell", "de inductiewet van Faraday (Faraday's law)" (as faradays-law), "de Lorentzkracht", "de golfvergelijking", "transversaal", "in fase", "de intensiteit", "de Poyntingvector" (decision 1), "röntgenstraling (X-rays)", "de lichtsnelheid" for c, "de kosmische achtergrondstraling", "het sterrenstelsel" (decision 12), "de trillingstijd (period)" for a wave (STIJL §5a), "de Aarde" with a capital, "de spoel ... haar" (settled). "de golf ... ze beweegt" follows hs-5 ("golf ... haar"), so I do not flag it. Numbers in prose are Dutch ("2,997; ... 2,998"); maths, attributes and inline maths untouched; no em dashes, no abbreviations.

spotcheck.py: no hits.

Translator's doubt, "de wet van Gauss voor magnetisme (Gauss's law for magnetism: geen monopolen, pagina 4)": accepted. It avoids nested brackets and reads as term, then gloss. The page already puts two brackets side by side elsewhere ("(displacement current) (collegeaantekeningen, ...)", "(classical electromagnetism) (dia 10)"), so "(Gauss's law for magnetism) (geen monopolen, pagina 4)" would also be consistent; either is fine, no finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opening, "... de volledige set vergelijkingen van Maxwell (Maxwell's equations)" | minor | "set" is an anglicism here; Dutch physics says "het stelsel" (as 18.02 does for a system of equations) or simply "alle vergelijkingen". | "... het volledige stelsel vergelijkingen van Maxwell (Maxwell's equations), ..." |
| 2 | De verschuivingsstroom, "... waar geen lading stroomt"; Energie en de Poyntingvector, "hij wijst **naar binnen** in het oppervlak van een weerstand, een spoel in ..." | minor | Three subject terms never get their English term on this page: "de lading" (charge, first use in the first section) and "de weerstand" (resistor) and "de spoel" (inductor) (first use in the Poynting paragraph). driven-rlc-circuits gives all three. | "... waar geen lading (charge) stroomt"; "... in het oppervlak van een weerstand (resistor), een spoel (inductor) in terwijl haar stroom toeneemt, ..." |

Overall: an accurate and natural translation with no meaning, physics or number errors. The findings are one anglicism ("set") and three missing English brackets for basic circuit terms.

## Resolution (2026-12-02, by the translator)

All findings applied:
1. "het volledige stelsel vergelijkingen van Maxwell (Maxwell's equations)".
2. "waar geen lading (charge) stroomt"; "in het oppervlak van een weerstand (resistor), een spoel (inductor) in terwijl haar stroom toeneemt".

parity.py: OK. spotcheck.py: no hits. Status stays draft.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
