Reviewer: Claude Opus 5.5. Pair: content/year-5/8.902/cosmological-principle-expansion.mdx / content-nl/year-5/8.902/cosmological-principle-expansion.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the fourteen Formula labels (the stand-alone `\text{constant}` rightly translated to `\text{constante}`, STIJL §3), the linearity and isotropy argument with the bracketed note on the notes' slips, both worked examples, the Newtonian derivation, the dilution list, the model universes, the regimes, the plot (axis labels, curve labels, point label, caption) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. "billion" is "miljard" everywhere (quiz 4, worked example); prose numbers are in Dutch notation ("7,3 miljard jaar", "977,8 miljard jaar", "13,8"). No em dashes. Parity: `cosmological-principle-expansion: OK`. Spot-check: no hits.

Compared with the reviewed Dutch 8.286 pages on the Friedmann equation and the expansion: the terms agree, de vergelijking van Friedmann, de schaalfactor (scale factor), de Hubbleparameter (decision 16), het uitdijingstempo for H (decision 26, the one allowed "tempo", used in the body and in the caption), de constante van Hubble, de Hubbletijd, de stelling van Birkhoff, de algemene relativiteitstheorie, newtoniaans (lower case, as 8.286), het open heelal, het lege heelal, de kosmologische constante, donkere energie, het meebewegende volume, terugwijken, verdunnen, de eenheidsmatrix (identity matrix), het linkerlid / het rechterlid. Two English asides that would have held a term bracket (the sign convention item, the Hubble-time sentence) were rightly recast as their own sentence or a colon clause.

The translator's choices for main-list "?" rows and new terms:
- **het De Sitter-model / het model van Einstein en De Sitter**: accepted. The second follows decision 2 (two names, "van ... en ..."), as the main list's "het heelal van Einstein en De Sitter"; the first matches the hyphenated "De Sitter-ruimte" of the 8.286 pages and "het De Sitter-heelal" in the caption. See #2 for the short form in the plot sentence.
- **de ruimtetijdmetriek (space-time metric)**: accepted; the 8.286 pages use it five times.
- **de tekenconventie (sign convention)**: change to "de tekenafspraak" (#1). Across the Dutch site "tekenafspraak" is used 9 times (8.02, 8.033, 8.286, 8.902 Problem Set 3, the High School) against 5 for "tekenconventie"; one word per course, and the site majority is "tekenafspraak".
- **de modelheelallen**: accepted; 8.286 uses "modelheelal".
- **weer ineenstorten (recollapse)**: accepted; the usual phrase on the Dutch site (21 uses).
- **Waarnemingskosmologie** (leadsTo): accepted; clear, though "observationele kosmologie" would also do.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Flashcard 2 back "(de tekenconventie van de aantekeningen ...)" and De vergelijking van Friedmann, curvature item: "Bij deze tekenconventie (sign convention) ..." | minor | Course term: 8.902 Problem Set 3 and the rest of the site use "de tekenafspraak". | Flashcard: "(de tekenafspraak van de aantekeningen voor de krommingsconstante $\\tilde k$)"; body: "Bij deze tekenafspraak (sign convention) betekent een positieve $\tilde\kappa$ ..." |
| 2 | Hoe elk ingrediënt verdunt, last paragraph: "De grafiek hieronder toont er drie van (De Sitter, Einstein en De Sitter, en het lege heelal)" | minor | "De Sitter, Einstein en De Sitter, en ..." reads as a list of four names. | "De grafiek hieronder toont er drie van (het De Sitter-model, het model van Einstein en De Sitter en het lege heelal), plus een heelal met alleen straling, ..." |
| 3 | Summary "dwingen elke uitdijing om ..." / intro "kan uitdijen (expand)"; summary "voor straling", "van materie" | minor | Brackets not at the first use from the top: "uitdijing" first occurs in the summary (the English "expansion"), and "straling" / "materie" (basic terms, brackets at first use on every page) have none. | Summary: "dwingen elke uitdijing (expansion) om de wet van Hubble ...", "Een uniforme bol van materie (matter) ...", "a ∝ t^(1/2) voor straling (radiation)"; intro: "... waarop een heelal kan uitdijen." (drop "(expand)"). |
| 4 | Bracketed note after eq. (269): "... dat wil zeggen dat ze evenredig moet zijn met de eenheidsmatrix" | minor | Three "ze" in one sentence, two meaning "de aantekeningen" and one "de matrix"; the reader has to work out which. | "... dat wil zeggen dat de matrix evenredig moet zijn met de eenheidsmatrix." |
| 5 | Hoe elk ingrediënt verdunt, Straling: "het aantal fotonen verdunt op dezelfde manier, en bovendien wordt de golflengte (wavelength) van elk foton met $a$ uitgerekt" | minor | A number does not "verdunnen"; and "met $a$ uitgerekt" can be read as stretched by an amount $a$ rather than a factor. | "de fotonen worden op dezelfde manier verdund, en bovendien wordt de golflengte (wavelength) van elk foton met een factor $a$ uitgerekt, dus zijn energie daalt als $1/a$: ..." |

Note on the English page (not a finding on the Dutch): the summary writes maths as plain text ("v = H₀r", "a ∝ t^(1/2)"), and the plot curve labels do so too (labels of curves are plain text by design).

Overall: an accurate, fluent translation that follows the 8.286 Dutch pages closely in its cosmology terms, with no errors of meaning, physics or numbers. The findings are one course-wide term choice, three bracket placements and two small clarity points.

## Resolution (2026-12-04, by the translator)

1. Applied: "de tekenafspraak" in flashcard 2 and in the curvature item ("Bij deze tekenafspraak (sign convention) …").
2. Applied: "(het De Sitter-model, het model van Einstein en De Sitter en het lege heelal)".
3. Applied: summary "uitdijing (expansion)", "bol van materie (matter)", "voor straling (radiation)"; "(expand)" dropped from the intro.
4. Applied: "… dat wil zeggen dat de matrix evenredig moet zijn met de eenheidsmatrix."
5. Applied: "de fotonen worden op dezelfde manier verdund, en bovendien wordt de golflengte (wavelength) van elk foton met een factor $a$ uitgerekt, …".

parity.py: OK. spotcheck.py: one hit, no change needed: the pronoun prompt after "de matrix" (the sentence now uses the noun, with no pronoun). status: draft.
