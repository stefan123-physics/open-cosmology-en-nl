Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/larmor-formula-radiation-reaction.mdx / content-nl/year-4/8.07/larmor-formula-radiation-reaction.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, two leadsTo strings), every section, every Formula label, the bracketed slide notes (the $|\vec r - \vec r\,'|$ denominator, the missing last word on slide 19, the question mark over the equals sign, the boundary term), the Plot curve labels and caption, the worked example with its four Steps, the Thomson-scattering section, the cosmology Callout and the Summary. Every English sentence has its Dutch counterpart; nothing is dropped. Quiz choices keep their order and stay right or wrong in the same way. The physics of the Dutch wording is right: the expansion to first order in $\vec r\,'$, the three terms of (26), $-\omega^2p_0 \to \ddot{\vec p}$, $\gamma^6$ along and $\gamma^4$ across the velocity, the two objections to the first guess, the vanishing boundary term for periodic motion, the drag opposite to the velocity, the runaway solution growing by $e$ per $\tau$, and the Thomson cross-section. Numbers in prose are in Dutch notation ("21,4 en 7,7", "0,2%", "380 000 jaar", "2,6 s" in the summary); TeX decimals keep the point as the course notes require. No stand-alone English words in `\text{}`.

Terms follow TERMEN and the earlier pages: "de formule van Larmor", "de formule van Abraham en Lorentz" for the formula and "de Abraham-Lorentzkracht" for the force (TERMEN, 8.07 Lecture Notes 3 and 4), "de wegloopoplossing" (main list and 8.033), "de zelfkracht", "de zelfenergie", "het rechterlid / linkerlid", "de partiële integratie", "de randterm", "de schrijfletter", "de gezichtslijn", "de klassieke elektronstraal", "de fijnstructuurconstante", "de Thomsondoorsnede", "de Thomsonverstrooiing", "de Eddingtonlichtkracht", "de kosmische achtergrondstraling", "homogeen" for the uniform field, "gestreept" for dashed. The "randterm" bracket sits at its first use outside the bracketed aside, as this run's rule requires (spotcheck's hit on it is therefore no finding).

Translator's choices, judged:
- "de kracht van de stralingsreactie": good. It keeps TERMEN's "de stralingsreactie" and avoids the heavy compound "stralingsreactiekracht"; used consistently in prose and labels.
- "de veralgemening van Liénard": correct Dutch for "generalization" ("de generalisatie" would also do); the "van" form fits decision 1.
- "de dipoolorde" (label "tot dipoolorde"): fine, parallel to "tot de eerste orde".
- "de dubbel oneindige reeks": correct and transparent.
- "de nabije velden": follows TERMEN's main row "het nabije veld"; good.
- "de cyclotronhoekfrequentie": correct one-word compound, built like TERMEN's "de cyclotronfrequentie" and "de eigenhoekfrequentie"; long but clear.
- "de remkracht" / "de Abraham-Lorentzremkracht": good for this "drag". TERMEN's main row for drag, "de weerstandskracht", is meant for fluids; "remkracht" says what the force does without suggesting a medium. Worth adding to TERMEN (see the report).
- "de energieboekhouding sluitend houdt": a good idiomatic rendering of "keeps the energy books balanced". The problem is only that "sluitend" returns two sentences later in another sense (finding 6).
- "een zwart gat dat materie opneemt" / "terwijl het nog materie opneemt" for accreting: clear and correct; it avoids an unexplained "accreteren" in a sentence aimed at physics students who have not met accretion yet.
- "Eén puntlading die even in rust is" (summary, quiz 1, Summary: "die even in rust is"): acceptable; "even" here means "for a moment", which is what "momentarily" says, and the body defines it at once ("dat wil zeggen $\vec v_p = 0$ op de vertraagde tijd").
- The English word "radiation" kept in "[De zin op de dia mist zijn laatste woord, "radiation".]": right, since it quotes the English slide; a translated word would not be the slide's missing word.

spotcheck.py, judged hit by hit:
- "bracket 'randterm (boundary term)' is not at the first use": the first use is inside the bracketed aside "(de dia schrijft de randterm als ...)"; the bracket follows at the first use outside it. No finding.
- line 78 "de snelheid / de versnelling ... op ... dezelfde zijn als op": false positive, no pronoun involved.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "Straling van een bron van willekeurige vorm": "Er is één klein verschil: er is nu geen enkele $\omega$." | error | "geen enkele $\omega$" means "no $\omega$ at all"; the English means there is no single (one, fixed) frequency, because a general source changes with many frequencies. | "Er is één klein verschil: er is nu niet één vaste frequentie $\omega$." |
| 2 | "Straling van een puntlading": "... dan is $\vec u = c\,\hat n$ en is het stralingsveld (dia 17)" | minor | First prose use of "stralingsveld" without the English bracket. | "... dan is $\vec u = c\,\hat n$ en is het stralingsveld (radiation field) volgens dia 17" |
| 3 | Worked example, Problem: "(c) de Abraham-Lorentzkracht vergeleken met de magnetische kracht" | minor | First use of "de Abraham-Lorentzkracht" on the page body without the English bracket (the bracket earlier is for "Abraham–Lorentz formula", a different term in TERMEN). | "(c) de Abraham-Lorentzkracht (Abraham–Lorentz force) vergeleken met de magnetische kracht" |
| 4 | "De formule van Larmor", after the Liénard formula: "maal het kwadraat van de veranderingssnelheid van de vierimpuls (four-momentum) naar de eigentijd (proper time)" | minor | "veranderingssnelheid ... naar" mixes two constructions; a derivative is taken "naar", a rate is not. | "maal het kwadraat van de afgeleide van de vierimpuls (four-momentum) naar de eigentijd (proper time)" |
| 5 | Same paragraph: "Guth definieert $P$ hier als het tempo waarmee energie die straling zal worden het deeltje verlaat (dia 19)." | minor | Without a comma the two verbs "worden het deeltje verlaat" run together. | "... als het tempo waarmee energie die straling zal worden, het deeltje verlaat (dia 19)." |
| 6 | "Stralingsreactie", last paragraph: "... dus Guth vindt deze weg niet sluitend (dia 22)." | minor | Two sentences earlier "sluitend" means "balanced" (de energieboekhouding sluitend houdt); here it means "inconclusive". The repeat in another sense trips the reader. | "... dus volgens Guth levert deze weg geen uitsluitsel op (dia 22)." |
| 7 | "Stralingsreactie", first paragraph: "... arbeid verricht in het tempo van het vermogen van Larmor (dia 20):" | minor | "in het tempo van het vermogen" is a calque of "at the rate of the Larmor power"; a power already is a rate. | "... arbeid verricht met het vermogen van Larmor (dia 20):" |
| 8 | "Wegloopoplossingen", last paragraph: "... die Guth presenteert als de beter gedragende opvolger (dia 24)." | minor | "gedragen" is reflexive in this sense; "beter gedragende" is ungrammatical. | "... die Guth presenteert als de opvolger die zich beter gedraagt (dia 24)." |
| 9 | Flashcard 3, back: "Niet bewezen: maar omdat $\int a^2\,dt = -\int\dot{\vec a} \cdot \vec v\,dt$ over een periode van een periodieke beweging, neemt ze ..." | minor | The "omdat" clause has no verb outside the formula; Dutch needs "geldt". | "Niet bewezen: maar omdat over een periode van een periodieke beweging $\int a^2\,dt = -\int\dot{\vec a} \cdot \vec v\,dt$ geldt, neemt ze ..." |
| 10 | Summary, third bullet: "... en afleidingen die van een model afhangen zijn niet sluitend." | minor | A comma after the relative clause makes the sentence readable. | "... en afleidingen die van een model afhangen, zijn niet sluitend." |

Overall: a faithful and careful translation; the general-source expansion, the Larmor and Liénard formulas, the radiation-reaction argument with its caveats, the runaway solutions, the worked example and the Thomson cross-section come through with the physics and numbers intact, and the slide notes are kept. One small meaning shift ("geen enkele $\omega$"); the rest is bracket placement and phrasing.

Note for the orchestrator (English page, not a finding on the Dutch): no plain maths found in the English labels, captions or titles of this page (the Plot curve labels "a along v" / "a across v" and the yLabel "P / Larmor" are plain text by rule).

## Resolution (2026-12-04, by the translator)

1. Error, applied: "er is nu niet één vaste frequentie $\omega$."
2. Applied: "het stralingsveld (radiation field) volgens dia 17".
3. Applied: "(c) de Abraham-Lorentzkracht (Abraham–Lorentz force) vergeleken met ...".
4. Applied: "de afgeleide van de vierimpuls (four-momentum) naar de eigentijd (proper time)".
5. Applied: comma after "straling zal worden".
6. Applied: "dus volgens Guth levert deze weg geen uitsluitsel op (dia 22)."
7. Applied: "arbeid verricht met het vermogen van Larmor (dia 20):".
8. Applied: "de opvolger die zich beter gedraagt (dia 24)".
9. Applied: "omdat over een periode van een periodieke beweging $\int a^2\,dt = -\int\dot{\vec a} \cdot \vec v\,dt$ geldt".
10. Applied: comma after "afhangen".

spotcheck.py: the remaining hits are the "randterm" bracket (first use is inside a bracketed aside, so this is not a finding) and two pronoun false positives. parity.py: OK. status: draft.
