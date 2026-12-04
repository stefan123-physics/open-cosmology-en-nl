Reviewer: Claude Opus 5.5. Pair: content/year-5/8.902/spherical-collapse.mdx / content-nl/year-5/8.902/spherical-collapse.mdx.

I checked the page paragraph by paragraph against the English: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, all Formula labels, the bracketed notes on the notes' slips (p. 92 repeat, eq. (430) with 3 for ξ, eq. (432) exponent, eq. (439) missing cube, δ_ra, V_ra), the Plot (axis, curve and point labels, caption), the worked example, the callout and the summary. Meaning, order and maths match. The quiz keeps its choices in order and the right one stays right ("Hij is half zo groot", "Ongeveer 178 keer"). Comparatives are right: "ongeveer 178 keer zo dicht als", "5,6 keer zo dicht", "$\Delta \approx 3.3$ keer zo dicht", "met een factor $4^{1/3}$ is gegroeid" (a factor above 1), "komt er nog een factor $x_c = 4^{1/3}$ bij", "($a$ half zo groot)". Who-does-what is right ("zijn eigen zwaartekracht remt hem sterker af", "de achtergronddichtheid op dat moment, en die is gelijk aan de kritieke dichtheid"). "alleen" is "only" where it stands ("alleen materie", "waarin alleen de ingesloten massa telt"); "maar tot 1,69 komt" says "reaches only". Gender is right (de bol, de halo: hij/zijn; de parametervorm: ze; het dichtheidsveld: het). Numbers in prose and labels are in Dutch notation; no `\text{}` words to translate. No em dashes. Parity: `spherical-collapse: OK`.

Spot-check: one hit, "bracket 'echte (niet-lineaire)' is not at the first use" in the Plot curve label "echte (niet-lineaire) Δ". This is the English "true (nonlinear) Δ", an explanatory bracket, not an English-term bracket: no finding.

The translator's choices:
- **het model van bolsymmetrische ineenstorting (spherical collapse model)**: accepted (main list, a "?" row); it uses the main-list "bolsymmetrisch" and reads well; "het bolsymmetrische model" for "the spherical model" in the callout fits it. Report the choice so the "?" can be removed.
- **het keerpunt (turnaround)**: accepted (main list); "omkeren" for the verb "turn around" and "het keerpunt bereiken" read naturally.
- **gevirialiseerd / de virialisatie / virialiseren, de viriaaloverdichtheid, de viriaalstraal, het viriaalevenwicht, de viriaalstelling**: accepted (main-list "viriaal-" family).
- **overdicht / de overdichtheid / de overdichtheidsparameter**: accepted (TERMEN, linear-perturbations "de overdichtheden").
- **het kritieke lineaire dichtheidscontrast** (label and flashcard "Kritiek lineair dichtheidscontrast", correctly inflected without article): accepted; only its bracket is a finding (#5).
- **het heelal van Einstein en De Sitter / een achtergrond van Einstein en De Sitter**: accepted (decision 2, as on cosmological-principle-expansion); one phrasing is a finding (#3).
- **de fitformule (van Bryan en Norman)**, **de samensmeltingen (mergers)**, **de accretie**, **een rijke cluster van sterrenstelsels** (decision 12, de cluster: "die"), **de halomassafunctie van Press en Schechter** in leadsTo: accepted.
- **de Gaussische statistiek** (capital G): accepted, as in the Account B rows (Gaussisch, de Gaussische functie).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary (frontmatter), "De lineaire theorie (linear theory) faalt zodra δ ..." (line 5); Samenvatting bullet 1, "Zodra $\delta \sim 1$, faalt de lineaire theorie" (line 167) | minor | "falen" of a theory is unidiomatic (the power-spectrum review changed the same phrase to "gaat niet meer op", so keep the course consistent); in bullet 1 the clause "Zodra $\delta \sim 1$," also lacks a verb in Dutch. | Line 5: "De lineaire theorie (linear theory) gaat niet meer op zodra δ in de buurt van 1 komt."; line 167: "Zodra $\delta \sim 1$ is, gaat de lineaire theorie niet meer op en vormen zich halo's." |
| 2 | Het beeld, "hij raakt achter op de achtergrond" (line 36) | minor | "achter raken op" is not idiomatic for "lags behind". | "hij blijft achter bij de achtergrond, bereikt een maximale straal, ..." |
| 3 | Bewegingsvergelijkingen, "De achtergrond gehoorzaamt aan de vergelijking van Friedmann (Friedmann equation) voor Einstein en De Sitter" (line 42) | minor | "voor Einstein en De Sitter" reads as "for the two people"; the equation is for the model universe. | "De achtergrond gehoorzaamt aan de vergelijking van Friedmann (Friedmann equation) voor een heelal van Einstein en De Sitter, $H = H_0a^{-3/2}$." |
| 4 | Bewegingsvergelijkingen, "(Deze $\xi$ heeft niets te maken met de correlatiefunctie (correlation function) van de vorige pagina.)" (line 58) | minor | A term bracket inside a bracketed aside (Account B rule). | Drop the outer brackets: "waarin $\xi > 1$ voor een overdichtheid. Deze $\xi$ heeft niets te maken met de correlatiefunctie (correlation function) van de vorige pagina. In de dimensieloze variabelen ..." |
| 5 | Het oordeel van de lineaire theorie, label "Kritiek lineair dichtheidscontrast" (line 108); Virialisatie, label "Viriaaloverdichtheid" (line 120) | minor | The page's two key terms get no English bracket at their first use (both first occur in these labels; the quiz and flashcards come later). One bracket per label. | `label="Kritiek lineair dichtheidscontrast (critical linear density contrast)"`; `label="Viriaaloverdichtheid (virial overdensity)"` |
| 6 | Uitgewerkt voorbeeld, Step "Tijdstip van het keerpunt", "De ineenstorting vindt plaats op twee keer het tijdstip van het keerpunt" (line 148); Samenvatting bullet 2, "de ineenstorting vindt plaats op twee keer het tijdstip van het keerpunt" (line 168) | minor | Calque of "at twice the turnaround time"; "op twee keer het tijdstip" is not Dutch. | Line 148: "De ineenstorting vindt plaats als het heelal twee keer zo oud is als bij het keerpunt, dus $t_\text{ta} = t_0/2$."; line 168: "... de ineenstorting vindt plaats als het heelal twee keer zo oud is als bij het keerpunt, wanneer de achtergrond met een factor $4^{1/3}$ is gegroeid." |
| 7 | Plot caption, "De echte overdichtheid loopt weg naar oneindig als $\tau \to 4/3$" (line 140) | minor | "loopt weg naar oneindig" is a calque of "runs away to infinity". | "De echte overdichtheid groeit naar oneindig als $\tau \to 4/3$, terwijl ..." |
| 8 | Uitgewerkt voorbeeld, Problem, "en hoe groot zijn zijn straal op het keerpunt en zijn viriaalstraal (virial radius)?" (line 145) | minor | "zijn zijn" stumbles when read (aloud). | "Wanneer bereikte hij het keerpunt, en hoe groot zijn dan de straal op het keerpunt en de viriaalstraal (virial radius)?" |

Overall: a faithful, careful translation at graduate level; every formula, number, comparison, quiz item and slip note says what the English says, and the new cosmology terms fit the main list and the earlier 8.902 pages. The findings are idiom ("faalt", "op twee keer het tijdstip", "raakt achter op"), two bracket points and one phrasing of the Einstein–de Sitter model; none changes the physics.

Notes on the English (not findings on the Dutch): maths as plain text in the summary ("δ approaches 1", "δ ≈ 1.69"), in the headings "The linear theory's verdict: δ_c ≈ 1.69" and "Virialisation: 18π² ≈ 178", and in the Plot labels ("τ = H_ta t", "1 + δ_lin", "Δ = ξ ≈ 5.55", "δ_lin = δ_c ≈ 1.69", "18π² ≈ 178"). The Dutch copies them as they are, as required.

Term notes for the orchestrator: (a) the main-list row `spherical-collapse-model` can lose its "?" with "het model van bolsymmetrische ineenstorting"; (b) additions for the Account B section: het keerpunt / omkeren (turnaround / turn around), de viriaaloverdichtheid (virial overdensity), het kritieke lineaire dichtheidscontrast (critical linear density contrast), de overdichtheidsparameter, de samensmeltingen (mergers), "op het tijdstip dat het heelal twee keer zo oud is" for "at twice the time", "gaat niet meer op" for a theory that breaks down (never "faalt").

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: summary "De lineaire theorie (linear theory) gaat niet meer op zodra δ in de buurt van 1 komt."; Samenvatting bullet 1 "Zodra $\delta \sim 1$ is, gaat de lineaire theorie niet meer op en vormen zich halo's." |
| 2 | Applied: "hij blijft achter bij de achtergrond, bereikt een maximale straal, ..." |
| 3 | Applied: "... de vergelijking van Friedmann (Friedmann equation) voor een heelal van Einstein en De Sitter, $H = H_0a^{-3/2}$." |
| 4 | Applied: outer brackets dropped; "Deze $\xi$ heeft niets te maken met de correlatiefunctie (correlation function) van de vorige pagina." is now its own sentence. |
| 5 | Applied: labels "Kritiek lineair dichtheidscontrast (critical linear density contrast)" and "Viriaaloverdichtheid (virial overdensity)". |
| 6 | Applied in both places: "De ineenstorting vindt plaats als het heelal twee keer zo oud is als bij het keerpunt, ...". |
| 7 | Applied: "De echte overdichtheid groeit naar oneindig als $\tau \to 4/3$, ...". |
| 8 | Applied: "Wanneer bereikte hij het keerpunt, en hoe groot zijn dan de straal op het keerpunt en de viriaalstraal (virial radius)?" |

parity.py: OK. spotcheck.py: one hit, the Plot curve label "echte (niet-lineaire) Δ" (an explanatory bracket from the English, not a term bracket; no change, as the review says). status: draft.
