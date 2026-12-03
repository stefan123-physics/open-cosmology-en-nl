Reviewer: Opus. Pair: content/year-3/8.044/thermodynamic-variables.mdx / content-nl/year-3/8.044/thermodynamic-variables.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the table of extensive and intensive variables, the five Formula labels, the zeroth-law argument, the work section, the Plot (labels "isotherm", "bij P₁", "bij P₂" and caption), the mathematics section, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. Free-standing `\text{}` words are translated (`\text{(fluïdum)}`, `\text{(draad)}`, `\text{(cel)}`, `\text{(diëlektricum)}`, `\text{(magneet)}`, `\text{constante}`); `\text{(film)}` and `\text{ is exact }` read as Dutch too. Numbers inside maths are untouched; "dia N" and "aantekeningen, pagina N" follow the orchestrator's choices and the earlier 8.044 pages.

New thermodynamics terms, judged against Dutch textbook usage:
- "de toestandsruimte (state space)", "de toestandsvariabelen", "de toestandsfunctie", "de toestandsvergelijking": standard; good.
- "de spankracht (tension)" for $F$ of a wire: TERMEN.md main list, and right here because $F$ is a force (not "de trekspanning", which the extract keeps for a negative pressure). Good.
- "ijl gas (dilute gas)": the usual Dutch term (also "verdund gas"); good. "quasistatisch", "diatherme wanden", "de oppervlaktespanning", "de kettingregel", "de exacte / niet-exacte differentiaal", "het fluïdum": standard; good.
- "de weg (path)": as the extract decides for 8.02/18.02 and consistent with "padonafhankelijk" on first-law; good.
- "de overgangsverschijnselen (transients)": acceptable for thermodynamics (TERMEN.md's "het inschakelverschijnsel" is for circuits); but see #2 for the verb.
- "de omkeerregel" (reciprocal rule): understandable, no standard Dutch name exists; acceptable with an English bracket (#5).
- "de drievoudige productregel": a calque, and TERMEN.md's main list has "de cyclische regel" for "triple product rule" (marked "?"); see #4.

Spot-check script: two hits. (1) "bracket 'ijl (ideaal)' is not at the first use": a false positive; "(ideaal)" is the Dutch of the English "(ideal)", not an English-term bracket, and "ijle gassen (dilute gases)" already has its bracket at the first use. (2) "de afgeleide daarvan naar $y$": "daarvan" refers to $xy + f(y)$, so no pronoun is needed; fine.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De nulde hoofdwet en de temperatuur: "Krommen met constante $t$ in de toestandsruimte van elk systeem zijn zijn **isothermen**" | minor | "zijn zijn" reads badly. | "Krommen met constante $t$ in de toestandsruimte van een systeem heten de **isothermen** (isotherms) van dat systeem (dia 12)." |
| 2 | De woordenschat, Wanden en toestanden: "zodra alle overgangsverschijnselen (transients) zijn uitgestorven" | minor | "uitsterven" is said of species; "died out" for transients is "uitgedoofd" or "weggestorven". | "zodra alle overgangsverschijnselen (transients) zijn uitgedoofd" |
| 3 | De nulde hoofdwet en de temperatuur: "de dia's vergelijken $t = PV/Nk$ met zijn kwadraat en zijn vierkantswortel" | minor | $t$ is the empirical temperature (de temperatuur), so "zijn" is the wrong gender; the neutral form avoids the problem. | "de dia's vergelijken $t = PV/Nk$ met het kwadraat en de vierkantswortel daarvan" |
| 4 | Flashcard 3 "Drievoudige productregel"; label "Omkeerregel en drievoudige productregel"; worked example (b) "de drievoudige productregel (triple product rule)" | minor | TERMEN.md's main list has "de cyclische regel" for "triple product rule"; the page uses a different term without a decision. (8.01 uses "de cyclische regel" in another sense, cyclic order of unit vectors, which may be why the translator avoided it.) Either follow the main list or let the orchestrator record "de drievoudige productregel" as the 8.044 choice. | Following TERMEN.md: "Cyclische regel", "Omkeerregel en cyclische regel", "Controleer de cyclische regel (triple product rule)"; step title "(b) Cyclische regel". |
| 5 | De wiskunde van de thermodynamica: "Als $F(x, y, z) = 0$, is elke variabele een functie van de andere twee, en" | minor | The two rules are named first in the Formula label just below; their English brackets come only in the worked example (triple product rule) or never (reciprocal rule). Put both at the first use. | "..., en gelden de omkeerregel (reciprocal rule) en de drievoudige (or: cyclische) productregel (triple product rule):"; drop the bracket in the worked example. |
| 6 | Introduction: "Dit college legt de woordenschat vast"; heading "De woordenschat" | minor | "woordenschat" is a language-learning word; for the defined terms of a subject Dutch says "de begrippen" or "de terminologie". | "Dit college legt de begrippen vast"; heading "De begrippen" |
| 7 | Introduction "leidt de temperatuur af"; table "elektrisch veld $E$, magnetisch veld $H$, temperatuur $T$, lengte $L$" | minor | Subject terms without the English bracket at their first use on the page (STIJL.md §2). | "leidt de temperatuur (temperature) af"; table "lengte (length) $L$", "elektrisch veld (electric field) $E$, magnetisch veld (magnetic field) $H$" |

The translation is complete and faithful: every sentence is there, the physics (signs of work, which path gives which work, the zeroth-law argument) is right, and the new thermodynamics terms are the ones Dutch textbooks use. The findings are style and bracket points; the only term question for the orchestrator is "drievoudige productregel" against TERMEN.md's "cyclische regel" (#4).

## Resolution (2026-12-03, by the translator)

1. Applied: "Krommen met constante $t$ in de toestandsruimte van een systeem heten de **isothermen** (isotherms) van dat systeem (dia 12)."
2. Applied: "zijn uitgedoofd".
3. Applied: "met het kwadraat en de vierkantswortel daarvan".
4. Not applied, by orchestrator decision: "de drievoudige productregel (triple product rule)" is kept as the 8.044 term, not "de cyclische regel".
5. Applied: the sentence before the Formula now names both rules with their brackets ("en gelden de omkeerregel (reciprocal rule) en de drievoudige productregel (triple product rule):"); the bracket in the worked example is removed.
6. Applied: "Dit college legt de begrippen vast"; heading "De begrippen".
7. Applied: "de temperatuur (temperature)", "lengte (length)", "elektrisch veld (electric field)", "magnetisch veld (magnetic field)".

parity.py: OK. spotcheck.py: two hits, both false positives as the review notes ("ijl (ideaal)" renders "dilute (ideal)"; "de afgeleide daarvan" needs no pronoun). status: draft.
