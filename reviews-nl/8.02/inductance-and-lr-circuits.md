Reviewer: Opus. Pair: content/year-1/8.02/inductance-and-lr-circuits.mdx / content-nl/year-1/8.02/inductance-and-lr-circuits.mdx.

What I checked: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section, the seven Formula labels, the Plot labels and caption, the worked example with its three steps, and the summary, side by side with the English. Every sentence has its counterpart and says the same; quiz choices keep their order and their truth. The physics wording is right: "een veranderende stroom induceert een tegen-emk in de spoel zelf", "wat alleen van de geometrie afhangt, niet van de stroom", "Bij een constante stroom doet ze niets", "het potentiaalverschil tussen twee punten hangt af van de weg", "in de draad van een ideale spoel is het elektrisch veld in werkelijkheid nul, dus de emk van de spoel is geen potentiaalverschil over de spoel", "De stroom kan niet verspringen", "na lange tijd ... is de spoel gewoon een draad", "de weerstand zet het om in warmte (dissipates)", "Anders dan de warmte van de weerstand komt de energie van de spoel terug als de stroom daalt". Terms follow the extract and the reviewed 8.02 pages: "de zelfinductie", "de wederzijdse inductie", "de tegen-emk (back emf)", "de spoel", "de solenoïde", "de lusregel van Kirchhoff", "de stationaire toestand", "het scheiden van variabelen (separation of variables)" (as rc-circuits), "per lengte-eenheid", "in henry". "de spoel" takes ze/haar throughout (orchestrator decision). Numbers in prose are Dutch ("ongeveer 32 μs"); maths and attributes untouched; no em dashes, no abbreviations.

Translator's doubt, "Tijdconstante (time constant)" in the title of Step (b): "tijdconstante" does not occur in the body before that step (the quiz and the summary are frontmatter), so the step title is the first body use and the bracket is in the right place. Acceptable as it is. The bracket "(LR circuit)" in the Plot caption is likewise the first prose use (earlier only a heading and Formula labels).

"(de eigen samenvatting van deze pagina)" for "(the page's own summary)": the English means that the sentence summarises the slides in this page's own words, and the Dutch says that; not a finding.

spotcheck.py: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opening, "... over stroomkringen (circuits) met spoelen" and "Spoelen in stroomkringen", "Een spoel als schakelelement (inductor) is een onderdeel van een stroomkring met een grote zelfinductie." | minor | The English term "inductor" is bracketed at a later use: the first use meaning inductors is "met spoelen" in the opening. The sentence at the later place is also clumsy ("als schakelelement ... is een onderdeel van een stroomkring"). | Opening: "... over stroomkringen (circuits) met spoelen (inductors), ..."; later: "Een spoel is een onderdeel van een stroomkring met een grote zelfinductie." |
| 2 | Energy in an inductor, "Voor een solenoïde, ... en $\pi R^2\ell$ is zijn volume" | minor | Pronoun: ampere-law (reviewed) gives "de solenoïde" feminine ("haar as", "haar veld"), like "de spoel". | "... en $\pi R^2\ell$ is haar volume" |
| 3 | Energy in an inductor, "Het opbouwen van een stroom $I$ slaat op (paragraaf 11.3 ...)" | minor | "slaat op" without an object before the formula reads as an unfinished sentence. | "Bij het opbouwen van een stroom $I$ wordt deze energie opgeslagen (paragraaf 11.3, pagina 9; dia 32):" |
| 4 | Kirchhoff's rule, "Het advies van de dia's: houd de natuurkunde in gedachten, maar denk er niet te lang over na" | minor | "too hard" is about depth, not time. | "... maar denk er niet te diep over na" |
| 5 | Kirchhoff's rule, "loop je over een spoel in de richting van de stroom" | minor | "over een spoel lopen" reads as walking on top of it; for a loop the Dutch verb is "doorlopen". | "doorloop je een spoel in de richting van de stroom" |
| 6 | Decaying current, "genoeg voor een vonk over de opening" | minor | "de opening" is vague for the gap in a broken circuit. | "genoeg voor een vonk over de onderbreking" |

Overall: a faithful, clear translation with no meaning, physics or number errors. The findings are one bracket at a later use, one pronoun to bring in line with ampere-law, and small wording points.

## Resolution (2026-12-02, by the translator)

All 6 findings applied:
1. The opening now reads "... over stroomkringen (circuits) met spoelen (inductors), ..."; the later sentence is now "Een spoel is een onderdeel van een stroomkring met een grote zelfinductie."
2. "is zijn volume" is now "is haar volume" (orchestrator decision: "de solenoïde" takes ze/haar).
3. Now reads "Bij het opbouwen van een stroom $I$ wordt deze energie opgeslagen (paragraaf 11.3, pagina 9; dia 32):"
4. "niet te lang" is now "niet te diep".
5. "loop je over een spoel" is now "doorloop je een spoel".
6. "vonk over de opening" is now "vonk over de onderbreking".

parity.py: OK. spotcheck.py has one hit, which I left: it says the bracket "spoelen (inductors)" is not at the first use of "spoelen". The earlier use is "twee spoelen (coils)", which translates a different English term (coil). The bracket for "inductors" is at the first use in that sense, as finding 1 asks.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
