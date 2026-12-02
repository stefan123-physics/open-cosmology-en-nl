Reviewer: Opus. Pair: content/year-1/8.02/magnetic-fields.mdx / content-nl/year-1/8.02/magnetic-fields.mdx.

What I checked: frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, two leadsTo lines), the opening, every section, the Formula labels, the worked example with its three steps, the cosmology callout and the summary, side by side with the English. Every sentence has its counterpart and says the same; quiz choices keep their order and their truth. Physics wording is right: the force "verandert zijn richting, maar niet de grootte van zijn snelheid", "met een snelheid van constante grootte", "de magnetische kracht is de centripetale kracht", "als pool van een magneet is het een zuidpool", "zonder magnetische ladingen kan $\vec B$ niet worden gedefinieerd als kracht per eenheid van 'pool'". Maths untouched; "0,5 T" in prose; no em dashes, no abbreviations.

The translator's choices: "de grootte van de snelheid" for "speed" where the English contrasts it with direction (summary, quiz 2 choice and explanation, body "met een snelheid van constante grootte") follows decision 8's last sentence and hs-6 (magnetic-fields-and-force, quiz 2 and flashcard 6) and is precise; "de snelheid" where "speed" is loose (period independent of speed, "voor elke snelheid", the selector's speed) is right too. "de specifieke lading (charge-to-mass ratio)" is the standard Dutch name for $e/m$: good. "de omlooptijd (period)" follows STIJL §5a for circular motion. "gelijknamige polen" / "ongelijknamige polen" is correct Dutch and matches the binding "gelijknamige ladingen" of 8.02; hs-6 writes "gelijke polen" / "ongelijke polen" (both are used in Dutch textbooks), so the owner may want one form across the two levels, but this is not a finding. Other terms (staafmagneet, kompasnaald, monopool, magnetische dipool, uitproduct, rechterhandregel with "buig de vingers van je rechterhand", homogeen, Lorentzkracht, snelheidsfilter, massaspectrometer, schroeflijn, grote geünificeerde theorieën, monopoolprobleem, oerknal) agree with the term extract, TERMEN.md and hs-6. Brackets are at the first prose use, except for the two cases below. Pronouns: "$\vec F_B$ ... ze verricht" (de kracht), "de pool ... hij trekt", "het proton ... zijn cirkel": right.

spotcheck.py: one hit, false. Line 51 (worked example): "de straal en de omlooptijd van zijn cirkel" refers to "het proton", so "zijn" is right.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Magneten en hun velden, first sentence: "gelijknamige polen stoten elkaar af en ongelijknamige polen trekken elkaar aan" | minor | Subject term without its English bracket at its first prose use (hs-6 brackets it). | "gelijknamige polen (like poles) stoten elkaar af en ongelijknamige polen trekken elkaar aan" |
| 2 | Magneten en hun velden, "Staafmagneten zijn magnetische dipolen: ... in een veld draaien ze zich in de richting van dat veld" | minor | "draaien zich" is not idiomatic; "draaien" is intransitive here, or "zich richten". | "in een veld richten ze zich naar dat veld, zoals een elektrische dipool in een elektrisch veld" |
| 3 | Same section, Earth paragraph: "en daarom trekt hij de noordelijke uiteinden van kompasnaalden aan" | minor | "north ends" are the north poles of the needles; "noordelijke uiteinden" reads as "the ends lying to the north". | "en daarom trekt hij de noordpolen van kompasnaalden aan" |
| 4 | Same paragraph: "Experiment 5 meet de componenten van het veld van de Aarde op het MIT" | minor | A university is "aan het MIT" (as on the other Dutch pages). | "... van het veld van de Aarde aan het MIT ..." |
| 5 | De kracht op een bewegende lading, first sentences: "zoals een elektronenbundel (electron beam) laat zien die door een magneet wordt afgebogen" | minor | The relative clause is split from its noun by "laat zien"; awkward word order. | "zoals blijkt uit een elektronenbundel (electron beam) die door een magneet wordt afgebogen" |
| 6 | Same paragraph: "toeneemt als $\sin\theta$ met de hoek ertussen" | minor | "grows as sin θ" is a calque; Dutch says "evenredig met". | "evenredig is met $\sin\theta$, met $\theta$ de hoek ertussen" |
| 7 | Het uitproduct: "de oppervlakte van het parallellogram (parallelogram)" | minor | The bracket repeats a word that is (nearly) the same in both languages; STIJL §2 says no bracket then. | "de oppervlakte van het parallellogram dat de twee vectoren opspannen" |
| 8 | De Lorentzkracht en het snelheidsfilter: "zodat hun krachten tegengesteld duwen" | minor | "push opposite ways" rendered word for word; "tegengesteld duwen" is not Dutch. | "zodat hun krachten tegengesteld gericht zijn" |
| 9 | Callout "Waar zijn de monopolen?": "in de standaard hete oerknal (hot Big Bang)" and "de monopolen wegverdunt" | minor | "de standaard hete oerknal" is a calque ("standaard" is not an adjective before a noun here); "wegverdunt" is not a Dutch verb. 8.286 inflation-solutions writes "verdunt eventuele monopolen tot vrijwel niets". | "in het standaardmodel van de hete oerknal (hot Big Bang)"; "... de monopolen verdunt tot vrijwel niets (college 23)" |
| 10 | Samenvatting, second bullet: "$B$ is in tesla" | minor | Calque; the term extract has "is in volt" → "heeft de eenheid volt". | "de eenheid van $B$ is de tesla" |

Overall: a faithful and physically correct translation with no errors. The translator's term choices hold up: "de grootte van de snelheid" where speed is contrasted with direction, "de specifieke lading", "de omlooptijd" and "gelijknamige polen" are all right, and the rest agrees with TERMEN.md and hs-6. The findings are language only: a missing bracket for "like poles", a few calques ("tegengesteld duwen", "toeneemt als sin θ", "B is in tesla", "de standaard hete oerknal", "wegverdunt") and "op het MIT".

## Resolution (2026-12-02, by the translator)

All 10 findings applied ("gelijknamige polen" kept, as the orchestrator asked):
1. "gelijknamige polen (like poles) stoten elkaar af".
2. "in een veld richten ze zich naar dat veld, zoals een elektrische dipool in een elektrisch veld".
3. "trekt hij de noordpolen van kompasnaalden aan".
4. "aan het MIT".
5. "zoals blijkt uit een elektronenbundel (electron beam) die door een magneet wordt afgebogen".
6. Applied with a change of form: the suggested "met $\theta$ de hoek ertussen" adds inline maths that parity.py rejects, so it now reads "evenredig is met de sinus van de hoek ertussen, $\sin\theta$".
7. The bracket "(parallelogram)" is removed.
8. "zodat hun krachten tegengesteld gericht zijn".
9. "in het standaardmodel van de hete oerknal (hot Big Bang)"; "de monopolen verdunt tot vrijwel niets (college 23)".
10. Samenvatting: "de eenheid van $B$ is de tesla".

parity.py: OK. spotcheck.py: one hit, the same false hit as in the review (line 51, "zijn cirkel" refers to het proton). Status stays draft.
