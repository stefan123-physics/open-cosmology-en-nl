Reviewer: Opus. Pair: content/year-1/18.02/parametric-equations.mdx / content-nl/year-1/18.02/parametric-equations.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions, three flashcards, two leadsTo lines), every heading, the six Formula labels, the Plot's curve and point labels and its caption, the worked example, the cosmology Callout and the summary. Meaning, order and maths match the English. The quiz choices keep the English order. The numbers in the prose use Dutch notation ("straal 0,35 m"). Numbers inside `$…$` stay as they are, which is correct. The terms are bracketed at their first use in the body: "de snijlijn (intersection)", "de parametervergelijking (parametric equation)", "evenredig (proportional)", "de coëfficiënten (coefficients)", "aan weerszijden (opposite sides)", "het snijpunt (intersection point)", "het rechterlid (right-hand side)", "het inproduct (dot product)", "de normaalvector (normal vector)", "de cycloïde (cycloid)", "de plaatsvector (position vector)", "de booglengte (arc length)", "de verticale raaklijn (vertical tangent)", "de Taylorbenadering (Taylor approximation)", "de helling (slope)", "de spits (cusp)", "de vergelijking van Friedmann (Friedmann equation)", "de schaalfactor (scale factor)", "de oerknal (big bang)". "Het linkerlid (left-hand side)" first appears in the Summary, where it is bracketed. Pronouns are right: "haar punten", "ze het vlak snijdt" (de lijn), "komt ze langs 7" (de waarde), "Je kunt haar … zien" (de cycloïde), "zijn middelpunt" (het wiel), "Ze geeft" (de Taylorbenadering), "hij is precies dan nul" (de coëfficiënt), "Waar is hij" (de reflector).

The translator's own terms:
- "de parametervergelijking": right, the usual Dutch term, and consistent with 8.286 closed-universe-cycloid and 18.01 Problem Set 7. "Geparametriseerde kromme" in the heading follows TERMEN.md.
- "de Taylorbenadering": right under decision 1, and it fits "de Taylorontwikkeling" (TERMEN.md 2026-12-02).
- "de snijlijn / het snijpunt": right. TERMEN.md lists "snijlijn" as an alternative for secant ("de koorde"). That alternative should go, because "snijlijn" is the line where two planes meet.
- "aan weerszijden", "het linkerlid", "de verticale raaklijn", "de naaf", "de fietsreflector": all right and natural.
- "omwenteling / slag": both are good Dutch, and "kwartslag" is the natural word. The prose and caption use "omwenteling" while the Plot labels use "slag" (finding 6).
- "de spits (cusp)": the main TERMEN.md term, so binding. For a cycloid, Dutch analysis texts mostly say "het keerpunt" (TERMEN.md already lists it as an alternative). The owner may want to look at this.
- "de Big Crunch" without a bracket: right (decision 17; the English word is kept).
- "de constante", "de parameter" without a bracket: right, the words are the same.

Spot-check script: one hit, "title has maths as plain text ['m']" in Step title "(b) De cycloïde met $a = 0.35$ m". This is not a finding: the English title has the same form, and AGENTS.md says to keep units outside the maths.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Wat gebeurt er onderaan?: "Is het een hoek, een heel kleine lus, …" | minor | The English "corner" means a kink in the curve. "Een hoek" reads first as "an angle". | "Is het een knik, een heel kleine lus, …" |
| 2 | Wat gebeurt er onderaan?, last paragraph: "een **spits** (cusp) (zoals de aantekeningen het noemen):" | minor | Two bracket pairs in a row. | "een **spits** (cusp), zoals de aantekeningen het noemen:" |
| 3 | Uitgewerkt voorbeeld, step (a): "allebei onder 10, dus ze liggen aan **dezelfde** kant" | minor | In written Dutch, "dus" here takes inversion, as the page itself does elsewhere ("dus komt ze …"). | "allebei onder 10, dus liggen ze aan **dezelfde** kant" |
| 4 | Waar een lijn een vlak snijdt, first paragraph: "dus komt ze langs 7" | minor | "langs 7 komen" is unidiomatic for "passes 7". | "dus passeert ze de waarde 7" |
| 5 | Algemene geparametriseerde krommen: "(Je kunt haar 's nachts zien, aan een reflector op een fietswiel, pagina 7.)" | minor | "zien aan" means "recognise by", which is not what the English says. | "(Je ziet haar 's nachts bij een reflector op een fietswiel, pagina 7.)" |
| 6 | Plot: point labels "halve slag", "hele slag" against the caption "Na een halve omwenteling … na een hele omwenteling" | minor | The same figure uses two words for the same turn. | Caption: "Na een halve slag ($\theta = \pi$) … na een hele slag ($\theta = 2\pi = 6.28\ldots$) …" (or the labels "halve omwenteling", "hele omwenteling" if they fit) |
| 7 | Waar een lijn een vlak snijdt, first bullet: "gelijk is aan het rechterlid (right-hand side) van het vlak" | minor | A plane has no right-hand side; its equation does. | "gelijk is aan het rechterlid (right-hand side) van de vergelijking van het vlak" |
| 8 | Samenvatting, bullet 3: "in het ene punt boven het rechterlid ligt en in het andere eronder" | minor | "boven … liggen" for a value is a calque of "is above". | "in het ene punt groter is dan het rechterlid en in het andere kleiner" |

Overall: a faithful, readable translation with no meaning, physics, maths or number errors. The terms are consistent with TERMEN.md and the other 18.02 pages, and every English bracket is at its first use. The findings are small idiom points ("hoek" for corner, "komt langs", "zien aan", "boven … ligt"), a double bracket, one word order, and a slag/omwenteling mismatch inside the cycloid figure.

## Resolution (2026-12-02, by the translator)

1. Applied: "Is het een knik, een heel kleine lus, …".
2. Applied: "een **spits** (cusp), zoals de aantekeningen het noemen:".
3. Applied: "dus liggen ze aan **dezelfde** kant".
4. Applied: "dus passeert ze de waarde 7".
5. Applied: "(Je ziet haar 's nachts bij een reflector op een fietswiel, pagina 7.)".
6. Applied: the caption now says "halve slag" and "hele slag", which matches the point labels. The prose keeps "omwenteling" ("één keer per omwenteling").
7. Applied: "gelijk is aan het rechterlid (right-hand side) van de vergelijking van het vlak".
8. Applied: "in het ene punt groter is dan het rechterlid en in het andere kleiner".

Not changed: "de spits (cusp)", the binding TERMEN.md term. Whether to use "het keerpunt" instead is for the owner to decide.

parity.py: OK. spotcheck.py: one hit, the unit "m" outside the maths in the Step title. Left as it is, since it matches the English and AGENTS.md.

Orchestrator check (2026-12-02): the eight fixes checked by grep (knik, liggen ze, passeert ze, reflector, vergelijking van het vlak, halve/hele slag in caption and labels); "de spits" kept as the binding term, "het keerpunt" left to the owner.
