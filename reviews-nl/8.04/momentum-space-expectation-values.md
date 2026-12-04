Reviewer: Opus. Pair: content/year-2/8.04/momentum-space-expectation-values.mdx / content-nl/year-2/8.04/momentum-space-expectation-values.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, all fifteen Formula labels, the delta-function and Parseval derivations, the three-dimensional paragraph, the expectation values (position, momentum, any operator, kinetic energy, angular momentum), the time dependence and commutator rules, the worked example (problem and four steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way ("Ze blijft constant" refers correctly to the expectation value). Terms follow the term extract and 8.05: "de impulsruimte (momentum space)", "de plaatsruimte (position space)", "de verwachtingswaarde (expectation value)", "de observabelen (observables)", "de stochastische variabele (random variable)", "de hermiticiteit (Hermiticity)", "de hamiltoniaan", "de identiteit van Jacobi", "de stelling van Parseval / Plancherel / Ehrenfest" (decision 1), "het impulsmoment", "de normaalverdeling", "de standaardafwijking", "de uitdrukking tussen de rechte haken" for the square bracket. parity.py: OK. spotcheck.py: no hits.

The translator's questions:
- `\text{kans op een impuls tussen } p \text{ en }`: accepted (stand-alone words, STIJL §3; no subscript label involved).
- Asides made into sentences to place brackets: accepted. "Dit is de **stelling van Parseval** (Parseval's theorem). Algemener heet ze de stelling van Plancherel (Plancherel's theorem)." keeps the meaning ("In algemenere vorm heet ze ..." would be a shade more precise, not required). "Deze toepassing is van deze pagina zelf; het is de eerste van de betrekkingen die bekendstaan als de stelling van Ehrenfest (Ehrenfest's theorem)." is fine. The boundary-term clause is accepted, with a word-order fix (finding 8).
- "**Kinetische energie** (kinetic energy; aantekeningen, pagina 5)": accepted; the orchestrator note allows a combined term-and-source bracket, and it avoids stacking.
- The bracket for "de stelling van Parseval" comes in the bold sentence right after its first label: accepted, as it is the defining sentence and directly follows.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Quiz 4, flashcard 4 (front and back), "Hoe verwachtingswaarden in de tijd veranderen" ("zonder expliciete tijdsafhankelijkheid"), the label "Tijdsafhankelijkheid van een verwachtingswaarde" and the worked example (d) | minor | TERMEN.md (8.04 and Account B additions): "de tijdafhankelijkheid", without s. Six occurrences. | "tijdafhankelijkheid" everywhere ("Tijdafhankelijkheid van een verwachtingswaarde", "zonder expliciete tijdafhankelijkheid", "de formule voor de tijdafhankelijkheid"). |
| 2 | Frontmatter summary: "en hoe snel die veranderen, ligt vast door de commutator met de hamiltoniaan" | minor | "vastliggen door" is not idiomatic; the English "is set by" is "wordt bepaald door". | "en hoe snel ze veranderen, wordt bepaald door de commutator met de hamiltoniaan." |
| 3 | Intro: "en definieert daarna de verwachte (gemiddelde) waarden van observabelen (observables) en hoe die in de tijd veranderen" | minor | The verb "finds" is dropped, so the sentence now says the lecture *defines* how they change. | "... definieert daarna de verwachte (gemiddelde) waarden van observabelen (observables) en zoekt uit hoe die in de tijd veranderen" |
| 4 | De stelling van Parseval en de impulsruimte: "Ze doet vermoeden dat je ook $|\Phi(k)|^2$ als een kans kunt lezen" | minor | First body use of "kans" carries no bracket; it comes later as "kansen (probabilities)" in Verwachtingswaarden. The bracket rules confirmed in TERMEN.md give "kans (probability)" a bracket at its first use on every page. | "... als een kans (probability) kunt lezen"; later plain "met kansen $p_1, \dots, p_n$". |
| 5 | Intro "de Fourierintegralen", Parseval section "als Fourierintegraal (Fourier integral)", "De verwachte impuls": "als Fourierintegralen van $\Psi$" | minor | The 8.04 additions in TERMEN.md fix "de integraal van Fourier" (decision 1), as on the reviewed schrodinger-equation page. (Term-list note in the report: "Fourierintegraal" fits the batch's other compounds better; either way one form.) | "als integraal van Fourier (Fourier integral)"; "als integralen van Fourier van $\Psi$"; "hebben de integralen van Fourier een factor ..." |
| 6 | Parseval section: "het gewicht van de eigentoestand van de impuls (momentum eigenstate)" | minor | Account B's 8.05 pages, the main reference for quantum terms, use "de impulseigentoestand" (13 times). | "het gewicht van de impulseigentoestand (momentum eigenstate) $e^{ipx/\hbar}$" |
| 7 | De verwachte impuls: "Om haar naar de plaatsruimte te vertalen" | minor | "haar" refers to "de verwachte impuls"; "impuls" is masculine (hem), and "haar" first suggests a feminine noun. | "Om die naar de plaatsruimte te vertalen" |
| 8 | Kinetische energie: "als je één afgeleide partieel integreert (integrate by parts) en de randtermen (boundary terms) weglaat, die nul zijn, wordt dat zichtbaar" | minor | The relative clause "die nul zijn" is separated from "de randtermen" by the verb, which reads awkwardly. | "als je één afgeleide partieel integreert (integrate by parts) en de randtermen (boundary terms), die nul zijn, weglaat, wordt dat zichtbaar" |
| 9 | Hoe verwachtingswaarden in de tijd veranderen: "de twee termen vormen dan samen een commutator (commutator)" | minor | STIJL §2: no bracket when the Dutch and English words are the same. | "... vormen dan samen een commutator" |
| 10 | Commutator rules: "ze werken op producten zoals afgeleiden" | minor | Dutch reads "zoals afgeleiden" as "such as derivatives" (products such as derivatives); the English means they act on products the way derivatives do. | "op producten werken ze net als afgeleiden" |

Note on the English page: no maths as plain text remains in its Formula labels, Step titles or WorkedExample title.

Overall: a faithful, readable translation with correct physics; the delta function, Parseval's theorem, the momentum-space wavefunction, the expectation values and the commutator formula come across exactly, and the worked example's numbers are unchanged. There are no errors. The minor findings are the s-form of "tijdafhankelijkheid", a few wording and pronoun points, one late "kans" bracket, one identical-word bracket, and two term choices to align with TERMEN.md and 8.05.

## Resolution (2026-12-04, by the translator)

1. Applied: "tijdafhankelijkheid" without the s in all six places (quiz 4, flashcard 4 front and back, the label, the section text and worked example (d)).
2. Applied: "en hoe snel ze veranderen, wordt bepaald door de commutator met de hamiltoniaan."
3. Applied: "... en zoekt uit hoe die in de tijd veranderen".
4. Applied: "als een kans (probability) kunt lezen"; the later bracket "kansen (probabilities)" is removed.
5. Applied (orchestrator decision): "als integraal van Fourier (Fourier integral)", "als integralen van Fourier van $\Psi$", "hebben de integralen van Fourier een factor".
6. Applied: "het gewicht van de impulseigentoestand (momentum eigenstate)".
7. Applied: "Om die naar de plaatsruimte te vertalen".
8. Applied: "en de randtermen (boundary terms), die nul zijn, weglaat, wordt dat zichtbaar".
9. Applied: the bracket "(commutator)" is removed.
10. Applied: "op producten werken ze net als afgeleiden".

translatedFrom checked: it is unchanged. parity.py: OK. spotcheck.py: no hits. status: draft.
