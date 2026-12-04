Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/method-of-images-uniqueness.mdx / content-nl/year-4/8.07/method-of-images-uniqueness.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the twelve Formula labels, the Plot caption, the worked example (problem and four Step titles), the recipe list and the summary. Quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the 8.02 pages: "de spiegelladingen (image charges)", "de spiegelladingsmethode (method of images)", "de eenduidigheidsstelling (uniqueness theorem)", "geaard (grounded)", "de puntlading (point charge)", "de vergelijking van Poisson / van Laplace", "de randvoorwaarde (boundary condition)", "de geïnduceerde oppervlaktelading (induced surface charge)", "de zelfpotentialen (self-potentials)", "de equipotentiaalvlakken (equipotential surfaces)", "de vergunning om te raden", "Werkt!", "het inproduct", "(aantekeningen, pagina N)". `Q_{\text{induced}}` and `V_{\text{image}}` stay English as settled. Numbers in prose use the decimal comma (6,25 cm); numbers inside maths keep the point.

parity.py: OK. plain-maths.mts (English and Dutch): 0 plain-text formulas, 0 TeX errors. No English maths left as plain text in Formula labels, captions or Step/WorkedExample titles (the three labels just put in dollars are fine in both languages).

spotcheck.py hit, judged:
- line 109 (quiz 4 explanation) "de vergelijking van Laplace ..., en op de rand nul zijn": the subject of "nul zijn" is "hun verschil", not the equation: correct.

The translator's open question:
- (4) "dat op potentiaal nul gehouden wordt: het is geaard (grounded)": accepted. It keeps the bracket out of an aside, and "geaard" is defined by the clause before it, as in the English.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De potentiaal, de geïnduceerde lading en de kracht, last paragraph: "dus de flux (flux) door de halve bol" | minor | The bracket repeats the same word in both languages, which the binding note forbids. | "dus de flux door de halve bol" |
| 2 | Same section, after the Formula "Potentiaal boven het vlak": "Ze geldt alleen voor $z \geq 0$." | minor | The only noun "ze" can refer to is "de potentiaal", which this page elsewhere takes as "hij" ("(b) hij is constant in ten minste twee handige punten"). Keep one gender, or avoid the pronoun. | "Deze uitdrukking geldt alleen voor $z \geq 0$." |
| 3 | Same section: "De geïnduceerde lading ... is het dichtst recht eronder" | minor | "het dichtst" also reads as "closest"; the English means densest. | "en is het grootst recht eronder" or "en zit het dichtst opeengepakt recht eronder" |
| 4 | Same section: "(... de waarde is de stap van deze pagina.)" | minor | Word-for-word calque of "the value is this page's step". | "(...; de waarde hebben wij er zelf aan toegevoegd.)" |
| 5 | De eenduidigheidsstelling, after the recipe: "Dit, besluiten de aantekeningen, is de spiegelladingsmethode." | minor | "besluiten" for "conclude" is old-fashioned and reads first as "decide"; the inserted clause also copies the English word order. | "Dit is, zo concluderen de aantekeningen, de spiegelladingsmethode." |

Overall: a faithful, clear translation; meaning, order, physics and all numbers match the English, and the brackets sit at the first body use. The findings are small: one bracket with the same word twice, one pronoun, and three phrasing points.

## Resolution (2026-12-04, by the translator)

1. Applied: "dus de flux door de halve bol" (bracket dropped).
2. Applied: "Deze uitdrukking geldt alleen voor $z \geq 0$." "De potentiaal" is masculine on this page, as in recipe point (b).
3. Applied: "en is het grootst recht eronder".
4. Applied: "(...; de waarde hebben wij er zelf aan toegevoegd.)"
5. Applied: "Dit is, zo concluderen de aantekeningen, de spiegelladingsmethode."

parity.py: OK. spotcheck.py: one hit, already judged correct (quiz 4, "hun verschil"). Control characters: 0. translatedFrom matches nl:hash. status: draft.
