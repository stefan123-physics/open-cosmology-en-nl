Reviewer: Opus. Pair: content/year-1/18.02/non-independent-variables.mdx / content-nl/year-1/18.02/non-independent-variables.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, two leadsTo lines), every heading, the seven Formula labels, the numbered list, the three methods, the worked example (problem and three steps), the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep the English order and stay right or wrong in the same way (quiz 3 "bij $\partial f/\partial x$ blijft $y$ constant, bij $\partial f/\partial u$ blijft $v$ constant" is a clean rendering). The numbers in the prose use Dutch notation ("4,5; 9 en 0", with the semicolon of STIJL §4). Terms follow TERMEN.md and the Lagrange page: "de multiplicatoren van Lagrange (Lagrange multipliers)", "de partiële afgeleiden (partial derivatives)", "de betrekking (relation)", "de derdegraadsvergelijking (cubic)", "de differentiaal (differential)", "de coëfficiënten (coefficients)", "de variabelentransformatie (change of variables)", "de rechthoekige driehoek (right triangle)", "de schuine zijde (hypotenuse)", "de nevenvoorwaarde (constraint)" (first use in prose; before it only in a Formula label), "de kettingregel (chain rule)", "de veranderingssnelheid (rate of change)" (first use in prose; before it only in headings), "de thermodynamica", "de energiedichtheid", "de gelijkheid van materie en straling". "De nevenvoorwaarde" for constraint is consistent with the Lagrange page and 18.01 (see that review for the term question). Pronouns are right: "haar partiële afgeleiden" (een van de variabelen), "geeft haar eerst verkeerd" and "is ze dat niet" (de nevenvoorwaarde).

Spot-check script: two hits, both not findings. "verandert (dezelfde grootheid)" is an explanatory aside, not a term bracket. "driehoek (right triangle)" belongs to "rechthoekige driehoek", whose first use it is; the earlier "driehoek" is a plain triangle.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Veranderingssnelheden …, Formula "Differentiaal van de nevenvoorwaarde" | minor | Stand-alone English word in `\text{ at }` (STIJL §3). | `… = 0 \ \text{ in } (2, 3, 1)` |
| 2 | De notatie kan gevaarlijk zijn, "De reden: $\partial f/\partial x$ verandert $x$ **terwijl $y$ constant blijft**, terwijl $\partial f/\partial u$ …" | minor | "terwijl" twice in one sentence in two senses (while holding, and whereas): hard to read. | "De reden: $\partial f/\partial x$ verandert $x$ **terwijl $y$ constant blijft**, maar $\partial f/\partial u$ verandert $u$ (dezelfde grootheid) **terwijl $v$ constant blijft**, …" |
| 3 | Drie veranderingssnelheden …, list items 2 and 3, "$b$ verandert zoals het moet" | minor | "zoals het moet" is a calque of "as it must" and reads as "as it should be done". | "$b$ verandert zoals nodig is." (and "$a$ verandert zoals nodig is.") |
| 4 | Flashcard 3, back, "Kettingregel: differentieer terwijl de constante variabele constant blijft" | minor | "constante variabele … constant blijft" is a tautology, and "de constante variabele" is odd for "the fixed variable" (also in "stel de differentiaal van de constante variabele gelijk aan 0" here and in the Methode 1 summary). | "stel de differentiaal van de vastgehouden variabele gelijk aan 0 …" and "Kettingregel: differentieer met de vastgehouden variabele constant, …" |
| 5 | Callout, "**terwijl de entropie (entropy) constant blijft** is $-p$, en dat geldt als er geen warmte in of uit stroomt" | minor | A comma is needed before the main verb after the long subject, and "in of uit stroomt" should be "in- of uitstroomt". | "… **terwijl de entropie (entropy) constant blijft**, is $-p$, en dat geldt als er geen warmte in- of uitstroomt" |

The translation is faithful and correct in its maths and terms; the subscript notation and the three triangle rates are explained exactly as in English. The findings are style only, plus one English `\text{ at }` left in a formula.

## Resolution (2026-12-02, by the translator)

1. Applied: `\ \text{ in } (2, 3, 1)` in the Formula "Differentiaal van de nevenvoorwaarde".
2. Applied: "… **terwijl $y$ constant blijft**, maar $\partial f/\partial u$ verandert de variabele $u$ (dezelfde grootheid) **terwijl $v$ constant blijft**, …".
3. Applied in both list items: "verandert zoals nodig is."
4. Applied: "de differentiaal van de vastgehouden variabele" (flashcard 3 and the Methode 1 summary sentence) and "Kettingregel: differentieer met de vastgehouden variabele constant, …".
5. Applied: "… **terwijl de entropie (entropy) constant blijft**, is $-p$, en dat geldt als er geen warmte in- of uitstroomt".

parity.py: OK. spotcheck.py: one hit, "driehoek (right triangle)", which is the first use of "rechthoekige driehoek" (not a finding). status: draft.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
