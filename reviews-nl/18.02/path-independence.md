Reviewer: Opus. Pair: content/year-1/18.02/path-independence.mdx / content-nl/year-1/18.02/path-independence.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the two leadsTo lines), every heading, the four Formula labels (no free-standing `\text{}` words), the three-piece example, the fundamental theorem and its proof, the consequences, the physics section, the four equivalent properties, the worked example, the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep the English order and stay right or wrong in the same way. Terms follow the term extract and TERMEN.md: "de hoofdstelling van de integraalrekening" (TERMEN `fundamental-theorem-of-calculus`), "padonafhankelijk / de padonafhankelijkheid" (TERMEN `path-independent`), "het gradiëntveld", "de potentiaal", "de exacte differentiaal", "de gesloten kromme", "de gravitatiepotentiaal", "de elektrische potentiaal", "de spanning (voltage)", "de transformator", "de lus", "het elektrisch veld", "de kettingregel", "de weg (path)" as on the previous page. Searched from the top, the English brackets stand at the first body use, except the two listed below. Pronouns are right ("de diagonaal ... haar", "de potentiaal ... ze/haar", "de zwaartekracht ... ze", "de exacte differentiaal ... ze").

The translator's doubts:
- "het elektrisch veld (electric field)" and "magnetische velden (magnetic fields)": as in TERMEN, accepted. But see finding 1 for the relative clause that follows.
- Nested bracket "kracht $= -\nabla$(potentiële energie (potential energy))": accepted. It is the first use of the term, the inline maths must stay as it is, and moving the bracket would put it after the first use; the double bracket reads clearly enough in an aside.
- Summary "nul arbeid rond elke gesloten kromme (conservatief)": accepted; it translates the English explanatory bracket "(conservative)", not a term bracket.
- New terms: "de hoofdstelling van de integraalrekening", "padonafhankelijk / de padonafhankelijkheid" are in TERMEN; "het niveau (level)" for "stays on the level f = 0" is acceptable ("de niveaulijn" would also do, TERMEN `level-curve`). "het rotatieveld": see finding 9.

spotcheck.py: one hit, "bracket 'elke gesloten kromme (conservatief)' is not at the first use": not a finding (the English "(conservative)", see above).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Natuurkunde, last sentence: "het veld dat daar de arbeid verricht het elektrisch veld (electric field) dat een veranderend magnetisch veld opwekt" | error | Ambiguous relative clause (two het-words): the first reading is "the electric field that produces a changing magnetic field", the reverse of the English "induced by a changing magnetic field". | "het elektrisch veld (electric field) dat door een veranderend magnetisch veld wordt opgewekt" |
| 2 | De hoofdstelling, Bewijs: "is de integrand de afgeleide van $f(x(t), y(t))$" | minor | Subject term without English bracket at its first use. | "de afgeleide (derivative) van $f(x(t), y(t))$" |
| 3 | Natuurkunde: "De zwaartekracht en de elektrische kracht zijn voorbeelden" | minor | Subject terms without English brackets at first use. | "De zwaartekracht (gravity) en de elektrische kracht (electric force) zijn voorbeelden" |
| 4 | Een veld dat geen gradiënt is: "raakt rond de eenheidscirkel aan de cirkel en heeft lengte 1" | minor | Clumsy ("rond de eenheidscirkel aan de cirkel"). | "raakt overal langs de eenheidscirkel aan die cirkel en heeft daar lengte 1" |
| 5 | De hoofdstelling: "In differentialen (differentials): $\int_C …$: als je een differentiaal integreert" | minor | Two colons in one sentence; the English has one. | "In differentialen (differentials) wordt dit $\int_C … = f(P_1) - f(P_0)$; als je een differentiaal integreert, …" (inline maths unchanged) |
| 6 | Vier gelijkwaardige eigenschappen: "de methode om potentialen te vinden uit het volgende college" | minor | Word order suggests "potentials from the next lecture". | "de methode uit het volgende college om potentialen te vinden" |
| 7 | Cosmology Callout: "Newtons zwaartekracht is conservatief" | minor | Other Dutch pages mostly write "de zwaartekracht van Newton" (10 times against 2). | "De zwaartekracht van Newton is conservatief: ze is …" |
| 8 | Vier gelijkwaardige eigenschappen: "een gesloten kromme heeft dezelfde eindpunten als op je plaats blijven" | minor | Comparison of a curve with an action reads oddly. | "een gesloten kromme heeft dezelfde eindpunten als een 'weg' waarbij je op je plaats blijft" (or "als stilstaan op één plek") |
| 9 | Frontmatter summary: "Het rotatieveld ⟨−y, x⟩" | minor | On the next page "de rotatie" is the curl (TERMEN `curl`), so "rotatieveld" can be read as "curl field". The translator's own rule there is "draaiing" for the motion. | "Het draaiende veld ⟨−y, x⟩" (and the same on gradient-fields-and-curl) |

Overall: a faithful, clear translation with good terms and natural Dutch; the proof, the four equivalences and the physics section read well. One error: a relative clause in the transformer remark that most readers will parse the wrong way round. The rest is style: two missing brackets, a few awkward phrases and word orders, and "rotatieveld" clashing with "rotatie" for curl on the next page.

## Resolution (2026-12-03, by the translator)

1. Error fixed: "het elektrisch veld (electric field) dat door een veranderend magnetisch veld wordt opgewekt".
2. Applied: "de afgeleide (derivative) van $f(x(t), y(t))$".
3. Applied: "De zwaartekracht (gravity) en de elektrische kracht (electric force) zijn voorbeelden".
4. Applied: "raakt overal langs de eenheidscirkel aan die cirkel en heeft daar lengte 1".
5. Applied: "In differentialen (differentials) wordt dit $\int_C … = f(P_1) - f(P_0)$; als je een differentiaal integreert, …" (inline maths unchanged).
6. Applied: "de methode uit het volgende college om potentialen te vinden".
7. Applied: "De zwaartekracht van Newton is conservatief".
8. Applied, second suggestion: "dezelfde eindpunten als stilstaan op één plek".
9. Applied, following the orchestrator's rule (curl = "de rotatie", the motion = "de draaiing", the field ⟨−y, x⟩ = "het draaiende veld"): "Het draaiende veld ⟨−y, x⟩" in the summary.

parity.py: OK. spotcheck.py: one hit, "elke gesloten kromme (conservatief)" in the Samenvatting, the same false positive as before (the English "(conservative)", not a term bracket). status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep (the error fix and the draaiing/rotatie rule included); `status: reviewed`.
