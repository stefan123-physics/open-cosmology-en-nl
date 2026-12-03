Reviewer: Opus. Pair: content/year-2/8.033/four-vectors-doppler-aberration.mdx / content-nl/year-2/8.033/four-vectors-doppler-aberration.mdx.

Checked against docs/nl/STIJL.md, the 8.033 term extract, the "Additions (Account A, 2026-12-03, …)" section of docs/nl/TERMEN.md, the reviewed Dutch 8.033 pages and the Dutch 8.286 pages. `spotcheck.py` reported no hits.

Points the orchestrator asked about:
- "met een frequentie die met ongeveer 0,58 vermenigvuldigd is" (Step b) for "redshifted by a factor of about 0.58": correct, and it settles the ambiguity of the English the right way (the frequency is multiplied by 0.58, as $k' \approx 0.577k$ says). It is a little heavy; "ziet het licht roodverschoven: de frequentie wordt ongeveer 0,58 keer zo groot" reads more easily, but this is optional. No finding.
- "de gekwadrateerde lengte": a calque, as the Lecture 5 review said (that page now has "het kwadraat van de 4-lengte"). Findings 1 and 2.
- The slide 5 aside turned into a clause: the meaning is kept and it avoids a bracket inside a bracket, but "wat" points back to a noun (de matrixvermenigvuldiging) and the subject "De resultaten" waits a long time for its verb. Finding 3.
- "Australiërs en inwoners van Boston": good. Dutch has no usual word for "Bostonians", and the pairing stays clear.
- "de hand-out over raytracing (ray tracing)": "hand-out" is the Dutch spelling and "raytracing" is the usual Dutch loan word; the meaning (the course's ray-tracing handout) is kept. The bracket is not needed (the words are the same) but does no harm.
- "de eenwording van ruimte en tijd": correct Dutch and clear; it sits fine next to the bold lead "Ruimte en tijd verenigd". No finding.
- "de scheidingen (separations)": as TERMEN.md (separation of events, "de scheiding", spacetime-interval) and the Lecture 5 page. Correct.
- "stellaire aberratie" (leadsTo): understandable, but the reviewed speed-of-light-michelson-morley page writes "de aberratie van sterlicht (stellar aberration)". Finding 4.

Also checked: *boost* gets its short Dutch explanation at its first body use (decision 21), as on time-dilation-length-contraction; "4-vector" keeps its digit; "lichtachtig" for null (decision 14); "de golf … haar fase", "de vector … hij", "het licht … zijn frequentie", "S′, dat …" are the right genders; the bracket "(phase)" comes in the Summary because the first body use of "fase" is inside a bracketed aside, which follows the house rule. Quiz choices keep their order and stay right or wrong as in English.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Terugblik, Formula label "Invariante gekwadrateerde lengte (squared length)", and the sentence after it "is in elk stelsel dezelfde" | minor | "gekwadrateerde lengte" is a calque (the Lecture 5 review made the same point); Dutch names the square of a quantity. | Label "Invariant kwadraat van de lengte (squared length)", then "is in elk stelsel hetzelfde" |
| 2 | Snelheid als 4-vector, "Elke snelheids-4-vector heeft dezelfde gekwadrateerde lengte, $-c^2$" | minor | Same calque. | "Elke snelheids-4-vector heeft hetzelfde kwadraat van de lengte, $-c^2$: hij is tijdachtig (dia 21)." |
| 3 | Terugblik, "De resultaten voor de optelling van snelheden uit het vorige college, via matrixvermenigvuldiging (matrix multiplication), wat volgens dia 5 …" | minor | Long sentence with the verb at the very end; "wat" refers back to a noun (de matrixvermenigvuldiging), where Dutch wants "die" or a new clause. | "De resultaten voor de [optelling van snelheden](…) uit het vorige college, via matrixvermenigvuldiging (matrix multiplication) en via differentialen (differentials), worden herhaald (dia's 4–7); volgens dia 5 gaat de matrixvermenigvuldiging eenvoudiger met $2 \times 2$-matrices." |
| 4 | Frontmatter leadsTo, "Stellaire aberratie, Minkowskidiagrammen en de tweelingparadox." | minor | Not consistent with the reviewed 8.033 page speed-of-light-michelson-morley ("de aberratie van sterlicht"). | "De aberratie van sterlicht, Minkowskidiagrammen en de tweelingparadox." |
| 5 | Snelheid als 4-vector, "geeft het delen van de 4-vector $d\vec X$ erdoor opnieuw een 4-vector" | minor | "het delen van … erdoor" as subject is stiff; the page uses the "je" form elsewhere. | "Omdat $d\tau$, de eigentijd langs een wereldlijn (world line), invariant is (dia 20), krijg je opnieuw een 4-vector als je de 4-vector $d\vec X$ erdoor deelt (dia 21):" |
| 6 | Terugblik, "Scheidingen (separations) zijn … naar het teken van $\Delta s^2$" | minor | "naar het teken" for "according to the sign" is stiff here. | "… of **tijdachtig** (timelike), afhankelijk van het teken van $\Delta s^2$, …" |
| 7 | Callout, "In de kosmologie wordt de roodverschuiving (redshift) begrepen als het uitrekken van de ruimte" | minor | "begrepen als" is a calque of "understood as"; Dutch says "opgevat als". | "In de kosmologie wordt de roodverschuiving (redshift) opgevat als het uitrekken van de ruimte tijdens de reis van het licht;" |

Overall: a faithful translation with no errors of meaning, physics or numbers; the derivations, the aberration and Doppler results and the worked example say exactly what the English says, and the terms match TERMEN.md and the earlier Dutch 8.033 pages. The findings are small: two "gekwadrateerde lengte" calques, one inconsistent term in leadsTo, and a few stiff sentences.

Note on the English page: no maths written as plain text in titles, labels or captions.

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: label "Invariant kwadraat van de lengte (squared length)", then "is in elk stelsel hetzelfde". |
| 2 | Applied: "Elke snelheids-4-vector heeft hetzelfde kwadraat van de lengte, $-c^2$: hij is tijdachtig (dia 21)." |
| 3 | Applied: "… via matrixvermenigvuldiging (matrix multiplication) en via differentialen (differentials), worden herhaald (dia's 4–7); volgens dia 5 gaat de matrixvermenigvuldiging eenvoudiger met $2 \times 2$-matrices." |
| 4 | Applied: leadsTo "De aberratie van sterlicht, Minkowskidiagrammen en de tweelingparadox." |
| 5 | Applied: "… invariant is (dia 20), krijg je opnieuw een 4-vector als je de 4-vector $d\vec X$ erdoor deelt (dia 21):" |
| 6 | Applied: "afhankelijk van het teken van $\Delta s^2$". |
| 7 | Applied: "opgevat als het uitrekken van de ruimte". |
| Optional (Step b) | Applied at the orchestrator's request: "ziet het licht roodverschoven: de frequentie wordt ongeveer 0,58 keer zo groot." |

parity.py: OK. spotcheck.py: no hits. status: draft.
