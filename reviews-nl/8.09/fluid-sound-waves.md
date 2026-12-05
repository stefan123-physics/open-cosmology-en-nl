Reviewer: Opus. Pair: content/year-4/8.09/fluid-sound-waves.mdx / content-nl/year-4/8.09/fluid-sound-waves.mdx.

What I checked: title, summary, quiz (choices in English order, "alleen voor vloeistoffen" still wrong as "only for liquids"), flashcards, leadsTo, every paragraph of the body, Formula labels, the plot's labels and caption, the worked example, the bracketed note on the sign slip in the notes and the cosmology callout, side by side with the English. The physics wording is right: "beide zijn van de tweede orde en vallen weg", "een stijf materiaal heeft een grote $B$", "het geluid is sneller dan de stroming ... ook stroomopwaarts", "elk geluidsfront wordt sneller stroomafwaarts meegevoerd dan het zich verspreidt", "zonder warmte-uitwisseling (met behoud van entropie)". Numbers in prose use the decimal comma ("2,2 × 10⁶ m/s"); maths keeps the point ($1.225$, $M \approx 0.09$) and `{,}` as the thousands separator. No em dashes, no control characters, no stand-alone English `\text{}` words. parity.py: OK.

Terms: de compressiemodulus, de toestandsvergelijking, de geluidssnelheid, het getal van Mach, de Machkegel, de schokgolf, de schokkegel, subsonisch / supersonisch, de supersonische knal, de halve tophoek, de storingstheorie, de krachtdichtheid, de advectieve term, de rotatie (curl), "de vloeistof van fotonen en baryonen" and "geluidsgolven (sound waves) [in 8.03](…)" (orchestrator decisions): all as in TERMEN. Brackets checked from the top; none directly before another bracket, none in link text ("criterium van Jeans", "akoestische pieken" correctly without one). "Volgens pagina's 126–127 leidt ..." moves the page reference into the sentence so that "schokgolven (shock waves)" is not followed by a page bracket: accepted, as on earlier 8.09 pages.

spotcheck.py:
- line 67 "after 'de snelheid': ... zijn allemaal": "zijn" is the plural verb (verstoringen ... zijn allemaal). No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Kleine verstoringen, paragraph 1: "Begin met een samendrukbaar fluïdum in rust, ... in evenwicht gehouden" | minor | "evenwicht" (equilibrium) is a subject term without its English bracket. | "in evenwicht (equilibrium) gehouden door een uitwendige krachtdichtheid (force density) $\vec f_0$" |
| 2 | Kleine verstoringen, our remark: "de aantekeningen houden hem om te laten zien dat hij wegvalt" | minor | "houden hem" reads as "keep him"; the antecedent is "de krachtdichtheid" (haar/ze). | "de aantekeningen laten de term staan om te laten zien dat die wegvalt" |
| 3 | Worked example, Step (b): "(Deze vergelijking is van ons; de aantekeningen noemen geen getallen.)" | minor | On a page full of equations, "vergelijking" reads as "equation", not "comparison". | "(Dit vergelijken is van ons; de aantekeningen noemen geen getallen.)" |
| 4 | Plot, curve label "halve tophoek Machkegel" | minor | Telegraphic, the article and "van" are missing. | "halve tophoek van de Machkegel" (if it fits the label check) |

A faithful and readable translation with correct physics and consistent terms; nothing is added or dropped. The findings are a missing bracket and small points of idiom.

## Resolution (2026-12-05, by the translator)

1. Applied: "in evenwicht (equilibrium) gehouden door een uitwendige krachtdichtheid (force density) $\vec f_0$" (first use from the top).
2. Applied: "de aantekeningen laten de term staan om te laten zien dat die wegvalt".
3. Applied: "(Dit vergelijken is van ons; de aantekeningen noemen geen getallen.)".
4. Applied: curve label "halve tophoek van de Machkegel". The graph-label check (content:check) has not been run here: if the label does not fit on a phone, go back to the shorter form.

parity.py: OK. No control characters, no em dashes. translatedFrom equals nl:hash. status: draft.
