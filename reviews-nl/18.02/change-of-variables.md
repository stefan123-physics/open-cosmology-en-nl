Reviewer: Opus. Pair: content/year-1/18.02/change-of-variables.mdx / content-nl/year-1/18.02/change-of-variables.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the two leadsTo lines), every heading, the seven Formula labels (no free-standing `\text{}` words on this page), the three-step complete example, the worked example (problem and three steps), the cosmology Callout and the summary. Meaning, order and maths match the English; no inline maths was added or removed; the quiz choices keep the English order and stay right or wrong in the same way ("is de variabelentransformatie niet toegestaan" and "dat is niet te weten" fit the question stems). Terms follow the term extract: "de variabelentransformatie (change of variables)", "de jacobiaan (Jacobian)", "de schaalfactor (scale factor)", "de lineaire benadering (linear approximation)", "de poolcoördinaten (polar coordinates)", "de dubbele integraal (double integral)", "de grenzen (bounds)" (as double-integrals), "het gebied (region)", "de partiële afgeleide (partial derivative)", "meebewegend volume (comoving volume)", "het sterrenstelsel (galaxy)". The English brackets stand at the first use in the body. Pronouns are right: "zijn hoekpunten" (het eenheidsvierkant), "hoe ze oppervlakten schaalt" (de transformatie), "hij verlaat het" (de hyperbool), "zijn absolute waarde" (de jacobiaan), "hij verschilt" (de factor).

The translator's choice:
- "(De laatste uitwerking, $\frac16$, hebben wij toegevoegd; …)" for "is ours": right, as TERMEN.md requires ("die wij hebben toegevoegd", never "van ons"). Only the noun "uitwerking" is a small point (finding 6).
- "parallellogram (parallelogram)": the Dutch and English spellings differ, so the bracket is allowed. No finding.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro: "Dit college behandelt elke variabelentransformatie in een dubbele integraal" | minor | "elke" reads as "each one in turn"; the English "any" means an arbitrary one, in general. | "Dit college behandelt een willekeurige variabelentransformatie in een dubbele integraal" |
| 2 | Een lineaire transformatie: "een lineaire afbeelding (linear map), zoals een matrix, stuurt rechte lijnen naar rechte lijnen en evenwijdige lijnen naar evenwijdige lijnen" | minor | "stuurt … naar" is a calque of "sends … to"; Dutch maths says "beeldt … af op". | "beeldt rechte lijnen af op rechte lijnen en evenwijdige lijnen op evenwijdige lijnen" |
| 3 | De jacobiaan, "Beide richtingen": "de twee jacobianen zijn elkaars inverse: … omdat de twee matrices elkaars inverse (inverse matrices) zijn" | minor | The bracket "(inverse matrices)" hangs on "elkaars inverse", which is not that term, and "elkaars inverse" already appeared without a bracket earlier in the same sentence. "inverse" is the same word in both languages (no bracket needed). | "omdat de twee matrices inverse matrices van elkaar zijn" (no bracket) |
| 4 | Een volledig voorbeeld: "Het opzettelijk onnozele voorbeeld van het college" | minor | "onnozel" describes a naive or simple-minded person; "silly" here means pointless on purpose. | "Het met opzet zinloze voorbeeld van het college" (or "Het bewust flauwe voorbeeld") |
| 5 | Een volledig voorbeeld, step 3: "Eerst naar $du$ integreren betekent bewegen langs krommen" | minor | Dutch integrates "naar $u$", not "naar $du$"; the mix reads oddly. The inline maths must stay. | "Als je eerst de integraal in $du$ uitrekent, beweeg je langs krommen …" |
| 6 | Een andere weg naar de grenzen: "(De laatste uitwerking, $\frac16$, hebben wij toegevoegd" | minor | "uitwerking" usually means a worked solution (STIJL: Solution = Uitwerking); "the final evaluation" is the last calculation. | "(De laatste berekening, $\frac16$, hebben wij toegevoegd" |
| 7 | Worked example title "Een scheef vierkant, en een ellips" and Problem "over het scheve vierkant $R$" | minor | "scheef vierkant" suggests a distorted shape (a rhombus or parallelogram); $R$ is a real square turned through 45°. | "Een gedraaid vierkant, en een ellips"; "over het gedraaide vierkant $R$" |
| 8 | Samenvatting, first bullet: "Een variabelentransformatie vraagt een schaalfactor" | minor | "vraagt" lacks "om" (same point as in the double-integrals and polar-double-integrals reviews). | "Bij een variabelentransformatie heb je een schaalfactor tussen de oppervlakte-elementen nodig" |

Overall: a faithful, clear translation with no meaning, maths or number errors; the ellipse rescaling, the determinant as area factor, the Jacobian and the three steps of the complete example read naturally in Dutch, and terms and brackets are consistent with the earlier 18.02 pages. The findings are style only: a few calques ("stuurt naar", "naar $du$", "onnozel"), a misplaced bracket, "scheef" for a turned square, and the missing "om" after "vraagt".

## Resolution (2026-12-02, by the translator)

1. Applied: "Dit college behandelt een willekeurige variabelentransformatie in een dubbele integraal".
2. Applied: "beeldt rechte lijnen af op rechte lijnen en evenwijdige lijnen op evenwijdige lijnen".
3. Applied: "omdat de twee matrices inverse matrices van elkaar zijn" (no bracket).
4. Applied: "Het met opzet zinloze voorbeeld van het college".
5. Applied: "Als je eerst de integraal in $du$ uitrekent, beweeg je langs krommen …" (inline maths unchanged).
6. Applied: "(De laatste berekening, $\frac16$, hebben wij toegevoegd; …".
7. Applied: title "Een gedraaid vierkant, en een ellips" and "over het gedraaide vierkant $R$".
8. Applied: "Bij een variabelentransformatie heb je een schaalfactor tussen de oppervlakte-elementen nodig".

parity.py: OK. spotcheck.py: no hits. status: draft.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
