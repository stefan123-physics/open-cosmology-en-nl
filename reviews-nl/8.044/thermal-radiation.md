Reviewer: Opus. Pair: content/year-3/8.044/thermal-radiation.mdx / content-nl/year-3/8.044/thermal-radiation.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, three leadsTo lines), every heading, the eight Formula labels (the free-standing `\text{energy flux onto } dA` is translated to `\text{energiestroomdichtheid naar } dA`; `\text{W m}` stays), the Plot labels and caption, the cosmology Callout, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the 8.044 additions: "de toestandssom (partition function)", "de stralingswet van Kirchhoff", "het absorptievermogen", "het emissievermogen", "de wet van Stefan en Boltzmann", "de modedichtheid", "de tweede hoofdwet", "uitgevroren (frozen out)", "de kosmische achtergrondstraling" for the CMB (TERMEN main list), "het zwarte lichaam" / "de zwartelichaamsstraling" as in content-nl/year-4/8.286/. Pronouns are right: "de straling ... haar spectrum", "een vlakke golf ... draagt ze", "het oppervlak ... zijn absorptievermogen ... dat het absorbeert", "een zwart lichaam ... zijn emissie", "de mode ... Haar energie", "de plaat ... haar omgeving". Numbers in prose use decimal commas (0,17 K); numbers inside maths are untouched.

The terms the orchestrator asked about:
- "energiestroomdichtheid" for "energy flux onto a surface": accepted. cu/4 is energy per unit area per unit time, which is exactly a stroomdichtheid, and 8.03 (sound-waves, electromagnetic-waves) uses the same word. The preposition is finding #1.
- "Planckspectrum": accepted (decision 1, one word with the capital) and consistent with 8.286 ("vorm van het Planckspectrum").
- "gedetailleerd evenwicht" for "detailed balance": accepted; it is the usual Dutch term, and "(gedetailleerd evenwicht, detailed balance)" is one bracket, not a stacked one.
- "absorbeerder" for "absorber": accepted. "de absorber" is also common in Dutch physics, but "absorbeerder" is correct, clear and used consistently (quiz 1 and the body).

spotcheck.py: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary "Kinetische argumenten geven de energiestroomdichtheid (energy flux) naar een oppervlak"; flashcard 1 back; § Eigenschappen, bold lead-in and Formula label; Summary list | minor | "onto a surface" is a flux *op* a surface; "naar een oppervlak" reads as radiation travelling towards it, not the flux it receives. Use one preposition everywhere (including the `\text{}` in the formula). | "de energiestroomdichtheid op een oppervlak"; formula `\text{energiestroomdichtheid op } dA` |
| 2 | § Thermische straling, "(deze pagina gebruikt overal de hoekfrequentie (angular frequency) $\omega = 2\pi\nu$, …)" | minor | Nested bracket: a term bracket inside the English page's bracketed aside. | Take the term out of the aside: "… met de spectrale energiedichtheid (spectral energy density) $u(\omega, T)$, die een piek heeft bij ongeveer $h\nu \approx 3kT$. Deze pagina gebruikt overal de hoekfrequentie (angular frequency) $\omega = 2\pi\nu$, waar de dia's 2–15 $\nu$ gebruiken; de tabel op dia 3 gebruikt $h\nu = 2.82kT$." |
| 3 | § Thermische straling, "(de dia geeft dit gebied aan als het gebied waar de kosmische achtergrondstraling (cosmic background radiation) ligt)" | minor | Nested bracket. | Drop the term bracket here and give it at the Callout's first full use ("De kosmische achtergrondstraling (cosmic microwave background) is …"), or rephrase without the aside: "microgolven bij $10^{10}$ Hz horen bij ongeveer 0,17 K; volgens de dia ligt de kosmische achtergrondstraling (cosmic background radiation) in dit gebied." |
| 4 | Callout, "(de entropiedichtheid (entropy density), evenredig met $T^3$, verdunt als $1/a^3$)" | minor | Nested bracket; also "verdunt" fits a substance, not a density ("thins out" here means "decreases"). | "… dat 8.286 gebruikt: de entropiedichtheid (entropy density) is evenredig met $T^3$ en neemt af als $1/a^3$." |
| 5 | § Eigenschappen, "het deel van de opvallende energie dat het absorbeert" | minor | "opvallend" is first read as "striking"; incident radiation is "invallend" (TERMEN: de invallende golf). | "het deel van de invallende energie dat het absorbeert" |
| 6 | Callout, "Het college laat ook de meting van het achtergrondspectrum door de satelliet COBE zien, die vrijwel perfect een zwartelichaamskromme volgt." | minor | "die" attaches to the nearest noun, "de satelliet COBE": the satellite seems to follow the curve. | "Het college laat ook zien hoe de satelliet COBE het achtergrondspectrum heeft gemeten: dat volgt vrijwel perfect een zwartelichaamskromme." |
| 7 | Summary, "Alleen de thermodynamica (thermodynamics) legt dan al u = AT⁴ vast" | minor | "Alleen de thermodynamica" can be read as "only thermodynamics (and nothing else)"; the English means "thermodynamics on its own". | "De thermodynamica op zich legt dan al u = AT⁴ vast" |
| 8 | Quiz 1 explanation, "is de gemiddelde impulsoverdracht $2u\cos^2\theta$ gelijk aan $\frac13u$" | minor | Reads as if $2u\cos^2\theta$ itself were the average; the English says that transfer *averages to* u/3. | "middelt de impulsoverdracht $2u\cos^2\theta$ uit tot $\frac13u$" |
| 9 | Callout, "hetzelfde argument met behouden entropie dat 8.286 gebruikt" | minor | Calque of "the same conserved-entropy argument". | "hetzelfde argument van het behoud van entropie dat 8.286 gebruikt" |
| 10 | § Druk, "De normaalcomponent nemen levert een tweede factor $\cos\theta$" | minor | Bare infinitive as subject reads stiffly. | "Het nemen van de normaalcomponent levert een tweede factor $\cos\theta$" |
| 11 | Quiz 3, choice "Ze voorspelt een energie nul"; Step (b) "het netto verlies" | minor | "een energie nul" is clipped; "netto" with a noun is one word (cf. "de nettoarbeid", decision 25). | "Ze voorspelt dat de energie nul is"; "het nettoverlies" |

Overall: a faithful, accurate translation with the physics intact (flux, pressure factors 1/4 and 1/3, Kirchhoff, the T⁴ derivation and Planck's spectrum all read correctly) and terms consistent with 8.044 and 8.286. The findings are all minor: three nested brackets around English asides, the preposition in "energiestroomdichtheid naar een oppervlak", and a few calques and an ambiguous relative clause.

Note on the English page (not a finding on the Dutch): no maths written as plain text in titles, labels or captions.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied (orchestrator decision): "de energiestroomdichtheid op een oppervlak" everywhere (summary, flashcard, bold lead-in, Formula label, summary list), and `\text{energiestroomdichtheid op } dA` in the formula. |
| 2 | Applied: the aside is now its own sentence: "Deze pagina gebruikt overal de hoekfrequentie (angular frequency) … ; de tabel op dia 3 gebruikt $h\nu = 2.82kT$." |
| 3 | Applied: "…horen bij ongeveer 0,17 K, en volgens de dia ligt de kosmische achtergrondstraling (cosmic background radiation) in dat gebied; infrarood bij … hoort bij ongeveer 170 K …". |
| 4 | Applied: "De entropiedichtheid (entropy density) is evenredig met $T^3$ en neemt af als $1/a^3$." as its own sentence. |
| 5 | Applied: "invallende energie". |
| 6 | Applied: "Het college laat ook zien hoe de satelliet COBE het achtergrondspectrum heeft gemeten: dat volgt vrijwel perfect een zwartelichaamskromme." |
| 7 | Applied: "De thermodynamica (thermodynamics) op zich legt dan al u = AT⁴ vast". |
| 8 | Applied: "middelt de impulsoverdracht $2u\cos^2\theta$ uit tot $\frac13u$". |
| 9 | Applied: "hetzelfde argument van het behoud van entropie (entropy) dat 8.286 gebruikt". |
| 10 | Applied: "Het nemen van de normaalcomponent levert …". |
| 11 | Applied: "Ze voorspelt dat de energie nul is"; "het nettoverlies". |

parity.py: OK. spotcheck.py: no hits. status: draft.
