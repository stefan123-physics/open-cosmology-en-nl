Reviewer: Opus. Pair: content/year-2/8.04/observables-measurement-uncertainty.mdx / content-nl/year-2/8.04/observables-measurement-uncertainty.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the fourteen Formula labels, the four claims, the measurement postulate (blockquote), the particle on a circle, the uncertainty section, the worked example (problem and four steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. The two free-standing `\text{}` phrases are translated ("na de uitkomst", "is een eigentoestand van"); the orchestrator's labels need no change here. Terms follow the term extract and the Dutch 8.05 pages: "de onbepaaldheid (uncertainty)" (as in 8.05 and TERMEN decision 29), "het meetpostulaat (measurement postulate)", "de ineenstorting van de golffunctie (collapse of the wavefunction)", "de Kopenhaagse interpretatie (Copenhagen interpretation)", "de stochastische grootheid (random quantity)", "de spectraalstelling (spectral theorem)", "de ontaarding (degeneracy)", "de variantie (variance)", "de standaardafwijking (standard deviation)", "gequantiseerd (quantized)", "de impulseigentoestanden (momentum eigenstates)". Pronouns are right: "de verwachtingswaarde ... haar eigen complex geconjugeerde", "de spectraalstelling ... haar eindigdimensionale versie", "elke ontwikkeling ... haar eigen observabele", "de variantie ... haar wortel", "de operator ... zijn eigenwaarden".

The translator's questions:
- "de onbepaaldheid" for uncertainty: accepted. It is 8.05's term (13 files) and TERMEN decision 29 (quantum spread = onbepaaldheid, measurement error = onzekerheid). The extract row "de onzekerheid ?" should be updated.
- Plain-text quiz choices "3,4", "2,5", "1,8": accepted. They are prose, not maths, so Dutch notation is right; the explanation's "3.4" is inside `$…$` and stays.
- "Inner product" appears only in a Formula label ("Inproduct"), so no bracket: accepted.
- "kwadrateer je hun grootte" for "square them": accepted. It adds "grootte", but the coefficients are complex and the probability is the squared modulus, so the Dutch is if anything more exact; it changes no claim.
- "stochastische grootheid" against the orchestrator's "random = toevallig gekozen": accepted; that rule is for "randomly chosen", while this is the probability-theory sense (TERMEN: "de stochastische variabele").

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Hermitische operatoren, Bewering 3: "(een **ontaarding** (degeneracy))" | minor | An English-term bracket inside a bracketed aside, and two brackets stacked; both are against the orchestrator's rules. | "Als meerdere eigenfuncties dezelfde eigenwaarde hebben, een **ontaarding** (degeneracy), zegt het argument niets over hen, maar ..." |
| 2 | Hermitische operatoren, "**Bewering 2: eigenwaarden zijn reëel**" and "**Bewering 3: eigenfuncties kun je ...**" | minor | "eigenwaarde" and "eigenfunctie" are first used in these bold lead-ins, but their brackets come a sentence or more later ("de eigenwaarde (eigenvalue)", "de eigenfuncties (eigenfunctions)"). | "**Bewering 2: eigenwaarden (eigenvalues) zijn reëel**" and "**Bewering 3: eigenfuncties (eigenfunctions) kun je orthonormaal (orthonormal) kiezen**"; drop the two later brackets. |
| 3 | Bewering 3: "Geef de eigenfuncties een label: ..." | minor | A calque of "Label the eigenfunctions"; Dutch says "nummeren" or "noemen". | "Nummer de eigenfuncties: $\hat Q\psi_i = q_i\psi_i$." |
| 4 | Heading "Hermitische operatoren, kort geschreven" | minor | "kort geschreven" is stiff for "briefly written" (it means a short notation). | "Hermitische operatoren, kort genoteerd" |

Overall: a faithful, clear translation with no meaning, maths or number errors; the measurement postulate and the uncertainty argument read naturally and use the 8.05 terms. The findings are small: one stacked bracket inside an aside, two brackets a sentence late, one calque and one stiff heading.

## Resolution (2026-12-04, by the translator)

1. Applied: "Als meerdere eigenfuncties dezelfde eigenwaarde hebben, een **ontaarding** (degeneracy), zegt het argument ..." (no bracket inside an aside, no stacked brackets).
2. Applied: "**Bewering 2: eigenwaarden (eigenvalues) zijn reëel**" and "**Bewering 3: eigenfuncties (eigenfunctions) kun je orthonormaal (orthonormal) kiezen**"; the two later brackets dropped.
3. Applied: "Nummer de eigenfuncties: $\hat Q\psi_i = q_i\psi_i$."
4. Applied: heading "Hermitische operatoren, kort genoteerd".

The orchestrator's label changes were kept. translatedFrom refreshed. parity.py: OK. spotcheck.py: no hits. status: draft.
