Reviewer: Opus. Pair: data/glossary/Ferreras.json / data/glossary-nl/Ferreras.json

Date: 2026-12-05. 117 records (114 with a term, 3 meanings only: isothermal-sphere, hydrodynamic, nambu-goldstone-mode), 118 meanings compared field by field (term, forms, say, origin, everyday, short, long). Every English meaning key has its Dutch text, there are no extra keys or fields; "0 meaning(s) still to translate"; `.gloss-check-b.mts Ferreras` gives 0 errors, 0 warnings; no em dash, no TeX. Every term and form was counted in content-nl/ (body text, with the marking boundaries of lib/glossary.ts) and compared with the English count per word on the English pages in the word's scope. Terms were checked against the main list of docs/nl/TERMEN.md and the Account B Ferreras additions. Numbers (10¹⁴ to 10¹⁵, 0,01 tot 10 nanometer, 0,2 dex ≈ 1,6, 0,3 dex ≈ 2, 50 parsec for 10⁷ zonsmassa's and 30 km/s, 40 procent, 1,9 / 1,95 / 2,73 K, "miljard" twice, 10⁻²² eV, 10⁻¹⁰ m/s², 1911, 1933, 1952, 1977, 1984, 1986, 1990, 1995, 2000, 2004, 2017) are right.

## The translator's points

- **periodic boundaries "periodieke randen": acceptable, but it marks nothing (finding 1).** The main list (line for `periodic-boundaries`) says "de periodieke randvoorwaarden", and that is also the only Dutch form on the pages (the Ferreras page: "**periodieke randvoorwaarden** (periodic boundaries)"). That form belongs to the 8.06 word `periodic-boundary-conditions`, whose English meaning is **unscoped**, so on simulating-galaxy-formation the 8.06 meaning (a wave repeating across a box, wave numbers 2πn/L) is shown instead of the Ferreras one. Not wrong, but less apt for a particle simulation. Two clean fixes, both outside this file: (a) the Dutch page writes "**periodieke randen** (periodic boundaries)", which is also a closer translation of the English page; or (b, also English) the Ferreras record becomes a Ferreras-scoped meaning of `periodic-boundary-conditions`. Until then the term may stay as it is.
- **"backsplash-stelsel" without bare "backsplash": right.** The page writes "***backsplash*-stelsels**", so marks (one text node at a time) see only "backsplash" in the italics and the term matches nowhere (EN 1 use, NL 0). A bare form "backsplash" would first mark the "backsplash"-deeltjes earlier in the same paragraph, which are particles, not galaxies: worse. The fix is on the page (italics over the whole word, "***backsplash-stelsels***"), not here.
- **"splashback-straal" with bare "splashback": right.** The term itself never matches for the same italic reason; the bare form catches all 7 uses, each of which is the radius or its definition ("viriaal, *splashback*, R₂₀₀"), so the radius meaning fits.
- **feedback as term, "terugkoppeling" as form: right.** Decision 21 keeps *feedback* in English and overrides the main-list row (line 2034, "de terugkoppeling"), which should be changed (TERMEN row below). "terugkoppeling" occurs only as the gloss "*feedback* (terugkoppeling)" (6× Ferreras, 1× 8.902), in scope, never in another sense; no other Dutch record claims it.
- **satellieten: right.** All uses in 8.902 and Ferreras (16 + 4) are satellite galaxies; the Jupiter-moon sentence of the-dark-matter-problem does not use the word. The meaning is scoped to those two courses, so the 8.033 uses are not marked.
- **verzachting / verzacht / verzachte: right.** Every use in Ferreras is the softening of the force or potential; the one "verzacht" in 8.962 is outside the scope.
- **snelheidsspreiding: right.** One use (galaxy-clusters, "hun snelheidsspreiding kan in de radiale en de tangentiële richting verschillen"), which is the velocity dispersion; TERMEN lists it as alternative.
- **AQUAL gloss: right, and keep it.** "'a-quadratic Lagrangian' (een niet-kwadratische lagrangiaan)" translates the name, it adds no content; the English reader understands the name, the Dutch reader needs the bracket. "Niet-kwadratisch" is the correct reading (Bekenstein and Milgrom's "aquadratic"), and "lagrangiaan" is the TERMEN word. The main-list note "(A QUAdratic Lagrangian)" reads the A as an article: see TERMEN below.
- **"versterkt of verzwakt" (annual modulation): minor (finding 12).** The physics survives, but velocities add and subtract, and "verzwakt die van de Zon door de halo" can be parsed as "weakens it by means of the halo".
- **`say`: right for MACHO ("MA-tsjo": a Dutch reader says "ch" as in "lachen"), Cherenkov ("tsje-REN-kof", same reason) and Lane–Emden ("LEEN EM-den": otherwise "Lane" is read as Dutch "laan"). Tully-Fisher "TUL-lie FI-sjer" is not needed (a Dutch reader says it well), but harmless. Note on Cherenkov: the Russian stress is on the last syllable (Черенко́в, "tsje-ren-KOF"); the English `say` follows English usage, and the Dutch follows the English. Either is defensible; no change asked.
- **Six short meanings with symbols (1/r², 1/r³, 1/r and 1/r⁴, v and v⁴, the Plummer potential): acceptable.** Unicode maths is allowed in glossary text, each is unambiguous, and the English pages use the same expressions. Words would not fit in 25.
- **English scope points (also English).**
  - **spin parameter**: the unscoped meaning is right on every page that uses the words in prose: Ferreras (dark-matter-halos, Problem Set 2) and 8.01 torque-and-cross-product (body, halos again). The 8.962 use ("spin parameter a = 0.9 GM" for a Kerr black hole) is in a quiz question, which is not marked. So nothing is wrong today; to protect later 8.962 pages, scope it to `courses: ["Ferreras", "8.01", "8.902"]` (8.902 has no use yet but is the same subject). Optional.
  - **missing energy**: needs a scope. hs-7 radioactive-decay uses "the missing energy" in body prose (line 118 EN, line 71 NL: "zie 'De ontbrekende energie' hieronder") for beta decay, and the collider meaning ("Energy that seems to vanish in a particle collision") would be shown there. The heading and the 8.06 quiz choice are not marked. Scope: `pages: ["detecting-dark-matter"]` (the only page that uses it in this sense) or `courses: ["Ferreras"]`.

## Findings

| # | id | level | finding | suggested Dutch |
|---|---|---|---|---|
| 1 | periodic-boundaries | minor (term) | Term differs from the main list ("de periodieke randvoorwaarden") because 8.06 holds that form; marks nothing, and the page shows the 8.06 meaning. See above. | keep; page change "**periodieke randen** (periodic boundaries)" on simulating-galaxy-formation, or the English merge |
| 2 | neutralino | minor (ambiguous, near-reversal) | "Een neutraal deeltje dat supersymmetrie voorspelt" first reads as the particle predicting supersymmetry. | "Een neutraal deeltje dat door supersymmetrie wordt voorspeld, een mengsel van …" |
| 3 | substructure | minor | "Lenswerking en de gaten die ze in sterstromen achterlaat": "ze" reads as the lensing leaving the gaps; it is the substructure. | "Lenswerking en de gaten die substructuur in sterstromen achterlaat, kunnen ook substructuur zonder sterren aan het licht brengen." |
| 4 | sterile-neutrino | minor | "als hij massa heeft": "het neutrino" (TERMEN: het steriele neutrino), and "soort" is not masculine either. | "Een voorgestelde soort neutrino die de zwakke kracht niet voelt, alleen de zwaartekracht; het zou donkere materie kunnen zijn als het massa heeft." |
| 5 | axion | minor | "zijn axionen koude donkere materie" drops the English conditional ("would be"). | "… zouden axionen koude donkere materie zijn, ondanks hun heel kleine massa." |
| 6 | backsplash-galaxy | minor | "is gevallen en er … weer uit kwam": tense mix and the separable verb split in a subordinate clause (STIJL §5a). | "… dat door een cluster is gevallen en er aan de andere kant weer uit is gekomen, zodat …" |
| 7 | central-galaxy | minor (forms) | "centraal stelsel" (galaxies-in-halos, and the long text itself: "één centraal stelsel") is not a form. | add form "centraal stelsel" |
| 8 | radius-of-influence, tree-code | minor (pronoun) | "Ze is ruwweg GM …": de invloedsstraal is "hij"; "Barnes en Hut voerden haar … in": de boomcode is "hem". | "Hij is ruwweg …"; "Barnes en Hut voerden hem in 1986 in." |
| 9 | galaxy-stellar-mass-function | minor | "Het is de meest basale toets … Haar vorm": pronoun switches; de functie is "ze". | "Ze is de meest basale toets …" |
| 10 | feedback | minor | "teruggeven: dat warmt op of wordt weggeblazen, en de stervorming vertraagt" loosens the English (the energy heats the gas or blows it out, and so slows star formation). | "… aan het omringende gas teruggeven, dat ze verwarmen of wegblazen, waardoor de stervorming vertraagt." |
| 11 | missing-energy | minor | "niet in impuls in evenwicht zijn" is stiff. | "… zoeken naar botsingen waarbij de impulsen van de zichtbare producten elkaar niet opheffen." |
| 12 | annual-modulation | minor | See above ("verzwakt … door de halo" misparses; velocities add or subtract). | "Jaarlijkse schommeling in het aantal treffers van donkere materie, doordat de baanbeweging van de Aarde die van de Zon door de halo vergroot of verkleint." (25 words) |
| 13 | dex | minor | "Kort voor decimale exponent" is a calque of "short for". | "Afkorting van decimale exponent." |
| 14 | maximal-disc | minor | "zo zwaar als mogelijk" | "zo zwaar mogelijk" |
| 15 | fuzzy-dark-matter | minor | "quantumgolfaard" is not a Dutch word in use. | "waarvan het golfkarakter (een quantumeffect) de structuur uitsmeert …" or "waarvan de quantumgolfnatuur …" |
| 16 | particle-mesh-method | minor | "daar de potentiaal op te lossen" calques "solve for". | "… over een rooster te verdelen en daar de potentiaal te berekenen." |
| 17 | semi-analytic-model | minor | "niet in de ruimte worden opgelost" | "omdat sterrenstelsels ruimtelijk niet worden opgelost." |
| 18 | bondi-accretion, superpartner | minor (optional) | "op een zwart gat of ster" lacks "een"; "met een spin die een half verschilt" reads oddly. | "op een zwart gat of een ster"; "met een spin die ½ verschilt" |

Everything else is faithful and natural: no meaning dropped, added or reversed elsewhere; terms follow TERMEN (main list and Ferreras additions: integraalveldspectrograaf, vergelijking van Lane en Emden, bosonen van Nambu en Goldstone, *assembly bias*, *fuzzy dark matter*, *downsizing*, luminositeit for a collider, abundantiekoppeling, deeltje-roostermethode); forms match the pages (snelheidsdispersie 23×, Einsteinstraal 36×, massa-lichtverhouding 33×, halfmassastraal, MACHO-samenwerkingsverband, zware compacte halo-objecten in 8.902, kosmisch web, 1-/2-haloterm). Only x-ray marks fewer words than in English (72 against 196), because Dutch writes compounds ("röntgentelescoop", "röntgenopname") where English writes "X-ray telescope"; the useful compounds are forms already.

Counts: 0 errors, 18 minor (findings 8 and 18 each cover two words).

## TERMEN rows to add or change

| English | Nederlands | Note | Where |
|---|---|---|---|
| feedback | *feedback* (terugkoppeling) | change request for A: main-list row `feedback` (line 2034, "de terugkoppeling") to follow decision 21 | all Ferreras and 8.902 pages |
| AQUAL | AQUAL | change request for A: note "(A QUAdratic Lagrangian)" to "(aquadratic Lagrangian: een niet-kwadratische lagrangiaan)"; the A is not an article | mond |
| periodic boundaries | de periodieke randen (the glossary word); "de periodieke randvoorwaarden" stays for periodic boundary conditions (8.06) | only if the coordinator takes fix (a) of finding 1; otherwise the main-list row stands | simulating-galaxy-formation |

## Resolution (2026-12-05, by the translator)

Changes outside the Dutch glossary (decided by the coordinator):
- English data/glossary/Ferreras.json: the spin-parameter meaning gets `"courses": ["Ferreras", "8.01", "8.902"]` and the missing-energy meaning `"courses": ["Ferreras"]`, after `long` as in the other scoped meanings. A scope is not part of the key: the tool still gives 658bb5b3 and e0de1c6a, and both Dutch texts stay attached.
- content-nl/year-5/Ferreras/simulating-galaxy-formation.mdx: "**periodieke randvoorwaarden** (periodic boundaries)" became "**periodieke randen** (periodic boundaries)", so the Ferreras word marks it (the English bracket was already there). Parity check: OK.
- content-nl/year-5/Ferreras/dark-matter-halos.mdx: "***backsplash*-stelsels**" became "***backsplash-stelsels***", so the term matches. Parity check: OK.

| # | what changed (or why not) |
|---|---|
| 1 | Term "periodieke randen" kept; the page now uses it (above). |
| 2 | "Een neutraal deeltje dat door supersymmetrie wordt voorspeld, een mengsel …" |
| 3 | "Lenswerking en de gaten die substructuur in sterstromen achterlaat, kunnen ook substructuur zonder sterren aan het licht brengen." |
| 4 | "…, alleen de zwaartekracht; het zou donkere materie kunnen zijn als het massa heeft." |
| 5 | "… zouden axionen koude donkere materie zijn, ondanks hun heel kleine massa." |
| 6 | "… dat door een cluster is gevallen en er aan de andere kant uit is gekomen, zodat …" ("weer" dropped to stay at 25 words; "aan de andere kant uit" keeps the sense). |
| 7 | Form "centraal stelsel" added. |
| 8 | "Hij is ruwweg GM …"; "Barnes en Hut voerden hem in 1986 in." |
| 9 | "Ze is de meest basale toets …" |
| 10 | "… aan het omringende gas teruggeven, dat ze verwarmen of wegblazen, waardoor de stervorming vertraagt." |
| 11 | "… zoeken naar botsingen waarbij de impulsen van de zichtbare producten elkaar niet opheffen." |
| 12 | Changed as suggested (25 words). |
| 13 | "Afkorting van decimale exponent." |
| 14 | "zo zwaar mogelijk" |
| 15 | "waarvan de quantumgolfnatuur de structuur uitsmeert" |
| 16 | "… en daar de potentiaal te berekenen." |
| 17 | "omdat sterrenstelsels ruimtelijk niet worden opgelost." |
| 18 | "op een zwart gat of een ster"; "met een spin die ½ verschilt." |

The TERMEN rows suggested above are left to the coordinator.

Checks rerun: glossary:nl Ferreras "0 meaning(s) still to translate"; .gloss-check-b over all files "0 error(s), 0 warning(s)"; no em dash in either Ferreras glossary file.
