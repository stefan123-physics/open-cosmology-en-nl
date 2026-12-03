Reviewer: Opus. Pair: content/year-2/8.03/interference-soap-bubbles.mdx / content-nl/year-2/8.03/interference-soap-bubbles.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the seven Formula labels, the two-wave derivation and its bracketed note on the notes' label, the complex-plane picture, the reflection section with the air-to-soap numbers, the three numbered reflections in the film, the phase difference and its three consequences, the thin and thick cases with the "5000" slip, the demonstration, the worked example and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. Terms agree with the term extract and earlier pages: "het zeepvlies (soap film)" (as 18-01-problem-set-8), "de loodrechte inval (normal incidence)", "het faseverschil (phase difference)", "constructieve / destructieve interferentie", "de trillingstijd (period)" (a physical wave, so allowed by the extract), "de weglengte", "het grensvlak", "de doorgelaten golf", "de Poyntingvector" (as electromagnetic-waves), "de brekingsindex (refractive index)" (as wave-plates-radiation and two-dimensional-waves-snells-law). Brackets stand at the first body use, none in a heading or frontmatter, none inside a bracketed aside, none directly before a citation bracket (the opening sentence was rightly reordered so that "(transcript, pagina's 1–3)" comes before the bracketed terms). Pronouns agree ("de golf ... haar teken", "het vlies ... het"). Numbers in prose are Dutch (1,5; 3,7%; 3,8%; 600,6 nm); decimals inside maths keep the point, as on the earlier 8.03 pages. No em dashes; maths untouched.

Points the orchestrator asked about:
- "Uit de pas" for "Out of phase" (quiz 1 explanation): change it. TERMEN has "uit de pas" only for "out of step" (8-02-problem-set-11). For "out of phase" meaning a phase difference of π, the 8.03 precedent is "in tegenfase" (driven-oscillators-resonance: "in tegenfase (out of phase)", driven-coupled-oscillators-symmetry, 8-03-problem-set-2). "uit fase" is used on 8.03 pages only with a stated amount ("een kwart trillingstijd uit fase"). Here the waves cancel, so δ = π: "In tegenfase" is the right term (finding 1).
- "brekingsindex (refractive index)" where the English says only "index": accepted. Bare "index" is not idiomatic Dutch for this quantity, the English means the refractive index, and this is the first body use (the earlier occurrence is in a quiz choice, frontmatter). The bracket "(refractive index)" names the term as the term list has it; it is not a claim about the English wording.
- het vlies / het zeepvlies / het zeepsop: accepted. "het zeepvlies (soap film)" at first body use, then "het vlies" as the short form, as the English moves from "soap film" to "film"; "dik vlies / dikke vliezen" for thick films is fine. "zeepsop" for "soap water" matches 18-01-problem-set-8 ("Doop twee draadcirkels in zeepsop") and needs no bracket (everyday word). "Van lucht naar zeep" in the summary follows the English "Air to soap".
- "het omgeklapte teken": the verb "het teken klapt om" is acceptable, informal physics Dutch and close to "flip". The noun phrase "een omgeklapt teken" / "met omgeklapt teken" is less natural, and the prerequisite page em-waves-in-matter-brewster and sound-waves say "met omgekeerd teken" for the same thing. Recommended for consistency (finding 2).
- "de interferentiestrepen" in the worked-example title: accepted; it is the TERMEN term for "fringes" (interference-and-diffraction, 8-02-problem-set-11), and a title gets no bracket. "Eigen vliezen" for "of your own" is a little stiff (finding 9, optional).
- "voor altijd" in quotes: accepted. The English quotes Lee's "forever" as a loose word, not a slip, so translating it is right under the house rule; driven-oscillators-resonance also has "voor altijd".
- The slip "5000" kept: correct. It is a number the transcript gets wrong, not English wording, and the note says it is the transcript's; only the sentence frame could read more naturally (finding 8, optional).

spotcheck.py: one hit, line 50, "after 'de som' … die bijna even sterk zijn. Hun faseverschil": false positive; "die" and "Hun" refer to the two reflections (plural), not to "de som".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Quiz 1, explanation, "Uit de pas heffen ze elkaar op." | minor | "uit de pas" is the term for "out of step"; for "out of phase" with δ = π the 8.03 term is "in tegenfase" (driven-oscillators-resonance). | "In tegenfase heffen ze elkaar op." |
| 2 | Summary (frontmatter) "een omgeklapt teken (fase π)"; Reflectie klapt het teken om, "met een omgeklapt teken"; Het zeepvlies, item 1 "met omgeklapt teken"; flashcard 2 title "Omgeklapt teken bij reflectie" | minor | The noun phrase "omgeklapt teken" is unusual; the prerequisite page em-waves-in-matter-brewster and sound-waves say "met omgekeerd teken". The verb "klapt om" elsewhere can stay. | "een omgekeerd teken (fase π)"; "met omgekeerd teken"; flashcard "Omgekeerd teken bij reflectie" |
| 3 | Demonstratie, "Wit licht dat door een zeepvlies in een draaiende houder wordt gereflecteerd" | minor | "door een zeepvlies" can be read as "through a soap film"; the English is "reflected from". | "Wit licht dat aan een zeepvlies in een draaiende houder wordt gereflecteerd" |
| 4 | Reflectie klapt het teken om, "Maar 4% van de intensiteit wordt gereflecteerd" | minor | Sentence-initial "Maar" reads first as "But". | "Slechts 4% van de intensiteit wordt gereflecteerd" |
| 5 | Het zeepvlies, "(een student levert de $n_2$ aan)" | minor | "aanleveren" is a calque of "supplies" (it means delivering goods or files). | "(die $n_2$ komt van een student)" |
| 6 | Het zeepvlies, "Het oog ziet de som van reflectie 1 en 3" | minor | Two reflections: plural noun. | "Het oog ziet de som van reflecties 1 en 3" |
| 7 | Summary (frontmatter) "laat banden van kleur zien"; Demonstratie "er verschijnen banden van kleur" | minor | "kleurbanden" is the natural Dutch compound (STIJL §2). Also "uitzakt" / "laat het vlies uitzakken" for "drains" says the film sags rather than that the liquid runs down; acceptable, but the draining can be said directly. | "laat kleurbanden zien"; "er verschijnen kleurbanden"; optionally "De zwaartekracht laat het sop naar beneden lopen, zodat het vlies onderaan dikker ..." |
| 8 | Dik, "(Het transcript heeft "5000" voor 500, pagina 19.)" | minor | Optional: "heeft ... voor" is a calque of "has ... for". | "(In het transcript staat "5000" in plaats van 500, pagina 19.)" |
| 9 | Worked example title "Eigen vliezen en interferentiestrepen"; "de optie van het virus" | minor | Optional: both are a little literal ("of your own", "the virus option"). | "Zelf rekenen aan vliezen en interferentiestrepen"; "het antwoord met het virus" |
| 10 | Demonstratie, "als een regenboog (rainbow)" | minor | Optional: "regenboog" is an everyday word, not a subject term; the bracket adds nothing. | "als een regenboog" |
| 11 | Reflectie klapt het teken om, "de doorgelaten (transmitted) golf" | minor | The bracket splits adjective and noun; put it after the noun phrase. | "de doorgelaten golf (transmitted wave)" |

Overall: a faithful, careful translation with no errors of meaning, physics or numbers; the intensity derivation, the sign rule for reflection and transmission, the 4% / 96% / 3,7% bookkeeping, the phase difference with its extra π, and the thin, thick and vanishing-film cases all say what the English says. The findings are term consistency ("in tegenfase", "omgekeerd teken") and small language points. English page: no maths as plain text in titles, labels or captions (the summary's plain maths is frontmatter, as on every page).

## Resolution (2026-12-03, by the translator)

1. Applied: "In tegenfase heffen ze elkaar op."
2. Applied: "omgekeerd teken" in the summary, in "met omgekeerd teken" (reflection section and film item 1) and in the title of flashcard 2. The verb "klapt om" stays elsewhere.
3. Applied: "Wit licht dat aan een zeepvlies ... wordt gereflecteerd".
4. Applied: "Slechts 4% van de intensiteit".
5. Applied: "(die $n_2$ komt van een student)".
6. Applied: "de som van reflecties 1 en 3".
7. Applied: "kleurbanden" in the summary, in the demonstration and also in the opening sentence ("laat kleurbanden zien"), which had the same phrase. The optional draining wording is applied too: "De zwaartekracht laat het sop naar beneden lopen, zodat het vlies onderaan dikker ...".
8. Applied (optional): "(In het transcript staat "5000" in plaats van 500, pagina 19.)"
9. Applied (optional): title "Zelf rekenen aan vliezen en interferentiestrepen"; "het antwoord met het virus".
10. Applied (optional): bracket "(rainbow)" removed.
11. Applied: "de doorgelaten golf (transmitted wave)".

parity.py: OK. spotcheck.py: one hit (line 50, "de som ... Hun faseverschil"), a false positive: "Hun" refers to the two reflections. status: draft.
