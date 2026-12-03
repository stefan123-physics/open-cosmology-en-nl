Reviewer: Opus. Pair: content/year-2/8.033/lorentz-transformation.mdx / content-nl/year-2/8.033/lorentz-transformation.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the nine Formula labels, the opening, the two postulates, inertial frames, the narrowing-down list, the progress-so-far matrix, Galileo and Einstein, the light-cone matching, the toolbox (inverse, velocity addition, boosts as hyperbolic rotations, the interval, four-vectors, aberration and Doppler), the closing quote, the cosmology callout, the worked example and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way; the slide-21 note (the stray factor $\gamma_u$) and the "not on the slide" rapidity aside say exactly what the English says. Terms agree with the term extract and the earlier Dutch pages: "het inertiaalstelsel", "de Galileitransformatie", "de Galileimatrix" (closed, as "Galileisymmetrie"), "de Lorentztransformatie", "de Lorentzmatrix", "de Lorentzfactor", "de lichtkegel", "de optelling van snelheden", "de rapiditeit", "het interval", "de aberratie", "het Dopplereffect", "de tekenafspraak", "de geaccentueerde oorsprong" (as "de geaccentueerde coördinaten"), "de Minkowskimetriek (Minkowski metric)" (as the Dutch 8.286 pages falling-into-a-black-hole and robertson-walker-spacetime), "translatie-invariantie", *boost* in italics with the decision-21 explanation at its first prose use. Pronouns agree ("de flits ... hij", "de kwadratische uitdrukking ... haar coëfficiënten", "de roodverschuiving ... ze"). No em dashes, no abbreviations; numbers in prose are maths or closed ("1987", "1905").

spotcheck.py: no hits.

Points the orchestrator asked about:
- "4-vector": the English 8.033 pages write "4-vector" with a digit in prose (here and in Problem Sets 3 and 6), spelling it out only at the start of a sentence or lead ("Four-vectors for waves and velocities"). TERMEN's main list has "de viervector" (`four-vector`), and the Dutch 8.286 page mass-energy-and-radiation writes "**viervector** (four-vector)" and "Energie-impuls-viervector"; hs-8/mass-and-energy has "viervector" too. The Dutch page mixes both: "4-vectoren" in the summary, prose and a Formula label, "Viervectoren" in the bold lead. It should be "viervector" throughout, and once it is a Dutch word the first body use needs its English bracket; see finding 1.
- Rapidity bracket at the second use: accepted. The first two uses ("$\eta$ heet de **rapiditeit**", "dezelfde letter als de rapiditeit") sit inside bracketed asides, where the house rule bars a term bracket; "via rapiditeiten (rapidities)" in the worked example is the first use outside an aside.
- Citations moved: accepted. "Het plan volgt Einstein (dia 4): leid alles af uit twee postulaten (postulates).", "Volgens dia 4 noemde Einstein ...", "**De Lorentztransformatie** (Lorentz transformation), op dia 16:" and "een lichtklok (light clock) op dia 22" keep the slide references and the meaning; each move avoids a term bracket directly before a citation bracket.
- "eenheidsmatrix (identity)": accepted. "de eenheidsmatrix" is the right Dutch term, and the bracket repeats the English page's own word ("the identity"); "(identity matrix)" would also do.
- "Tussenstand" for "Progress so far": accepted; natural, and it is picked up consistently in "de vorm van de tussenstand" for "the progress-so-far form".
- "insnoeren": not good; it means to constrict physically (a waist, a tube). See finding 3.
- "De gereedschapskist": accepted; the same image as "The toolbox", idiomatic.
- "tijd van de boekhouder": accepted. "bookkeeper's time" is the slide's coined phrase, not a slip, so it is translated, and the quotation marks mark it as a phrase as in English.
- The added sentence "een *boost* is de overgang naar een stelsel dat met constante snelheid beweegt": accepted; decision 21 requires the Dutch explanation at the first prose use.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary "Schrijf gebeurtenissen als 4-vectoren"; De transformatie ..., "Schrijf gebeurtenissen (events) als **4-vectoren**" and label "4-vectoren en lineariteit"; De gereedschapskist, "de 4-vector van de golf ... de 4-vector van de snelheid ... voor de 4-vector van de golf" | minor | TERMEN main list and the Dutch 8.286 and hs-8 pages have "de viervector"; the page itself switches to "Viervectoren" in the bold lead. Once Dutch, the first body use needs the English bracket. | Summary "als viervectoren x = (x, y, z, ct)"; "als **viervectoren** (4-vectors) met ..."; label "Viervectoren en lineariteit"; "de viervector van de golf ... de viervector van de snelheid ... voor de viervector van de golf" |
| 2 | Summary, "*boosts* als hyperbolische rotaties" | minor | The summary is shown as plain text (LessonPage.tsx `topic-summary`, also the meta description and link bars), so the asterisks appear literally. The same applies to the summary of symmetry-galilean-invariance ("*boost*"). | "boosts als hyperbolische rotaties" (no asterisks) |
| 3 | Heading "De transformatie insnoeren" | minor | "insnoeren" is physical constriction; it does not mean narrowing down the possibilities. | "De transformatie inperken" |
| 4 | WorkedExample title "Je eigen *boost*" | minor | Titles without `$` are rendered as plain text (lib/mdx.tsx `titled`, MathText), so the asterisks appear literally. | `title="Je eigen boost"` |
| 5 | Inertiaalstelsels, "gingen die twee in jouw stelsel niet op hetzelfde tijdstip af" | minor | A supernova does not "afgaan" (that is a camera flash or an alarm); with two subjects the verb fits only one. | "vonden die twee in jouw stelsel niet op hetzelfde tijdstip plaats" |
| 6 | Einstein, "een flits in de oorsprong in beide stelsels met $c$ uitdijen" | minor | "uitdijen" is the site's word for cosmic expansion; a light flash spreads out. | "een flits in de oorsprong zich in beide stelsels met $c$ laten uitbreiden" |
| 7 | De transformatie ..., "het geaccentueerde stelsel beweegt met $\vec v$" | minor | First body use of the subject term (primed frame, as "de geaccentueerde coördinaten" in the extract) has no English bracket. | "het geaccentueerde stelsel (primed frame) beweegt met $\vec v$" |
| 8 | Viervectoren ..., "Ze transformeren geeft de **aberratie**" | minor | An infinitive clause as subject reads as translation-ese. | "Transformeer je ze, dan krijg je de **aberratie** (aberration) en het **Dopplereffect** (Doppler effect):" |
| 9 | Closing paragraph, "elk verband heeft gegeven dat hij ooit nodig had" | minor | Tense: "has ever needed" is a perfect up to now. | "elk verband heeft gegeven dat hij ooit nodig heeft gehad" |

Overall: a faithful and readable translation with no errors of meaning, physics or numbers; the derivation, the matching of the light cones and the toolbox say exactly what the English says. The findings are the "4-vector" spelling against TERMEN's "de viervector", two places where markdown asterisks would show literally (summary and example title), one unsuitable heading verb and small points of idiom and one missing bracket. English page: no maths as plain text in titles, labels or captions (the summary's plain maths is frontmatter, as on every page).

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Not applied (orchestrator's decision). "4-vector" keeps its digit wherever the English has the digit (STIJL §4, parity.py), "Viervectoren" only where the English spells it out ("Four-vectors for waves and velocities"). No bracket for "4-vector(en)", as it is the same word as the English. |
| 2 | Applied: summary "boosts als hyperbolische rotaties", without asterisks. |
| 3 | Applied: heading "De transformatie inperken". |
| 4 | Applied: `title="Je eigen boost"`. |
| 5 | Applied: "vonden die twee in jouw stelsel niet op hetzelfde tijdstip plaats". |
| 6 | Applied: "Laat in plaats daarvan een flits in de oorsprong zich in beide stelsels met $c$ uitbreiden". |
| 7 | Applied: "het geaccentueerde stelsel (primed frame) beweegt met $\vec v$". |
| 8 | Applied: "Transformeer je ze, dan krijg je de **aberratie** (aberration) en het **Dopplereffect** (Doppler effect):". |
| 9 | Applied: "elk verband heeft gegeven dat hij ooit nodig heeft gehad". |

parity.py: OK. spotcheck.py: no hits. status: draft.
