Reviewer: Opus. Pair: content/year-2/18.03/exponential-input-theorem.mdx / content-nl/year-2/18.03/exponential-input-theorem.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the twelve Formula labels, the substitution rule and its check, the theorem and proof, the complexified example with the bracketed transcript note, the Plot labels and caption, the shift rule and its proof, the resonant cases with the factorial remark, the simple-root proof with the "$b \ne A$" note, the worked example and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier pages: "de stelling van de exponentiële invoer" (TERMEN, MIT name with English bracket, decision 22), "de particuliere oplossing", "de invoer", "complexificeren", "de polynoomoperator", "de veelterm", "de enkelvoudige / dubbele wortel", "de multipliciteit", "de faculteit", "de productregel", "de volledige inductie (induction)" (TERMEN: the mathematical sense; as 18.01 and 18.06 pages).

Points the orchestrator asked about:
- "Volgens de substitutieregel (substitution rule) ...": the English names the rule only in the heading and the Formula label; the Dutch adds the name in the first sentence so the bracket has a place. It adds no content (the heading directly above says the same) and does not change the claim. Accepted. The rest of that sentence can be smoother (finding 1).
- "de exponentiële verschuivingsregel (exponential shift rule)" as an apposition to "een tweede regel": same situation, the heading and label name it; accepted.
- "**Stelling** (exponential input theorem; pagina's 4–5)": here the bracket follows "Stelling", which is not the Dutch for the English name, so it reads as if "Stelling" meant "exponential input theorem". Writing the full Dutch name is the smallest fix and adds nothing the heading does not already say (finding 2).
- "de uitdempende trillingen (decaying oscillations)": correct Dutch ("uitdempen" = die out), and it rightly keeps "decaying" apart from "gedempte trillingen (damped oscillations)" of damped-oscillations. "uitstervende trillingen" is the older textbook phrase and would also do; no change needed.
- "de volledige inductie (induction)": correct, matches TERMEN and earlier pages.
- "bouw voort op het eerste geval (bootstrap)": a fair rendering of an informal word; it slightly anticipates "door het eerste geval toe te passen" later in the sentence, but adds no new content. Accepted.

Spot-check script: no hits. parity.py: OK.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De substitutieregel, "Volgens de substitutieregel (substitution rule) komt $p(D)$ toepassen ..." | minor | Bare infinitives "$p(D)$ toepassen ... neer op $D$ vervangen door $\alpha$" read stiffly. | "Volgens de substitutieregel (substitution rule) komt het toepassen van $p(D)$ op een exponentiële functie neer op het vervangen van $D$ door $\alpha$ (transcript, pagina 3):" |
| 2 | De stelling van de exponentiële invoer, "**Stelling** (exponential input theorem; ..." | minor | The English-term bracket stands after "Stelling", not after the Dutch name of the theorem. | "**Stelling van de exponentiële invoer** (exponential input theorem; pagina's 4–5). Als ..." |
| 3 | De stelling ..., "noemt dit de belangrijkste stelling van de cursus" | minor | "de cursus" twice in one sentence ("die de cursus ook geeft ... van de cursus"). | "Haynes Miller, die de cursus ook geeft, noemt dit er de belangrijkste stelling van (pagina 5)." or "... de belangrijkste stelling van het vak" |
| 4 | Als p(a) = 0, "$x$ tot de macht de multipliciteit maal $e^{ax}$" | minor | "tot de macht de multipliciteit" is not grammatical Dutch. | "$x$ tot de macht gelijk aan de multipliciteit, maal $e^{ax}$, gedeeld door ..." |
| 5 | Als p(a) = 0, "Met de verschuivingsregel, met de exponentiële functie links geschreven" | minor | "met ... met" in a row. | "Volgens de verschuivingsregel, met de exponentiële functie links geschreven (pagina's 15–16)," |
| 6 | Als p(a) = 0, "Het geval van een dubbele wortel is een oefening" | minor | "is left as an exercise" is a choice of the lecturer, not a property of the case. | "Het geval van een dubbele wortel blijft over als oefening (pagina 16)." |
| 7 | Worked example, Step title "(b) Een sinusoïde" | minor | First use of "sinusoïde" on this page without its English bracket (the summary at the end uses it again). | "(b) Een sinusoïde (sinusoid)" or the bracket at the Summary's "sinusoïden (sinusoids)" if titles take none |

Overall: a faithful, correct translation with no meaning, maths or number errors; the three added naming words are acceptable because each repeats a name the heading already gives, though "Stelling" needs the full name for its bracket to make sense. The other findings are small grammar and style points.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "komt het toepassen van $p(D)$ op een exponentiële functie neer op het vervangen van $D$ door $\alpha$". |
| 2 | Applied: "**Stelling van de exponentiële invoer** (exponential input theorem; pagina's 4–5)". |
| 3 | Applied (first suggestion): "noemt dit er de belangrijkste stelling van (pagina 5)". |
| 4 | Applied: "$x$ tot de macht gelijk aan de multipliciteit, maal $e^{ax}$, gedeeld door ...". |
| 5 | Applied: "Volgens de verschuivingsregel, met de exponentiële functie links geschreven". |
| 6 | Applied: "Het geval van een dubbele wortel blijft over als oefening (pagina 16)." |
| 7 | Applied (first suggestion): Step title "(b) Een sinusoïde (sinusoid)". |

parity.py: OK. spotcheck.py: no hits. status: draft.
