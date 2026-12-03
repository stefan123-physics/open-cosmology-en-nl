Reviewer: Opus. Pair: content/year-2/18.03/linear-operators-and-wronskian.mdx / content-nl/year-2/18.03/linear-operators-and-wronskian.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eleven Formula labels, the two questions, the operator form and black box, the linearity laws, the superposition proof, the equations for the constants, the Wronskian and Abel's theorem with the bracketed notes, the normalized solutions and the cosh/sinh example, the existence and uniqueness argument, the worked example and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier pages: "de wronskiaan" (ze/haar, used correctly throughout, "voor twee oplossingen is ze ..."), "de genormeerde oplossingen" (TERMEN `normalized-solutions`), "de lineaire operator", "lineair onafhankelijk" / "onafhankelijk", "de existentie- en uniciteitsstelling", "het beginwaardeprobleem", "de karakteristieke wortels", "kritisch gedempt", "de cosinus/sinus hyperbolicus".

Point the orchestrator asked about:
- "de tweedeling" (dichotomy, flashcard 2, "De wronskiaan en haar tweedeling"): correct Dutch and clear (the Wronskian splits into two cases); "de dichotomie" would be the more formal alternative, but "tweedeling" reads better for a student. Accepted.

Spot-check script: no hits. parity.py: OK.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Onafhankelijkheid en de twee vragen, question 2 "Waarom zijn het alle oplossingen?" | minor | Can be read as "why are they all solutions?", which is question 1; the English asks why there are no other solutions. | "Waarom zijn dit alle oplossingen?" (as the later heading "Waarom dit alle oplossingen zijn") |
| 2 | Lineaire operatoren en superpositie, "die een functie van $x$ opneemt en er een andere uitgeeft" | minor | "uitgeven" means spend or publish, not "put out". | "die een functie van $x$ opneemt en er een andere afgeeft" (or "... en er een andere functie uit laat komen") |
| 3 | Lineaire operatoren en superpositie, "Dat $L = D^2 + pD + q$ lineair is, blijft over als huiswerk" | minor | Calque of "is left as homework". | "Dat $L = D^2 + pD + q$ lineair is, is een huiswerkopgave (pagina 5)." |
| 4 | Beginwaarden en de wronskiaan, "het beginwaardeprobleem (initial value problem) (transcript, pagina 6)"; "de **wronskiaan** (Wronskian) (pagina 9)"; Genormeerde oplossingen, "beginwaarden (initial values) (pagina 12)" | minor | Two brackets in a row (as damped-oscillations finding 4). | "het beginwaardeprobleem (initial value problem; transcript, pagina 6)", "de **wronskiaan** (Wronskian; pagina 9)", "beginwaarden (initial values; pagina 12)" |
| 5 | Beginwaarden en de wronskiaan, "de determinant (determinant)" | minor | Bracket repeats the same word; the orchestrator's rule drops it. | "de determinant van de coëfficiënten" |
| 6 | Beginwaarden en de wronskiaan, "dan zouden de kolommen evenredig zijn en is $W = 0$" | minor | Mixed mood in one hypothetical. | "dan zouden de kolommen evenredig zijn en zou $W = 0$ zijn voor elke $x$" |
| 7 | Beginwaarden en de wronskiaan, "die stap gebruikt ook de uniciteitsstelling hieronder" | minor | First use of the term on this page; its English bracket comes only later, with the full "existentie- en uniciteitsstelling". | "die stap gebruikt ook de uniciteitsstelling (uniqueness theorem) hieronder" |

Overall: a faithful, readable translation with no meaning, maths or number errors, and terms consistent with TERMEN and the earlier 18.03 pages. The findings are small: an ambiguous question 2, two calques, and bracket housekeeping.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "2. Waarom zijn dit alle oplossingen?" |
| 2 | Applied: "die een functie van $x$ opneemt en er een andere afgeeft". |
| 3 | Applied: "Dat $L = D^2 + pD + q$ lineair is, is een huiswerkopgave (pagina 5)." |
| 4 | Applied: "(initial value problem; transcript, pagina 6)", "(Wronskian; pagina 9)", "(initial values; pagina 12)". |
| 5 | Applied: "de determinant van de coëfficiënten" (bracket dropped). |
| 6 | Applied: "dan zouden de kolommen evenredig zijn en zou $W = 0$ zijn voor elke $x$". |
| 7 | Applied: "die stap gebruikt ook de uniciteitsstelling (uniqueness theorem) hieronder". |

parity.py: OK. spotcheck.py: no hits. status: draft.
