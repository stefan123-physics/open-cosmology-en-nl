Reviewer: Claude Opus 5.5. Pair: content/year-5/8.902/8-902-problem-set-4.mdx / content-nl/year-5/8.902/8-902-problem-set-4.mdx.

First I checked, part by part, that every Dutch statement still asks what its answer box checks. 1(a) asks for $z_1$, $z_2$ (nearer galaxy = smaller redshift, as in English) and $\Delta\chi$ "in meebewegende megaparsec"; 1(b) for the redshift $z_{21}$ that the observer in galaxy 1 measures for galaxy 2's line (not the inverse); 1(c) for $H(z)$ as a formula in $H_0$, $\Omega_{m,0}$, $\Omega_{\Lambda,0}$, $z$, then $H(z_1)$ in km/s/Mpc and the estimate of $\Delta\chi$; 2(a) for $dN/dz$ as a formula and its trend (the choice label is now a question; choice 1 is still the only right one, order unchanged); 2(b) for $\sigma$ as a proper area in Mpc² and the disc radius in kpc; 3(a) for $\chi_\text{rec}$ in Mpc and the angle of the sphere (its diameter, in arcminutes); 3(b) for the angle in degrees; 3(c) for $d_H$ in kpc and the total mass in units of $10^{18}\,M_\odot$; 3(d) for $z_\text{eq}$ and the mass in units of $10^{17}\,M_\odot$. Ids, `expr`, `value`, `tolerance`, `unit` (only "degrees" became "graden", a word, as on 26 other Dutch boxes; "arcmin", "Mpc²", "km/s/Mpc" kept as symbols), `scale`, `vars`, `names`, `calc`, `answer` and the mistake `expr`/`value`s are unchanged. The four mistake notes say what the English says, with no term bracket and no leaked answer; "1 + z keer zo klein" is the right comparative. Hints leak nothing the English hints do not.

The changed English line 415 ("13,491 Mpc") is rendered as "13 491 Mpc" (STIJL §4), and the sentence around it is correct.

Parity: `8-902-problem-set-4: OK`. No em dashes. Prose numbers in Dutch notation ("0,25", "0,1%", "3,9 keer", "3,03 keer", "1,41 Mpc²", "3,1802", "3,570 Mpc", "1,7 keer", "0,5°", "1,00008", "0,06507", "1,6%"); numbers inside `$…$` and attributes untouched ("$z \sim 1.5$–2,5" is right: the maths part is converted by the build).

Spot-check script, judged:
- Step title "Hoe het met z verandert" (plain z): copies the English title "How it changes with z" (see the note on the English page at the end). Not a finding on the Dutch.

Translator's choices, judged:
- **de absorbeerder (absorber)**: accepted; TERMEN already has it (thermal-radiation), and it is the natural Dutch agent noun. Bracket in the summary, at the first use.
- **het recombinatieoppervlak (recombination surface)**: accepted; a transparent compound, bracket at the first prose use (3(a)), none in the titles.
- **de eigengrootte (proper size)**, **de eigenoppervlakte (proper area)**, **het eigenvolume**, **de eigenweglengte**: accepted. They follow the pattern of TERMEN "de eigenafstand" (decision 13), "de eigentijd" and the lesson's "de eigenoppervlakte", and stand next to their comoving twins ("de meebewegende weglengte" in the mistake note), so the contrast the problem turns on stays visible.
- **de eigenafstand (proper separation)**: accepted as the term (TERMEN decision 13); but the page brackets it twice (#7).
- **"de aantaldichtheid per eigenvolume"** for "proper (number) density": accepted. Clearer than a coined "eigenaantaldichtheid", and it says exactly what $n(1 + z)^3$ is.
- **"als je met eigengrootheden rekent"** for "in proper units": accepted; idiomatic, and better than a literal "in eigeneenheden".
- **de horizonmassa (horizon mass)**, **de horizonbol**: accepted; transparent compounds like TERMEN "de horizonafstand".
- **de metaallijnen (metal lines)**: accepted; the usual Dutch astronomers' word (cf. "metaalarm", "metalliciteit"), with the English in brackets. Only the word order of that sentence needs care (#5).
- **de logaritmische helling (logarithmic slope)**: accepted; "helling" is the term for slope on the 8.902 pages (galaxy-observations "de helling aan de zwakke kant").
- **de trapeziumregel (trapezoid rule)**, **de regel van Simpson (Simpson's rule)**: accepted; main list ("trapezoidal rule | de trapeziumregel") and the "van" form of STIJL §2.
- **de schijnbare diameter (apparent diameter)**: accepted; the standard Dutch term (as "de schijnbare helderheid / magnitude" on earlier pages).
- **het tijdperk (epoch)**: acceptable. "Epoch" here is a moment rather than an era, so "het tijdstip" would be slightly more exact, but "het tijdperk (epoch)" is already used on the reviewed lessons and is understood in cosmology; keep it for consistency.
- **de massa-energie (mass-energy)**: accepted; standard Dutch.
- **de babyfoto / "Babyfoto's"**: accepted; natural Dutch for MIT's "baby pictures", quotes kept as in English.
- **de sterrenschijf** (stellar disc): accepted; good Dutch, no bracket needed for an ordinary compound.
- **storingen (perturbations)**: accepted; TERMEN "de storing" and "de lineaire storingstheorie", and the reviewed 8.286 pages use "storing (perturbation)" 17 times. "ze" for "een storing" is right.
- **unit "graden"**: accepted ("degrees" is a word, not a symbol; 26 other Dutch boxes do the same). "arcmin" in the unit attribute and "boogminuut / boogseconden" in prose follow the TERMEN arcsec row.
- **"leestekst N, vergelijking (…), pagina …"**: accepted, as on Problem Sets 3 and 7: it keeps the reading number that matches `cite="readingN"`, and writes "vergelijking" and "pagina" out (STIJL §5a). Turning "(reading 2, eq. (311), p. 70)" into "zoals in leestekst 2, …" after "schaalfactoren (scale factors)" rightly avoids two stacked brackets.
- Also good: "het uitdijingstempo (expansion rate)" (decision 26), "de werkzame doorsnede (cross-section)" (decision 18) next to "de dwarsdoorsnede" of the tube (a cut, as TERMEN asks), "de Hubblestroming (Hubble flow)", "de terugwijksnelheid (recession speed)", "het stralingstijdperk (radiation era)", "materiegedomineerd (matter dominated)", "een grote cluster van sterrenstelsels" (decision 12), "het oplossend vermogen (resolution)", "Toon aan", "Bepaal", "Druk … uit in", "Controleer de uitkomst", "3,9 keer zo klein", "3,03 keer zo groot", "negen keer zo groot", "had het stralingstijdperk nog maar kort achter zich".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, second paragraph, "Wij kiezen ze, zeggen dat waar ze staan, en de vakken controleren onze keuzes." | minor | "zeggen dat waar ze staan" is a calque of "say so where they stand" and reads as "say that where they are". | "Wij kiezen ze, vermelden dat op de plek waar ze staan, en de vakken controleren onze keuzes." |
| 2 | "Zo geef je antwoord", first paragraph, "(een kort programma, een rekenblad, een rekenmachine met een integratietoets)" | minor | "rekenblad" is mainly Belgian Dutch (Netherlands: "spreadsheet"), and "integratietoets" is not an existing word (it also suggests "test"). | "(een kort programma, een spreadsheet, een rekenmachine die kan integreren)" |
| 3 | "Het modelheelal", "Straling zou de antwoorden daar minder dan 0,1% veranderen." | minor | A change by an amount needs "met" in Dutch. | "Straling zou de antwoorden daar met minder dan 0,1% veranderen." |
| 4 | Opgave 1, statement, "Noem het dichtere stelsel (met de kleinere roodverschuiving) stelsel 1, … en het verdere stelsel 2" | minor | "het dichtere stelsel" first reads as "the denser galaxy" (dicht = dense), and "het verdere stelsel" as "the further/remaining galaxy"; only the bracket saves the meaning "nearer / farther". | "Noem het dichterbij gelegen stelsel (met de kleinere roodverschuiving) stelsel 1, met roodverschuiving $z_1$, en het verder weg gelegen stelsel stelsel 2, met roodverschuiving $z_2$." |
| 5 | Opgave 2(b), statement, "Absorptiesystemen in quasarspectra met zware elementen, de zogenoemde metaallijnen (metal lines), komen …" | minor | "met zware elementen" attaches to "quasarspectra" (spectra with heavy elements) instead of to the absorption systems ("absorption systems of heavy elements"). | "Absorptiesystemen van zware elementen in quasarspectra, de zogenoemde metaallijnen (metal lines), komen bij $z \sim 1.5$–2,5 voor met $dN/dz \sim 2$." |
| 6 | Opgave 2(a), first hint, "Welke meebewegende oppervlakte bedekt één absorbeerder met eigenoppervlakte $\sigma$ bij roodverschuiving $z$?" | minor | Two de-nouns around "bedekt": the question can also be read as "which comoving area covers one absorber" (subject and object swapped). | "Welke meebewegende oppervlakte wordt door één absorbeerder met eigenoppervlakte $\sigma$ bij roodverschuiving $z$ bedekt?" |
| 7 | Opgave 3(c), statement, "is de horizon hier de eigenafstand (proper distance) $d_H$ …" | minor | "eigenafstand" already has its bracket in 1(c) ("De eigenafstand (proper separation)"); one bracket per term per page. | "Zoals MIT voorschrijft, is de horizon hier de eigenafstand $d_H$ die het licht heeft afgelegd vanaf het begin van het heelal tot roodverschuiving $z$." |
| 8 | Opgave 2(a) solution, "Controleer de uitkomst", "… en een lengte van één Hubblelengte, zoals in een statisch heelal." | minor | First (and only) use of the subject term "Hubblelengte" (main list) without its English bracket. | "… de absorbeerders in een buis met oppervlakte $\sigma$ en een lengte van één Hubblelengte (Hubble length), zoals in een statisch heelal." |
| 9 | Opgave 3(a), statement, "(onze waarde: een groot sterrenstelsel met zijn halo van donkere materie)" | minor | First (and only) use of "donkere materie" without its English bracket; it stands in a bracketed aside, where no bracket may go, so the aside has to become its own sentence. | "Neem voor de massa van een sterrenstelsel $M_\text{gal} = 10^{12}\,M_\odot$. Dat is onze waarde: een groot sterrenstelsel met zijn halo van donkere materie (dark matter). Neem aan dat de bol de gemiddelde dichtheid van materie heeft." |
| 10 | Opgave 1(c) solution, "Controleer de uitkomst", "omdat $H$ over het interval met $z$ toeneemt en de schatting zijn kleinste waarde gebruikt" | minor | "zijn" can point at "het interval" (the interval's smallest value) as well as at $H$; "de schatting" cannot take "zijn", which makes the reader look for another neuter noun. | "… omdat $H$ over het interval met $z$ toeneemt en de schatting de kleinste waarde van $H$ gebruikt." |

Note on the English page (not a finding on the Dutch): the step title "How it changes with z" (Problem 2(a) solution) writes the symbol z as plain text; per AGENTS.md it would be "How it changes with $z$". The Dutch copies it as it is.

Overall: a faithful and readable translation of a long, number-heavy set. Every statement asks what its box checks, choices and mistake notes keep their meaning, the comparatives are right ("keer zo klein / groot"), and the translator's proper/comoving vocabulary is consistent and clear. The findings are word choice (#4, the most important: "dichtere" reads as "denser"), word order (#5, #6), and term brackets (#7 to #9).

Counts: 0 errors, 10 minor.

## Resolution (2026-12-04, by the translator)

| # | What changed |
|---|---|
| 1 | Applied: "Wij kiezen ze, vermelden dat op de plek waar ze staan, en de vakken controleren onze keuzes." |
| 2 | Applied: "(een kort programma, een spreadsheet, een rekenmachine die kan integreren)". |
| 3 | Applied: "Straling zou de antwoorden daar met minder dan 0,1% veranderen." |
| 4 | Applied: "Noem het dichterbij gelegen stelsel (…) stelsel 1, …, en het verder weg gelegen stelsel stelsel 2, …". |
| 5 | Applied: "Absorptiesystemen van zware elementen in quasarspectra, de zogenoemde metaallijnen (metal lines), …". |
| 6 | Applied: "Welke meebewegende oppervlakte wordt door één absorbeerder met eigenoppervlakte $\sigma$ bij roodverschuiving $z$ bedekt?" |
| 7 | Applied: second bracket "(proper distance)" removed in 3(c). |
| 8 | Applied: "één Hubblelengte (Hubble length)". |
| 9 | Applied: aside made its own sentence: "… $M_\text{gal} = 10^{12}\,M_\odot$. Dat is onze waarde: een groot sterrenstelsel met zijn halo van donkere materie (dark matter). Neem aan dat de bol de gemiddelde dichtheid van materie heeft." |
| 10 | Applied in substance, with words instead of maths: "… en de schatting de kleinste waarde van de Hubbleparameter gebruikt". The suggested "$H$" would add an inline formula the English lacks, which parity rejects (it did in the first draft). |

parity.py: OK. spotcheck.py: one false positive (step title "Hoe het met z verandert" copies the English plain-text title). status: draft.
