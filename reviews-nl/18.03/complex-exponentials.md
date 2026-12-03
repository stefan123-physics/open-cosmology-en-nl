Reviewer: Opus. Pair: content/year-2/18.03/complex-exponentials.mdx / content-nl/year-2/18.03/complex-exponentials.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the nine Formula labels, division, polar form and Euler's definition, the exponential law, the derivative, polar multiplication, the complexified integral, the roots of unity, the Plot label and caption ("72° uit elkaar", maths untouched), the worked example and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and 18.01/18.02: "de complex geconjugeerde (complex conjugate)", "de poolcoördinaten (polar coordinates)", "de modulus", "het argument" (the 18.03 meaning), "de machtreeks (power series)", "partieel integreren (integration by parts)", "de eenheidscirkel (unit circle)", "het reële / imaginaire deel (real / imaginary part)", "de optelformules (addition formulas)", "de definitie van Euler".

The translator's uncertain choices:
- "de exponentenregel (exponential law)": a transparent name for $e^{a}e^{b} = e^{a+b}$ and used consistently (quiz, flashcard, body, label, summary). The High School pages say "rekenregels voor machten", but a single short name suits this page better. Accepted. However, the English bracket the translator intended is missing on the page (finding 1).
- "complexificeren (complexifying)": TERMEN lists it with "?"; it is the usual Dutch rendering of MIT's verb and clear to a student. Accepted. Bracket position: the word first appears in the summary, the flashcard, the heading "Een integraal complexificeren" and the label "Gecomplexificeerde integraal", but the section's prose never uses it, so the first running-text use is the worked example's Problem (c), where the bracket now sits. That is formally the first body use. Moving it into the section would need a new phrase (finding 2).
- $e^{i\theta}$ as "de functie" ("Waarom $e^{i\theta}$ haar naam verdient", "Ze voldoet aan de exponentenregel", summary "ze voldoet"): consistent with "de complexe exponentiële functie" in the title and body, and used the same way throughout. Accepted.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Poolvorm en de definitie van Euler, "**De exponentenregel.** Vermenigvuldig ..." | minor | First body use of the subject term without its English bracket (STIJL §2); the term is new Dutch, so the bracket matters here. | "**De exponentenregel** (exponential law). Vermenigvuldig ..." |
| 2 | Een integraal complexificeren, first sentence (bracket now in worked example (c)) | minor | The section the heading names never says the word in prose, so the reader meets the bracket only in the worked example. Optional: give the term in the section where the method is shown. | "Merk in plaats daarvan op dat ... $e^{(-1 + i)x}$: je complexificeert (complexifying) de integraal, en exponentiële functies zijn makkelijk te integreren (pagina 11):" and drop the bracket in (c). Only if the orchestrator accepts the small addition; otherwise leave as it is. |
| 3 | Vermenigvuldigen in poolvorm, "met **modulus** (modulus) $r = |\alpha|$ en **argument** (argument) $\theta$" | minor | STIJL §2: no bracket when the Dutch and English words are the same. | "met **modulus** $r = |\alpha|$ en **argument** $\theta$" |
| 4 | Eenheidswortels, "heeft 1 één of twee $n$-de machtswortels" | minor | "Roots of unity" / "n-th roots" never gets an English bracket; "eenheidswortel" appears only in the heading. | "heeft 1 één of twee $n$-de machtswortels (n-th roots)" |
| 5 | Worked example, Step (c), "met als imaginaire deel" | minor | After "als" without article the adjective takes no -e with a het-word. | "met als imaginair deel" |
| 6 | Een integraal complexificeren, "Denk eraan over te gaan op het complexe domein zodra ..." | minor | "Denk eraan" means "remember to"; the English "think of" means "consider". | "Denk aan de overstap naar het complexe domein zodra $e^{ax}\cos bx$ of $e^{ax}\sin bx$ opduikt" |
| 7 | Summary, "De definitie is gerechtvaardigd omdat ze zich gedraagt als een exponentiële functie" | minor | "ze" grammatically points to "de definitie", but what behaves like an exponential is $e^{i\theta}$. | "De definitie is gerechtvaardigd omdat e^(iθ) zich gedraagt als een exponentiële functie" |
| 8 | Poolvorm en de definitie van Euler, "in veel minder ruimte" | minor | Calque of "in far less space". | "maar veel korter" |

Overall: a faithful translation with no meaning, maths or number errors. The terms match the term list and the 18.01/18.02 pages, and the translator's new names ("exponentenregel", "complexificeren", $e^{i\theta}$ as "ze") are sound and used consistently. The main gap is the missing English bracket for "exponentenregel"; the rest are bracket and style points.

## Resolution (2026-12-03, by the translator)

1. Applied: "**De exponentenregel** (exponential law). Vermenigvuldig ...".
2. Not applied: the review marks it optional and only with the orchestrator's agreement; the suggested "je complexificeert de integraal" adds a clause the English does not have (STIJL §1). The bracket stays at the first prose use, worked example (c).
3. Applied: "met **modulus** $r = |\alpha|$ en **argument** $\theta$" (brackets removed).
4. Applied: "heeft 1 één of twee $n$-de machtswortels (n-th roots)".
5. Applied: "met als imaginair deel".
6. Applied: "Denk aan de overstap naar het complexe domein zodra ...".
7. Applied: summary "De definitie is gerechtvaardigd omdat e^(iθ) zich gedraagt als een exponentiële functie".
8. Applied: "..., maar veel korter (pagina 5)."

parity.py: OK. spotcheck.py: no hits. status: draft.
