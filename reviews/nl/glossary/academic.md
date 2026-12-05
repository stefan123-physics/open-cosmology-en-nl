# Review: Dutch glossary, `data/glossary-nl/academic.json`

- **Reviewed:** `data/glossary-nl/academic.json` (286 records, working copy on branch `nl/a`) against `data/glossary/academic.json` (286 entries), with the rules at the top of `lib/glossary-nl.ts`, `docs/nl/TERMEN.md` and `docs/nl/STIJL.md`.
- **Date:** 2026-12-05
- **Reviewer:** independent Fable reviewer
- **No data or code file was changed.**

## How it was checked

- Every record read side by side with its English entry (term, forms, origin, everyday, and every short/long text). All 286 records have a Dutch text for every English meaning; no stale keys, no missing meanings.
- **Hit counts** are word-boundary matches of the Dutch term and forms in the prose of all 835 pages of `content-nl/` (frontmatter, maths, Formula/Plot/Answer tags and headings stripped, as `proseOf` does). No record has `"mark": false` yet.
- **"EN n"** is the number of matches of the English term and forms on the same 835 pages in `content/`. A Dutch count far above the English count means the Dutch word is marked where the English lesson had another, ordinary word.
- For every frequent or doubtful word a random sample of hits was read.
- Terms compared with the `academic` rows of TERMEN.md. Sixteen records differ from the main-list term (borderline, clear-cut, deduce, footing, for-all-practical-purposes, hence, in-effect, infer, latter, payoff, preliminary, rebuttal, smoking-gun, special-case, vice-versa, mit). All use the row's "ook" form, mostly because two English words share one Dutch word and a form may have only one owner. These are sound, except where listed below.
- Not run: `content:check`, `build`. Only `academic.json` exists in `data/glossary-nl/`, so no form clashes with other Dutch files are possible yet.

## Errors

Wrong meaning shown to the reader, caused by the choice of Dutch term.

1. **`limiting-case`**: "grensgeval" is marked 34 times, but the lessons use it for two different things: a limiting case (EN 5) and, following TERMEN rows 2257, 2624 and 2965, a borderline case (EN "borderline" 31), as in "een centrum, een grensgeval (borderline case)" and "De grensgevallen (borderline cases) zijn de machten". On those pages the reader is told it is "een situatie aan het uiterste van een bereik, waarin een grootheid heel groot of heel klein is", which is wrong. The glossary cannot tell the two senses apart, so "grensgeval" should belong to neither word. Replace:
   - `"term": "limietgeval"`, `"forms": ["limietgevallen"]` (remove "grensgeval", "grensgevallen").
   - long: `Limietgevallen nagaan, zoals massa nul of oneindige afstand, is een snelle toets of een formule zinnig is.`

2. **`stringent` and `rigorous`**: the lessons write "streng" for *rigorous* (TERMEN row 2446 "ook: streng"): "geen strenge behandeling", "geen strenge definitie", "ze is niet streng (hand-waving)", "een streng resultaat". EN "rigorous" has 22 hits, Dutch "rigoureus" 3; EN "stringent" has 1 hit, Dutch "streng/strenge" 18. So nearly every "streng" shows the meaning of *stringent* where *rigorous* is meant. Only the comparative and superlative are used in the stringent sense ("de strengste grens", "Dit is strenger dan b < 3"). Replace:
   - `stringent`: `"term": "stringent"`, `"forms": ["stringente", "strenger", "strengste"]`; short: `Strikt en veeleisend; aan een stringente grens of toets is moeilijk te voldoen.`
   - `rigorous`: `"forms": ["rigoureuze", "rigoureuzer", "niet-rigoureus", "niet-rigoureuze", "streng", "strenge"]`.

3. **`at-face-value`**: the term "zonder meer" does not mean "at face value" (on its own it means "without doubt"), and its only hit is a false match: "Inflatie kan hun amplitude niet voorspellen zonder meer deeltjesfysica te kennen" (without more particle physics). Both English uses are translated "letterlijk genomen" in the lessons (3 hits, all in this sense). Replace:
   - `"term": "letterlijk genomen"`, `"forms": ["letterlijk nemen", "voor waar aannemen"]` (remove "zonder meer").

4. **`unambiguous`**: "eenduidig" (25 of the 27 hits, EN 3) is used in the lessons for *single-valued* and *unique* ("geen eenduidige functie op de ring", "de vertraagde tijd is eenduidig", "eenduidig op een constante na"), not for "with only one possible meaning". Replace:
   - `"term": "ondubbelzinnig"`, `"forms": ["ondubbelzinnige"]` (remove "eenduidig", "eenduidige").

## Minor

Style, a clearer word, or a small slip. Each line gives the full replacement text.

1. **`homogeneous`** meaning `e22612ad`, short: "van dezelfde vorm als elke variabele …" reads as "of the same form as each variable". Replace with: `Van een functie: houdt dezelfde vorm wanneer elke variabele met hetzelfde getal wordt vermenigvuldigd, op een macht van dat getal na.`
2. **`analogy`**, short: "Een vergelijking" reads as "an equation" in a physics glossary. Replace with: `Het uitleggen van iets door het te vergelijken met iets soortgelijks dat beter bekend is.`
3. **`argument`**, short: "een keten van redeneringen" makes one argument into several. Replace with: `Een redenering die stap voor stap tot een conclusie leidt; in de wiskunde ook de invoer van een functie, zoals x in sin x.`
4. **`accounts-for`**, short: as the meaning of the Dutch word "verklaren" the text is wrong ("verklaren" never means "to make up a share"). Say that it is about the English phrase, as `thus` and `hence` do. Replace with: `Het Engelse accounts for: verklaart iets, vormt een genoemd deel ervan, of houdt er rekening mee.`
5. **`by-a-factor-of`**, long: "een achtste zo groot werd" is a calque. Replace with: `"De dichtheid nam met een factor 8 af" betekent dat ze acht keer zo klein werd; "nam met een factor 2 toe" betekent dat ze verdubbelde.`
6. **`extrapolate`**, short: "in de aanname dat" is not Dutch. Replace with: `Een trend doortrekken tot buiten het gebied waar hij gemeten is, in de veronderstelling dat hij zich voortzet.`
7. **`framework`**, long: "er kunnen … binnen worden gebouwd" leaves "binnen" hanging. Replace with: `De algemene relativiteitstheorie is een raamwerk: daarbinnen kunnen veel verschillende modellen van het heelal worden gebouwd.`
8. **`illuminating`**, short: "duidelijk en goed te begrijpen te maken" is clumsy. Replace with: `Wat helpt om een idee helder en makkelijk te begrijpen te maken.`
9. **`model`**, short: "die houdt wat ertoe doet" is a calque of "keeps". Replace with: `Een vereenvoudigde beschrijving van een echt systeem, meestal in vergelijkingen, die behoudt wat ertoe doet en de rest weglaat.`
10. **`phenomenological`**, long: "vat de gegevens" (for "captures") is not Dutch. Replace with: `Een fenomenologisch model beschrijft de gegevens met een paar instelbare getallen; een fundamenteel model verklaart waar die getallen vandaan komen.`
11. **`privileged`**, short: "boven de andere uitgelicht" is not idiomatic. Replace with: `Bijzonder begunstigd, of uitverkoren boven de andere.`
12. **`provisional`**, short: "naar verwachting te veranderen" is clumsy. Replace with: `Voor nu aanvaard, maar het zal naar verwachting veranderen als er meer bekend is.`
13. **`regime`**, long: "Buiten zijn regime" refers to "een formule", which the file treats as "ze/haar" everywhere else. Replace with: `"In het stralingsgedomineerde regime" betekent tijdens de periode, of onder de omstandigheden, waarin straling het gedrag bepaalt. Buiten haar regime kan een eenvoudige formule falen.`
14. **`trade-off`**, short: "meer van het ene winnen" is the calque STIJL §5a warns about. Replace with: `Een balans tussen twee dingen, waarbij meer van het ene betekent dat je wat van het andere verliest.`
15. **`unproven`**, short: "Nog niet aangetoond dat het waar is" is not a full phrase. Replace with: `Waarvan nog niet is aangetoond dat het waar is.`
16. **`vindicated`**, short: "alsnog gebleken gelijk te hebben gehad" is hard to read. Replace with: `Na eerdere twijfel toch gelijk gekregen.`
17. **`systematics`**, long: TERMEN (rows 2564 and 4238) gives "het overzicht" for a survey; the bare English word "survey" stands in the Dutch sentence. Replace with: `Sterrenkundigen spreken van "de systematische fouten" van een overzicht (survey), en bedoelen de manieren waarop de methode al haar resultaten kan vertekenen.`
18. **`transcript`**, long: the Dutch lessons write "transcript, pagina 3" (2304 times) far more than "transcript p. 3" (395). Replace with: `MIT publiceert van elk videocollege een transcript. Deze site verwijst ernaar per pagina ("transcript, pagina 3") om te laten zien waar een idee of een uitgesproken vergelijking vandaan komt.` (The example in `page-abbreviation` should keep "p. 4": that entry explains the abbreviation.)
19. **`of-order`**, short: "op een factor van een paar na" is a calque. Replace with: `Ruwweg gelijk aan, op een kleine factor na; van orde één betekent niet veel groter en niet veel kleiner dan één.`
20. **`ingredient`**, short: "die in een theorie … gaan" is a calque of "go into". Replace with: `Een van de onderdelen of aannamen waaruit een theorie, model of berekening is opgebouwd.`
21. **`well-behaved`**, long (goes with the change under Forms): Replace with: `Natuurkundigen nemen vaak aan dat hun functies zich netjes gedragen, zodat afgeleiden en integralen bestaan en de gebruikelijke regels gelden.`

## mark: false

Set `"mark": false` on these 34 records. "hits" = marks in `content-nl` now; "EN" = marks of the English word on the same pages.

Everyday connecting words (the English word is formal, the Dutch one is not):

- `thus`: 12 520 hits on 834 pages (EN 5). "dus".
- `whereas`: 1021 hits (EN 5). "terwijl" (also the "terwijl" of time), "daarentegen".
- `hence`: 609 hits (EN 98). "daarom", "vandaar".
- `e-g`: 579 hits (EN 2). "bijvoorbeeld".
- `i-e`: 285 hits (EN 11). "dat wil zeggen".
- `via`: 435 hits (EN 3). "via" is an ordinary Dutch word.
- `etc`: 117 hits (EN 1). "enzovoort".
- `namely`: 24 hits (EN 4). "namelijk", which in Dutch also means "you see, because".
- `moreover`: 20 hits (EN 2). "bovendien".

Everyday words that usually mean something else in the lessons:

- `onset`: 617 hits (EN 3). "begin" is every beginning ("vanaf het begin"), not the onset of a change.
- `cartoon`: 290 hits (EN 1). "schets" is the ordinary sketch of the exercises ("Maak een ruwe schets", "schets de faselijn"), not a simplified picture of a process.
- `conversely`: 197 hits (EN 16). 53 are "omgekeerd evenredig" (inversely proportional); others are "het teken is omgekeerd", "de stroom werd omgekeerd".
- `manifestly`: 86 hits (EN 6). "duidelijk" is plain "clear".
- `corollary`: 42 hits (EN 7). "gevolg" is nearly always a consequence ("een meetbaar gevolg van", "het gevolg ervan").
- `on-paper`: 210 hits. 196 are the fixed sentence of the problem sets, "Werk elke opgave eerst uit op papier", which is paper, not "in theory". (The English entry has the same weakness: EN 209.)
- `arguably`: 54 hits (EN 2). All in the fixed sentence "wordt misschien wel en misschien niet geaccepteerd".
- `identically`: 167 hits (EN 9). "identiek/identieke" is *identical* ("identieke deeltjes", "twee identieke slingers"), not *identically*. "identiek nul" and "identieke deeltjes" have their own entries (18.03.json, 8.06.json) and will be marked from there once translated.
- `crude`: 122 hits (EN 6). "ruw/ruwe" is also a rough surface ("een ruwe vloer", "de ruwe richel"); "ruwe schatting" keeps its own entry (`rough-estimate`).
- `conjecture`: 35 hits (EN 6). Mostly the verb: "doet vermoeden", "veel natuurkundigen vermoeden dat".
- `comparable`: 66 hits (EN 34). About half are "similar" ("op een vergelijkbare manier", "vergelijkbare gevallen"), where "of about the same size" is wrong.
- `error`: 319 hits (EN 244). About half the sampled hits are a mistake or "wrong" ("een fout antwoord", "Veelgemaakte fouten", "de stap is fout"), which the meaning says it is not.
- `effectively`: 34 hits (EN 16). About half are "in fact, actually" ("in feite een maximum", "in feite komt ook a₃ erin voor"), the opposite of "strictly speaking not so".
- `arbitrary`: 417 hits (EN 84). Mostly plain "any" ("in een willekeurig punt"), and in several courses "random" ("in een willekeurige richting", "willekeurige bewegingen", "gaat willekeurig van microtoestand naar microtoestand"), which the long text says it does not mean.
- `provisional`: 33 hits (EN 3). "voorlopig" is the adverb "for now" ("voorlopig helpt het om …").
- `tentative`: 9 hits (EN 2). "voorzichtig" is "careful" ("wees voorzichtig", "voorzichtig toepassen").
- `synopsis`: 30 hits (EN 2). "overzicht" is the TERMEN word for a survey ("het MACHO-overzicht", "een overzicht van sterrenstelsels") and the ordinary "overview".
- `recap`: 32 hits (EN 18). "samenvatting" is the ordinary word and the name of every lesson's last section.
- `borderline`: 16 hits (EN 31). "op de grens" is mostly literal ("op de grens tussen twee materialen", "op de grens van de onbepaaldheidsrelatie").

Plain Dutch verbs for an English idiom (the meaning fits, but marking them is noise):

- `falls-off`: 328 hits (EN 91). "afnemen/neemt af" is any decrease, mostly not with distance.
- `accounts-for`: 200 hits (EN 18). "verklaren/verklaart"; see also Minor 4.
- `carries-over`: 95 hits (EN 22). "geldt ook" ("dat geldt ook voor de hints").
- `pin-down`: 211 hits (EN 14). "vastleggen/vastgelegd", also "to record" ("waar de nulmeridiaan werd vastgelegd").
- `plug-in`: 159 hits (EN 7). "invullen" is school vocabulary.
- `spell-out`: 115 hits (EN 4). "uitgeschreven", much of it the fixed sentence "staan hieronder uitgeschreven".

Considered and kept marked (the Dutch word is used in the glossary's sense): `drops-out` (483), `vanish` (304), `satisfy` (246), `to-within` (212), `numerically` (240), `neglect` (117), `yield` (101; it also carries the scoped noun "opbrengst"), `notion` ("begrip", 26: nearly always "concept"), `coincidence` ("toeval", 59: 25 of them "geen toeval", which `no-accident` takes), `miracle` ("wonder", 15: the WIMP-wonder and Zwiebach's "wonder"), `self-evident`, `denote`, `appreciable`, `in-practice`, `in-effect`, `convention` (with "afspraak"), `assumption` (about 32 of 340 hits are "een waarde aannemen", acceptable), `mit` and `transcript` (as in English).

## Forms

1. **`to-first-order`**: the lessons write the article, which no form has: "tot de eerste orde" (46), "tot de tweede orde" (38), "in de eerste orde" (21), "in de tweede orde" (20), "tot op de eerste orde" (20), "tot op de tweede orde" (6). **Add:** "tot de eerste orde", "tot de tweede orde", "tot de derde orde", "in de eerste orde", "in de tweede orde", "in de derde orde", "tot op de eerste orde", "tot op de tweede orde", "tot op de derde orde".
2. **`vice-versa`**: 0 hits; the lessons write "en omgekeerd" (36) and "en andersom" (3). **Add:** "en omgekeerd", "en andersom". (The longer form wins over "omgekeerd" of `conversely`, and it still marks when `conversely` has `mark: false`.)
3. **`dominate`**: 94 hits against EN 224; the lessons often write "overheersen" (83 hits: "op grote stralen overheerst", "gaat al snel overheersen"). **Add:** "overheersen", "overheerst", "overheerste", "overheersten", "overheersend", "overheersende".
4. **`benchmark`**: **remove** "referentiepunt", "referentiepunten". All 20 hits are the reference point of a potential or of a frame ("het referentiepunt in het oneindige", "het referentiepunt heet de oorsprong"), not a benchmark.
5. **`blow-up`**: **remove** "uitvergroten", "uitvergroot", "uitvergroting". They belong to the meaning scoped to `chaos-logistic-map`, but that page writes "vergroot"; the one hit (supernova-evidence, "Zo uitvergroot past het … model") gets "oneindig worden". "exploderen/explodeert" can stay: 4 of 23 hits are real explosions (a projectile), the rest are "blow up" (TERMEN row 3480).
6. **`imprint`**: **remove** "afdrukken". Both hits are the verb "to print" ("een getal dat geen rekening zou willen afdrukken"); the plural of "afdruk" in this sense does not occur.
7. **`argument`**: **remove** "redenering", "redeneringen" (227 hits). An ordinary Dutch word that needs no explanation, and its popup would be headed "argument". "betogen", "betoogt", "betoogde", "betoogd" can stay.
8. **`likewise`**: **remove** "eveneens" (6 hits): it means "also", not "in the same way".
9. **`well-behaved`**: "netjes/nette/netter" (26 hits, EN 4) is mostly the everyday word ("netter met de inverse sinus", "netjes loodrecht op elkaar", "netjes op te schrijven", "zag er minder netjes uit"). Restrict it to the mathematical uses: `"term": "zich netjes gedragen"`, `"forms": ["gedraagt zich netjes", "gedragen zich netjes", "zich netjes gedraagt", "nette functie", "nette functies", "goedaardig", "goedaardige"]` (remove "netjes", "nette", "netter"). TERMEN row 3051 gives "een nette functie". See Minor 21 for the long text.
10. **`on-the-nose`**: instead of `mark: false`, drop the everyday word (1416 hits, EN 1): `"term": "precies goed"`, `"forms": ["exact goed"]` (remove "precies"). The 5 hits of "precies goed" all have the glossary's sense.
11. **`conventional`**: "gebruikelijk/gebruikelijke" (115 hits, EN 31) is plain "usual", and the short meaning then explains "gebruikelijk" as "Gebruikelijk en standaard". Use the word the long text already uses: `"term": "conventioneel"`, `"forms": ["conventionele"]` (remove "gebruikelijk", "gebruikelijke").

Not Dutch faults, but seen while counting (they come from the English entries): `significant` shows its general meaning on the roughly 220 uses of "significante cijfers" outside the two pages its second meaning is scoped to; `bookkeeping` has the form "boekhouder" (24 hits), which in the black-hole lessons is the far-away "bookkeeper" observer, not careful tracking of terms.

No form was found that is not Dutch. `hulp-` (auxiliary) matches only the bare prefix; "hulpveld" must not be added there, because `auxiliary-field` (8.07.json) will own it.

## Verdict

| Section | Count |
|---|---|
| Errors | 4 (5 records: limiting-case, stringent, rigorous, at-face-value, unambiguous) |
| Minor | 21 |
| mark: false | 34 records |
| Forms | 11 records (3 with forms to add, 5 with forms to remove, 3 with a new term and forms) |

The translation itself is accurate and reads as natural Dutch: no meaning was found changed, left out or added, numbers use the decimal comma, there are no em dashes, and "je" is used throughout. The problems are almost all in **which Dutch words get marked**: without the `mark: false` settings and form changes above, the Dutch lessons would carry roughly 21 000 marks on everyday words (12 520 of them "dus"), many with a meaning that does not fit. After the fixes under Errors and Forms, and with `mark: false` set, the file is fit for use.

## Resolution (2026-12-05, by the fixer)

All findings were applied to `data/glossary-nl/academic.json`, with the replacement texts of this review. Nothing under "Seen in the English entries" was touched, and "hulpveld" was not added to `auxiliary`.

- Errors 1: `limiting-case` is now "limietgeval" (form "limietgevallen"), long text replaced.
- Errors 2: `stringent` forms and short text replaced; `rigorous` gets "streng", "strenge".
- Errors 3: `at-face-value` is now "letterlijk genomen" with forms "letterlijk nemen", "voor waar aannemen".
- Errors 4: `unambiguous` is now "ondubbelzinnig" with form "ondubbelzinnige".
- Minor 1 to 21: all replacement texts set (homogeneous e22612ad, analogy, argument, accounts-for, by-a-factor-of, extrapolate, framework, illuminating, model, phenomenological, privileged, provisional, regime, trade-off, unproven, vindicated, systematics, transcript, of-order, ingredient, well-behaved).
- mark: false: `"mark": false` added to all 34 listed records (before "meanings").
- Forms 1 to 11: to-first-order (9 forms added), vice-versa ("en omgekeerd", "en andersom"), dominate (overheersen forms), benchmark, blow-up, imprint, argument, likewise (forms removed), well-behaved (new term and forms), on-the-nose ("precies goed"), conventional ("conventioneel").

Not applied: none.

## Later review (2026-12-05, Account B change: significant figures, bookkeeper, on paper)

Checked with `git diff`, grep over `content/` and `content-nl/`, and `npx tsx scripts/.gloss-check-b.mts academic` (0 error(s), 0 warning(s)). Matching in `lib/glossary.ts` ignores case unless `caseSensitive`, so "Significante cijfers" and "Significant figures" at a sentence start are caught.

| # | Level | Finding | Suggestion |
|---|---|---|---|
| 1 | OK | `significant-figures`: English 244 + 5 + 3 uses ("significant figures", "Significant figures", "significant figure"), Dutch 253 + 4 + 3 ("significante cijfers", "Significante cijfers", "significant cijfer"). All covered by the term and the one extra form. English and Dutch meanings say the same ("digits that carry real information about the value"; the 3.14 example is identical). Dutch is natural, no em dash. The old scoped meaning (two pages) is gone, so the 'large enough to matter' meaning of `significant` is no longer applied to "significant figures". | None. |
| 2 | Minor | English "significant digits" (4 uses in content/) is not a form of `significant-figures`, so there the word "significant" gets the 'large enough to matter' meaning, which is wrong in that phrase. | Add "significant digits" and "significant digit" to the English forms (Dutch has no "significante cijfers" variant with another word in the pages). |
| 3 | OK | `bookkeeping`: "bookkeeper" / "boekhouder" removed. Remaining "bookkeeper" uses are in 8.033 (lorentz-transformation, Problem Set 9, schwarzschild-orbits-perihelion) and mean the far-away observer; 32 Dutch "boekhouder" uses are the same. No other page uses "bookkeeper" in the careful-tracking sense. The now unneeded English `skipPages` for schwarzschild-orbits-perihelion was removed with it. Dutch had no skipPages, so nothing was left over. | None. |
| 4 | OK | `on-paper` scoped to `8-033-problem-set-7` and `8-02-problem-set-6`. Read both: 8.033 PS7 line 143 "the antineutrino was found on paper first" (by theory, before experiment) and 8.02 PS6 line 805 "Floating a wire in the Earth's field is possible on paper only" (in theory, not in reality) are figurative. All other 209 English uses are literal ("work each problem on paper", "check on paper", "carefully on paper"); the other 8.02, 8.03, 8.044, 8.902 and 18.03 hits and the 8.286 "papers" hit are literal or a different word. No figurative use missed. | None. |
| 5 | Minor | Dutch `on-paper` ("op papier") has `mark: false` and no page scope, while the English one is now scoped. Harmless (it is never marked in Dutch, the two figurative Dutch sentences are the same two pages), but the two files differ in how they restrict it. | Optional: leave as is, or note in the TERMEN list that Dutch stays unmarked because "op papier" is mostly literal. |

Counts: 0 errors, 2 minor.

### Resolution (2026-12-05, by the author)

| # | what changed |
|---|---|
| 1 | "significant digits" and "significant digit" added as English forms of `significant-figures`. |
| 2 | No change: the Dutch `on-paper` is not marked, so its scope does not matter. |
