Reviewer: Opus. Pair: content/year-1/18.02/stokes-theorem.mdx / content-nl/year-1/18.02/stokes-theorem.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the five Formula labels (the free-standing `\text{unit disc}` is translated as `\text{eenheidsschijf}`), the proof outline, the example, the worked example (problem and three steps), the Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 18.02 pages: "de rotatie (curl)", "de arbeid (work)", "de gesloten kromme (closed curve)", "de oppervlakte-integraal (surface integral)", "de divergentiestelling (divergence theorem)", "enkelvoudig samenhangend (simply connected)", "de rechterhandregel (right-hand rule)", "de randkrommen", "de binnenranden ... vallen tegen elkaar weg", "het snelheidsveld (velocity field)", "de vorticiteit (vorticity)". Pronouns are right: "de rotatie ... haar richting ... ze", "het veld ... zijn uitrekking", "elk stukje ... zijn rand", "de stelling ... Ze geldt", "n̂ ... hij".

The translator's doubts and new terms:
- "zoals de lappen van een voetbal" for "like the panels of a ball": accepted. A football's panels are the picture the English means; "voetbal" makes it concrete without changing the meaning.
- "bij elkaar passen (compatible)" in the body and "passende oriëntatie(s)" in quiz and flashcards: accepted, natural and consistent.
- "rechtshandige coördinatenstelsels (right-handed coordinate systems)", "de wervels (eddies)", "de afschuifstroming (shear flow)", "de circulatie (circulation)", "de uitrekking (stretching)": all good.
- "de draaiing": used correctly for the motion in the opening sentence and the Callout, but once for the field itself (finding 2).

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Nog eens de rotatie: "en net als in het vlak met de [stelling van Green]" | minor | First use of "stelling van Green" on the page has no bracket; the bracket comes only in the next section ("de stelling van Green (Green's theorem) voor arbeid"). | "met de [stelling van Green (Green's theorem)](/courses/18-02/greens-theorem)", and drop the later bracket. |
| 2 | Nog eens de rotatie: "De draaiing $\langle -y, x, 0\rangle$ om de $z$-as heeft rotatie ..." | minor | Here the English "rotation" names the field, and the term extract (2026-12-03) calls the field "het draaiende veld" and keeps "de draaiing" for the motion. | "Het draaiende veld $\langle -y, x, 0\rangle$ om de $z$-as heeft rotatie $\langle 0, 0, 2\rangle$" |
| 3 | De stelling: "zoals de [divergentiestelling (divergence theorem)] die van Green voor flux is" | minor | "die" first reads as a relative pronoun ("the divergence theorem that is Green's ..."); the sentence has to be read twice. | "zoals de [divergentiestelling (divergence theorem)](…) de ruimtelijke versie is van de stelling van Green voor flux" |
| 4 | Oriëntatie (heading and section) and "Voor een kegel met $C$ als rand" / "blijft de normaal aan dezelfde kant" | minor | "oriëntatie", "rand" and "normaal" are subject terms with no English bracket on this page (greens-theorem brackets "de oriëntatie (orientation)" and "de rand (boundary)"). | "dus de oriëntaties (orientations) van de twee moeten **bij elkaar passen** (compatible)"; "Voor een kegel met $C$ als rand (boundary)"; "blijft de normaal (normal) aan dezelfde kant" |
| 5 | Uitgewerkt voorbeeld, Stap "Rechtstreeks": "is $\vec F = …$ rakend, met lengte 1" | minor | "rakend" as a predicate reads stiffly; Dutch says the vector "raakt aan" the curve. | "Op $C$ raakt $\vec F = \langle -\sin\theta, \cos\theta, 0\rangle$ aan de cirkel en heeft lengte 1, dus de arbeid is de omtrek (circumference), $2\pi$." |
| 6 | Callout "Circulatie": "(sneller aan het oppervlak dan op de bodem)" | minor | On a page where "het oppervlak" is the mathematical surface $S$, the water surface is better named explicitly. | "(sneller aan het wateroppervlak dan op de bodem)" |

Overall: a faithful and readable translation with no meaning, maths or number errors; the orientation rules, the proof outline and both examples say exactly what the English says. The findings are small: three missing or late English brackets, the field ⟨−y, x, 0⟩ called "de draaiing" against the term decision, and three sentences that read more smoothly with a small change.

## Resolution (2026-12-03, by the translator)

1. Applied: "met de [stelling van Green (Green's theorem)](/courses/18-02/greens-theorem)"; the later bracket at "de stelling van Green voor arbeid" dropped.
2. Applied, with the orchestrator's decision: "Het draaiende veld $\langle -y, x, 0\rangle$ om de $z$-as heeft rotatie $\langle 0, 0, 2\rangle$".
3. Applied: "zoals de [divergentiestelling (divergence theorem)](…) de ruimtelijke versie is van de stelling van Green voor flux".
4. Applied: "dus de oriëntaties (orientations) van de twee moeten **bij elkaar passen** (compatible)"; "Voor een kegel met $C$ als rand (boundary)"; "blijft de normaal (normal) aan dezelfde kant".
5. Applied: "Op $C$ raakt $\vec F = \langle -\sin\theta, \cos\theta, 0\rangle$ aan de cirkel en heeft lengte 1, dus de arbeid is de omtrek (circumference), $2\pi$."
6. Applied: "(sneller aan het wateroppervlak dan op de bodem)".

parity.py: OK. spotcheck.py: no hits. status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.

Orchestrator, 2026-12-03 (build): `\text{unit disc}` after `_` restored to English in the Formula (subscript labels are never translated; content:check).
