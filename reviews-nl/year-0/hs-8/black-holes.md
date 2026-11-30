Reviewer: Claude Opus 5.5. Pair: content/year-0/hs-8/black-holes.mdx / content-nl/year-0/hs-8/black-holes.mdx.

Review of 2026-11-30 (language and meaning; formulas, components and numbers were checked by script). Checked with care: every quiz question, choice and explanation (doubling the mass doubles r_s; 59 km forgets the 2; the probe's pulses arrive further apart and redder), the flashcards, the three leadsTo texts, both worked examples (the S2 example's argument about lower and upper bounds carries over exactly), "66 miljard", "20 miljard kilometer", "18 miljard kilometer", "het eerste miljard jaar" (every "billion" is "miljard"), "2,3%", "2,6%", "2,95 km" in prose, "27 000 lichtjaar", "de waarnemingshorizon" (decision 11), "de Schwarzschildstraal", "het superzware zwarte gat", "het stellaire zwarte gat", "de accretieschijf", "de röntgendubbelster", "de oerknal (Big Bang)", "de Melkweg" with a capital.

Translator's question:
- Curve label "ontsnappingssnelheid" (20 characters) on a 320 px phone: no problem. Curve labels are not placed on the graph by `lib/plot-labels.ts` (only point labels are); `components/Plot.tsx` shows them in Plotly's horizontal legend under the graph, which wraps to a second row when the two names do not fit side by side. A label of the same length is already used in hs-4 ("achtergrondstraling"). Keep it; the owner can look at it on a phone with the largest text size if they want to be sure.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Escape speed and the Schwarzschild radius, "Net als in les 3.11 ontsnapt een voorwerp ... net als zijn kinetische energie ... gelijk is" | minor | "net als" twice in one sentence with two meanings ("just like" and "just when"): the second is easily misread. | "Net als in les 3.11 ontsnapt een voorwerp ... precies wanneer zijn kinetische energie (kinetic energy) ... gelijk is aan de arbeid (work) ..." |
| 2 | Same section, "en los $r$ op" | minor | Dutch solves "naar" a variable. | "en los de vergelijking op naar $r$" |
| 3 | Near the horizon, "spaghettificatie (spaghettification) (NASA, *Black Holes*)" | minor | Two adjacent brackets left unmerged (the page merges them elsewhere, as in "(supermassive black hole; NASA, *Black Hole Types*)"). | "spaghettificatie (spaghettification; NASA, *Black Holes*)" |
| 4 | How a black hole forms, "haar ijzeren kern stort ineen" | minor | "ijzeren" means "made of (metal) iron", like an iron pan; astronomy says "ijzerkern". | "haar ijzerkern stort ineen" |
| 5 | Supermassive black holes, "Hun werk deelde in 2020 de Nobelprijs voor de Natuurkunde" | minor | Calque: in Dutch people share a prize, not their work. | "Voor dit werk deelden ze in 2020 de Nobelprijs voor de Natuurkunde" |
| 6 | Quiz 5 explanation, "Ze is nog buiten, dus haar signalen komen wel naar buiten" | minor | "nog buiten" without "de horizon" is incomplete Dutch. | "Ze is nog buiten de horizon, dus haar signalen komen wel naar buiten" |

Overall: a careful, natural translation with no meaning, physics or number errors; the mass limits, the redshift and clock statements, the "later development" attributions and the 2006 dating of the MIT slides are all kept exactly. Only a few style points remain.

## Resolution (2026-11-30, by the translator)

All 6 minor findings fixed (no errors were found); "ontsnappingssnelheid" kept as the curve label (it sits in the legend, which wraps). Status set to reviewed.
