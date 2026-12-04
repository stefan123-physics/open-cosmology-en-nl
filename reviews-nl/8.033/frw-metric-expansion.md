Reviewer: Opus. Pair: content/year-2/8.033/frw-metric-expansion.mdx / content-nl/year-2/8.033/frw-metric-expansion.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the four Formula labels, the opening, the recap with the GPS exercise and its bracketed answer, the homogeneity evidence (slides 9–14), the history of the metric (slide 15), the metric, the Hubble parameter and the Julian-year note, the Friedmann equation and the 2005 values, the age integral and slide 18, the callout, the worked example and the summary. Meaning and order match the English; the quiz choices keep their order and stay right or wrong in the same way; the slips (Lemaître's death year, the "1935 paper with H P Robertson", the $1 - 2\phi$ repeat) are reported exactly as in English, and "Later developments" is kept as a later development. Terms agree with the term extract, TERMEN's 8.286 main list and the Dutch 8.286 pages: "de FRW-metriek", "de metriek van Friedmann, Robertson en Walker" (summary, flashcard), "de schaalfactor", "de kromming", "het uitdijingstempo", "de Hubbleparameter", "de Hubbletijd", "de vergelijking van Friedmann", "de dichtheidsparameters", "de roodverschuiving", "de oerknal", "de geodeten", "de newtoniaanse metriek" (lower case, as the 8.033 list and equivalence-principle-metrics), "de zwaartekrachtlenswerking", "de terugwijksnelheid" (TERMEN, as 8.286 horizon-distance), "de vertraging" (TERMEN, hs-1) and the new "de vertragingsparameter". Brackets combined with a slide reference ("(Newtonian gravity; dia's 3–4)", "(Friedmann equation; dia 8)") follow the TERMEN rule for combined brackets; "straling (radiation, $\gamma$)" and "materie (matter, $m$)" merge the term with the English page's own symbol bracket, which avoids stacking and reads well. Numbers in prose are in Dutch notation (0,3; 9,7846; 365,25; 13,5 miljard), "billion" is "miljard" throughout. No summary bracket, as on every earlier 8.033 lesson. No em dashes, no abbreviations.

spotcheck.py:
- "bracket 'roodverschuiving (redshift)' is not at the first use": accepted. The earlier use is the compound "gravitationele roodverschuiving (gravitational redshift)", which has its own bracket; "redshift" on its own is a separate term.
- "label has maths as plain text ['z']: Leeftijd bij roodverschuiving z": the English label is "Age at redshift z" (see the note below); the Dutch copies it, as the 8.033 note requires.

Points the orchestrator asked about:
- "de vertragingsparameter (deceleration parameter)" and "de vertraging (deceleration)": accepted; standard Dutch, and "vertraging" is TERMEN's word.
- "het geval zonder vertraging" for "the coasting case": accepted; for $q_0 = 0$ it says exactly what coasting means here. (The 8.033 list's "de fase zonder versnelling" is for a rocket's coasting stage, a different context.)
- "de terugwijksnelheid (recession velocity)": as TERMEN and 8.286.
- "artikel uit 1935 met H P Robertson" (quoted slide text translated): accepted, but see finding 2 for the grammar around it.
- Asides moved out of brackets: "homogeen (homogeneous), overal hetzelfde, en isotroop (isotropic), in elke richting hetzelfde" turns the English bracketed glosses into appositions so the term brackets do not stack; the meaning is kept and it reads acceptably.
- "vlak heelal" in the worked example has no bracket; it is the first and only body use of "flat" on this page. See finding 6.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Kernfeit, "tot ongeveer $10^{-4}$ op de grootste schalen, die de kosmische achtergrondstraling aftast," | minor | The comma makes the relative clause non-restrictive and "die" reads first as the subject; the English is restrictive ("the largest scales probed by the CMB"). | "tot ongeveer $10^{-4}$ op de grootste schalen die de kosmische achtergrondstraling aftast, met ..." |
| 2 | Kernfeit, "De dia schrijft Walker een "artikel uit 1935 met H P Robertson" toe die laat zien" | minor | "het artikel" needs "dat", and the relative clause is split from its noun by "toe", so "die" seems to point to Walker. | "Volgens de dia liet Walker in een "artikel uit 1935 met H P Robertson" zien dat dit de *enige* homogene en isotrope metriek is;" |
| 3 | De FRW-metriek ..., "Het verschil doet voor geen enkel resultaat ertoe." | minor | Word order of the separable "ertoe doen". | "Het verschil doet er voor geen enkel resultaat toe." |
| 4 | Quiz 3, "op heel vroege tijden (grote $z$)" | minor | Calque of "at very early times". | "heel vroeg (bij grote $z$)" or "in de heel vroege tijd (grote $z$)" |
| 5 | Samenvatting, "de enige zulke metriek is de FRW-metriek" | minor | "de enige zulke" is awkward Dutch. | "de enige metriek met die eigenschappen is de FRW-metriek" |
| 6 | Uitgewerkt voorbeeld, "Neem een vlak heelal met" | minor | First use of the subject term "flat universe" (TERMEN "het vlakke heelal") has no English bracket; the sister page expanding-universe-history brackets it. | "Neem een vlak heelal (flat universe) met" |

Overall: a faithful, readable translation with no errors of meaning, physics or numbers; the history of the metric, the dilution laws, the age integral and the slide-18 discussion say exactly what the English says, and the cosmology terms match the Dutch 8.286 pages. The findings are small points of grammar and idiom and one missing bracket. English page: the Formula label "Age at redshift z" has maths as plain text (should be "Age at redshift $z$"); the flashcard fronts "Friedmann–Robertson–Walker metric (c = 1)" and "Age of the universe at redshift z" do too.

## Resolution (2026-12-04, by the translator)

1. Applied: "op de grootste schalen die de kosmische achtergrondstraling (cosmic microwave background) aftast" (comma removed, clause restrictive).
2. Applied: "Volgens de dia liet Walker in een "artikel uit 1935 met H P Robertson" zien dat dit de *enige* homogene en isotrope metriek is;".
3. Applied: "Het verschil doet er voor geen enkel resultaat toe."
4. Applied: quiz 3 "heel vroeg (bij grote $z$)".
5. Applied: "de enige metriek met die eigenschappen is de FRW-metriek".
6. Applied: "Neem een vlak heelal (flat universe) met".

Orchestrator: the English Formula label is now "Age at redshift $z$"; the Dutch label mirrors it ("Leeftijd bij roodverschuiving $z$"), and translatedFrom is refreshed to "00525f5e859c". Flashcard fronts unchanged.

parity.py: OK. spotcheck.py: 1 hit, "roodverschuiving (redshift)" after "gravitationele roodverschuiving (gravitational redshift)", a separate term (accepted in the review). status: draft.
