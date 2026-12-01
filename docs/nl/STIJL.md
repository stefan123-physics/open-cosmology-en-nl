# Style guide for the Dutch pages (STIJL)

Written 2026-11-30 by Account B (DUTCH-PLAN.md §5). **Every translator and reviewer follows this file and [TERMEN.md](TERMEN.md)**, on both computers. It is written in English, like the rest of `docs/`, with Dutch examples. A rule here changes only with the owner's agreement; a translator who finds a case it does not cover adds a question under "Open questions" at the end and carries on with the closest rule.

## 1. The reader

- The Dutch reader is most likely a VWO pupil or a first-year student: clever, new to the subject, reading in their own language. Write the Dutch a good teacher would write, not a word-for-word translation.
- **"je"**, never "u" (D3). "Je ziet dat …", "Reken zelf na dat …".
- **Same meaning, same order.** Every sentence of the English page has its Dutch counterpart, in the same order, saying the same thing. Nothing is added, left out, softened or made stronger. Sentences may be split or joined when Dutch reads better, and word order changes freely.
- **Short sentences**, as in English. Dutch tends towards long sentences with the verb at the end: split them. Prefer the active voice ("Guth laat zien dat …", not "Er wordt door Guth aangetoond dat …").
- No abbreviations a screen reader stumbles over: write "bijvoorbeeld", "dat wil zeggen", "ongeveer", "onder andere", never "bijv.", "d.w.z.", "ca.", "o.a.". Units and symbols are fine (km, s, H₀).
- Neutral about people: "de lezer", "je", "ze" for a group; for a named person, as the English page does.

## 2. Terms

- **TERMEN.md is binding.** Use its Dutch term for every term it lists, in every page, also when another word seems nicer in a single sentence. A term that is not listed yet: choose one, use it consistently on the page, and add it to your account's section of TERMEN.md in the same commit.
- **English term in brackets at its first use on a page** (D6): "de roodverschuiving (redshift)", "de schaalfactor (scale factor)". Only for terms of the subject, not for ordinary words, and only once per page. Not when the Dutch and English words are the same ("energie").
- **Named laws and quantities:** prefer the "van" form where Dutch has one: "de wet van Hubble", "de vergelijkingen van Friedmann", "de constante van Planck", "de metriek van Robertson en Walker".
- **Compounds with a name** (owner's decisions 1 and 2, TERMEN.md): the "van" form for laws, equations, constants, series, theorems and the like ("de vergelijking van Schrödinger", "de reeks van Taylor"), and for two names ("de benadering van Born en Oppenheimer"); otherwise one word with the name's capital ("het Dopplereffect", "de Lorentzkracht"), with a hyphen only where Dutch spelling needs one. Copy the spelling in TERMEN.md's main list exactly.
- **Other compounds** are one word ("horizonafstand", "deeltjeshorizon", "dichtheidsparameter"), with a hyphen only where Dutch spelling requires one: a clash of vowels ("zee-egel") or a symbol, letter or number ("x-as", "H₀-waarde", "3D-figuur").
- **English term in brackets at first use applies to every subject term**, also the basic ones (versnelling (acceleration), verplaatsing (displacement), helling (slope)): the pilot review found it missing most often.
- Keep a word English only when Dutch physicists really use the English word, and TERMEN.md says so (for example "spin" and "quark"). "Dark energy" is not one of these: it is "donkere energie".
- **English jargon kept as it is** (TERMEN.md decision 21: *slow roll*, *free-streaming*, *feedback*, *reheating* and the others listed there) is written in italics, with a short Dutch explanation at its first use on a page.
- **"quantum"**, not "kwantum", in compounds (decision 3). Russian names in their English form, as in the sources ("Zel'dovich", decision 4).

## 3. What is never translated

- Everything inside TeX: `tex="…"` of `<Formula>`, inline `$…$`, and maths inside quiz text. The build step of DUTCH-PLAN.md §3.5 changes decimal points into commas there; the translator does not. **One exception (2026-11-30, High School pilot):** English *words* in `\text{…}` that stand on their own in a formula (`\text{average speed} = \frac{\text{distance travelled}}{\text{time taken}}`) are translated, so a Dutch page shows no English formula. Unit words written out in full (`\text{light-year}`, `\text{year}`) are words and are translated (`\text{lichtjaar}`, `\text{jaar}`). Never translated: unit symbols (`\text{km/s}`, `\text{m}`), and labels in a subscript or superscript (`T_\text{CMB}`, `v_\text{max}`, `E_\text{kin}`), which are symbol names. Everything else in the formula stays character for character.
- Component attributes that are not text for the reader: `cite`, `at`, `id`, `expr`, `x`, `y`, `domain`, `range`, `params` names and values, `answer`, `value`, `vars`, `points` coordinates, PhET `id`. **Do translate** `label`, `caption`, `title`, `xLabel`/`yLabel` words (not their maths), `Callout` titles, hints, solutions and `Problem` text.
- Titles of MIT lectures, readings and other sources (D5): "MIT 8.286 Lecture 8: The Dynamics of Homogeneous Expansion, Part IV" stays as it is. In the prose, "lecture" is "college" ("in college 8 laat Guth zien …").
- Names of people, institutes, telescopes, satellites and missions ("Planck", "WMAP", "Hubble Space Telescope"). A historical name with an established Dutch form uses that form: "Galilei" (not "Galileo"). Where the English says "she" or "her" about a sprinter, cyclist or driver, the Dutch may use the feminine form ("sprintster", "fietsster").
- Slugs, file names and `prerequisites`.
- The PhET attribution printed by `<PhET>` (DUTCH-PLAN.md §3.11).

## 4. Numbers and units

- **Digits where the English page has digits, words where it has words.** The parity check (DUTCH-PLAN.md §3.4) compares the numbers in the prose with the English page, so never turn "3" into "drie" or "three" into "3".
- In the prose, write Dutch notation: decimal comma ("3,14"), thousands with a space ("20 000", never "20.000" or "20,000"). The parity check reads both.
- A space between number and unit, as in English: "3,0 km", "2,7 K", "70 km/s per Mpc". Unit names in words are Dutch: meter, seconde, kilogram, kelvin, lichtjaar, parsec, elektronvolt, jaar, miljard jaar.
- **"Billion" is "miljard"** (10⁹), "trillion" is "biljoen" (10¹²). Check every "billion" twice: this is the most dangerous word in the whole translation.
- A list of numbers with decimal commas is separated by semicolons ("3,0; 5,0; 7,0"), never by commas. A moment in time is "bij t = 14 s" or "na 14 s", never "op 14 s".
- Dates: "30 november 2026", "in 1929". Decades keep their digits: "the 1970s" is "de jaren 1970", not "de jaren zeventig". Percentages: "68 procent" in running text where the English writes "percent", "68%" (no space, as the pages are written) where it writes "%".
- In formulas nothing changes by hand (§3 above).

## 5. Text style

- **No em dashes (—)**, as on the English pages: use a comma, a colon, brackets or a new sentence. Ranges keep the en dash ("1–3").
- Straight double quotes "…" for quotations and for words used as words, as on the English pages.
- Headings in sentence case: only the first word and names get a capital ("De horizonafstand", "De wet van Hubble").
- Standard headings and phrases, always the same:

| English | Dutch |
|---|---|
| Summary | Samenvatting |
| Worked example | Uitgewerkt voorbeeld |
| Problem | Opgave |
| Hint | Hint |
| Solution | Uitwerking |
| Step | Stap |
| Exercise | Oefening |
| Part (a) | Onderdeel (a) |
| Lecture 8 (in prose) | college 8 |
| Problem Set 2 | Opgavenset 2 |
| Guth argues that … | Guth betoogt dat … |
| in 2013 Guth quoted … | in 2013 noemde Guth … |
| (a later development) | (een latere ontwikkeling) |

- Brackets that the English page uses for a lecturer's slip ("Guth says Laplace here; he means Poisson") are translated as they are, in brackets.
- Claims keep their attribution and their date, exactly as in English (Writing rule 5 in AGENTS.md).

## 5a. Mistakes the pilot reviews found more than once

- No abbreviations in prose: "vergelijking" (not "vgl." or "Eq."), "paragraaf" (not "Sec."), "pagina" (not "p.").
- "evenveel" or "hetzelfde", never "hetzelfde bedrag" ("bedrag" is a sum of money).
- Separable verbs written correctly in subordinate clauses ("die een helling afrolt").
- Calques of English phrasing: "wint 0,75 m/s" is "neemt 0,75 m/s toe" (also "Hoeveel snelheid wint ze?" is "Hoeveel neemt haar snelheid toe?", "de snelheid die ze wint" is "haar snelheidstoename", "wint hoogte" is "stijgt"; "X wint" meaning "X dominates" is fine); "leest een raaklijn af" is "bepaalt met een raaklijn"; "de constante auto" is "de auto met constante snelheid".
- A distance along a slope is "de helling op" or "langs de helling", never "hoog" (which is vertical height).
- A galaxy's recession speed is "snelheid", never "baansnelheid" (decision 8).
- Light that refracts "breekt" ("de breking"); "buigen"/"de buiging" is only diffraction. "de lichtsnelheid" is c; in a material it is "de snelheid van het licht in het materiaal".
- "de oppervlakte" (plural "oppervlakten") is an area, "het oppervlak" a surface: Kepler's second law is "in gelijke tijden gelijke oppervlakten". A body in mechanics is "het voorwerp" (or "het lichaam"); "het hemellichaam" only for a body in the sky.
- A vehicle turning "maakt een bocht" or "verandert van richting", never "draait". Something pressing on a surface "drukt tegen" it, not "drukt het in". "Blijvend" is never "blijft blijvend" ("voorgoed").
- Celestial bodies as bodies: "de Aarde", "de Maan", "de Zon", "de Melkweg" with a capital; lower case only in everyday phrases ("op aarde", "in de zon zitten").
- Period: "de omlooptijd" for circular motion and orbits, "de trillingstijd" for oscillations and waves (Dutch school usage).
- A negative quantity that grows in size "neemt in grootte toe"; "wordt groter" means it moves towards zero (a physics error in the pilot).
- "rise over run" is always "het verticale verschil gedeeld door het horizontale verschil", also in titles.
- The gender of the noun the pronoun refers to: "het trapezium ... zijn oppervlakte", "de grafiek ... haar helling".

## 6. Quiz, flashcards and problem sets

- Translate questions, choices and explanations. **Never reorder choices**: `answer` is the English index and is not in the Dutch file.
- Flashcards: translate front and back; their ids come from the English cards (DUTCH-PLAN.md §3.9).
- In problem sets the answer boxes accept a decimal comma already. Typing examples in "How to answer" texts get Dutch notation.

## 7. Credits and sources

- The credits stay as on the English page, plus the line "Vertaald uit het Engels, met hulp van AI", with a link to the English page (DUTCH-PLAN.md §3.11). The loader adds it; the translator does not write it by hand.
- **No Dutch source enters an AI session**: never Wikiwijs, Stercollecties, natuurkunde.nl / NiNa, the CvTE syllabus, Binas or any Dutch textbook (AGENTS.md rule 11). Dutch terms come from the model's own knowledge and from TERMEN.md; the owner checks them against Dutch sources by hand.
- No OpenStax, nothing marked "All rights reserved", as for English pages.

## 8. For the reviewer

Check, in this order: meaning (every sentence there, nothing added or changed), numbers and "miljard", terms against TERMEN.md, the English term in brackets at first use, untouched maths and attributes, then readable Dutch. Write findings as a table (place, problem, fix) in `reviews-nl/<course>/<slug>.md`, or "No findings".

## Open questions (for the owner)

- **"High School"** in Dutch interface texts and headings: "Middelbare school", "Bovenbouw" or keep "High School" as the section's name?
- **Year names:** "Jaar I" … "Jaar V", or "Eerste jaar" …?
- ~~Guth's "notch" and the other term questions~~: decided 2026-11-30, TERMEN.md "Decisions" ("notch" stays, explained at first use).
