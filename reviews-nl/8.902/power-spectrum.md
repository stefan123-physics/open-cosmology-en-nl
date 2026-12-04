Reviewer: Claude Opus 5.5. Pair: content/year-5/8.902/power-spectrum.mdx / content-nl/year-5/8.902/power-spectrum.mdx.

I checked the page paragraph by paragraph against the English: frontmatter (title, summary, five quiz questions with choices and explanations, six flashcards, both leadsTo lines), every heading, all Formula labels, the three bracketed notes on the notes' slips (1/V, $a^{3/2}$, "should not depend on n", $T(K)$), both Plots (labels and captions), the worked example, the callout and the summary. Meaning, order and maths match; the quiz keeps its choices in order and the right one stays right ("ongeveer 0,29" and "precies 0,5" in Dutch notation). Comparatives are right: "1000 keer zoveel massa ... fluctuaties die 100 keer zo klein zijn", "twee keer zo vaak", "vijf keer zo groot", "20 keer zo hoog". Who-does-what is right, including "een kleine "kanteling" (tilt) die eenvoudige inflatiemodellen voorspellen" (the plural verb fixes the models as subject) and "dat door de stagnatie van vroeg binnenkomende modes ... wordt omgebogen". "alleen" is "only" everywhere it stands ("kan ... alleen afhangen van de lengte", "dragen alleen modes ... bij", "zeggen de aantekeningen alleen dat"). Gender is right (het vermogensspectrum: zijn; de tweepuntscorrelatiefunctie, de mode, de rechte lijn: ze). `\text{straling}` and `\text{materie}` are translated; `\text{gal}`, `\text{mass}`, `\text{max}` are subscript labels and correctly stay. No em dashes. Parity: `power-spectrum: OK`.

Spot-check: one hit, the caption of the first Plot (line 100) with "h⁻¹ Mpc" as plain text. The English caption has the same text, so this is a note on the English (below), not a finding on the Dutch.

The translator's choices:
- **het spectrum van Harrison en Zel'dovich**: accepted. Decision 2 (two names: the "van" form with "en") governs; the main-list row "het Harrison-Zel'dovichspectrum" is marked "?" and conflicts with decision 2, like "het effect van Sachs en Wolfe" which already follows it. The main-list row should be changed to match (term note below). No English bracket is needed: the Dutch is the names plus "spectrum".
- ***bias*** in italics with a short explanation at the first prose use, "hebben een *bias*", "hebben een nog grotere *bias*", "volgen de massa met een ***bias***": accepted (decision 21); "hebben een bias" is the natural Dutch for "are biased". The wording of the explanation is a finding (#4).
- **het vermogensspectrum (power spectrum)**, **de overdrachtsfunctie (transfer function)**, **de tweepuntscorrelatiefunctie (two-point correlation function)**, **de correlatielengte (correlation length)**, **de Silkdemping**, **de ontkoppeling**: accepted (main list).
- **de Fourier-getransformeerde (Fourier transform)**, **het Fourierpaar**: accepted (TERMEN, 8.05 additions); only the missing bracket on Fourierpaar is a finding (#2).
- **de gewone ruimte / de golfgetalruimte** for real space / wavenumber space: accepted (as on six earlier Dutch pages).
- **uitmiddelen** for smoothing the field over a region: accepted; it says what smoothing does here, and TERMEN has "uitmiddelen".
- **de kanteling (tilt)**: accepted (TERMEN, inflation-overview; 8.286 inflation-overview uses it too).
- **de "$S_8$-spanning"**: accepted, as "de Hubblespanning" in the main list; inside quotes and next to "clusteringamplitude" it cannot be read as voltage.
- **de wortel uit het gemiddelde kwadraat (root mean square, rms)**: accepted (TERMEN 8.044 row; decision 23's "effectieve waarde" is for alternating current only); later "rms-fluctuatie" is fine.
- **de horizon binnenkomen / het binnenkomen van de horizon / binnenkomst in de horizon**: accepted (as on why-cold-dark-matter and the 8.286 pages).
- **de potentiaalputten**, **de sterrenhoop**: not on this page (they are on why-cold-dark-matter, where they are accepted).
- **het bewerkte vermogensspectrum** for "processed": accepted.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction, "en de vorm van het primordiale spectrum invoeren" (line 40); Fouriermodes en de variantie, "het **primordiale** (primordial) vermogensspectrum" (line 61) | minor | The bracket is not at the first use: "primordiale" first occurs in line 40. | Line 40: "... de correlatiefunctie en de vorm van het primordiale (primordial) spectrum invoeren."; line 61: "Het beginpunt is het **primordiale** vermogensspectrum dat ..." |
| 2 | De tweepuntscorrelatiefunctie, "Vul je de Fourierontwikkeling twee keer in" (line 75) and "Dus **ξ en P vormen een Fourierpaar** ... (Hier is $\delta_D$ de deltafunctie van Dirac, niet het dichtheidscontrast.)" (line 79) | minor | Fourierontwikkeling (Fourier expansion), Fourierpaar (Fourier pair) and deltafunctie (Dirac delta, a main-list term) get no English bracket; the last sits in a bracketed aside, so recast it as its own sentence. | Line 75: "Vul je de Fourierontwikkeling (Fourier expansion) twee keer in ..."; line 79: "Dus **ξ en P vormen een Fourierpaar** (Fourier pair): dezelfde informatie, de ene in de gewone ruimte en de andere in de golfgetalruimte. Hier is $\delta_D$ de deltafunctie van Dirac (Dirac delta), niet het dichtheidscontrast. Bij $r = 0$ ..." |
| 3 | Fluctuaties op een gegeven massaschaal, "Dat is de basis van de **hiërarchische** (hierarchical) structuurvorming" (line 125) | minor | First use of structuurvorming on the page; no bracket. | One bracket for the whole term, so no two brackets stand next to each other: "Dat is de basis van de **hiërarchische** structuurvorming (hierarchical structure formation, "bottom-up"), waarin kleine objecten het eerst ontstaan." |
| 4 | De amplitude: σ₈ en *bias*, "de ***bias*** $b$ (een maat voor hoe sterk sterrenstelsels van de massaverdeling afwijken)" (line 155) | minor | The Dutch explanation is imprecise: b is the ratio of the galaxy fluctuations to the mass fluctuations (b = 1 means no bias), not a measure of "how strongly galaxies deviate from the mass distribution". | "hun fluctuaties verschillen een factor, de ***bias*** $b$ (de verhouding tussen de fluctuaties van de sterrenstelsels en die van de massa):" |
| 5 | Callout Latere metingen, "De definitieve resultaten van Planck (2018) (Planck 2018 VI, tabel 2)" (line 166) | minor | Two brackets stacked; the English has "final (2018) results", which keeps them apart. | "De definitieve resultaten van Planck uit 2018 (Planck 2018 VI, tabel 2) geven ..." |
| 6 | Callout Latere metingen, "dus $n < 1$ is nu vastgesteld op meer dan acht standaardafwijkingen" (line 166) | minor | "vastgesteld op" reads as "fixed at the value of"; a calque of "established at". | "dus $n < 1$ is nu vastgesteld met een significantie van meer dan acht standaardafwijkingen (standard deviations)." |
| 7 | Waarom n ≈ 1, "voor elke zulke mode dezelfde factor" and "is een vereenvoudiging van de exponent van de aantekeningen door deze pagina" (line 149) | minor | "elke zulke mode" is awkward Dutch; the second phrase is a stack of "van ... van ... door" that reads clumsily. | "... is voor al die modes dezelfde factor, dus die verandert de afhankelijkheid van $M$ niet. De laatste vorm, $M^{-(n-1)/6}$, is een vereenvoudiging die deze pagina zelf maakt van de exponent in de aantekeningen." |
| 8 | Summary (frontmatter), "dat door de stagnatie van vroeg binnenkomende modes bij kleine schalen wordt omgebogen" (line 5) | minor | "bij kleine schalen" for "at small scales"; the page body and quiz use "op kleine schalen". | "... dat door de stagnatie van vroeg binnenkomende modes op kleine schalen wordt omgebogen." |
| 9 | leadsTo 1, "faalt de lineaire theorie" (line 36) | minor | "falen" of a theory is unidiomatic. | "Wanneer δ in de buurt van 1 komt, gaat de lineaire theorie niet meer op: bolsymmetrische ineenstorting en het aantal halo's van donkere materie." |

Overall: a faithful, well-written translation; every formula, number, comparison and quiz item says what the English says, the statistical language (variantie, kans, bij toeval, willekeurige verdeling) is precise, and the term choices are consistent with the main list and the 8.286 pages. The findings are bracket placements, one imprecise explanation of *bias* and a few wording points; none changes the physics.

Notes on the English (not findings on the Dutch): maths as plain text in the summary ("P(k)", "ξ(r)", "P ∝ k (n ≈ 1)"), in the first Plot's curve labels ("ξ = (r/r₀)^(−γ)", "20 × ξ_gal") and caption ("$r_0 = 5$ h⁻¹ Mpc"), and in the second Plot's curve labels ("P = A kⁿ", "A kⁿ T²(k)"). The Dutch copies them as they are, as required.

Term notes for the orchestrator: (a) change the main-list row `harrison-zeldovich-spectrum` from "het Harrison-Zel'dovichspectrum ?" to "het spectrum van Harrison en Zel'dovich" (decision 2), as this page does; (b) the main-list row `galaxy-bias` "de bias ?" should say "*bias* (italics, decision 21)"; (c) additions for the Account B section: de golfgetalruimte / de gewone ruimte (wavenumber / real space), uitmiddelen (smoothing a field over a region), het bewerkte vermogensspectrum (processed power spectrum), de "$S_8$-spanning" ($S_8$ tension), de clusteringamplitude.

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "de vorm van het primordiale (primordial) spectrum invoeren"; bracket removed at "het **primordiale** vermogensspectrum". |
| 2 | Applied: "de Fourierontwikkeling (Fourier expansion)", "een Fourierpaar** (Fourier pair)", and the aside recast as its own sentence: "Hier is $\delta_D$ de deltafunctie van Dirac (Dirac delta), niet het dichtheidscontrast." |
| 3 | Applied: "de **hiërarchische** structuurvorming (hierarchical structure formation, "bottom-up")". |
| 4 | Applied: "de ***bias*** $b$ (de verhouding tussen de fluctuaties van de sterrenstelsels en die van de massa)". |
| 5 | Applied: "De definitieve resultaten van Planck uit 2018 (Planck 2018 VI, tabel 2)". |
| 6 | Applied: "vastgesteld met een significantie van meer dan acht standaardafwijkingen (standard deviations)". |
| 7 | Applied: "is voor al die modes dezelfde factor"; "is een vereenvoudiging die deze pagina zelf maakt van de exponent in de aantekeningen." |
| 8 | Applied: "op kleine schalen wordt omgebogen". |
| 9 | Applied: "gaat de lineaire theorie niet meer op". |

parity.py: OK. spotcheck.py: 1 hit, "h⁻¹ Mpc" as plain text in the first Plot caption, copied from the English caption (no change). status: draft.
