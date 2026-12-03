Reviewer: Opus. Pair: content/year-1/8.02/interference-and-diffraction.mdx / content-nl/year-1/8.02/interference-and-diffraction.mdx.

What I checked: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section, the seven Formula labels, the Plot labels and caption, the worked example with its two steps and the summary, side by side with the English. Every sentence has its counterpart; quiz choices keep their order and truth. The physics wording is right: "waar ze een halve golflengte uit de pas lopen, heffen ze elkaar op", "tellen de velden op vóór het kwadrateren", "hier heffen de golven uit één en dezelfde spleet elkaar op", "buiten de rechtdoorgaande bundel", "de dikte van een mensenhaar", "een cd die als tralie werkt". Terms follow the extract and TERMEN.md: "de interferentie", "de diffractie", "coherent", "het dubbelspleetexperiment van Young", "de dunne laag (thin film)", "de omhullende (envelope)" (as lc-and-rlc-circuits), "de intensiteit", "het principe van Huygens", "het principe van Babinet". The new terms (de spleet, de strepen / interferentiestrepen, het weglengteverschil, de centrale lichte band, de antireflectielagen, bij bijna loodrechte inval, de rechtdoorgaande bundel) are good Dutch and used consistently. "buigen" is used only for diffraction, as STIJL §5a requires ("weerkaatsen" for reflection). Subscript `\text{bright}` / `\text{dark}` stay English, as they must; there are no free-standing `\text{}` words. Numbers in prose are Dutch ("0,25 mm", "2,53 mm", "25,3 mm"); maths and attributes untouched; no em dashes, no abbreviations.

spotcheck.py: no hits.

Translator's doubts:
- "(path difference)" in the first summary bullet: accepted. In the English body the term occurs only in the heading and a Formula label, where no bracket goes; the summary bullet is its first use in running text. The same holds for "faseverschuiving (phase shift)", which never gets its bracket (finding 1).
- "een dunne haar": accepted. "haar" for a single strand is both de and het in Dutch ("de haar" / "het haar"); "een dun haar" would be equally correct. "een dichter medium": see finding 3 ("optisch dichter" is the established term, as hs-5 defines it).
- "(**constructieve** interferentie, constructive interference)": accepted. It avoids nested brackets, as in maxwell-equations-and-em-waves.
- "**Intensiteit** (intensity)" on the run-in heading: accepted. The paragraph it heads is the first use in the body; a flashcard cannot carry a bracket.
- "buigen af" for bending round obstacles: accepted; "buigen ook om obstakels heen", as in the summary, would also do.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Samenvatting, "... faseverschuiving $2\pi\Delta L/\lambda$" | minor | "de faseverschuiving" (phase shift) never gets its English term; in the body it occurs only in the heading and a Formula label, so the summary bullet is its first use in prose (as for "weglengteverschil"). | "... faseverschuiving (phase shift) $2\pi\Delta L/\lambda$." |
| 2 | Golven tegenover kogels, "... moeten de bronnen (sources) **coherent** (coherent) zijn" | minor | Bracket repeats an identical word (STIJL §2: no bracket when Dutch and English are the same). | "... moeten de bronnen (sources) **coherent** zijn, ..." |
| 3 | Dunne lagen, "... een weerkaatsing op een dichter medium (medium) verschuift ..." | minor | "(medium)" repeats an identical word. A plain "dichter" can be read as mass density; the Dutch optics term is "optisch dichter" (hs-5 reflection-and-refraction defines it and warns that it has nothing to do with density). | "... een weerkaatsing op een optisch dichter medium verschuift ..." |
| 4 | Dunne lagen, "... pikt de regel $2d = m\lambda$ ... golflengten uit" | minor | "pikt ... uit" is a calque of "picks out" and the separated verb lands far from its particle. | "... selecteert de regel $2d = m\lambda$ voor versterking en $2d = (m + \frac12)\lambda$ voor opheffing bepaalde golflengten." |
| 5 | Twee bronnen, "en donkere strepen waar ... dus de strepen (fringes) op het scherm liggen bij" | minor | The bracket sits on the second use in the body; the first is "donkere strepen" earlier in the same sentence. | "en donkere strepen (dark fringes) waar ...; dus de strepen op het scherm liggen bij" |
| 6 | Intensiteit, "De intensiteit van licht gaat met het kwadraat van het veld" | minor | "gaat met" is a calque of "goes as". | "De intensiteit van licht is evenredig met het kwadraat van het veld (field)." |
| 7 | Eén spleet, "Elk punt in de ene helft heeft een partner op $a/2$ afstand in de andere" | minor | Word order "op $a/2$ afstand" is awkward. | "... heeft een partner op een afstand $a/2$ in de andere, ..." |
| 8 | Het principe van Babinet, "... een cd die als tralie werkt"; Tralies, "**Tralies** (diffraction gratings)" | minor | The bracket sits on the second use in the body; the English first use ("acting as a diffraction grating") is in the Babinet paragraph. | "... een cd die als tralie (diffraction grating) werkt"; then "**Tralies.** Veel spleten ..." |
| 9 | Het principe van Babinet, "... met enkele spleten van bekende breedte" | minor | "enkele spleten" in the plural reads first as "a few slits", not "single slits"; the contrast with "dubbele spleten" saves it only on a second reading. | "... met enkelspleten van bekende breedte en met dubbelspleten van bekende onderlinge afstand, ..." |

Overall: a faithful and readable translation with no meaning, physics or number errors. The findings are two misplaced and one missing English bracket, two same-word brackets, the "optisch dichter" term, and three small calques or awkward phrasings.

## Resolution (2026-12-03, by the translator)

All findings applied:
1. Samenvatting: "faseverschuiving (phase shift) $2\pi\Delta L/\lambda$".
2. "moeten de bronnen (sources) **coherent** zijn" (same-word bracket removed).
3. "een weerkaatsing op een optisch dichter medium verschuift" (same-word bracket removed).
4. "selecteert de regel $2d = m\lambda$ voor versterking en $2d = (m + \frac12)\lambda$ voor opheffing bepaalde golflengten."
5. "en donkere strepen (dark fringes) waar ..."; the bracket on the later "de strepen" removed.
6. "De intensiteit van licht is evenredig met het kwadraat van het veld (field)."
7. "een partner op een afstand $a/2$ in de andere".
8. "een cd die als tralie (diffraction grating) werkt"; the next paragraph starts "**Tralies.** Veel spleten ...".
9. "met enkelspleten van bekende breedte en met dubbelspleten van bekende onderlinge afstand".

parity.py: OK. spotcheck.py: no hits. status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.
