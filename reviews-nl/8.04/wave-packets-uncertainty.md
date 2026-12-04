Reviewer: Opus. Pair: content/year-2/8.04/wave-packets-uncertainty.mdx / content-nl/year-2/8.04/wave-packets-uncertainty.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, all eleven Formula labels, the Plot (yLabel and caption), the four-step recipe, the worked example (problem and four steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way ("Ze verdubbelt" refers correctly to "de breedte"). The orchestrator's dollar fixes are mirrored: the labels "Breedte in $x$ maal breedte in $k$" and "Het vrije pakket op tijdstip $t$" and the Plot caption carry the same maths in dollars as the English. Terms follow the term extract and 8.05: "het golfpakket (wave packet)", "de onbepaaldheidsrelatie (uncertainty principle)" and "de onbepaaldheden (uncertainties)" (decision 29), "de Gaussische functie (Gaussian)", "de kansdichtheid", "de groepssnelheid", "de Fourier-getransformeerde" for the function and "de Fouriertransformatie" for the operation, "het pakket loopt uit" in the title. Pronouns are right ("de Gaussische functie ... dat ze van vorm verandert", "het pakket ... zijn vorm", "de piek ... Zijn centrale piek" for Ψ as het pakket). parity.py: OK. spotcheck.py: no hits.

The translator's questions:
- `\text{ is reëel precies als }`: accepted. These are stand-alone words in a formula, which STIJL §3 translates; it is not a subscript label.
- "volgens het superpositiebeginsel" for "by superposition": accepted; it is the standard Dutch phrase and says the same.
- "voldoet niet aan de voorwaarde" for "fails the test": accepted (orchestrator rule: "fails" is "voldoet niet").
- New terms "de inversiestelling van Fourier", "de Fourierrepresentatie", "de nulpunten", "de ondergrens", "de tijdschaal", "de breedteparameter": all accepted. "de tijdschaal (time scale)" bracketed first in the Samenvatting is acceptable: before that it occurs only in the flashcards and a Formula label.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Een pakket en zijn Fouriertransformatie, "Om dat in te zien, neem je de complex geconjugeerde (complex conjugate) van $\Psi(x, 0)$ pas je $k \to -k$ toe" | minor | A word is missing: two main clauses run together without "en", so the sentence does not parse. | "Om dat in te zien, neem je de complex geconjugeerde (complex conjugate) van $\Psi(x, 0)$ en pas je $k \to -k$ toe in de integraal ..." |
| 2 | Een pakket en zijn Fouriertransformatie, "Volgens de stationaire fase (stationary phase) ligt $\Psi(x, 0)$ dan gecentreerd" | minor | "Volgens de stationaire fase" reads as if a phase said something; the English means the stationary-phase argument, which the earlier Dutch 8.04 pages call "het argument van de stationaire fase". | "Volgens het argument van de stationaire fase (stationary phase) ligt $\Psi(x, 0)$ dan rond $x = 0$ ..." |
| 3 | Intro "(Fourier integrals)" ("de Fourierintegralen") | minor | The 8.04 additions in TERMEN.md fix "Fourier integral" as "de integraal van Fourier" (decision 1), used on the reviewed schrodinger-equation page. (See the term-list note in the report: the compounds "Fourierpaar" and "Fourierrepresentatie" in this batch argue for "Fourierintegraal" instead; either way one form.) | "zetten deze aantekeningen een factor $1/\sqrt{2\pi}$ voor de integralen van Fourier" |
| 4 | Waarom Δx Δk ≈ 1: "Dus $\Psi(x, 0)$ is alleen van betekenis voor $|x|$ tot een zekere $x_0$" | minor | "van betekenis" means "significant/meaningful"; the English "appreciable" is about size. | "Dus $\Psi(x, 0)$ is alleen aanzienlijk voor $|x|$ tot een zekere $x_0$ ..." |
| 5 | Waarom Δx Δk ≈ 1, "Dit is nog geen quantummechanica ...: het is een eigenschap van Fouriertransformaties (Fourier transforms)" | minor | Bracket comes late. The first body use is the heading "Een pakket en zijn Fouriertransformatie"; by the confirmed bracket rule (heading first, bracket in the next label) it belongs in the next label. | Label: "Een golfpakket en zijn Fouriertransformatie (Fourier transform)"; here plain "een eigenschap van Fouriertransformaties". |
| 6 | Waarom Δx Δk ≈ 1, after the flat distribution: "een constante van de orde van een paar" | minor | Calque of "of order a few"; not idiomatic Dutch. | "een constante van de orde van enkele eenheden" |
| 7 | Hoe lang een pakket zijn vorm behoudt: "Op hetzelfde neer komt $\frac{\Delta p}{m}t \ll \Delta x$" and "werkend over een tijd" | minor | Odd word order for "Equivalently"; "werkend over een tijd" is a calque of "acting over time". | "Dat komt neer op $\frac{\Delta p}{m}t \ll \Delta x$ ..."; "zodra die spreiding in de loop van de tijd een spreiding in de plaats oplevert ..." |
| 8 | "Op $t = 0$ heeft een pakket de vorm" and step 3 "gaat op $t = 0$ over in $\Psi(x, 0)$" | minor | STIJL §4: a moment in time is "bij t = …", never "op". | "Bij $t = 0$ heeft een pakket de vorm"; "en gaat bij $t = 0$ over in $\Psi(x, 0)$" |
| 9 | Flashcard 3 "hang aan elke vlakke golf $e^{-i\omega(k)t}$" and Samenvatting "hang $e^{-i\omega(k)t}$ aan elke vlakke golf" | minor | "aanhangen" is a calque of "attach" (the same wording was changed on the reviewed schrodinger-equation page); the factor multiplies each wave. | "vermenigvuldig elke vlakke golf met $e^{-i\omega(k)t}$, met $\omega = \hbar k^2/(2m)$"; "vermenigvuldig elke vlakke golf met $e^{-i\omega(k)t}$ en integreer terug" |

Note on the English page: no maths as plain text remains in its Formula labels, Plot caption, Step titles or WorkedExample title.

Overall: a faithful and readable translation with correct physics; the reality condition, the Δx Δk argument, the shape-change estimate and the recipe come across exactly, and every number in the worked example is unchanged. There are no errors. The minor findings are one missing "en", a few calques, the "op t = 0" phrasing, one late bracket and the Fourier-integral term.

## Resolution (2026-12-04, by the translator)

1. Applied: "neem je de complex geconjugeerde (complex conjugate) van $\Psi(x, 0)$ en pas je $k \to -k$ toe in de integraal".
2. Applied: "Volgens het argument van de stationaire fase (stationary phase) ligt ...".
3. Applied (orchestrator decision: "de integraal van Fourier"): "voor de integralen van Fourier".
4. Applied: "is alleen aanzienlijk voor $|x|$ tot ...".
5. Applied: the bracket moved to the label "Een golfpakket en zijn Fouriertransformatie (Fourier transform)"; the prose now reads "een eigenschap van Fouriertransformaties".
6. Applied: "een constante van de orde van enkele eenheden".
7. Applied: "Dat komt neer op $\frac{\Delta p}{m}t \ll \Delta x$"; "zodra die spreiding in de loop van de tijd een spreiding in de plaats oplevert".
8. Applied: "Bij $t = 0$ heeft een pakket de vorm"; "en gaat bij $t = 0$ over in $\Psi(x, 0)$".
9. Applied in flashcard 3 and the Samenvatting: "vermenigvuldig elke vlakke golf met $e^{-i\omega(k)t}$ ...".

The orchestrator's dollar-maths changes to the labels and the caption are kept. translatedFrom refreshed. parity.py: OK. spotcheck.py: no hits. status: draft.
