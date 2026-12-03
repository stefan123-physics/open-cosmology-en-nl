Reviewer: Opus. Pair: content/year-3/8.044/entropy-temperature-second-law.mdx / content-nl/year-3/8.044/entropy-temperature-second-law.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the ten Formula labels, entropy, temperature (combined phase volume, probability of the energy division, the equilibrium condition, the statistical definition), the Plot (axis label "p(E₁), geschaald" and caption), the second law (isolated system, the quoted statement, contact with a bath), the ideal monatomic gas (entropy, energy relation, adiabatic condition, the logic), the worked example (problem and four steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. `T_{\text{bath}}`, `E_{\text{final}}` and `E_{\text{initial}}` stay English, as subscripts must; the free-standing `\text{constant}` is `\text{constante}`. Numbers inside maths are untouched; prose numbers ("3 kJ", "300 K", "1 kJ") match the English. Pronouns are right: "de entropie ... haar / ze", "het systeem ... zijn", "de definitie ... ze" (flashcard 1), "de voorwaarde ... ze".

The translator's choices:
- "het warmtebad" for "bath": accepted. It is the TERMEN.md term (heat bath) and the orchestrator's 8.044 choice, consistent with first-law; the bath here exchanges heat only, so "warmte" adds nothing untrue. The bracket line needs a small fix, see #1.
- "= constante" in plain prose ("$PV^{5/3}$ = constante", "$VT^{3/2}$ = constante"): accepted. It mirrors the English "= constant" outside the maths and matches `\text{constante}` in the formula; the adjective "($S$ constant)" in flashcard 3 is correctly left as "constant".
- "de wortel uit het gemiddelde kwadraat": does not occur on this page.
- "de thermodynamische temperatuur (thermodynamic temperature) van Carnot" for "the thermodynamic (Carnot) temperature", "de temperatuurschaal", "de ongelijkheden van de tweede hoofdwet", "met een sterretje", "reversibele veranderingen" (decision 27 allows it on university pages): natural and correct.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De tweede hoofdwet: "Zo'n systeem is een **warmtebad** (ook warmtereservoir, reservoir)" | minor | The bracket mixes a Dutch synonym the English does not give ("warmtereservoir") with the English alternative, and "(bath)" was already put on the lead-in. The English only says "bath (reservoir)". | "Zo'n systeem is een **warmtebad** (of reservoir), bij de temperatuur $T_{\text{bath}}$." |
| 2 | Quoted statement: "kan een geïsoleerd systeem alleen entropie winnen"; Step (c): "het koude gas wint meer entropie dan het warme gas verliest" | minor | "entropie winnen" is a calque of "gain" (STIJL.md §5a lists the same "wint" calque for speed). | "Aan zichzelf overgelaten kan de entropie van een geïsoleerd systeem alleen toenemen; ..."; "de entropie van het koude gas neemt meer toe dan die van het warme gas afneemt." |
| 3 | Entropie: "De drie vormen verschillen alleen door termen van de orde $\ln N$"; quiz 1 explanation "verschillen er alleen van door termen van de orde $\ln N$" | minor | "verschillen door" is a calque of "differ by"; Dutch says "verschillen (een term) ... van elkaar" or "het verschil is ...". | "De drie vormen verschillen onderling alleen termen van de orde $\ln N$, ..."; quiz: "$k\ln\rho$ en $k\ln\Phi$ wijken er alleen termen van de orde $\ln N$ van af." |
| 4 | Entropie: "Een **extensieve** (extensive) maat, een die optelt als je twee systemen samenvoegt" | minor | "een die optelt" is not idiomatic ("optellen" needs an object or "zich"). | "Een **extensieve** (extensive) maat, dat wil zeggen een maat die je optelt als je twee systemen samenvoegt, is de logaritme ervan" |
| 5 | Temperatuur: "dus de waarschijnlijkste energie is in alle opzichten de energie" | minor | "for all purposes" means "for all practical purposes"; "in alle opzichten" (in every respect) is stronger than the English. | "dus de waarschijnlijkste energie is voor alle praktische doeleinden gewoon de energie." |
| 6 | Temperatuur: "die over $0 \le E_1 \le E$ tot één integreert" | minor | "tot één integreren" is a calque of "integrates to one". | "waarvan de integraal over $0 \le E_1 \le E$ gelijk is aan één." |
| 7 | Contact met een warmtebad: "met gelijkheid voor een systeem dat in evenwicht blijft met het warmtebad, waar $dS = \delta Q/T$" | minor | "waar" reads as a place; the English "where" means "for which". | "..., waarvoor $dS = \delta Q/T$ geldt." |
| 8 | Het verband voor de energie: "Als je $N$ en $V$ vast houdt" | minor | "vasthouden" is one separable verb, written together in a subordinate clause (STIJL.md §5a). | "Als je $N$ en $V$ vasthoudt, ..." (or "constant houdt") |
| 9 | Step title "(a) Voor het contact" | minor | Without the accent "Voor" can read as "for"; the English means "before". | "(a) Vóór het contact" |
| 10 | Missing first-use brackets: "geïsoleerd systeem" (isolated system; summary and body), "adiabatisch" (first in prose: "De adiabatische voorwaarde", no "(adiabatic)"; "adiabaat (adiabat)" only in the last summary bullet while the page summary already uses "de adiabaat"), "eenatomig" (monatomic), "gelijke a-priorikansen" in "De logica" | minor | Subject terms without the English term at their first use on the page (STIJL.md §2). | Summary: "de entropie van een geïsoleerd systeem (isolated system) neemt nooit af", "de adiabaat (adiabat) VT^(3/2) = constante"; body: "**De adiabatische voorwaarde (adiabatic condition)**"; "eenatomig" occurs in prose only under the heading and in the last summary bullet, so: "Eenatomig (monatomic) ideaal gas: ..."; "gelijke a-priorikansen (equal a priori probabilities)"; then drop "(adiabat)" from the last summary bullet. |

No maths written as plain text in the English page's titles, labels or captions.

The translation is complete and faithful, with correct physics and terms consistent with the earlier Dutch 8.044 pages (warmtebad, toestandsfunctie, extensief, quasistatisch, de tweede hoofdwet). The findings are idiom points (calques of "gain", "differ by", "integrates to one"), one bracket that adds a synonym, a separable-verb spelling and a few missing first-use brackets; none changes the physics.

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Zo'n systeem is een **warmtebad** (of reservoir)", mirroring the English "bath (reservoir)" with no extra Dutch synonym; "(bath)" stays at the first use in the lead-in "**Contact met een warmtebad (bath)**". |
| 2 | Applied: "kan de entropie van een geïsoleerd systeem alleen toenemen"; Step (c): "de entropie van het koude gas neemt meer toe dan die van het warme gas afneemt". |
| 3 | Applied: "De drie vormen verschillen onderling alleen termen van de orde $\ln N$"; quiz 1: "wijken er alleen termen van de orde $\ln N$ van af". |
| 4 | Applied: "dat wil zeggen een maat die je optelt als je twee systemen samenvoegt". |
| 5 | Applied: "voor alle praktische doeleinden gewoon de energie". |
| 6 | Applied: "waarvan de integraal over $0 \le E_1 \le E$ gelijk is aan één." |
| 7 | Applied: "..., waarvoor $dS = \delta Q/T$ geldt." |
| 8 | Applied: "vasthoudt". |
| 9 | Applied: "(a) Vóór het contact". |
| 10 | Applied: summary "geïsoleerd systeem (isolated system)" and "de adiabaat (adiabat)"; "**De adiabatische voorwaarde (adiabatic condition)**"; "Eenatomig (monatomic) ideaal gas" in the last summary bullet; "gelijke a-priorikansen (equal a priori probabilities)"; "(adiabat)" removed from the last summary bullet. |

parity.py: OK. spotcheck.py: no hits. status: draft.
