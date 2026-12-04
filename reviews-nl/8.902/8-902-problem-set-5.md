Reviewer: Claude Opus 5.5. Pair: content/year-5/8.902/8-902-problem-set-5.mdx / content-nl/year-5/8.902/8-902-problem-set-5.mdx.

First I checked, part by part, that every Dutch statement still asks what its answer box checks. 1(c) asks for today's $\eta$ (tolerance 1%); 1(d) for $M_T$ in units of $10^{12}\,M_\odot$ and $M_T/L$ in solar units; 1(e) for the Milky Way's halo radius $R$ in kpc, with half the mass of (d) and $v_c = 220$ km/s, and the corrected formula without the 2; 1(f) for the greatest separation in kpc, the age of the universe then in Gyr and the time from now until the collision in Gyr; 2(a) for $D_L(z = 1)$ in Mpc for the three models, in the same order; 2(b1) for $\mu_\text{cosmo}(z = 0.5)$ in the flat $\Omega_M = 0.3$ model and $\sigma_{20}$ at $\alpha = \beta = 1$; 2(b3) for how much smaller $\mu_\text{cosmo}$ at $z = 1$ is with $\Omega_M = 0.5$ than with 0.3 (a positive number, matching the box label "$\mu_\text{cosmo}(0.3) - \mu_\text{cosmo}(0.5)$"); 2(c) and 2(d) choices keep their order and their right/wrong status (the dust choice 3, the "flat within 1σ" choice 2, the "about 1.4 per unit" choice 3). Ids, `value`, `tolerance`, `scale`, `calc`, `answer` and the mistake value/tolerance/calc of `p1-halo` are unchanged. The one mistake note says what the English says, has no term bracket and leaks nothing new. The hints leak nothing the English hints do not.

Parity: `8-902-problem-set-5: OK`. No em dashes. Prose numbers in Dutch notation ("0,25", "-1,5", "8,26 Gyr", "0,6 magnitude", "2,3; 6,2 en 11,8", the table with decimal commas, plot labels "vlak (0,3; 0,7)", "Ω_M = 0,29"); numbers inside `$…$` and attributes untouched.

Spot-check script, judged:
- "bracket 'magnitude (onze lezing)' is not at the first use": false positive. "(onze lezing)" is the English "(our reading)", not a term bracket.
- Step title "A en B wegwerken" (plain A, B): copies the English title "Removing A and B" (see the note on the English page at the end). Not a finding on the Dutch.

Translator's choices, judged:
- **het timingargument (timing argument)**: accepted. Dutch astronomers use the English word "timing" here, and the compound is written as one word like other loan compounds; bracket in the summary, at the first use.
- **de hinderparameters (nuisance parameters)**: accepted. "Hinderparameter" is the term Dutch statistics teaching uses; the quotes around "hinderparameters" in the body follow the English quotes, and the bracket is in the summary.
- **het fitprogramma voor lichtkrommen (light-curve fitter)**: accepted; the reviewed 8.286 supernova-evidence page already writes "de fitprogramma's SALT2/SALT3".
- **de rekfactor (stretch)**: accepted. It says what the stretch is (a stretching of the light curve in time); "rekfactor" also appears in 18.06 for a stretch factor, but there is no confusion across courses.
- **de vormparameter (shape parameter) / de kleurparameter (colour parameter)**: accepted. Rendering "a shape (stretch) parameter $s$" as "een vormparameter (shape parameter) of rekfactor (stretch) $s$" keeps both names without stacking brackets.
- **de intrinsieke spreiding (intrinsic scatter)**: accepted; matches TERMEN ("een spreiding van x") and reads naturally.
- **de gewogen lineaire kleinstekwadratenfit (weighted linear least-squares fit)**: accepted; built like TERMEN "de kleinstekwadratenlijn", "de kleinstekwadratenoplossing" and "de fit".
- **de Markovketen-Monte-Carlomethode (Markov chain Monte Carlo)**: accepted; the hyphens follow decision 1 (a name of several words). Long, but correct and clear.
- **het rooster (grid)**: accepted; TERMEN "array / grid → het rooster", and "de roosterpunten" in the choice reads well.
- **de vertragingsparameter (deceleration parameter)**: accepted; TERMEN (frw-metric-expansion).
- **grijs stof (grey dust)**: accepted; the reviewed 8.286 supernova-evidence page has "Grijs" stof.
- **de verroding (reddening)**: accepted; TERMEN (supernova-evidence). Only the verb form in a quiz choice needs care (#13).
- **het keerpunt (turnaround)**: accepted (main list, "?" row); the bracket is rightly in the prose after the step title "Het keerpunt", not in the heading.
- **de middelpuntsom (midpoint sum)**: accepted; it is a sum, not the rule, and the 18.01 pages use "middelpuntsregel (midpoint rule)" for the rule, so the two fit.
- **de bisectiemethode (bisection)**: accepted; standard Dutch numerical-analysis term ("halveringsmethode" would also do).
- **de driejaarssteekproef**: accepted; a transparent compound for "three-year sample", and the survey name stays English.
- **"de systematische vertekening" (bias of a fit)**: accepted. It is statistical bias, not galaxy bias (decision 21 keeps *bias* only for the latter), and it stands in a bracketed aside, where no English bracket may go. "Systematische" makes clear it is not a random error.
- **de Lokale Groep (Local Group)**, **het Andromedastelsel (Andromeda galaxy)**: accepted; the High School pages use the same names, and "Melkweg (Milky Way)" follows Problem Sets 3 and 7.
- Also good: "het uitdijingstempo (expansion rate)" (decision 26), "de massa-lichtverhouding" (main list), "de blauwverschuiving" (TERMEN), "Toon aan", "Bepaal", "Controleer de uitkomst", "een spreiding van 0,1 tot 0,2 magnitude", "het nulpunt $M$", "de gemeten kleuren hebben hun eigen fouten, die het schijnbare verband … verzwakken" (the "die" clause is unambiguous), and the bracketed aside of 1(e)'s Check turned into its own sentence so that "snelheidsdispersie (velocity dispersion)" could keep its bracket.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary, "dat de Melkweg … behandelt als een klein gesloten heelal (closed universe) …; … in vlakke, open en gesloten heelallen (flat, open and closed universes)" | minor | "closed universe" gets an English bracket twice in one sentence (one bracket per term per page). | "… behandelt als een klein gesloten heelal om de Lokale Groep (Local Group) te wegen; … met lichtkrachtafstanden (luminosity distances) in vlakke, open en gesloten heelallen (flat, open and closed universes), …" (drop the first bracket; the second covers it). |
| 2 | Opgave 1, statement, "Cepheïden (Cepheid variables) plaatsen M31 …" | minor | TERMEN (evidence-for-the-big-bang) writes "de cepheïde" in lower case, as the 8.286 and High School pages do. | "Cepheïden" → "cepheïden": "… 121 km/s. Metingen aan cepheïden (Cepheid variables) plaatsen M31 op een afstand van ongeveer 700 kpc." (or, keeping the sentence start, "De cepheïden (Cepheid variables) plaatsen M31 …"). |
| 3 | 1(b) solution, "Controleer de uitkomst", "Eenheden: $A^3/B^2$ heeft m³/s², de eenheden van $GM$." | minor | "heeft m³/s²" lacks its noun; reads as a calque. | "Eenheden: $A^3/B^2$ heeft de eenheid m³/s², de eenheid van $GM$." |
| 4 | 1(d) solution, step title "Massa en lichtkracht" | minor | The step computes the ratio ("Mass to light"); "Massa en lichtkracht" sounds like two separate quantities. | Step title "De massa-lichtverhouding". |
| 5 | 1(e), mistake note, "Daarin zit de formule van het blad van MIT, …" | minor | "Daarin zit" ("in it sits") is vague for "That uses". | "Dat antwoord gebruikt de formule van het blad van MIT, M(<R) = v_c²R/(2G). Voor een bolvormige halo geldt v_c² = GM(<R)/R precies, zonder de 2, en dat halveert de straal." |
| 6 | 2(a), statement, "… $(0.3, 0.7)$, $(1.2, 0)$ en $(0.3, 0)$ (tolerantie elk 1%)." | minor | "tolerantie elk 1%" is broken word order. | "… (elk met tolerantie 1%)." |
| 7 | 2(b1) solution, "Controleer de uitkomst", "Bij $z = 0.5$ zou de wet van Hubble alleen $D = 2111$ Mpc en $\mu = 41.62$ geven" | minor | "alleen" after the subject first reads as "would only give" instead of "Hubble's law alone would give". | "Bij $z = 0.5$ zou de wet van Hubble op zichzelf $D = 2111$ Mpc en $\mu = 41.62$ geven: …" |
| 8 | 2(b2), first hint, "Dan blijft er een eendimensionale zoektocht over $\Omega_M$ over." | minor | "over … over" (preposition and particle) reads clumsily; one searches "naar" a value. | "Dan blijft er een eendimensionale zoektocht naar $\Omega_M$ over." |
| 9 | 2(b2), second hint, "… maakt het laten groeien van die twee elke $\sigma_i$ groter en verlaagt het $\chi^2$, zonder dat de gegevens beter worden gefit." | minor | Nominal "het laten groeien" and the second "het" (subject or article?) make the sentence hard to parse. | "Waarom helpt het om de $\sigma_i$ vast te houden? $\alpha$ en $\beta$ staan ook in de noemer: als je ze laat groeien, wordt elke $\sigma_i$ groter en daalt $\chi^2$, zonder dat de fit de gegevens beter beschrijft." |
| 10 | 2(b2) plot caption, last sentence, "…, en bij elk ervan komt de intrinsieke spreiding van 0,10." | minor | The separable verb "bijkomen" lost its particle: "komt bij elk ervan" means "comes to each", not "is added to each". | "… tot 0,20 bij $z = 1$, en bij elk daarvan komt de intrinsieke spreiding van 0,10 nog bij." |
| 11 | 2(c), statement, "Hoe zou intergalactisch stof de vergelijking van onderdeel (a) veranderen, …" | minor | In a page full of formulas "de vergelijking van onderdeel (a)" first reads as "the equation of part (a)", not "the comparison". | "Hoe zou intergalactisch stof het vergelijken van de krommen van onderdeel (a) veranderen, en waarom was het een zorg?" |
| 12 | 2(c), first choice, "Stof verroodt verre supernovae, waardoor ze helderder lijken …" | minor | The verb "verroden" is barely used in Dutch (the noun "verroding" is the term). | "Stof maakt verre supernovae roder, waardoor ze helderder lijken dan ze zijn, dus hun afstanden komen te klein uit en een echte versnelling wordt verborgen." |
| 13 | 2(c) solution, "Het effect", "Verdere supernovae schijnen door meer intergalactische ruimte, …" | minor | "Verdere supernovae" first reads as "further (additional) supernovae", the trap of Problem Set 4 #4 ("het verdere stelsel"). | "Supernovae die verder weg staan, schijnen door meer intergalactische ruimte, dus de extra verzwakking groeit met $z$." |
| 14 | 2(d), first hint, "Laat de hoek van het vlak weg waar het model geen oerknal heeft" | minor | On this page "vlak" mostly means "flat"; "de hoek van het vlak" can be misread. | "Laat de hoek van het parametervlak weg waar het model geen oerknal heeft: …" |
| 15 | 2(d), first choice question (p2-flat), third choice, "…, dus deze supernovae alleen bewijzen dat het heelal vlak is, …" | minor | "alleen" can read as "only prove" instead of "these supernovae alone prove"; also the inverted order after "dus" is more natural. | "Het minimum ligt precies op de vlakke lijn, dus bewijzen deze supernovae op zichzelf al dat het heelal vlak is, en er is geen andere meting nodig." |

Note on the English page (not a finding on the Dutch): the step title "Removing A and B" (Problem 1(a) solution) writes the symbols A and B as plain text; per AGENTS.md it would be "Removing $A$ and $B$". The Dutch copies it as it is ("A en B wegwerken").

Overall: a faithful, careful translation of a long set with many numbers. Every statement asks what its box checks, the choices keep their meaning and order, the comparatives and signs are right ("kleiner is in … dan in …", "0,33 magnitude boven en 0,22 magnitude onder"), and the term choices are consistent with TERMEN and the 8.286 supernova page. The findings are small: a doubled bracket (#1), the lower-case "cepheïde" (#2), and a few ambiguous or clumsy phrasings (#7, #11, #13 and #15 matter most, since they can be misread).

Counts: 0 errors, 15 minor.

## Resolution (2026-12-04, by the translator)

| # | What changed |
|---|---|
| 1 | Applied: first bracket "(closed universe)" removed from the summary; "(flat, open and closed universes)" covers it. |
| 2 | Applied: "De cepheïden (Cepheid variables) plaatsen M31 …" (lower case). |
| 3 | Applied: "Eenheden: $A^3/B^2$ heeft de eenheid m³/s², de eenheid van $GM$." |
| 4 | Applied: step title "De massa-lichtverhouding". |
| 5 | Applied: mistake note now starts "Dat antwoord gebruikt de formule van het blad van MIT, …". |
| 6 | Applied: "(elk met tolerantie 1%)". |
| 7 | Applied: "zou de wet van Hubble op zichzelf $D = 2111$ Mpc en $\mu = 41.62$ geven". |
| 8 | Applied: "Dan blijft er een eendimensionale zoektocht naar $\Omega_M$ over." |
| 9 | Applied: "$\alpha$ en $\beta$ staan ook in de noemer: als je ze laat groeien, wordt elke $\sigma_i$ groter en daalt $\chi^2$, zonder dat de fit de gegevens beter beschrijft." |
| 10 | Applied: "… en bij elk daarvan komt de intrinsieke spreiding van 0,10 nog bij." |
| 11 | Applied: "Hoe zou intergalactisch stof het vergelijken van de krommen van onderdeel (a) veranderen, …". |
| 12 | Applied: "Stof maakt verre supernovae roder, …". |
| 13 | Applied: "Supernovae die verder weg staan, schijnen door meer intergalactische ruimte, …". |
| 14 | Applied: "Laat de hoek van het parametervlak weg …". |
| 15 | Applied: "…, dus bewijzen deze supernovae op zichzelf al dat het heelal vlak is, …". |

parity.py: OK. spotcheck.py: two false positives ("magnitude (onze lezing)" is an aside, not a term bracket; step title "A en B wegwerken" copies the English plain-text title). status: draft.
