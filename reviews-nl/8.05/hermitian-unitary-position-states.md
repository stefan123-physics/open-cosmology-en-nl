Reviewer: Opus. Pair: content/year-3/8.05/hermitian-unitary-position-states.mdx / content-nl/year-3/8.05/hermitian-unitary-position-states.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the twelve Formula labels and the `\text{}` word of the unitary definition (`\text{voor alle }`), the two theorems on Hermitian operators, unitary operators (isometry, invertibility, $S^\dagger S = I$, preserved inner products, the curiosity about matrix elements), position and momentum states, the derivation of $(x, \hat p\psi)$, the definition of uncertainty with its picture, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The physics wording is right: "overaftelbaar" for non-denumerable, "het label schalen verplaatst het deeltje", "met de normering zo gekozen dat ze bij de deltafuncties past", "haal de afgeleide buiten de integraal over $p$", "dan en slechts dan als", "alleen de nulvector lengte nul heeft", "Projecteer $A\psi$ loodrecht op de lijn door $\psi$". The English bracket about isometry and surjectivity became separate sentences, so nothing is stacked. The leadsTo is a plain string. parity.py: OK. spotcheck.py: no hits.

Terms asked about:
- "de onbepaaldheid (uncertainty)" (decision 29): right; a quantum spread, not a measurement error. Used consistently, also with "ze" (feminine) as pronoun.
- "de onbepaaldheidsrelatie (uncertainty principle)": as decision 29.
- "de impulstoestand", "de plaatsoperator (position operator)", "de isometrie (isometry)": right and consistent with "de plaatstoestand" and "de plaats" (never "positie").
- "de Fourier-getransformeerde (Fourier transform)": as the TERMEN row `fourier-transform` ("het resultaat: de Fourier-getransformeerde") and the Dutch 8.03 page diffraction-resolution. "sommen van Fourier" for "Fourier sums" follows decision 1 and the TERMEN row "de som van Fourier".
- "maakt alleen de nulvector nul" for "kills only the zero vector": correct meaning (the null space is {0}) and readable. An alternative closer to the linear-algebra pages would be "beeldt alleen de nulvector af op nul"; either is fine.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro: "... de plaats- en impulsbases waar de Diracnotatie op haar best is ..." | minor | First use of "Diracnotatie" on the page; its bracket "(Dirac notation)" comes only later, in Plaatstoestanden ("Iedereen gebruikt de Diracnotatie (Dirac notation) ..."). | Move the bracket: "waar de Diracnotatie (Dirac notation) op haar best is", and drop it in Plaatstoestanden. |
| 2 | Hermitische operatoren: reële eigenwaarden: "Ook zijn eigenwaarden zijn reëel." | minor | Double "zijn" (possessive and verb); on first reading it parses as "Also are eigenvalues real". | "Zijn eigenwaarden zijn ook reëel." |
| 3 | Unitaire operatoren: "De aantekeningen eisen ook dat hij surjectief (surjective) is, zodat de definitie in oneindig veel dimensies werkt:" | minor | Splitting the English bracket made the colon hang on the surjectivity sentence, so the formula $|Su| = |u|$ seems to follow from it (the same pattern as finding 3 of the adjoints review). | End that sentence with a full stop and lead in with the definition: "... in oneindig veel dimensies werkt. De definitie is dus:" or move the surjectivity remark after the formula. |
| 4 | Plaatstoestanden: "... zoals de werking op een toestand \|y⟩ bevestigt" | minor | "de werking" is the term for "action" in the sense of decision 9 (de werking, Einstein–Hilbert); here it means "acting on", and the noun reads stiffly. | "zoals je ziet door haar op een toestand \|y⟩ te laten werken" |
| 5 | Same paragraph: "dus plaatstoestanden zijn zijn eigentoestanden" | minor | "zijn zijn" again; also missing inversion after "dus". | "dus zijn de plaatstoestanden de eigentoestanden van deze operator" |
| 6 | Same section: "geeft de bekende overlap (overlap)" and Onbepaaldheid: "Een norm (norm)" | minor | STIJL.md §2: no bracket when the Dutch and English words are the same. | "geeft de bekende overlap", "Een norm" |
| 7 | Impulstoestanden: "De natuurkunde komt alleen binnen via de manier waarop de twee bases samenhangen." | minor | "komt binnen via" is a calque of "enters in". | "De natuurkunde zit alleen in de manier waarop de twee bases samenhangen." |

Note for the English page (plain-text maths): no Formula label or caption has plain maths. Quiz 3's first choice ("a particle at 2x ... at x") and the prose kets (|x⟩, $a$|x⟩, |p⟩⟨p|) are plain text by design (read-aloud); the Dutch copies them.

Overall: an accurate and fluent translation with no meaning, physics, maths or number errors; the eigenvalue and orthogonality proofs, the unitary argument, the position/momentum bases and the uncertainty picture all read correctly. The findings are small: one bracket placed after the first use (Diracnotatie), two "zijn zijn" sentences, a dangling colon before the unitary definition, and a few same-word brackets.

## Resolution (2026-12-04, by the translator)

1. Applied: the bracket moved to the first use in the intro ("waar de Diracnotatie (Dirac notation) op haar best is") and was dropped in Plaatstoestanden.
2. Applied: "Zijn eigenwaarden zijn ook reëel."
3. Applied: the surjectivity sentence now ends with a full stop, and a new lead-in "De definitie luidt:" introduces the formula.
4. Applied: "zoals je ziet door haar op een toestand |y⟩ te laten werken".
5. Applied: "dus zijn de plaatstoestanden de eigentoestanden van deze operator".
6. Applied: "de bekende overlap" and "Een norm", without same-word brackets.
7. Applied: "De natuurkunde zit alleen in de manier waarop de twee bases samenhangen."

parity.py: OK. spotcheck.py: no hits. status: draft.
