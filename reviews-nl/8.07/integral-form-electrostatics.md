Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/integral-form-electrostatics.mdx / content-nl/year-4/8.07/integral-form-electrostatics.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, both leadsTo lines), every heading, the eleven Formula labels, the worked example (problem and four Step titles), the Plot (axis words, curve and point labels, caption with its maths in dollars, which matches the English) and the summary. Quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the 8.02 and 18.02 pages: "de wet van Gauss (Gauss's law)", "de divergentiestelling (divergence theorem)", "de stelling van Stokes (Stokes' theorem)", "de rotatie (curl)", "de gradiënt (gradient)", "het gesloten oppervlak (closed surface)", "de ladingsdichtheid (charge density)", "de inductiewet van Faraday", "de vergelijkingen van Maxwell (Maxwell's equations)", "het gradiëntveld (gradient field)", "de mantel", "(collegeaantekeningen, pagina 1)" then "(aantekeningen, pagina N)" as in vector-analysis. Numbers in prose use the decimal comma; numbers inside maths are untouched.

parity.py: OK. plain-maths.mts (English and Dutch): 0 plain-text formulas, 0 TeX errors. No English maths left as plain text in Formula labels, captions or Step/WorkedExample titles.

spotcheck.py hits, judged:
- line 73 "de lading zijn potentiaal" (Problem: "dat de integraal over de lading zijn potentiaal niet geeft"): "zijn" refers to "de draad" (masculine): correct.
- line 124 caption "maths as plain text ['V', 'V']": these are the unit volt in "35.95$ V" and "57,9 V": false positive.

The translator's open questions:
- (1) "de kringintegraal (loop integral)": accepted. It is the usual Dutch word for ∮ and reads better than "de integraal langs een gesloten weg"; it is new in TERMEN and should be added there.
- Terms chosen on this page ("de gesloten weg (closed path)", "het referentiepunt (reference point)", "het nulpunt (zero point)", "de padonafhankelijkheid (path independence)", "de oneindig lange geladen lijn (infinite line of charge)") are good.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction: "maakt van elk ervan een integraaluitspraak over wegen, oppervlakken en volumes" | minor | This is the first use of "weg" (path) on the page; the bracket "(path)" comes only in the next section ("Neem een weg (path) $P$"). | "een integraaluitspraak over wegen (paths), oppervlakken en volumes"; drop the later bracket. |
| 2 | De potentiaal als lijnintegraal: "Ver van een eindige ladingsverdeling gaat ze naar nul" | minor | "ze" refers back to "De eerdere definitie"; the English "it goes to zero" means the potential V, not the definition. (The next "dus ze is de definitie met de lijnintegraal" is right.) | "Ver van een eindige ladingsverdeling gaat die $V$ naar nul" |
| 3 | De potentiaal als lijnintegraal, last paragraph: "De lijnintegraal werkt dan nog wel, en hij legt elk potentiaalverschil vast" | minor | Pronoun gender: "de integraal" takes "ze". | "De lijnintegraal werkt dan nog wel, en ze legt elk potentiaalverschil vast" |
| 4 | De drie vergelijkingen: "De eerste zegt dat het veld de helling omlaag van een potentiaal is" | minor | "de helling omlaag" is a word-for-word calque of "downhill slope" and reads oddly. | "De eerste zegt dat het veld langs de helling van een potentiaal naar beneden wijst" |

Overall: a faithful, clear translation with the right E&M terms; meaning, order and physics match the English and nothing is dropped. The findings are small: one bracket placed one use too late, two pronouns and one calque.

## Resolution (2026-12-04, by the translator)

1. "(paths)" added at the first use in the introduction ("over wegen (paths), oppervlakken en volumes"); the later "(path)" in "Neem een weg $P$" dropped.
2. "gaat ze naar nul" is now "gaat die potentiaal naar nul" (not "die $V$": an extra inline formula would break parity with the English "it").
3. "en hij legt" is now "en ze legt elk potentiaalverschil vast".
4. "de helling omlaag van een potentiaal is" is now "langs de helling van een potentiaal naar beneden wijst".

parity.py: OK. spotcheck.py: only the hits judged false positive or correct above. plain-maths.mts: 0. Control characters: 0. translatedFrom matches nl:hash. status: draft.
