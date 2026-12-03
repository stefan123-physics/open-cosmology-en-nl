Reviewer: Opus. Pair: content/year-1/18.02/flux.mdx / content-nl/year-1/18.02/flux.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the six Formula labels (free-standing `\text{flux}` stays, identical in Dutch; `\text{area}` is translated as `\text{oppervlakte}`), the two geometric examples, the coordinate form, Green's theorem in normal form with its proof and the example again, the meaning of divergence, the worked example (problem and three steps), the cosmology Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 18.02 pages: "het vectorveld (vector field)", "de kromme (curve)", "de eenheidsnormaalvector (unit normal vector)", "de eenheidsraakvector (unit tangent vector)", "met de klok mee (clockwise)", "tegen de klok in (counterclockwise)", "de lijnintegraal (line integral)", "het snelheidsveld (velocity field)", "de divergentie (divergence)", "de rotatie (curl)", "het eenheidsvierkant (unit square)", "de wet van Hubble (Hubble's law)", "de Hubblestroming (Hubble flow)". Pronouns are right: "$\hat n$ ... hij wijst", "het parallellogram ... Zijn oppervlakte", "divergentie ... ze", "het uitdijende veld ... Zijn divergentie", "de Hubblestroming ... haar divergentie", "materie ... haar dichtheid".

The translator's doubt and new terms:
- "daalt volgens $\dot\rho = -3H\rho$" for "falls, at the rate $\dot\rho = -3H\rho$": accepted. The formula itself is the rate, so "daalt volgens" says the same thing without the clumsy "met de snelheid".
- New terms: "de normaalcomponent (normal component)", "de normaalvorm (normal form) / de tangentiële vorm (tangential form)", "de bronsterkte (source rate)" (good: the usual physics word for the strength of a source per unit area or volume), "het eenheidsvierkant" (already in the term extract), "de eenparige translatie (translation)" (good, matches "de eenparige rotatie"), all accepted. "de instroming / de uitstroming": see #3. "Bewijs door andere namen" for "Proof by renaming": see #4.

Spot-check script: one hit, not a finding. "bracket 'klok (counterclockwise)' is not at the first use": the earlier "klok" is in "met de klok mee (clockwise)", a different term with its own bracket; "tegen de klok in (counterclockwise)" is bracketed at its own first use.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Quiz question 1: "Welke component van $\vec F$ telt flux op langs de kromme?" | minor | Ambiguous: it can be read with "component" as the subject (the component adds up flux). | "Welke component van $\vec F$ wordt bij flux langs de kromme opgeteld?" |
| 2 | Twee meetkundige voorbeelden: "telt flux wat het gebied (region) uit stroomt" | minor | "het gebied uit stroomt" is stiff; Dutch puts the preposition first. | "telt flux wat er uit het gebied (region) stroomt" |
| 3 | De stelling van Green voor flux, Nog eens het voorbeeld: "een deel van de rand heeft dan instroming en een deel uitstroming" | minor | The repository uses "instroom" and "uitstroom" (term extract: rate of outflow "de uitstroom"; 37 uses of "uitstroom", one of "uitstroming"). | "een deel van de rand heeft dan instroom en een deel uitstroom" |
| 4 | De stelling van Green voor flux: "**Bewijs door andere namen.**" | minor | Calque of "Proof by renaming"; unclear what gets another name. | "**Bewijs door de letters te hernoemen.**" |
| 5 | Callout: "Voor het heelal is de eerste lezing van het college de juiste" | minor | "lezing" also means "lecture/talk", next to "college"; here the English "reading" means interpretation. | "Voor het heelal is de eerste interpretatie uit het college de juiste" |
| 6 | Opening paragraph: "In de natuurkunde kom je flux vaak tegen door oppervlakken in de ruimte" | minor | "tegen door" splits "flux door oppervlakken" and reads awkwardly. | "In de natuurkunde kom je vaak flux door oppervlakken in de ruimte tegen" |

Overall: a faithful translation with no meaning, maths or number errors; the contrast between work and flux, the sign of the normal and the meaning of divergence come across clearly, and the terms match the earlier 18.02 pages and the term extract. The translator's doubt ("daalt volgens") is accepted, and the new terms are good except "instroming/uitstroming" (use "instroom/uitstroom") and the heading "Bewijs door andere namen". The other findings are word order and one ambiguous word.

## Resolution (2026-12-03, by the translator)

1. Applied: quiz question 1 "Welke component van $\vec F$ wordt bij flux langs de kromme opgeteld?".
2. Applied: "telt flux wat er uit het gebied (region) stroomt".
3. Applied, with the orchestrator's decision "de instroom / de uitstroom": "een deel van de rand heeft dan instroom en een deel uitstroom".
4. Applied: "**Bewijs door de letters te hernoemen.**".
5. Applied: "Voor het heelal is de eerste interpretatie uit het college de juiste".
6. Applied: "In de natuurkunde kom je vaak flux door oppervlakken in de ruimte tegen".

parity.py: OK. spotcheck.py: the same one hit as before ("klok (counterclockwise)": the earlier "klok" belongs to "met de klok mee (clockwise)", a different term), not a finding. status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.
