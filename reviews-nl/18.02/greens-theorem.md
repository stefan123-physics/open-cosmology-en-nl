Reviewer: Opus. Pair: content/year-1/18.02/greens-theorem.mdx / content-nl/year-1/18.02/greens-theorem.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the eight Formula labels (free-standing `\text{}` words translated: "overal in het vlak", "voor elke gesloten", "en", "oppervlakte"), the example, the gradient-field test, the proof in its three steps, the planimeter, the worked example (problem and three steps), the cosmology Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier 18.02 pages: "de rotatie (curl)", "de arbeid (work)", "de gesloten kromme (closed curve)", "de stelling van Green (Green's theorem)", "het gebied (region)", "tegen de klok in (counterclockwise)", "de eenheidscirkel (unit circle)", "de dubbele integraal (double integral)", "het massamiddelpunt (centre of mass)", "conservatief (conservative)", "de vereniging (union)", "verticaal eenvoudig (vertically simple)", "de poolcoördinaten (polar coordinates)", "de wet van Gauss (Gauss's law)", "het gravitatieveld (gravitational field)". Pronouns are right: "de stelling ... ze / Haar driedimensionale verwant", "het veld en zijn rotatie", "Zijn rand" (het gebied), "de arm ... zijn begin". Numbers inside maths are untouched.

The translator's doubts and new terms:
- "de stelling van Gauss (Gauss's theorem), ook de divergentiestelling (divergence theorem) genoemd" for "Gauss's (divergence) theorem": accepted. The English names Gauss first and gives "divergence" as the alternative name; the Dutch keeps both names with their brackets and the leadsTo line uses the same "de stelling van Gauss". TERMEN lists both forms.
- "maakt dit ongeldig" for "breaks this": accepted. It says the conclusion no longer holds; "gaat dit niet meer op" would be a little more idiomatic, but this is not wrong.
- "het lid voor het vlak uit een familie" for "the planar member of a family": a finding (#5); it reads stiffly and "voor het vlak" is unclear.
- New terms: "de oriëntatie (orientation)", "de rand (boundary)", "horizontaal eenvoudig" (see #3: bracket missing), "achtvormige kromme" (good, natural), "de binnenranden vallen tegen elkaar weg" (good; "wegvallen tegen elkaar" is the usual Dutch for cancelling terms), "het millimeterpapier" (right for graph paper), "de wijzerplaat" (right for a dial). "rand" first occurs as "de gemeenschappelijke rand" (the English "shared edge"), and gets its bracket at "Zijn rand (boundary)", where the English first says "boundary": accepted.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Heading "De toets voor gradiëntvelden, bewezen" and the body | minor | "gradiëntveld" (gradient field) never gets its English bracket on this page; also, the previous page (gradient-fields-and-curl) calls the same test "De test", so "toets" is inconsistent within 18.02. | Heading "De test voor gradiëntvelden, bewezen"; summary "ze bewijst de test voor gradiëntvelden"; and the bracket in the section's last sentence: "Dit rechtvaardigt het criterium voor gradiëntvelden (gradient fields) van het vorige college". |
| 2 | Waarom de stelling klopt, Tweede vereenvoudiging: "Elk gebied kun je in verticaal eenvoudige ... stukken snijden" | minor | "in stukken snijden" is a calque of "cut into pieces"; Dutch says "opdelen" or "verdelen". | "Elk gebied kun je opdelen in **verticaal eenvoudige** (vertically simple) stukken" |
| 3 | Waarom de stelling klopt, Eerste vereenvoudiging: "(met horizontaal eenvoudige stukken)" | minor | "horizontaal eenvoudig" is a subject term (the counterpart of vertically simple) and has no English bracket. | "(met horizontaal eenvoudige (horizontally simple) stukken)" |
| 4 | De planimeter: "maten experimentele wetenschappers oppervlakten onder krommen die op millimeterpapier getekend waren met een **planimeter**" | minor | Word order makes it read as if the curves were drawn with a planimeter. | "maten experimentele wetenschappers met een **planimeter** oppervlakten onder krommen die op millimeterpapier getekend waren" |
| 5 | Callout: "De stelling van Green is het lid voor het vlak uit een familie die ..." | minor | "het lid voor het vlak" is stiff and vague for "the planar member". | "De stelling van Green is het tweedimensionale lid van een familie van stellingen die wat er op een rand gebeurt verbindt met wat er binnenin gebeurt." |

Overall: a faithful and clear translation with no meaning, maths or number errors; the proof reads well and the terms match the term extract and the earlier 18.02 pages. Of the translator's three doubts, two are accepted and one ("het lid voor het vlak") gets a style suggestion. The findings are small: a missing bracket for "gradiëntveld" and "horizontaal eenvoudig", "toets" versus the previous page's "test", one calque and one ambiguous word order.

## Resolution (2026-12-03, by the translator)

1. Applied, with the orchestrator's decision "de test": heading "De test voor gradiëntvelden, bewezen", summary "ze bewijst de test voor gradiëntvelden", and the bracket in "Dit rechtvaardigt het criterium voor gradiëntvelden (gradient fields) van het vorige college". No "toets" is left on the page.
2. Applied: "Elk gebied kun je opdelen in **verticaal eenvoudige** (vertically simple) stukken".
3. Applied: "(met horizontaal eenvoudige (horizontally simple) stukken)".
4. Applied: "maten experimentele wetenschappers met een **planimeter** oppervlakten onder krommen die op millimeterpapier getekend waren".
5. Applied: "De stelling van Green is het tweedimensionale lid van een familie van stellingen die wat er op een rand gebeurt verbindt met wat er binnenin gebeurt."

parity.py: OK. spotcheck.py: no hits. status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.
