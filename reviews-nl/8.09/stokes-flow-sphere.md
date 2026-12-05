Reviewer: Opus. Pair: content/year-4/8.09/stokes-flow-sphere.mdx / content-nl/year-4/8.09/stokes-flow-sphere.mdx.

What I checked: title, summary, quiz (choices in English order, still right or wrong in the same way), flashcards, leadsTo, every paragraph of the body, Formula labels, the plot's labels and caption, the worked example, the stages of the flow as $R$ grows, and the two bracketed notes on slips in the notes ("$f(1) = 1$", lift "tangential"), side by side with the English. The physics wording is right throughout: "een factor $1/R$ groter", "de factor tussen haakjes", "zonder rechterlid", "de snelheid keert maar als $1/r$ terug naar $\vec u$", "een derde komt van de druk, twee derde van de wrijving", "een kracht dwars op de stroming", "loodrecht op de aankomende stroming", "de turbulente grenslaag ... brengt een plotselinge daling van de weerstandskracht". Numbers in prose use the decimal comma ("1,2 cm/s", "0,1%", "1,2 kg/m³"); maths keeps the point. `\text{at}` → `\text{bij}` (orchestrator decision); `\rho_{\text{air}}` is a subscript label and rightly unchanged. No em dashes, no control characters. parity.py: OK.

Terms: het getal van Reynolds (as in TERMEN), de Stokesstroming, de vergelijking van Stokes, de weerstandskracht van Stokes, de formule / wet van Stokes, de vorticiteit, de wervel (eddy), vortex / vortices (no bracket, as in TERMEN), het zog, de grenslaag, laminair, de stroomlijn, de eindsnelheid, de lift, de no-slipvoorwaarde, "Rotatie van de vorticiteit" for curl (6.1/6.2 addition), het fluïdum / de ideale vloeistof (orchestrator decision): all as in TERMEN. Brackets checked from the top (summary included): none directly before another bracket, none inside an aside or link text; two late brackets (findings 1 and 2). Pronouns: de vergelijking ... haar, de druk ... die, de dichtheid ... ze, de snelheid ... ze, de oplossing ... ze, de stroming ... haar, de energie ... haar, turbulentie ... ze: right, except finding 3.

spotcheck.py:
- line 3 "after 'de limiet' ... (pagina 135). de figuren van de aantekeningen": a new sentence, not a pronoun. No finding.
- line 3 "after 'de grafiek' ... zijn van onszelf": "zijn" is the plural verb. No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "Wervels, zog en turbulentie", first bullet: "Dit is de **Stokesstroming** (Stokes flow)" | minor | "Stokesstroming" is used earlier in the prose (plot caption: "voor de Stokesstroming") and in a Formula label, so the bracket is not at the first use. | Caption: "berekend uit (6.151) voor de Stokesstroming (Stokes flow), ..." and drop the bracket in the bullet. |
| 2 | "De snelheid": "zijn de randvoorwaarden (boundary conditions) (pagina 137)" | minor | Two problems: "randvoorwaarden" already occurs earlier in the same sentence ("met coëfficiënten die door randvoorwaarden worden bepaald"), and the bracket stands directly before another bracket "(pagina 137)". | "... met coëfficiënten die door randvoorwaarden (boundary conditions) worden bepaald (pagina's 136–137). Als je terugkijkt naar (6.142), zijn de randvoorwaarden (pagina 137)" |
| 3 | "Wervels, zog en turbulentie", turbulence paragraph: "een kraan die wit wordt als je haar verder opendraait" | minor | "de kraan" is masculine in standard Dutch: "hem". | "een kraan die wit wordt als je hem verder opendraait" |
| 4 | Quiz 4, explanation: "binnen het bereik van een golfslag" | minor | "golfslag" usually means the beating of waves (surf); "a golf drive" is the tee shot. | "binnen het bereik van een afslag bij golf" |
| 5 | Opening paragraph: "lost hetzelfde probleem op voor een viskeus fluïdum (viscous fluid) en lost die puzzel op" | minor | "lost ... op" twice in one sentence reads clumsily. | "... voor een viskeus fluïdum (viscous fluid), en verklaart zo die puzzel" |
| 6 | "De weerstandskracht van Stokes": "schrijf je de integrand direct als de kracht per oppervlakte (6.117)" | minor | Elsewhere on the page (and in the sister pages) "per oppervlakte-eenheid"; "per oppervlakte" alone is loose. | "als de kracht per oppervlakte-eenheid (6.117)" |

Overall: a faithful and accurate translation; every sentence, number and quiz choice matches the English, the bracketed slip notes keep their meaning exactly, and the terms follow TERMEN. Only bracket placement, one pronoun and small wording points remain.

Note on the English page: no maths as plain text in Formula labels, captions or Step/WorkedExample titles. (Flashcard fronts "Stokes' solution for flow past a sphere of radius a" and "Flow past a sphere as R grows" carry plain-text symbols; flashcards are outside the list, mentioned only for completeness.)

## Resolution (2026-12-05, by the translator)

1. Applied: bracket moved to the plot caption ("voor de Stokesstroming (Stokes flow)"), dropped in the first bullet.
2. Applied: "(boundary conditions)" moved to the first use ("door randvoorwaarden (boundary conditions) worden bepaald"), dropped before "(pagina 137)".
3. Applied: "als je hem verder opendraait".
4. Applied: "binnen het bereik van een afslag bij golf".
5. Applied: "voor een viskeus fluïdum (viscous fluid), en verklaart zo die puzzel".
6. Applied: "als de kracht per oppervlakte-eenheid (6.117)".

parity.py: OK. No control characters, no em dashes. translatedFrom unchanged ("f5c5194dba74", equal to nl:hash). status: draft.
