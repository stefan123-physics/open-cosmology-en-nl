Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/lienard-wiechert-point-charge-fields.mdx / content-nl/year-4/8.07/lienard-wiechert-point-charge-fields.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, two leadsTo strings), every section, every Formula label, the bracketed note on the primes of slide 16, the Plot curve label and caption, the worked example with its five Steps, the cosmology Callout and the Summary. Every English sentence has its Dutch counterpart; nothing is added or dropped. Quiz choices keep their order and stay right or wrong in the same way (quiz 2 choices in Dutch notation, "0,5", "1,15"). The physics of the Dutch wording is right: why $Z \ne 1$, the rule for a delta function of a function, the turn of the axes, the single zero for $v < c$, the sign of the dot product, the "counts more than once" picture, the two parts of the field and how they fall off, the present position in (42), and the worked example ($ct_r = -5$ m, the factor $\gamma = 1.25$, $\vec B$ along $z$). Prose numbers are Dutch ("0,6c", "16,7 ns", "1,4 nT", "1,25 keer"); TeX decimals keep the point. The bracket rule is respected: the translator moved "volgens dia 15/18" in front of the term brackets, and no term bracket sits in a bracketed aside.

Terms follow TERMEN and the earlier pages: "de Liénard-Wiechertpotentialen" (settled), "de vertraagde tijd / potentiaal", "de geavanceerde tijd", "de puntlading", "de baan (trajectory)", "de deltafunctie", "de kettingregel", "het inproduct" for "dotted into", "eenduidig" for unique (TERMEN, 8.07), "de Lorentztransformatie" and "eenparig" (as on the Dutch 8.033 pages), "de 4-potentiaal", "de wet van Biot en Savart", "de formule van Larmor", "de kosmische achtergrondstraling", "de ontkoppeling" (decoupling), "het Coulombveld", "de Coulombpotentiaal". The flashcard front with a plain "Z" is left as in English, as instructed. spotcheck.py: two hits, both false alarms: "de $y$- en $z$-component van de snelheid van het deeltje op $t_r$ nul zijn" and "de plaats en de snelheid van het deeltje op de vertraagde tijd $t_r$ zijn" both have "zijn" as the plural verb, not a pronoun.

Translator's new terms, judged:
- "het puntdeeltje" (point particle): correct compound, parallel to "de puntlading".
- "de snelheidsterm / de versnellingsterm": correct compounds, clear.
- "het versnellingsveld" (acceleration field, leadsTo): correct, matches "versnellingsterm".
- "het veldpunt": good (see the first page of these notes).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Worked example, Problem, "... en passeert de oorsprong op $t = 0$. Vind op $t = 0$ de potentialen ..." | minor | STIJL §4: a moment in time is "bij t = …", never "op". | "... en passeert de oorsprong bij $t = 0$. Vind bij $t = 0$ de potentialen en de velden in het punt ..." |
| 2 | "De velden van een puntlading", "en het magnetische veld ligt vast door het elektrische (dia 19):" | minor | "vastliggen door" is unidiomatic for "is fixed by". | "en het elektrische veld legt het magnetische vast (dia 19):" |
| 3 | "Een puntlading in de vertraagde potentiaal", "Begin met de vertraagde scalaire potentiaal (dia 15):" | minor | First prose use of the subject term "scalaire potentiaal" on this page, without the English bracket (the vector potential gets "(vector potential)" later). | "Begin met de vertraagde scalaire potentiaal (retarded scalar potential), op dia 15:" (keeps the bracket from sitting right before "(dia 15)") |
| 4 | Worked example, "De vertraagde tijd en plaats", "De lading is in $\vec r_p(t_r) = (vt_r, 0, 0)$" | minor | "is in" with a point reads stiffly; Dutch places a body at a point with "bevindt zich in" or "is op". | "De lading bevindt zich in $\vec r_p(t_r) = (vt_r, 0, 0)$, en $t_r$ moet voldoen aan ..." |
| 5 | "Z berekenen", after (35): "de vertraagde integraal neemt elk deel van de bron op een ander tijdstip" | minor | "neemt" for "samples" is vague. | "de vertraagde integraal bekijkt elk deel van de bron op een ander tijdstip" |

Overall: an accurate and readable translation; the delta-function argument, the one-dimensional reduction, the Liénard-Wiechert potentials, the two-part field and the worked example are rendered correctly, with the slide notes kept. The findings are one time phrase, one missing bracket and three small phrasings; none affects meaning.

Note for the orchestrator (English page, not a finding on the Dutch): the heading "## Evaluating Z" (English line 77; Dutch line 55 "## Z berekenen") writes the symbol as plain text. Headings are outside the label/caption/title rule, but read-aloud will say "Z" as a word; consider "$Z$" in both languages if headings allow maths. The Plot curve label "Z = 1 (at rest)" is a curve label and stays plain text.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "en passeert de oorsprong bij $t = 0$. Vind bij $t = 0$ de potentialen ...". |
| 2 | Applied: "en het elektrische veld legt het magnetische vast (dia 19):". |
| 3 | Applied: "Begin met de vertraagde scalaire potentiaal (retarded scalar potential), op dia 15:". |
| 4 | Applied: "De lading bevindt zich in $\vec r_p(t_r) = (vt_r, 0, 0)$, ...". |
| 5 | Applied: "de vertraagde integraal bekijkt elk deel van de bron op een ander tijdstip". |

The note on the heading "## Evaluating Z" is for the orchestrator; the headings are unchanged in both languages.

parity.py: OK. spotcheck.py: two hits, both the plural verb "zijn" (false alarms, as the review says). status: draft.
