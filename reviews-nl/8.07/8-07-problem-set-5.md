Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/8-07-problem-set-5.mdx / content-nl/year-4/8.07/8-07-problem-set-5.mdx.

**Answer boxes first.** Part by part, every Dutch statement asks what its box checks: 2(a) $A$ in terms of $V_0$ and $V(z)$ on the positive $z$ axis for $z > 0$, in closed form (both boxes said to be our addition); 2(b) $C$ as a formula and $C$ for $R = 10$ cm in pF, with the given $\varepsilon_0$; 3(a) the relation between $C^{(2)}_{ij}$ and $Q_{ij}$ (choice order kept); 3(b) $Q_{zz}$, $V_{\text{quad}}(r, \theta)$ and the quadrupole term on the axis at $r = 20$ cm in volts; 3(c) when $Q_{ij}$ is the same about every origin (choice order kept, "allebei nul" third); 3(d) $O_{zzz}$ and $V_{\text{oct}}(r, \theta)$; 4(a) $d_{31}$ as a decimal; 4(b) $Y_{\ell\ell}$ (choice order kept) and $c$ in $Y_{33}$ as a decimal; 4(c) $P_4$ typed in $x = \cos\theta$; 5(a) $E_r$ and $E_\theta$ with $\vec p$ along $z$; 5(b) the constant $c$; 5(c) the limit of the surface term (choice order kept). Ids, values, units, tolerances, expr, vars, names, choice order and mistake expressions are unchanged. Every mistake note still explains its own wrong expression, and none carries an English-term bracket. "Zo geef je antwoord" keeps the typing names (`pi`, `eps0`, `th`, `V0`).

Then the language: frontmatter, introduction, "Zo geef je antwoord", the notation paragraph, every Exercise and Step title, the Formula labels, hints, solutions and mistake notes. Terms follow the term extract and the earlier 8.07 pages: "de multipoolontwikkeling (multipole expansion)", "de Legendrereeks (Legendre series)", "de bolfuncties (spherical harmonics)", "de spoorloze symmetrische tensoren (traceless symmetric tensors)", "de octupoolterm (octopole term)" and "het octupoolmoment (octopole moment)" (the main list's "de octupool"), "de testfunctie (test function)", "de distributie (distribution)", "de elektrische veldconstante (electric constant)", "de graad (degree)", "het spoor (trace)", "de rang (rank)", "de hoofdterm (leading term)", "de eenduidigheid (uniqueness)", "gecontraheerd (contracted)", "de complex geconjugeerde (complex conjugate)", "genormeerd (normalised)", "de partiële integratie (integration by parts)", "de oppervlakteterm (surface term)", "de gradiëntstelling (gradient theorem)", "de naar buiten gerichte normaal (outward normal)", "de formule van Rodrigues", "de laplaciaan", "het rechterlid", "het bonusonderdeel", and "uitwerking" is kept for Solution only. New choices judged: "de nettolading (net charge)" is right and matches the 8.02 pages; "de stelling van het gemiddelde veld" for "the average-field theorem" is clear and cannot be confused with "de middelwaardestelling" (see finding 8 for its bracket); "de afschatting" for "the bound" (label only) is the right Dutch mathematical word; "de octupool" follows the main list. Numbers in prose use the decimal comma (0,25%; 0,2%); numbers inside maths keep the point. `\text{ hier}` is rightly translated; `\text{const}` is an abbreviation that reads the same in Dutch; `V_{\text{quad}}`, `V_{\text{oct}}`, `V_{\text{dip}}`, `q_{\text{tot}}`, `\vec E_{\text{avg}}` are subscript labels and stay. Pronouns are right throughout ("de potentiaal ... hij", "de schijf ... haar", "de dipool ... zijn", "de stelling ... haar", "de integraal ... ze").

Plain maths in the English labels, titles and captions: none found.

spotcheck.py hits, judged:
- line 21/26 "met haar beide zijvlakken": refers to "de schijf"; correct.
- line 119/124 "twee machtreeksen ... gelijk zijn": no pronoun issue.
- line 300 "label has maths as plain text ['V']": the unit V outside the maths; correct as written.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Notation paragraph, "$P_\ell$ is het Legendrepolynoom ... en $Y_{\ell m}$ de standaardbolfunctie." | minor | First use of "de standaardbolfunctie" on the page has no bracket; the bracket "(standard spherical harmonic)" comes only in Opgave 4, intro ("Elke standaardbolfunctie (standard spherical harmonic) heeft ..."). | "... en $Y_{\ell m}$ de standaardbolfunctie (standard spherical harmonic)." and drop the later bracket |
| 2 | Opgave 3(a), Step "Controleer de uitkomst", "... zou alleen een constante maal $\hat n_i\hat n_i = 1$ bij de hoekfactor optellen, en die hoort bij $\ell = 0$" | minor | "die" reads as referring to "de hoekfactor" (the angular factor belongs to ℓ = 0), which is wrong; the English means the added constant. | "... bij de hoekfactor optellen, en zo'n constante hoort bij $\ell = 0$, niet bij $\ell = 2$." |
| 3 | Opgave 3(c), Solution, "**Het idee.** De verschuiving brengt de lagere momenten binnen" | minor | "brengt ... binnen" calques "brings in". | "De verschuiving haalt de lagere momenten erbij: ..." |
| 4 | Opgave 3(c), Step "Controleer de uitkomst", "In elk geval hangt het eerste moment dat niet nul is, niet af ..." | minor | "In elk geval" means "in any case / at any rate" in Dutch; the English "In each case" means "in every one of these cases". | "In elk van deze gevallen hangt het eerste moment dat niet nul is, niet af van de plaats van de oorsprong." |
| 5 | Opgave 3(d), Step "Controleer de uitkomst", "de exacte som van de vier coulombpotentialen" | minor | Decision 1 and the other Dutch pages write "Coulombpotentiaal" with a capital (25 uses). | "de exacte som van de vier Coulombpotentialen" |
| 6 | Opgave 4(a), Solution, "de contractie een product van drie inproducten" and Step title "De inproducten" | minor | First use of the subject term "het inproduct" on the page without the English bracket (STIJL.md §2). | "een product van drie inproducten (dot products)" |
| 7 | Opgave 5(b), first Hint, "... is $\int\hat n_i\hat n_j\,d\Omega$ een veelvoud van $\delta_{ij}$; zijn spoor legt het veelvoud vast." | minor | "zijn" points to "het veelvoud" (het-word), not to the integral (de integraal: haar); the English "its trace" is the integral's. | "...; het spoor ervan legt het veelvoud vast." |
| 8 | Opgave 5(b), Step "Controleer de uitkomst", "zonder een beroep te doen op de stelling van het gemiddelde veld" | minor | A subject term at its only use on the page without the English bracket. | "... op de stelling van het gemiddelde veld (average-field theorem)." |
| 9 | Opgave 5(a), "Geef zijn radiale component en zijn poolcomponent." and the mistake note "De poolcomponent heeft de factor 1/r ..." | minor | "de poolcomponent" is not a usual Dutch term (it suggests a component at the pole); Dutch texts say "de polaire component" or "de $\theta$-component"; first use also lacks a bracket. | "Geef zijn radiale component en zijn polaire component (polar component)."; mistake note: "De polaire component heeft ..." |

Overall: a faithful and accurate translation; every statement asks exactly what its box checks, and the physics in the hints, solutions and mistake notes is intact, including the sign discussion of Problem 5(c). The findings are wording points only: four late or missing term brackets (one with a better term, "de polaire component"), two ambiguous references, one calque, "in elk geval" and the capital in "Coulombpotentialen".

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: bracket "(standard spherical harmonic)" moved to the notation paragraph; the later bracket in Opgave 4 removed. |
| 2 | Applied: "en zo'n constante hoort bij $\ell = 0$, niet bij $\ell = 2$." |
| 3 | Applied: "De verschuiving haalt de lagere momenten erbij: ..." |
| 4 | Applied: "In elk van deze gevallen hangt het eerste moment ..." |
| 5 | Applied: "Coulombpotentialen". |
| 6 | Applied: "een product van drie inproducten (dot products)". |
| 7 | Applied: "...; het spoor ervan legt het veelvoud vast." |
| 8 | Applied: "de stelling van het gemiddelde veld (average-field theorem)". |
| 9 | Applied: "Geef zijn radiale component en zijn polaire component (polar component)."; mistake note "De polaire component heeft ...". |

Earlier the same day, at the coordinator's request, the plain-text maths in 10 Formula labels and the Step title "The constant A" was put between dollar signs in both languages (and in two `shown:` entries of calcs/8.07/8-07-problem-set-5.yaml), and translatedFrom was refreshed ("7aeeaefb23dd").

parity.py: OK. spotcheck.py: only false hits ("met haar beide zijvlakken" for de schijf; line 119 no pronoun; the unit V in a label; "gemiddelde veld (average-field theorem)" flagged because the plain phrase "het gemiddelde veld" occurs earlier, the theorem's name itself occurs only here). status: draft.
