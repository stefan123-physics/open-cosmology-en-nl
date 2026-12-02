Reviewer: Opus. Pair: content/year-1/18.02/vector-fields-and-line-integrals.mdx / content-nl/year-1/18.02/vector-fields-and-line-integrals.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the two leadsTo lines), every heading, the eight Formula labels (no free-standing `\text{}` words), the four standard examples, the worked examples in prose, the bulleted geometric examples, the worked example (problem and three steps), the cosmology Callout and the summary. Meaning, order and maths match the English; no inline maths was added or removed; the quiz choices keep the English order and stay right or wrong in the same way. Terms follow the term extract and earlier pages: "het vectorveld (vector field)", "de lijnintegraal (line integral)", "het snelheidsveld (velocity field)", "het krachtveld (force field)", "het gravitatieveld (gravitational field)", "de plaatsvector (position vector)", "de arbeid (work)", "de verplaatsing (displacement)", "de baan (trajectory)", "de kromme (curve)", "de parametrisering (parametrisation)", "de eenheidsraakvector (unit tangent vector)", "de booglengte (arc length)", "de eenheidscirkel (unit circle)", "tangentieel". The English brackets stand at the first use in the body. "raakt aan de cirkel" is used correctly: here the field really is tangent to the circle. Pronouns after "de lijnintegraal" are right ("Om haar te berekenen", "ze meet", "hangt ze af").

The translator's choices:
- Auroux's corn-field remark translated inside quotation marks ("in een maïsveld heb je overal maïs"), still attributed to Auroux: right. The English quotes him as an illustration, not a source text, and a Dutch page should not show an English sentence; a translated quotation with the speaker named is normal practice. No finding.
- "hoeksnelheid één" for "unit angular velocity": right; the English writes a word, so a word in Dutch (STIJL §4), and "met hoeksnelheid (angular velocity) één" keeps the bracket right after the term. No finding.
- "de weg" for "path": right and consistent with 8.01 (work-in-two-and-three-dimensions, conservative-forces: "weg (path)"). The leadsTo line's "Padonafhankelijkheid" follows TERMEN.md ("padonafhankelijk"); the mix of "weg" and "pad-" is the usual Dutch usage. No finding.
- "hebben wij toegevoegd": does not occur on this page.

Spot-check script: two hits, neither a finding. "bracket 'weg (geen arbeid)'": not a term bracket but the English "(no work)". "after 'de kracht': … en de weg zijn allebei gegeven": no pronoun follows.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Frontmatter summary: "Een vectorveld F = M î + N ĵ hangt aan elk punt een vector" | minor | "hangt aan" is not idiomatic for "attaches"; Dutch says "kent toe" or "koppelt aan". | "Een vectorveld F = M î + N ĵ kent aan elk punt een vector toe" |
| 2 | Vectorvelden, examples 2 and 3: "naar links wijzend waar $x < 0$"; "radiaal naar buiten wijzend en groeiend met de afstand" | minor | Present-participle constructions copied from English ("pointing …, growing …"); stiff in Dutch. | "wijst naar links waar $x < 0$"; "wijst radiaal naar buiten en wordt langer met de afstand" |
| 3 | Vectorvelden, example 4: "een vloeistofdeeltje gaat rond in een tijd $2\pi$" | minor | "gaat rond" without "één keer" does not say that $2\pi$ is the time of one full turn. | "een vloeistofdeeltje gaat in een tijd $2\pi$ één keer rond" |
| 4 | Arbeid en de lijnintegraal: "Om haar te berekenen, snijd je de beweging in kleine tijdsintervallen" | minor | "een beweging in tijdsintervallen snijden" is a calque of "cut the motion into time intervals". | "Om haar te berekenen, verdeel je de beweging in kleine tijdsintervallen" |
| 5 | Arbeid en de lijnintegraal: "en daarna, recht omhoog naar $(1, 1)$, heeft het component 1 langs de weg" | minor | The article is missing before "component". | "heeft het een component 1 langs de weg" (or "is zijn component langs de weg gelijk aan 1") |
| 6 | Worked example, Step (c) title: "Een veld waarbij de wegen hetzelfde geven" | minor | "hetzelfde geven" is vague and informal for "the paths agree". | "Een veld waarbij beide wegen dezelfde uitkomst geven" |

Overall: a faithful, readable translation with no meaning, maths or number errors; the definition of the line integral, the warning about the $M\,dx + N\,dy$ notation and the geometric shortcut read clearly, and terms match the earlier 18.02 and 8.01 pages. The translator's four flagged choices are all good. The findings are style only: one unidiomatic verb in the summary, some participle constructions, a missing "één keer" and article, and one calque.

## Resolution (2026-12-02, by the translator)

1. Applied: "Een vectorveld F = M î + N ĵ kent aan elk punt een vector toe".
2. Applied: "wijst naar links waar $x < 0$"; "wijst radiaal naar buiten en wordt langer met de afstand".
3. Applied: "een vloeistofdeeltje gaat in een tijd $2\pi$ één keer rond".
4. Applied: "Om haar te berekenen, verdeel je de beweging in kleine tijdsintervallen".
5. Applied: "heeft het een component 1 langs de weg".
6. Applied: Step (c) title "Een veld waarbij beide wegen dezelfde uitkomst geven".

parity.py: OK. spotcheck.py: the same two hits as before ("weg (geen arbeid)" is the English "(no work)", not a term bracket; "de kracht en de weg zijn" has no pronoun), not findings. status: draft.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
