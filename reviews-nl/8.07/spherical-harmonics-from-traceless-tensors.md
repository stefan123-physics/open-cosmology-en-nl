Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/spherical-harmonics-from-traceless-tensors.mdx / content-nl/year-4/8.07/spherical-harmonics-from-traceless-tensors.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, two leadsTo strings), every section, every Formula label, the bracketed editorial notes, the worked example with its four Steps, the cosmology Callout and the Summary. Every English sentence has its Dutch counterpart; nothing is added, dropped, softened or strengthened. Quiz choices keep their order and stay right or wrong in the same way. The physics and maths of the Dutch wording are correct throughout, including the sign discussion of eq. (8.27) and the corrected eqs. (8.42)–(8.43).

Terms follow the term extract and the earlier 8.07, 8.04 and 8.05 pages: "de bolfuncties (spherical harmonics)", "de spoorloze symmetrische tensor", "het spoorloze symmetrische deel (traceless symmetric part)", "de hoeklaplaciaan (angular Laplacian)", "de formule van Rodrigues (Rodrigues' formula)", "de geassocieerde Legendrefunctie (associated Legendre function)", "de hoofdterm (leading term)", "de kopcoëfficiënten (leading coefficients)", "de normeringsconstante", "de rang (rank)", "de graad (degree)", "orde $m$", "de Kroneckerdelta's (Kronecker deltas)", "de fasefactor (phase factor)", "de karakteristieke vergelijking (characteristic equation)", "de eenheidsmatrix (identity matrix)", "de complex geconjugeerde (complex conjugate)", "het inproduct (dot product)", "het woordenboek", "de aanvulling", "uitgeschreven", "eenduidig / de eenduidigheid" (not "uniciteit"), "de quadrupool (quadrupole)", "de kosmische achtergrondstraling (cosmic microwave background)". Pronouns: "de vector ... zijn componenten", "de tensor ... hij", "de reeks ... ze" are right. `\text{lagere machten}`, `\text{lagere machten van }`, `\text{spoorloze symmetrische deel van }` and `\text{termen}` are stand-alone words and rightly translated; `\text{const}` stays. Decimals inside maths keep the point (1.18, 0.5625), as settled.

Translator's questions, judged:
- (2) "spoor (trace)" and "contraheren (contracting)": the first uses of both words in the body are inside bracketed asides (the $\ell = 2$ count and "twee van zijn indices contraheren geeft ..."), where brackets are not allowed, so the brackets at the next use outside an aside ("elk spoor (trace)", "het contraheren (contracting)") are right.
- (3) "lieten zien (aantekeningen, pagina 1) dat ..." and "volgens de aantekeningen (pagina 2)": both avoid stacking the citation bracket against an English-term bracket, keep the meaning and read naturally. Accepted.
- (4) "standaardbolfuncties" as one word: correct Dutch compound (STIJL.md §2), consistent in title, label and prose. Accepted.

parity.py: OK. spotcheck.py: no hits. plain-maths.mts (English and Dutch): 0 plain-text formulas, 0 TeX errors. The maths in labels and titles matches the English one for one (the label of eq. (8.19) puts $Y_{\ell m}$ before $\phi$, a word-order change only). No English maths is left as plain text or spelled out in words in the Formula labels, the Step and WorkedExample titles or the Callout title of this page.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "Azimutale symmetrie en de Legendrepolynomen", "Een snelle controle van de regel voor rang 3 ...: ... en de term tussen haakjes geeft" | minor | The settled term for "the bracket" (a bracketed factor, here the one multiplied by $\frac15$) is "de factor tussen haakjes" (TERMEN.md, 8.05/8.06 additions). | "en de factor tussen haakjes geeft $3\hat z_i + \hat z_i + \hat z_i = 5\hat z_i$" |
| 2 | "Twee ontwikkelingen ...", "(Voor $\ell = 2$ heeft een symmetrische matrix van $3 \times 3$ 6 onafhankelijke elementen" | minor | Two numbers collide ("$3 \times 3$ 6") and read as one; the digit must stay. | "(Voor $\ell = 2$ heeft een symmetrische $3 \times 3$-matrix 6 onafhankelijke elementen, ..." |
| 3 | "De bolfuncties opbouwen", "[Het gedrukte linkerlid van vergelijking (8.34) stopt na de eerste $\hat z$; het is dezelfde accolade als in vergelijking (8.32).]" | minor | "the same bracket" means the same bracketed expression; "dezelfde accolade" (singular) reads as one brace character. | "het is dezelfde uitdrukking tussen accolades als in vergelijking (8.32)." |

Overall: a faithful, accurate and natural translation of a demanding page; the editorial notes, the sign correction and the worked example come through exactly. Only three small wording points remain, none affecting meaning.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "en de factor tussen haakjes geeft $3\hat z_i + \hat z_i + \hat z_i = 5\hat z_i$". |
| 2 | Applied: "heeft een symmetrische $3 \times 3$-matrix 6 onafhankelijke elementen". |
| 3 | Applied: "het is dezelfde uitdrukking tussen accolades als in vergelijking (8.32)." |

Earlier the same day, at the coordinator's request, the plain-text maths in 16 Formula labels, 1 Step title and the Callout title was put between dollar signs in both languages, and translatedFrom was refreshed ("4c5246a46f5a", matching nl:hash).

parity.py: OK. spotcheck.py: no hits. status: draft.
