Reviewer: Opus. Pair: content/year-2/18.03/eigenvalues-linear-systems.mdx / content-nl/year-2/18.03/eigenvalues-linear-systems.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the twelve Formula labels, the matrix form, the trial solution and the demotion of $\lambda$, the characteristic equation with both eigenvalues, the superposition, the Plot labels and caption, the general method (trace, eigenvalues, the word "eigenvalue", eigenvectors, condensed form), the WorkedExample and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way (quiz 3 choice 4 is correctly turned into "gebruik je alleen de eerste vergelijking" to fit the "dan…" stem). Linear-algebra terms agree with TERMEN.md and 18.02: "het spoor (trace)", "de eigenwaarde", "de hoofddiagonaal (main diagonal)", "de kolomvector (column vector)", "het element (entry)", "niet-triviale oplossing" (as 18.02 planes-and-linear-systems), "een scalair" (TERMEN allows it, used on earlier pages). Pronoun gender is right ("de karakteristieke vergelijking ... haar wortels", "schrijf haar meteen op").

Points the orchestrator asked about:
- "de proefoplossing": accepted; TERMEN.md gives it (under ansatz) and 18-03-problem-set-4 uses it. The English term is not bracketed anywhere, though. Finding 3.
- "de verkorte vorm" for "condensed form": accepted; clear and natural ("beknopte vorm" would do equally well).
- "Het Engelse woord "eigenvalue" mengt Duits en Engels": faithful. The English says only "The word", but in Dutch "eigenwaarde" is wholly Dutch, so naming the English word is needed to keep the sentence true; nothing else is added.
- "proper" in de betekenis van "eigen aan de matrix": accepted and faithful to "in the sense of belonging to the matrix"; "eigen aan" means exactly that and neatly links to "eigenwaarde".
- "redundant" kept as a Dutch word: understandable and in the dictionary, but TERMEN.md prefers "overbodig", and for a pair of equations where one is a multiple of the other the usual Dutch phrasing is that the equations are "afhankelijk". Finding 4.

Spot-check script: one hit, "after 'de matrix' ... bij elke" (pagina's 13–14): the sentence ends after the quotation, and "Bij elke $\lambda_i$" starts a new one. False positive.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Matrixvorm, "constanten vooraan en functies achteraan, de standaardvolgorde omdat ze leesbaar is" | minor | Calque of "the standard order for readability"; "omdat ze leesbaar is" says the order itself is readable. | "constanten vooraan en functies achteraan, de gebruikelijke volgorde omdat dat beter leest" |
| 2 | De algemene methode, "de **eigenvectoren** (eigenvectors) die erbij horen" | minor | The bracket is unnecessary (Dutch and English are the same word, decision of this run), and it comes after the first body use anyway (the Plot caption, "langs de langzame eigenvector"). | "de **eigenvectoren** die erbij horen" (drop the bracket) |
| 3 | De proefoplossing, "Probeer dus" / De algemene methode, "de proefoplossing $\vec x = \vec\alpha\,e^{\lambda t}$" | minor | Subject term without the English term in brackets at its first prose use. | "Probeer dus de proefoplossing (trial solution)" before the Formula |
| 4 | Quiz 3 explanation "is het stelsel altijd redundant"; summary bullet "de vergelijkingen moeten redundant zijn" | minor | TERMEN.md prefers "overbodig"; in linear algebra the Dutch says the equations are dependent. | "Bij een eigenwaarde zijn de twee vergelijkingen altijd afhankelijk (de ene is een veelvoud van de andere)"; summary: "(de vergelijkingen moeten afhankelijk zijn, een controle)" |
| 5 | Plot, curve label "oplossing ei" | minor | Telegram style; reads as two loose words. | "oplossing voor het ei" |

Overall: a faithful translation with no meaning, maths or number errors; the passage on the word "eigenvalue" is handled well. The findings are style and terminology: "redundant", one missing English bracket for "proefoplossing", and a calque on readability.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "de gebruikelijke volgorde omdat dat beter leest". |
| 2 | Applied: the bracket after "**eigenvectoren**" is removed. |
| 3 | Applied: "Probeer dus de proefoplossing (trial solution)" before the Formula. |
| 4 | Applied, per the orchestrator's decision ("afhankelijk"): quiz 3 "Bij een eigenwaarde zijn de twee vergelijkingen altijd afhankelijk; dat is een ingebouwde controle."; summary "(de vergelijkingen moeten afhankelijk zijn, een controle)". |
| 5 | Applied: curve label "oplossing voor het ei". |

The orchestrator's maths in dollars ("$2 \times 2$-matrix"; $(x, y)$, $(1, -2)$, $(2, 1)$ in the caption) and the new translatedFrom are kept. parity.py: OK. spotcheck.py: one hit, "after 'de matrix' ... bij elke", a false positive (a new sentence starts there), as the review says. status: draft.
