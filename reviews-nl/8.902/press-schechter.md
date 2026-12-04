Reviewer: Claude Opus 5.5. Pair: content/year-5/8.902/press-schechter.mdx / content-nl/year-5/8.902/press-schechter.mdx.

I checked the page paragraph by paragraph against the English: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, all Formula labels, the bracketed notes on the notes' slips (δ(x) for δ(y), prefactor 1/2π and the unsquared window, the "−" in eq. 453, the dropped 1/σ_R in eq. 454, the label in eq. 456, the upper limit 1, the 1973 date), the Plot (labels and caption), the worked example, the callout and the summary. Meaning, order and maths match. The quiz keeps its choices in order and the right one stays right; "brengt ze maar de helft van de massa in halo's onder" has "de berekening" as its subject and "maar" as "only". Comparatives are right: "Halveren van de groeifactor deelt de abundantie door ongeveer $5\times10^7$", "minder dan 0,1%", "iets meer af", "te veel ... en te weinig". Who-does-what is right ("Press en Schechter stelden die fractie gelijk aan de massa", "de eenvoudige redenering telt het niet mee", "Dat formalisme volgt $\bar\delta$", "de logica van Press en Schechter ... ligt aan al die formules ten grondslag"). "alleen" is "only" where it stands ("Omdat $M$ alleen via $\sigma_R$ voorkomt", "Ze selecteert alleen de grootste schalen"). Gender is right (de fractie, de massafunctie, de vensterfunctie, de berekening, de materie: ze/haar; het formalisme, het punt: het). Numbers in prose are in Dutch notation; no `\text{}` words to translate. No em dashes. Parity: `press-schechter: OK`.

Not reported, as instructed: summary bullet 1 "die groeit als $D(z)$" follows the current English; when the orchestrator changes the English to say that σ_R grows as D(z), the Dutch must follow (for example "... met variantie $\sigma_R^2 = \dots$; $\sigma_R$ groeit als $D(z)$.").

Spot-check: one hit, line 46, the label "Variantie op de schaal R(M)" with maths as plain text. The English label "Variance on the scale R(M)" has the same text, so this is a note on the English (below), not a finding on the Dutch.

The translator's choices:
- **de massafunctie van Press en Schechter** (title, labels, flashcards) and **het uitgebreide Press-Schechterformalisme**: accepted. Decision 2 governs the mass function; the main list gives the formalism as one compound (a "?" row), and "het uitgebreide formalisme van Press en Schechter" would be the decision-2 alternative. The mix reads well, but the orchestrator may prefer the "van" form everywhere (term note).
- **gladstrijken / gladgestreken / de gladstrijkschaal** for smoothing: accepted, and I recommend it as the course term. The page needs a verb, a participle and a compound ("smoothing scale"), and "uitmiddelen", which power-spectrum uses once (line 117, "Als je het veld uitmiddelt over een gebied"), in Dutch mostly means "average out" (cancel; TERMEN main list `averages-out`). The English also says "we smooth ..., averaging δ with a window function", which the Dutch renders with both verbs ("strijken ... glad ...: we middelen δ"). See the term note.
- **de vensterfunctie (window function)**, **het venster**, **een scherp $k$-venster**: accepted.
- **het Gaussische stochastische veld (Gaussian random field)**: accepted, with capital G as in the Account B rows; the main-list row is lower case and marked "?" (term note).
- **de ineengestorte fractie (collapsed fraction)**, **de ineenstortingsdrempel (collapse threshold)**, **de karakteristieke massa**: accepted.
- **de correctiefactor (fudge factor)** in quotes: accepted (main list); the quotes and the bracket keep the ad hoc sense.
- **de excursieverzamelingsmethode**: accepted (a literal but clear rendering; the formalism is little known in Dutch); its bracket is a finding (#4).
- **de toevalsbeweging (random walk)**: accepted (main list, as in 8.044).
- **het wolk-in-wolkprobleem (cloud-in-cloud problem)**, **N-deeltjessimulaties (N-body simulations)**, **de fitformules**, **"en anderen"** for et al. (no abbreviation), **de lagrangiaanse straal** (flashcard, capital only at the start), **de abundantie**, **moderne overzichten van clusters (cluster surveys)**: accepted.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary (frontmatter), "Strijk het Gaussische dichtheidsveld (density field) glad op de schaal ..." (line 5); Van massa naar een gladstrijkschaal, "**strijken** we het dichtheidsveld **glad** (smooth)" (line 40) | minor | The bracket for gladstrijken is not at the first use: the summary has it first (and the heading in line 34 before line 40). | Line 5: "Strijk het Gaussische dichtheidsveld (density field) glad (smooth) op de schaal van een massa M en ..."; line 40: "... **strijken** we het dichtheidsveld **glad** over gebieden met grootte $R$: ..." |
| 2 | Introduction, "Zet de twee samen, en we kunnen halo's tellen." (line 32) | minor | Imperative plus "en we kunnen" is an English construction. | "Als we de twee combineren, kunnen we halo's tellen." |
| 3 | Van massa naar een gladstrijkschaal, "met de Fourier-getransformeerde $\hat W_R$ van het venster" (line 48) | minor | First use of Fourier-getransformeerde on the page without its bracket (basic terms get one on every page). | "... waarin elke mode gewogen wordt met de Fourier-getransformeerde (Fourier transform) $\hat W_R$ van het venster; die verwijdert ..." |
| 4 | Halo's tellen, "ofwel de excursieverzamelingsmethode (excursion set)" (line 84) | minor | The bracket gives only part of the English term; the Dutch word is a method ("approach" in the English summary). | "... ofwel de excursieverzamelingsmethode (excursion-set approach)." |
| 5 | De vorm van de massafunctie, "valt ze exponentieel af" (line 88) | minor | "afvallen" reads as "drop out / lose weight", not "decrease". | "... en boven een karakteristieke massa (characteristic mass) $M_*$, waarbij $\sigma(M_*)\,D = \delta_c$, neemt ze exponentieel af." |
| 6 | Uitgewerkt voorbeeld, Step "Bij $z = 1$", "Bij Einstein en De Sitter is $D \propto a$" (line 112) | minor | "Bij Einstein en De Sitter" reads as "with the two people"; the Problem itself says "in een heelal van Einstein en De Sitter". | "In een heelal van Einstein en De Sitter is $D \propto a$, dus ..." |

Overall: a faithful, fluent translation; every formula, number, slip note and quiz item says what the English says, the statistics (variantie, normale verdeling, staart van de Gaussische verdeling, kans) is precise, and the named results follow decision 2. The findings are two bracket points, one missing basic-term bracket and three wording points; none changes the physics.

Notes on the English (not findings on the Dutch): maths as plain text in the summary ("M", "δ_c ≈ 1.69"), in the Formula label "Variance on the scale R(M)", in the flashcard fronts ("mass M") and in the Plot labels ("M / M*,today", "M² N / ρ̄", "D = 1"). The Dutch copies them as they are, as required.

Term notes for the orchestrator: (a) smoothing: make **gladstrijken (smoothing)** the course term, with gladgestreken veld and de gladstrijkschaal (smoothing scale); change the power-spectrum row "smoothing: uitmiddelen" in the Account B section accordingly, and optionally power-spectrum line 117 to "Als je het veld gladstrijkt (smoothing) over een gebied met grootte $R$, ..."; (b) the main-list row `gaussian-random-field` "het gaussische stochastische veld ?" should have the capital G used on every Account B page ("het Gaussische stochastische veld"); (c) the main-list row `extended-press-schechter` can lose its "?" with "het uitgebreide Press-Schechterformalisme", unless the orchestrator prefers "het uitgebreide formalisme van Press en Schechter" (decision 2); (d) additions: de massafunctie van Press en Schechter, de ineengestorte fractie, de ineenstortingsdrempel, de vensterfunctie / het $k$-venster, de excursieverzamelingsmethode (excursion-set approach), de karakteristieke massa, de lagrangiaanse straal, "en anderen" for et al.

## Resolution (2026-12-04, by the translator)

Before this review, at the orchestrator's request, summary bullet 1 was changed to follow the corrected English: "...; $\sigma_R$ groeit als $D(z)$." (translatedFrom e0c36afa66df).

| # | Action |
|---|---|
| 1 | Applied: summary "Strijk het Gaussische dichtheidsveld (density field) glad (smooth) op de schaal ..."; bracket removed from line 40 ("**strijken** we het dichtheidsveld **glad** over ..."). |
| 2 | Applied: "Als we de twee combineren, kunnen we halo's tellen." |
| 3 | Applied: "... de Fourier-getransformeerde (Fourier transform) $\hat W_R$ van het venster; ..." |
| 4 | Applied: "ofwel de excursieverzamelingsmethode (excursion-set approach)." |
| 5 | Applied: "... neemt ze exponentieel af." |
| 6 | Applied: "In een heelal van Einstein en De Sitter is $D \propto a$, ..." |

Orchestrator decision (smoothing): "gladstrijken" (gladgestreken, de gladstrijkschaal) is the course term for smoothing. Applied on this page (unchanged) and in power-spectrum, line 117: "Als je het veld gladstrijkt (smoothing) over een gebied met grootte $R$, ..." (was "uitmiddelt"); parity for power-spectrum: OK. "het uitgebreide Press-Schechterformalisme" kept.

parity.py: OK (press-schechter, spherical-collapse, power-spectrum). spotcheck.py: one hit, the label "Variantie op de schaal R(M)" (plain maths copied from the English label; no change). status: draft.
