Reviewer: Opus. Pair: content/year-4/8.08/canonical-ensemble-free-energy.mdx / content-nl/year-4/8.08/canonical-ensemble-free-energy.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, three leadsTo strings), the intro, every section and heading, all fifteen Formula labels, the Plot (labels and caption), the bracketed editorial notes (the notes' "maximize" slip, "this remark is ours", "this model is our illustration"), the worked example with its four Steps, the cosmology Callout and the Summary. Every English sentence has its Dutch counterpart, except for the one meaning slip in #1. Quiz choices keep their order and stay right or wrong in the same way. The physics wording is right elsewhere: "het systeem zit bij de energie die haar minimaliseert", "A **het kleinst**", "het linkerlid ... het rechterlid", "de term via $\bar E(T)$ valt weg omdat $\tilde A$ daar stationair is", "na vermenigvuldigen met $-T$". Numbers in prose are in Dutch notation ("0,30; 0,10 en 0,03", "0; 0,020 eV en 0,050 eV", quiz choices "0,25" etc.); decimals inside `$…$` keep the point, as the course notes require. The stand-alone words in `\text{}` are translated (`\text{microkanoniek: }`, `\text{kanoniek: }`); subscript labels (`\text{bath}`, `\text{sys}`, `\text{tot}`) correctly stay. Notes citations follow the 8.044 style ("aantekeningen, pagina 2, punt ③"); `at=` attributes are unchanged. Pronouns are right: "de vrije energie ... haar", "de functie ... haar minimum", "het systeem ... zijn", "het bad ... zijn energie". spotcheck.py: no hits.

Term choices (these pages set the course's terms):
- "de toestandssom (partition function)": right; TERMEN decision 10 and all Dutch 8.044 pages.
- "het warmtebad (heat bath)", "het ideale warmtebad (ideal heat bath)", "het warmtereservoir (heat reservoir)": right; the main list gives "het warmtebad, ook: het warmtereservoir", and keeping "warmtereservoir" for the English "heat reservoir" mirrors the English exactly. "Een ideaal warmtebad" (indefinite, neuter) and "het ideale warmtebad" are correctly inflected.
- "de warmtecapaciteit (heat capacity), die Wen de soortelijke warmte (specific heat) noemt": right. Dutch "soortelijke warmte" is strictly per unit mass, so using it only as Wen's name, as the English does, is the faithful choice; the quantity itself stays "de warmtecapaciteit" as in 8.044.
- "de vrije energie van Helmholtz (Helmholtz free energy)": as in 8.044 (maxwell-relations).
- "de toestandsvergelijking van Van der Waals" (leadsTo): good Dutch for "the van der Waals equation of state" (capital "Van" without a first name is correct); see the TERMEN note in my report.
- "de evenwichtsenergie (equilibrium energy)", "de kansverdeling", "de evenredigheidsconstante", "genormeerd", "het Boltzmanngewicht", "de kettingregel (chain rule)": standard, fine.
- "de kosmische achtergrondstraling (cosmic microwave background)": as on the Dutch 8.286 pages.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, "8.08 is de tweede cursus ... een systeem dat een groot warmtebad (heat bath) op een vaste temperatuur houdt." | error | The relative clause reads with "het systeem" as subject: the system keeps the bath at a fixed temperature. The English says the reverse: the system is held at a fixed temperature by the bath. | "... het ensemble dat de meeste berekeningen gebruiken: een systeem dat door een groot warmtebad (heat bath) op een vaste temperatuur wordt gehouden." |
| 2 | Body brackets after the summary: "de toestandssom (partition function) is $Q$" (intro), "de **vrije energie** (free energy)" (intro), "Een **ideaal warmtebad** (ideal heat bath)" (section 1) | minor | These three brackets already stand at the first use in the summary; a term is bracketed once per page (STIJL §2; the Dutch 8.044 pages carry each such bracket once). Conversely, "warmtecapaciteit" first occurs in the summary without its bracket, which comes only in the body. | Drop the three body brackets: "de toestandssom is $Q$", "de **vrije energie**", "Een **ideaal warmtebad** is een bad ...". Summary: "de warmtecapaciteit (heat capacity)", and then body "is de **warmtecapaciteit**, die Wen de soortelijke warmte (specific heat) noemt". |
| 3 | "Een systeem en zijn warmtebad", "... en de volgende term is kleiner met de verhouding van de energie van het systeem tot die van het bad" | minor | "kleiner met" means smaller by subtracting; the English "smaller by the ratio" is a factor. | "... en de volgende term is een factor kleiner, namelijk de verhouding van de energie van het systeem tot die van het bad, en die verhouding maakt een groot genoeg bad zo klein als we willen." |
| 4 | "De toestandssom", "Er strijden twee factoren in:" | minor | Unidiomatic word order with a dangling "in". | "Daarin werken twee factoren tegen elkaar in:" |
| 5 | "Vergelijking met het microkanonieke ensemble", "In het kanonieke ensemble draagt elk van die toestanden ook nog een Boltzmannfactor" | minor | "draagt ... een factor" is a calque of "carries". | "In het kanonieke ensemble krijgt elk van die toestanden ook nog een Boltzmannfactor als gewicht:" |
| 6 | Worked example, Problem, "... en bevindt zich in een gas van 300 K, dat als zijn bad werkt." | minor | "als bad werken" is a calque of "acts as its bath". | "... in een gas van 300 K, dat als zijn bad dient." |
| 7 | Quiz 4, explanation, "Dan is $\bar E = A + ST = A - T\,\partial A/\partial T$, en dat geeft ook $-\partial\ln Q/\partial\beta$." | minor | The Dutch reads "and that also yields $-\partial\ln Q/\partial\beta$", the reverse direction of the English "which is also what $-\partial\ln Q/\partial\beta$ gives". | "..., en dat is ook wat $-\partial\ln Q/\partial\beta$ oplevert." |

Note on the English page (not a finding on the Dutch): no plain maths in the English titles, labels or captions (plain-maths.mts: 0 hits); the flashcard fronts "Why A = −k_BT ln Q" and "Thermodynamics from A(T)" stay plain by the course rule.

Overall: a careful, readable translation that sets sound terms for the course (toestandssom, warmtebad and warmtereservoir, warmtecapaciteit versus Wen's "soortelijke warmte"). One real meaning slip in the first sentence (who holds whose temperature), one bracket-placement point and a few small calques; the derivations, the editorial notes and the numbers come through intact.

## Resolution (2026-12-04, by the translator)

1. (error) Applied: "een systeem dat door een groot warmtebad (heat bath) op een vaste temperatuur wordt gehouden."
2. Applied: the body brackets "(partition function)", "(free energy)" and "(ideal heat bath)" were dropped, because the summary has them first. "(heat capacity)" moved to the summary's first "warmtecapaciteit", and the body now reads "is de **warmtecapaciteit**, die Wen de soortelijke warmte (specific heat) noemt". Same rule (orchestrator: first use from the top, summary included): "(entropy)" moved from the intro to the summary's "de entropie (entropy)".
3. Applied, as suggested ("een factor kleiner, namelijk de verhouding …, en die verhouding maakt …").
4. Applied: "Daarin werken twee factoren tegen elkaar in:".
5. Applied without "als gewicht" (the English has no word for it): "krijgt elk van die toestanden ook nog een Boltzmannfactor:".
6. Applied: "dat als zijn bad dient."
7. Applied: "en dat is ook wat $-\partial\ln Q/\partial\beta$ oplevert."

Orchestrator decision on van der Waals: leadsTo already reads "de toestandsvergelijking van Van der Waals"; nothing to change.

parity.py: OK. spotcheck.py: no hits. status: draft.
