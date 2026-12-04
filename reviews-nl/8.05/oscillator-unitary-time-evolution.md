Reviewer: Opus. Pair: content/year-3/8.05/oscillator-unitary-time-evolution.mdx / content-nl/year-3/8.05/oscillator-unitary-time-evolution.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eleven Formula labels and the `\text{}` words, the factorised oscillator, the spectrum from norms (both bullets), the ground state and number states, the postulate of unitary time evolution with its consequences, the derivation of the Schrödinger equation, the worked example (problem and three steps) and the summary. Meaning and order match the English apart from finding 1; quiz choices keep their order and stay right or wrong in the same way. The physics wording is right: "alleen die combinatie is het kwadraat van een lengte", "de norm van $a$ werkend op die toestand is $0$ maal zijn norm", "dus alleen bij $N = 0$ kan een toestand worden vernietigd", "met een unieke oplossing op de constante $N_0$ na", "waarbij de geadjungeerde door de tijdsafgeleide heen gaat", "bevat niet meer en niet minder dan unitaire tijdsevolutie". Numbers are in Dutch notation (2,5; 1,5; 0,5; −0,5). `\text{for all }` became `\text{voor alle }`. Terms match TERMEN: "de hamiltoniaan", "de annihilatieoperator", "de creatieoperator", "de aantaloperator", "de plaatsrepresentatie", "de nulvector", "kwadratisch integreerbaar", "de vergelijking van Schrödinger". parity.py: OK.

spotcheck.py hits:
- Line 3 "de vergelijking van Schrödinger die Dirac in zijn leerboek geeft" (summary; the same in the intro): "die" may attach to "de vergelijking" or "de afleiding"; context makes clear the derivation is meant and both nouns are "de". Acceptable; "de afleiding die Dirac in zijn leerboek van de vergelijking van Schrödinger geeft" would remove the doubt.
- Lines 97, 107, 111 (label "De hamiltoniaan uit U", title "... en H uit U", step "(a) Verwachtingswaarde van x"): plain maths copied from the English (see the note below).

Terms asked about:
- "de aantaltoestanden (number states)" and "de aantaloperator": accepted, consistent with TERMEN (`number-operator`).
- "het aantal" for a state's number: accepted where it counts quanta ("De toestand met aantal 0", "één per aantal", "gehele aantallen"). Where the number is hypothetically non-integer it clashes, because "aantal" means a count: see finding 3.
- "de eenheidssfeer (unit sphere)": accepted for the set of unit vectors in an abstract state space (Dutch mathematics uses "sfeer" for $S^n$). TERMEN's 18.02 rule ("het boloppervlak met straal één", "de eenheidsbol" only for the solid) is for 3D geometry; add a note that "de eenheidssfeer" is used for unit vectors in a vector space.
- "de tijdsevolutieoperator", "de unitariteit (unitarity)": accepted.
- "de sandwichredenering": acceptable (an English-flavoured coinage, as in the lecture); give it the English bracket "(sandwich argument)" so the reader can link it to the lecture (finding 7).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary, last clause: "en iħ maal die afgeleide is een hermitische (Hermitian) operator" | error | English "iħ times it", where "it" is the derivative times U† (Λ). "die afgeleide" points to dU/dt alone, and iħ dU/dt is not Hermitian (nor the Hamiltonian). | "en iħ maal dat product is een hermitische (Hermitian) operator" |
| 2 | Unitaire tijdsevolutie, bracket after Inverse en geadjungeerde: "(Het transcript zegt hier ... de eigenschap die wordt gebruikt is unitariteit (unitarity).)" | minor | A term bracket inside a bracketed aside (binding rule). | Drop the outer brackets: "Het transcript zegt hier op pagina 20 "omdat de operator hermitisch is"; de eigenschap die wordt gebruikt is unitariteit (unitarity)." |
| 3 | Het spectrum uit de normen: "Neem aan dat er een energie-eigentoestand $\psi_E$ bestaat, niet nul, met aantal $N_E$"; second bullet: "een toestand bij een niet-geheel aantal"; summary: "een niet-geheel aantal verlagen" | minor | "aantal" is a count, so "een niet-geheel aantal" reads as a contradiction; the English "number eigenvalue" is also lost in the first sentence. | "met eigenwaarde $N_E$ van de aantaloperator"; "een toestand bij een niet-gehele eigenwaarde"; summary: "een niet-gehele eigenwaarde verlagen" |
| 4 | Het spectrum uit de normen, first bullet: "daalt het verlagen via $N_E - 1, \dots, 1, 0$" | minor | "het verlagen daalt" (the lowering descends) is awkward. | "gaat het verlagen stap voor stap omlaag via $N_E - 1, \dots, 1, 0$" |
| 5 | After De grondtoestand: "de keuze $N_0 = \dots$ normeert hem" | minor | The last noun is "een unieke oplossing" (feminine), so "hem" has no clear antecedent. | "de keuze $N_0 = \dots$ normeert die oplossing" |
| 6 | Unitaire tijdsevolutie, last bullet: "en omdat $U$ unitair is, neemt het ook de geadjungeerde" | minor | Calque of "it also takes the adjoint"; unclear in Dutch. | "en omdat $U$ unitair is, levert het ook de geadjungeerde op" |
| 7 | De quantumoscillator, gefactoriseerd: "en de sandwichredenering laat zien waarom" | minor | A coined subject term without the English bracket. | "en de sandwichredenering (sandwich argument) laat zien waarom" |
| 8 | Het spectrum uit de normen, after Aantaltoestanden: "De toestandsruimte valt uiteen in ..." | minor | First use of the subject term "toestandsruimte" (state space) on the page, without its bracket. | "De toestandsruimte (state space) valt uiteen in ..." |
| 9 | De vergelijking van Schrödinger, last paragraph: "in de praktijk kent men de energie van een systeem, bedenkt men $H$, en moet men ..." | minor | "men" right after "Je kunt ... lezen" and "wie $U$ kent"; STIJL asks for "je". | "in de praktijk ken je de energie van een systeem, bedenk je $H$ en moet je ..." |
| 10 | Uitgewerkt voorbeeld, step (b): "voor toestanden die alleen fasen oppikken" | minor | "oppikken" is a calque of "pick up". | "voor toestanden die alleen een fase krijgen" |

Note for the English page (plain-text maths): the Formula label "The Hamiltonian from U", the WorkedExample title "A superposition of the two lowest states, and H from U" and the step title "(a) Expectation of x" have maths outside `$…$`; the Dutch copies them.

Overall: a careful translation of the oscillator algebra and Dirac's derivation, with correct terms and numbers. One error: the summary's "iħ maal die afgeleide" makes the derivative alone Hermitian instead of the product with U†. The other findings are style: a stacked bracket, "aantal" where the number is non-integer, two calques, two missing English brackets and "men" for "je".

## Resolution (2026-12-04, by the translator)

1. Applied (error): summary "en iħ maal dat product is een hermitische (Hermitian) operator".
2. Applied: the outer brackets around the transcript remark dropped, so "unitariteit (unitarity)" is no longer a bracket inside a bracketed aside.
3. Applied, and extended at the orchestrator's request ("eigenwaarde (van de aantaloperator)" wherever the number may be non-integer; "het aantal" only for counts of quanta): "met eigenwaarde $N_E$ van de aantaloperator"; "een toestand bij een niet-gehele eigenwaarde"; summary "een niet-gehele eigenwaarde verlagen"; also "Verhogen is **veilig**: de eigenwaarde groeit", "voordat hij een negatieve eigenwaarde bereikt" and quiz 2 explanation "dus de eigenwaarde zakt uiteindelijk onder nul". "aantal" stays in "De toestand met aantal 0", "zijn aantal is 0", "het aantal 1", "één per aantal" and "gehele aantallen".
4. Applied: "gaat het verlagen stap voor stap omlaag via $N_E - 1, \dots, 1, 0$".
5. Applied: "normeert die oplossing".
6. Applied: "levert het ook de geadjungeerde (adjoint) op".
7. Applied: "de sandwichredenering (sandwich argument)".
8. Applied: "De toestandsruimte (state space) valt uiteen ...".
9. Applied: "in de praktijk ken je de energie van een systeem, bedenk je $H$ en moet je ...".
10. Applied: "voor toestanden die alleen een fase krijgen".

The spotcheck note on "die Dirac in zijn leerboek geeft" was marked acceptable and is left as it is; lines 97, 107 and 111 are plain maths copied from the English.

parity.py: OK. spotcheck.py: only the hits above (no real ones). status: draft.
