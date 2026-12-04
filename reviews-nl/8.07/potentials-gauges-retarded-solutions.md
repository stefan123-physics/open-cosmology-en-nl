Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/potentials-gauges-retarded-solutions.mdx / content-nl/year-4/8.07/potentials-gauges-retarded-solutions.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, two leadsTo strings), every section, every Formula label, the three bracketed editorial notes (Lorenz/Lorentz, the $1/4\pi\varepsilon_0$ slips on slides 11 and 12), the worked example with its four Steps, the cosmology Callout and the Summary. Every English sentence has its Dutch counterpart; nothing is added or dropped. Quiz choices keep their order and stay right or wrong in the same way. The physics of the Dutch wording is right throughout: the signs of the gauge transformation, why $V$ in the Coulomb gauge changes at once while $\vec E$ does not, the second bracket of (7) vanishing in the Lorenz gauge, the five terms of the check and $1 + 2 - 3 = 0$, $\partial^2/\partial t_r^2 = \partial^2/\partial t^2$ at fixed $\vec r$, $\vec r\,'$, and the sign change of the $\dot\rho$ terms for the advanced solution. No stand-alone English words in `\text{}`. Numbers in prose are in Dutch notation ("8,3 uur"); TeX decimals keep the point as the course notes require.

Terms follow TERMEN and the earlier pages: "de ijktransformatie", "de ijkvrijheid", "de Coulombijk", "de Lorenzijk", "de d'alembertiaan" (as on the Dutch 8.033 page maxwell-equations-four-potential), "de 4-potentiaal" (as on 8.033), "de vertraagde tijd / potentialen", "de geavanceerde tijd / potentialen" (settled), "de inductiewet van Faraday", "de wet van Ampère-Maxwell", "de rotatie (curl)", "homogeen" for a uniform field, "rommelig" for messy, "de proefoplossing" (TERMEN, 8.033 Problem Set 8), "het zakuniversum", "de oerknal", "de potentiaal ... hij". spotcheck.py: no hits.

Translator's new terms, judged:
- "de ijkvoorwaarde": correct and transparent, parallel to "ijkfunctie" and "ijktransformatie".
- "de Lorenzvoorwaarde": correct, one word with the name's capital (STIJL §2), consistent with "de Lorenzijk".
- "bronvrij" (source-free): good, the usual Dutch word.
- "het veldpunt" (field point): good, the counterpart of "het bronpunt" in TERMEN.
- "de proefoplossing / de proef-$V$": "proefoplossing" is in TERMEN; "de proef-$V$" is a correct hyphenated compound with a symbol (STIJL §2) and reads clearly.
- "de dubbele rotatie" (double curl): good, follows "rotatie" = curl.
- "ogenblikkelijk" (instantaneously): right word for "responding at once"; not "momentaan", which TERMEN keeps for instantaneous velocity.
- "tijdsymmetrisch": correct one-word compound.
- "ontkoppeld" (uncoupled): standard for "vier ontkoppelde vergelijkingen".
- ", sterk geordend," for "(highly ordered)": acceptable; turning the English bracket into commas avoids a bracket right after "entropie (entropy)", and the meaning is kept.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "De vertraagde potentialen", after the bracketed note: "Dit zijn de statische formules met de bron "te laat" bekeken" | error | "te laat" means "too late", which suggests something is wrong; the English "late" only means the source is seen at an earlier, delayed moment. | "Dit zijn de statische formules met de bron "met vertraging" bekeken: ..." |
| 2 | Opening paragraph, "... de twee gebruikelijke ijkkeuzes en de vertraagde oplossingen." | minor | First use of "ijk" and "vertraagd" on the page without the English bracket; the brackets come later at "ijktransformatie (gauge transformation)" and "vertraagde tijd (retarded time)". | "... de twee gebruikelijke ijkkeuzes (gauge choices) en de vertraagde oplossingen (retarded solutions)." (the later brackets may stay, since they are different terms) |
| 3 | "De potentialen als velden veranderen", "Vul dit in in de inductiewet van Faraday (Faraday's law), (iii)."; "De andere twee vergelijkingen van Maxwell", "De wet van Gauss (Gauss's law), (i), wordt met ..." | minor | A term bracket followed after only a comma by the equation number in brackets reads as two stacked brackets (the bracket rule of this run). | "Vul dit in in (iii), de inductiewet van Faraday (Faraday's law)."; "Vergelijking (i), de wet van Gauss (Gauss's law), wordt met $\vec E = \dots$ (dia 4)" |
| 4 | "IJktransformaties", "De potentialen liggen niet vast door de velden." | minor | "vastliggen door" is unidiomatic for "are not fixed by". | "De velden leggen de potentialen niet vast." |
| 5 | "De andere twee vergelijkingen van Maxwell", "Voor de dubbele rotatie bestaat, volgens dia 4, een standaard vectoridentiteit" | minor | "standaard" as a separate word before a noun; Dutch writes the compound. | "Voor de dubbele rotatie bestaat, volgens dia 4, een standaardidentiteit uit de vectoranalyse (vector identity):" or "een standaardvectoridentiteit (vector identity)" |
| 6 | "De gok controleren", "... en die kan buiten de integraal gehaald worden, die dan $V$ zelf is (dia 10):" | minor | Two "die" clauses in a row; the second can be read as referring to the derivative. | "... en die kan buiten de integraal gehaald worden; wat dan overblijft, is $V$ zelf (dia 10):" |

Overall: a faithful and careful translation; the derivation of the potentials, the gauge argument, the Coulomb-gauge paradox, the guess-and-check of the retarded solution and the arrow-of-time discussion all come through with the physics intact, and the editorial notes are kept. One small meaning shift ("te laat"), the rest is bracket placement and a few phrasings.

Note for the orchestrator (English page, not a finding on the Dutch): no plain maths found in the English labels, captions or titles of this page.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied (error): "Dit zijn de statische formules met de bron "met vertraging" bekeken". |
| 2 | Applied: "de twee gebruikelijke ijkkeuzes (gauge choices) en de vertraagde oplossingen (retarded solutions)." |
| 3 | Applied: "Vul dit in in (iii), de inductiewet van Faraday (Faraday's law)." and "Vergelijking (i), de wet van Gauss (Gauss's law), wordt met ...". |
| 4 | Applied: "De velden leggen de potentialen niet vast." |
| 5 | Applied: "een standaardvectoridentiteit (vector identity):". |
| 6 | Applied: "... gehaald worden; wat dan overblijft, is $V$ zelf (dia 10):". |

No term bracket sits directly before another bracket or inside a bracketed aside.

parity.py: OK. spotcheck.py: no hits. status: draft.
