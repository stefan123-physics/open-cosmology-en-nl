Reviewer: Opus. Pair: content/year-4/8.09/euler-equations-rigid-body.mdx / content-nl/year-4/8.09/euler-equations-rigid-body.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, both leadsTo lines), the intro, the three sections, all nine Formula labels (the free-standing `\text{and}` is translated to `\text{en}`), the worked example (problem and three steps), the Plot curve labels and caption, and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way; numbers in prose use the decimal comma ("0,8 cm", "0,53 s", "0,32 s", "Ongeveer 1,1"), numbers in maths keep the point. Terms follow the term extract and the reviewed 8.09 pages: "het lichaamsvaste assenstelsel (body frame)", "de hoofdassen (principal axes)", "de hoofdtraagheidsmomenten (principal moments)", "de lichaamsassen (body axes)", "de knopenlijn (line of nodes)", "de eigenrotatie" (spin of a top), "de hoeken van Euler (Euler angles)", "het Levi-Civitasymbool", "de schommelbeweging (wobble)" (as 8.033), "eenparig" for steady spin, "de veranderingssnelheid (rate of change)", "de trillingstijd (period)", "de factor tussen de haakjes" for "the bracket". Pronouns are right: "Hun oplossing ... vertalen haar", "de hoeksnelheid ... haar afgeleide", "de factor ... zijn teken ... Is hij negatief, noem hem", "een kleine schommelbeweging ... haar beginwaarde".

The translator's doubts:
- "instabiel (unstable)" for the unstable rotation: accepted. TERMEN's "labiel" is for an equilibrium or a rest position ("het labiele evenwicht", 8.09 addition "unstable (rest position): labiel"); a motion or a rotation is "instabiel", as in the phase-plane terms ("instabiele spiraal", "instabiele knoop") and the "stabiel" of this page.
- The English sentence split in two around the 8.01 link ("...(fixed frame); zie [krachtmoment en impulsmomentstoot](...). Die veranderingssnelheid kun je uitdrukken ..."): accepted; meaning and order are kept and the link text carries no bracket.
- "(geen som)" for "(no sum)": accepted. The moment-of-inertia page (in review) writes "geen som over α", symmetry-conservation-laws writes "(geen sommatie)"; both are correct Dutch. If the owner wants one form, "geen sommatie" matches "de sommatieconventie" (TERMEN 8.09 additions).
- Step title "Rotatie om de breedteas (de tussenliggende as)": accepted; the added "de ... as" only makes the English "(intermediate)" readable.
- "binnen één vlucht van een worp": a calque (finding #8).
- "bereikt de orde één": stiff (finding #7).
- "de e-voudiging": accepted (TERMEN decision 20, also 18.01); no bracket is right because it is in a quiz choice.
- Caption "(met een veranderingssnelheid die in het begin nul is)": accepted; it says exactly "with no initial rate of change".
- "een vast punt (fixed point)" in the summary: accepted (TERMEN main list "fixed point: het vaste punt"; here the physical point held still, the same English words). "een homogeen blok (uniform box)": accepted; the moment-of-inertia page brackets "homogene (uniform) kubus", and either placement is fine.

Spot-check script: two hits. (1) "bracket 'tussenliggende as (schommelbewegingen groeien exponentieel)' is not at the first use": a false alarm; that bracket is an aside, not an English-term bracket, and "tussenliggende as (intermediate axis)" has its bracket in the summary. (2) "caption has maths as plain text ['s', ...]": the units "s⁻¹" stand outside the maths as on the English page, which is the house rule; no finding. Parity: OK. Control characters: none.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro: "Met de traagheidstensor (inertia tensor) in de hand stelt paragraaf 2.4 ..." | minor | "in de hand" is a calque of "with ... in hand". | "Nu de traagheidstensor (inertia tensor) bekend is, stelt paragraaf 2.4 van de aantekeningen (pagina's 44–45) de bewegingsvergelijkingen (equations of motion) op voor een draaiend star lichaam (rigid body)." |
| 2 | Terug naar het vaste assenstelsel: "Elke hoek van Euler draait het lichaam om zijn eigen as" | minor | "zijn eigen as" reads in Dutch as the body's own axis (lichaam is the nearest het-word), which is wrong for φ (about the fixed z axis). The English means each angle has its own axis. | "Elke hoek van Euler draait het lichaam om een eigen as, en de hoeksnelheden tellen gewoon op." |
| 3 | Same paragraph: "De snelheid $\dot\phi$ hoort bij de vaste $z$-as, ...; de snelheid $\dot\theta$ ...; de snelheid $\dot\psi$ ..." | minor | A bare "snelheid" reads as a speed (TERMEN "at the rate X": avoid a bare "snelheid"); these are rates of turning. | "De hoeksnelheid $\dot\phi$ hoort bij de vaste $z$-as, ...; de hoeksnelheid $\dot\theta$ hoort bij de knopenlijn (line of nodes), ...; de hoeksnelheid $\dot\psi$ hoort bij $z'$ zelf, $(0, 0, 1)$." |
| 4 | Same paragraph, brackets: "omdat $U_\phi$ zowel de $z$-as als, in de tussenliggende assen, de knopenlijn op hun plaats laat" | minor | "de tussenliggende assen" (the intermediate coordinate axes after the first turn) clashes on this page with "de tussenliggende as" (the intermediate principal axis). The English has the same ambiguity, but Dutch can avoid it cheaply. | "omdat $U_\phi$ zowel de $z$-as als, in het tussenliggende assenstelsel, de knopenlijn op hun plaats laat." |
| 5 | Same section, last sentence: "zijn dit drie differentiaalvergelijkingen voor ..." | minor | Subject term without its English bracket (first use on the page). | "zijn dit drie differentiaalvergelijkingen (differential equations) voor $\phi$, $\theta$ en $\psi$." |
| 6 | Worked example, Step "Rotatie om de breedteas": "Nummer (2.73) opnieuw, zodat de rotatieas eerst komt." | minor | "Nummer (2.73) opnieuw" says "give equation (2.73) a new number"; the English means relabelling the axis indices in it. | "Pas de nummering van de assen in (2.73) aan, zodat de rotatieas als eerste komt." |
| 7 | Same Step: "een groeiende schommelbeweging van 1% bereikt de orde één na ongeveer ..." | minor | "bereikt de orde één" is stiff; Dutch says something "is van de orde één". | "een groeiende schommelbeweging van 1% is na ongeveer $\ln 100/\alpha \approx 0.46$ s van de orde één (iets later, na 0,53 s, als ze begint zonder veranderingssnelheid, zoals in de grafiek hieronder)," |
| 8 | Same Step, end: "binnen één vlucht van een worp." | minor | Word-for-word calque of "within one flight of a toss"; "vlucht van een worp" is not Dutch. | "binnen de tijd dat de opgegooide telefoon in de lucht is." |
| 9 | Plot caption: "voor de telefoon van het uitgewerkte voorbeeld, rondgedraaid met $\omega = 4\pi$ s⁻¹" | minor | "rondgedraaid met" is an odd rendering of "spun at". | "voor de telefoon van het uitgewerkte voorbeeld, die met $\omega = 4\pi$ s⁻¹ draait," |
| 10 | Stabiliteit van vrije rotatie: "Gooi je het op terwijl het om zijn langste of zijn kortste afmeting draait, dan draait het netjes" | minor | "draait ... draait" in one sentence reads clumsily. | "Gooi je het op terwijl het om zijn langste of zijn kortste afmeting draait, dan verloopt de draaiing netjes; gooi je het op om de middelste as, dan slaat het om terwijl het draait." |

Overall: a faithful, accurate translation with no meaning, physics, maths or number errors; the derivation, the stability argument and the phone example read clearly, and the terms match the term extract and the reviewed 8.09 pages. Of the translator's nine doubts, seven are accepted and two ("binnen één vlucht van een worp", "bereikt de orde één") get a fix. The other findings are small: an ambiguous "zijn eigen as", a bare "snelheid" for a rate of turning, "Nummer (2.73) opnieuw", a "tussenliggende assen" that clashes with the intermediate axis, one missing bracket and three stylistic calques.

Note on the English page: no plain-text maths in its titles, labels or captions (units after `$...$` are allowed); no physically wrong sentence found.

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Nu de traagheidstensor (inertia tensor) bekend is, stelt paragraaf 2.4 ...". |
| 2 | Applied: "Elke hoek van Euler draait het lichaam om een eigen as, ...". |
| 3 | Applied: "De hoeksnelheid $\dot\phi$ ...; de hoeksnelheid $\dot\theta$ ...; de hoeksnelheid $\dot\psi$ ...". |
| 4 | Applied: "omdat $U_\phi$ zowel de $z$-as als, in het tussenliggende assenstelsel, de knopenlijn op hun plaats laat." |
| 5 | Applied: "drie differentiaalvergelijkingen (differential equations) voor ...". |
| 6 | Applied: "Pas de nummering van de assen in (2.73) aan, zodat de rotatieas als eerste komt." |
| 7 | Applied: "... is na ongeveer $\ln 100/\alpha \approx 0.46$ s van de orde één (iets later, ...)". |
| 8 | Applied: "..., binnen de tijd dat de opgegooide telefoon in de lucht is." |
| 9 | Applied: caption "voor de telefoon van het uitgewerkte voorbeeld, die met $\omega = 4\pi$ s⁻¹ draait, ...". |
| 10 | Applied: "..., dan verloopt de draaiing netjes; gooi je het op om de middelste as, dan slaat het om terwijl het draait." |

Also (orchestrator): "(geen som)" changed to "(geen sommatie)", the settled form for "(no sum)".

parity.py: OK. spotcheck.py: two hits, both false positives (the summary aside "(schommelbewegingen groeien exponentieel)" is not a term bracket; the caption units s⁻¹ stand outside the maths as on the English page). Control-character grep: nothing. status: draft.
