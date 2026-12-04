Reviewer: Opus. Pair: content/year-2/18.06/differential-equations-exp-at.mdx / content-nl/year-2/18.06/differential-equations-exp-at.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the fourteen Formula labels and their free-standing `\text{}` word ("en"), Strang's example, the pure exponential solutions and the constants, stability with the three cases, the $2 \times 2$ test, uncoupling with $S$, the matrix exponential and the geometric series, the second-order equation as a system, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the 18.03 Dutch pages: "de stationaire toestand (steady state)", "de matrixexponentiaal", "ontkoppelen (uncouple)", "de beginvoorwaarde (initial condition)", "de karakteristieke veelterm (characteristic polynomial)", "de meetkundige reeks (geometric series)", "de reeks van Taylor (Taylor series)", "de faculteiten (factorials)", "het linkerhalfvlak (left half-plane)", "de eenheidsschijf (unit disc)", "het linkerlid / rechterlid". Pronouns are right ("de exponentiële reeks … haar termen … ze convergeert", "elke [functie] gaat … haar eigen weg", "een vergelijking van de vijfde orde … haar coëfficiënten"). No em dashes.

Translator's questions: "de lancering" for Strang's "lift-off" keeps the image of a launch and is accepted ("het startschot" or "de aftrap" would be alternatives). Dropping the bracket "(linear)" is right: "lineair" is the same word. "exploderen" for blow up is the main list's "ook" form (the first form is "onbegrensd groeien") and is used in 18.03; accepted, and the page uses it consistently. "de machtreeks (power series)" and "de faculteiten (factorials)" are the usual Dutch terms. "de matrixexponentiaal" appears in prose only in the heading and the summary, so it has no natural place for an English bracket; acceptable.

Spot-check script: no hits. parity.py: OK.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Stabiliteit: Formula "Stabiliteit voor twee bij twee", `tex="\operatorname{trace} = …"` | minor | The English word "trace" stands on its own in the Dutch formula (STIJL.md §3), next to the translated `\text{en}`. parity.py treats only `\text{}` as translatable, so a change needs the tool to accept `\operatorname{spoor}`, or the orchestrator's decision to leave it (same point as in eigenvalues-and-eigenvectors). | `\operatorname{spoor} = \lambda_1 + \lambda_2 < 0` (if the parity tool allows it) |
| 2 | Ontkoppelen met S: "Elke vergelijking wordt apart opgelost, $v(t) = e^{\Lambda t}v(0)$, en terug naar $u$ (pagina 15):" | minor | "en terug naar $u$" is a fragment without a verb. | "Elke vergelijking wordt apart opgelost, $v(t) = e^{\Lambda t}v(0)$, en teruggaan naar $u$ geeft (pagina 15):" |
| 3 | De matrixexponentiaal: "Strang noemt het een van de twee mooie reeksen van Taylor" | minor | "het" has no neuter antecedent (de reeks). | "Strang noemt haar een van de twee mooie reeksen van Taylor (Taylor series)." |
| 4 | De matrixexponentiaal: "(Voor de paar matrices zonder die eigenvectoren noemt Strang dat je ze nog wel driehoekig kunt maken.)" | minor | "noemt dat" is a calque of "mentions that". | "(Voor de paar matrices zonder die eigenvectoren merkt Strang op dat je ze nog wel driehoekig kunt maken.)" |

Overall: an accurate and readable translation with no meaning, maths or number errors; the stability conditions, the $2 \times 2$ test, the contrast between the exponential and the geometric series, and Strang's slip note all match the English. The findings are one English word left in a formula and three small wording points.

## Resolution (2026-12-04, by the translator)

1. Not applied, by the orchestrator's decision (a): `\operatorname{trace}` stays as it is, because parity.py only allows `\text{}` changes.
2. Applied: "en teruggaan naar $u$ geeft (pagina 15):".
3. Applied: "Strang noemt haar een van de twee mooie reeksen van Taylor".
4. Applied: "merkt Strang op dat …".
translatedFrom refreshed (unchanged: the English page did not change).

parity.py: OK. spotcheck.py: no hits. status: draft.
