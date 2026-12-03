Reviewer: Opus. Pair: content/year-2/8.03/sound-waves.mdx / content-nl/year-2/8.03/sound-waves.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the seven Formula labels (the free-standing `\text{}` words are translated: "constante", "gesloten–gesloten", "gesloten–open", "open–open"), the two limits of the two-string result, the setup, Newton or Laplace, the small-change expansion, Newton's law with Lee's lost minus sign, γ from the degrees of freedom, the predictions and the 389/289 bracket, the measurement, the helium aside, the pipe boundary conditions with the notes' slip, the worked example and the summary. Meaning, order and maths match the English (parity.py OK; spotcheck.py: no hits); quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 8.03 pages: "de uitwijking (displacement)", "de longitudinale golf", "de lopende golf", "de doorgelaten golf", "de eigentrillingen (normal modes)", "het open / gesloten uiteinde", "de randvoorwaarden", "de resulterende kracht (net force)", "Zelf geluid berekenen" (decision for 'of your own').

Points the orchestrator asked about:
- "eenatomig / tweeatomig gas": the standard Dutch words (one word, no hyphen; the High School pages already use "eenatomig"). Accepted.
- "de doorsnede" for the cross-section of a tube: right. "de werkzame doorsnede" (decision 18) is only the scattering cross section, so it must not be used here.
- "de dichtheidsgolf (density wave)": natural and correct (in Dutch school usage a sound wave is also described with "verdichtingen en verdunningen", but "dichtheidsgolf" matches the English). Accepted.
- "de pijp" vs "de buis": the Dutch follows the English exactly (tube = buis, pipe = pijp, organ pipe = orgelpijp), and both words are normal Dutch for resonating air columns. Accepted; worth listing so later pages keep the same pairing.
- "de drukamplitude": correct compound; "met omgekeerde drukamplitude" is understandable but slightly loose, and the term gets no bracket (finding 4).
- "Adiabatische index" for the label: acceptable ("adiabatische exponent" is also common Dutch); no change needed.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Frontmatter summary, "Neem in een buis met doorsnede A bij kamerdruk P₀ ψ(x, t) als de uitwijking" | minor | "P₀ ψ(x, t)" runs two symbols together and the sentence is hard to parse. | "Neem een buis met doorsnede A bij kamerdruk P₀, en noem ψ(x, t) de uitwijking van de lucht en ψ_P de verandering van de druk." |
| 2 | De wet van Newton, "(De eerste versie van Lee op het bord verloor een minteken;" | minor | "verloor een minteken" is a calque of "lost a minus sign". | "(In de eerste versie van Lee op het bord ontbrak een minteken; hij merkte het op, en een student liet zien waar het gebleven was.)" |
| 3 | Pijpen: randvoorwaarden, "en er lekt maar een beetje naar buiten, en daarom is de buis te horen" | minor | Two "en" clauses in a row; reads as a chain. | "en er lekt maar een beetje naar buiten; daardoor kun je de buis horen" |
| 4 | Pijpen: randvoorwaarden, "met omgekeerde drukamplitude"; Newton of Laplace?, "de trilling is snel" | minor | First prose uses of "drukamplitude" and "trilling" without the English term; "met omgekeerde drukamplitude" is loose for "with its pressure amplitude reversed". | "met een drukamplitude (pressure amplitude) van omgekeerd teken"; "de trilling (oscillation) is snel" |

Overall: an accurate, clear translation; the two string limits, the adiabatic argument, the expansion, the wave equation, γ = (α + 1)/α, the measurement and the pipe conditions are all correct, and the asides (Newton's value said as 389 m/s, the helium density remark, the notes' slip) keep their meaning and brackets. The findings are language only. English page: no maths as plain text in titles, labels or captions (`plain-maths.mts`: 0 plain-text formulas, 0 TeX errors).

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Neem een buis met doorsnede A bij kamerdruk P₀, en noem ψ(x, t) de uitwijking van de lucht en ψ_P de verandering van de druk." |
| 2 | Applied: "(In de eerste versie van Lee op het bord ontbrak een minteken; hij merkte het op, en een student liet zien waar het gebleven was.)" |
| 3 | Applied: "en er lekt maar een beetje naar buiten; daardoor kun je de buis horen". |
| 4 | Applied: "met een drukamplitude (pressure amplitude) van omgekeerd teken" and "de trilling (oscillation) is snel". |

parity.py: OK. spotcheck.py: no hits. status: draft.
