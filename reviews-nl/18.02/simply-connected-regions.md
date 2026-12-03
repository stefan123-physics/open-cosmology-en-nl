Reviewer: Opus. Pair: content/year-1/18.02/simply-connected-regions.mdx / content-nl/year-1/18.02/simply-connected-regions.mdx.

What I checked: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section, the three Formula labels, the worked example with its three steps, the note Callout and the summary, side by side with the English. Every sentence has its counterpart; quiz choices keep their order and truth. The maths wording is right: "de dubbele integraal heeft het, en zijn afgeleiden, overal binnenin nodig", "de binnenste kromme **met de klok mee**", "de arbeid is $2\pi$ langs **elke** kromme die één keer tegen de klok in rond de oorsprong loopt", "overal waar het veld op een kromme gedefinieerd is, is het ook binnen die kromme gedefinieerd", "een kromme rond het gat ligt in het gebied, maar haar binnengebied niet". Terms follow the extract and today's additions: "enkelvoudig samenhangend (simply connected)", "samenhangend (connected)", "de rotatie (curl)", "conservatief", "het gradiëntveld", "de test" (never "toets"), "de rand" / "de randkrommen", "het domein" (as earlier 18.02 pages), "de poolhoek", "meerwaardige potentialen", "de topologie". Free-standing `\text{}` words are translated ("waar gedefinieerd", "op een enkelvoudig samenhangend domein", "is conservatief, een gradiëntveld"); the subscripts `\text{unit circle}` and `\text{between}` stay English, as they must. Numbers, maths and attributes untouched; no em dashes, no abbreviations.

spotcheck.py: one hit (reported at line 7, the sentence in the first section), "de kromme ... zijn afgeleiden": a false positive. "zijn" refers to "het veld" ("de dubbele integraal heeft het [het veld], en zijn afgeleiden, ... nodig"), so it is right.

Translator's doubts:
- θ as "hij" ("neemt hij met $2\pi$ toe"): accepted. θ is "de poolhoek", and "de hoek" is masculine.
- "zijn afgeleiden" after "de kromme": accepted (see spotcheck above).

New terms: all fine. One note for TERMEN.md: "tegenstrijdigheid" here renders "mismatch", not "contradiction" (which is "de tegenspraak" in the list, planes-and-linear-systems); record it as "mismatch (of a multi-valued function) | de tegenstrijdigheid" so the two do not clash.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opening, "Voordat hij het tentamen gaat herhalen, ..." | minor | "het tentamen herhalen" reads as "retake the exam"; the English means reviewing the material for the exam (the summary and the next sentence say "de herhaling voor het tentamen", which is fine). | "Voordat hij de stof voor het tentamen gaat herhalen, ..." |
| 2 | Opening, "... wanneer een veld met rotatie (curl) nul ..." | minor | "het veld" (field, a vector field here) never gets its English term; earlier 18.02 pages bracket "vectorveld (vector field)". | "... wanneer een veld (field) met rotatie (curl) nul conservatief (conservative) is, ..." |
| 3 | De stelling van Green voor een gebied met een gat, "De twee doorgangen langs de spleet heffen elkaar op" | minor | "doorgangen" means passages or openings, not two passes along a path. | "De twee keren dat je langs de spleet loopt, heffen elkaar op, ..." |
| 4 | Same section, "Algemeen geldt voor een gebied met meer randkrommen (boundary curves)" | minor | "meer" reads as "more"; the English means "several". | "Algemeen geldt voor een gebied met meerdere randkrommen (boundary curves): ..." |
| 5 | Summary (frontmatter) and Samenvatting, "... als het binnengebied van elke gesloten kromme erin ook erin ligt" | minor | "erin ook erin" is clumsy and hard to parse. | "... als van elke gesloten kromme in het gebied ook het binnengebied in het gebied ligt." |

Overall: an accurate, natural translation with no meaning or maths errors; pronoun genders are right throughout. The findings are one ambiguous phrase about the exam, one missing English bracket and three small wording improvements.

## Resolution (2026-12-03, by the translator)

All findings applied:
1. "Voordat hij de stof voor het tentamen gaat herhalen, ...".
2. "wanneer een veld (field) met rotatie (curl) nul conservatief (conservative) is".
3. "De twee keren dat je langs de spleet loopt, heffen elkaar op, ...".
4. "Algemeen geldt voor een gebied met meerdere randkrommen (boundary curves): ...".
5. Summary (frontmatter) and Samenvatting: "als van elke gesloten kromme in het gebied ook het binnengebied in het gebied ligt".

The TERMEN.md note ("mismatch (of a multi-valued function) | de tegenstrijdigheid") is left to the orchestrator, since I do not edit TERMEN.md in this run.

parity.py: OK. spotcheck.py: the same one hit as before ("zijn afgeleiden" after "de kromme"), a false positive: "zijn" refers to "het veld". status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.
