Reviewer: Claude Opus 5.5. Pair: content/year-5/Ferreras/simulating-galaxy-formation.mdx / content-nl/year-5/Ferreras/simulating-galaxy-formation.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eight Formula labels, both worked examples with their problem and step titles, the bracketed note on $u$, and the summary. Meaning, order, maths and attributes match the English; the quiz choices keep their order and stay right or wrong in the same way. Parity: OK. No em dashes. Recomputed: $N^2/(N\log_2 N) = 10^{20}/3.3 \times 10^{11} \approx 3 \times 10^8$; $10^{20}/10^{15}$ s $\approx 1.2$ days, $3.3 \times 10^{11}/10^{15}$ s $\approx 3 \times 10^{-4}$ s; $GM^2/R \approx 4.3 \times 10^{48}$ J, $4.3 \times 10^{55}/5 \times 10^{56} \approx 9\%$; $t_E \approx 1.4 \times 10^{15}$ s $\approx 45$ Myr, $9.2 \times 45 \approx 415$ Myr; $GM/c_\infty^2$ for $10^7\,M_\odot$ and 30 km/s $\approx 1.5 \times 10^{18}$ m $\approx 0.05$ kpc. The prose number 0,05 kpc has the decimal comma.

Relative clauses checked for who does what: "botsingsloze deeltjes …, die elk de potentiaal voelen die door alle andere wordt opgewekt"; "de verzachtingslengte …, die daarom de krachtresolutie … is"; "afkoeling door straling $\Lambda$, die afhangt van …" (singular: the cooling depends on T, Z, ρ); "een actieve galactische kern …, die op grote afstanden als quasar te zien is"; "een **kinetische** modus …, die zware sterrenstelsels passief houdt"; "een **thermische** modus …, die het omringende gas verhit"; "een correctiefactor die op waarnemingen is gekalibreerd". All read the right way round.

Spot-check hits, judged:
- "bracket 'zwarte gaten (seed black holes)' is not at the first use": false positive. The bracket names the whole term "kiemen van zwarte gaten" (seed black holes), not "zwarte gaten", whose own bracket (black holes) is in the summary.
- "bracket 'Stof (dust)' is not at the first use": false positive. The earlier "Stof" is the run-in heading "**Stof en straling.**"; the bracket correctly comes at the first prose use. (The quiz choice "stof" comes after the body.)
- "bracket 'door supernova's (elk ongeveer … erg)'": false positive; the bracket holds a value, not an English term.

Judgement on the translator's term choices:
- de boomcode (tree code), de zoomsimulatie (zoom-in simulation), de samensmeltingsboom (merger tree), de deeltje-deeltjemethode (particle–particle method), deeltje-roostercodes (particle–mesh codes): accepted. They follow the main-list rows (the "?" rows can be confirmed), are built the same way, and the flashcard "Deeltje-deeltje-, boom- en deeltje-roostermethoden" shows they combine cleanly.
- de maaswijdte (van het rooster) for "mesh size": good; the standard Dutch word for the spacing of a mesh.
- de meebewegende doos (comoving box), "periodieke randvoorwaarden (periodic boundaries)": good; "randvoorwaarde" is here a real boundary condition.
- **kiemen** van zwarte gaten (seed black holes), "het plaatsen van kiemen" for seeding: good; fits "de kiemen van structuur" in the main list.
- putdeeltjes (sink particles): accepted. Dutch vector calculus says "bronnen en putten" (TERMEN, fields-gravitational-and-electric), so "put" for sink is consistent; the English bracket makes the coinage clear.
- de accretie in de hete modus (hot-mode accretion): accepted; reads naturally and leaves room for "de koude modus".
- de kinetische modus, de "onderhoudsmodus" (maintenance mode) / de thermische modus, de quasarmodus: good; the English quotation marks are kept on "onderhoudsmodus" as in English.
- passief (quiescent): accepted; "passive" is the usual synonym of "quiescent" for galaxies, and "passief" is common in Dutch astronomy. Used the same way on galaxies-in-halos ("passieve sterrenstelsels").
- Also accepted: de verzachtingslengte, de krachtresolutie, de Plummerbol (decision 1), de multipoolontwikkeling, het Gaussisch stochastisch veld (as on the 8.902 pages), het semianalytische model (SAM), het overkoelingsprobleem (main list), de stervormingssnelheid, de Bondi-accretie (hyphen for i/a), de Eddingtonaccretiesnelheid, de Thomsondoorsnede (main list), het stralingsrendement (8.902 additions), de invloedsstraal, de enkelvoudige sterpopulatie and het directe hergebruik (TERMEN), botsingsionisatie-evenwicht, het stralingstransport, de leeftijd-metalliciteitontaarding (Ferreras additions), *feedback* with "(terugkoppeling)" at its first use (decision 21), overzichten (surveys) as on the 8.286 pages.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Subgridfysica, worked example "Kunnen supernova's …", step "Efficiëntie", "Maar ongeveer 9% van die energie hoeft …" | minor | At the start of a sentence "Maar" reads first as "But", which gives a contrast the English lacks ("Only about 9%"). | "Slechts ongeveer 9% van die energie hoeft aan het gas te worden overgedragen." |
| 2 | Donkere materie, worked example, step "Betekenis", "… een boomcode doet ruim minder dan een seconde puur rekenwerk per stap." | minor | "doet … een seconde" is not idiomatic ("doen over" or "nodig hebben" is meant). | "… een boomcode heeft per stap ruim minder dan een seconde puur rekenwerk nodig." |
| 3 | Same worked example, step "Boomcode", "… ongeveer 300 miljoen keer minder." | minor | "x keer minder" is the calque the style rules avoid; use "keer zo weinig" (STIJL comparatives). | "… $\approx 3.3 \times 10^{11}$ bewerkingen: ongeveer 300 miljoen keer zo weinig." |
| 4 | Donkere materie, tree-code bullet, "Omdat materie geklonterd is, …" | minor | "geklonterd" (curdled, lumped together like flour) is odd for matter; "clustered" is "geclusterd" (as on other Dutch pages: "clusters zijn sterker geclusterd"). | "Omdat de materie geclusterd is, dalen de kosten tot ongeveer $N\log N$." |
| 5 | Donkere materie, after the mesh formula, "De P³M-methode combineert een rooster voor de krachten van ver weg …" | minor | "de krachten van ver weg" is colloquial; "distant forces" are the forces over large distances. | "De P³M-methode combineert een rooster voor de krachten op grote afstand met directe sommen voor naaste buren." |
| 6 | Donkere materie, "Beginvoorwaarden", "De deeltjes worden eerst gelijkmatig neergelegd …" | minor | "neerleggen" (put down, as on a table) is a poor match for "laid out uniformly". | "De deeltjes worden eerst gelijkmatig verdeeld en dan verschoven en van snelheden voorzien, …" |
| 7 | Donkere materie, "Daarom wordt de potentiaal **verzacht** (softened):" | minor | The same term already has its bracket in the summary ("verzachting (softening)"); one bracket per term per page. | "Daarom wordt de potentiaal **verzacht**:" |
| 8 | Subgridfysica, first sentence, "… ver onder wat zelfs de beste simulaties kunnen oplossen." | minor | "oplossen" reads first as "solve" (and on this page the simulations do solve equations); "resolve" is about resolution. | "Veel processen werken op schalen ver onder de resolutie van zelfs de beste simulaties." |
| 9 | Subgridfysica, "*Feedback* door supernova's", "… exploderen als supernovae door kerninstorting (core-collapse supernovae), …" | minor | The page writes "supernova's" everywhere else (eight times); one "supernovae" breaks the plural. | "… en exploderen als supernova's door kerninstorting (core-collapse supernovae), die elk …" |
| 10 | Same paragraph, "… of alleen uit zijn schijf, waarna het later in een galactische fontein (galactic fountain) terugregent (blow-out)." | minor | Two brackets close together, and "(blow-out)" now hangs on the verb "terugregent", as if blow-out were the raining back. In English the label names the removal from the disc. | "Het gas kan helemaal uit het sterrenstelsel worden verwijderd (blow-away), of alleen uit zijn schijf (blow-out), waarna het later in een galactische fontein (galactic fountain) terugregent." |
| 11 | Subgridfysica, black holes, "meestal met een correctiefactor die op waarnemingen is gekalibreerd, …" | minor | The Ferreras additions record "de "correctiefactor" (fudge factor)" with its bracket (galaxy-clusters); here the bracket is missing. | "meestal met een "correctiefactor" (fudge factor) die op waarnemingen is gekalibreerd, …" |
| 12 | Worked example "Hoe snel kan een zwart gat groeien?", step "Exponentiële groei", "… met e-voudigingstijd $t_E$ = …" | minor | Subject term without its bracket at its first body use (decision 20, "de e-voudiging"; the 8.286 pages bracket "e-voudigingen (e-folds)"). | "… dus de massa groeit exponentieel, met e-voudigingstijd (e-folding time) $t_E = …$" |
| 13 | Same worked example, problem, "Hoe lang duurt het voordat het $10^9\,M_\odot$ bereikt?" | minor | The subject of the previous sentence is "Een kiem" (de-word); "het" has to reach back to "een zwart gat" inside the prepositional phrase. Name it. | "Hoe lang duurt het voordat het zwarte gat $10^9\,M_\odot$ bereikt?" |
| 14 | Quiz 3, explanation, "Elk paar heeft wisselwerking." | minor | Not idiomatic Dutch (missing article and object). | "Elk paar deeltjes heeft een onderlinge wisselwerking." |
| 15 | Hydrodynamica, "… **behoud van energie** voor de inwendige energie …" | minor | The other three bold names in this list get their English bracket; "energy conservation" does not. | "… **behoud van energie** (energy conservation) voor de inwendige energie (internal energy) $u$, …" |

Note on the English page (not Dutch findings): the plain-text maths in quiz 2 ("1/r²") and in the quiz/flashcard texts is copied as it is, as the task says (the orchestrator fixes it in both languages).

Overall: a faithful, readable translation at graduate level. All numbers, formulas, quiz answers and attributions carry over, every relative clause reads the right way round, and the simulation vocabulary (boomcode, deeltje-roostercode, maaswijdte, zoomsimulatie, samensmeltingsboom, putdeeltjes, kiemen) is coherent and consistent with the main list. No errors; the fifteen minor points are idiom (two calqued comparatives, "geklonterd", "oplossen" for resolve), one sentence-initial "Maar", one plural slip and missing or misplaced brackets.

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Slechts ongeveer 9% van die energie …". |
| 2 | Applied: "… een boomcode heeft per stap ruim minder dan een seconde puur rekenwerk nodig." |
| 3 | Applied: "ongeveer 300 miljoen keer zo weinig". |
| 4 | Applied: "Omdat de materie geclusterd is, …". |
| 5 | Applied: "de krachten op grote afstand". |
| 6 | Applied: "gelijkmatig verdeeld". |
| 7 | Applied: bracket "(softened)" removed; "verzachting (softening)" in the summary keeps it. |
| 8 | Applied: "… ver onder de resolutie van zelfs de beste simulaties." |
| 9 | Applied: "supernova's door kerninstorting (core-collapse supernovae)". |
| 10 | Applied: "(blow-out)" moved after "uit zijn schijf". |
| 11 | Applied: "\"correctiefactor\" (fudge factor)". |
| 12 | Applied: "e-voudigingstijd (e-folding time)". |
| 13 | Applied: "voordat het zwarte gat $10^9\,M_\odot$ bereikt". |
| 14 | Applied: "Elk paar deeltjes heeft een onderlinge wisselwerking." |
| 15 | Applied: "**behoud van energie** (energy conservation)". |

English changes mirrored (translatedFrom f52fe211a8e5): quiz 2 choice "$1/r^2$", "verzachtingslengte $\\epsilon$" in the quiz 2 explanation and the first flashcard, Eddington flashcard "4\\pi G M_\\text{BH} m_p/"; maths identical to the English.

parity.py: OK. status: draft.
