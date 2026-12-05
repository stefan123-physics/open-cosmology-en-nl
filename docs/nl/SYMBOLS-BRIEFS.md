# Briefs for the Dutch symbol meanings (FINISH-PLAN Phase 2c/2d)

Give an agent the translator brief for its course, then an independent agent the review brief. `<scratch>` is any temporary folder outside the repository.

## Translator: Dutch symbol meanings (FINISH-PLAN Phase 2c/2d), Account B, 2026-12-05

Repository: /home/raimonvibe/Documenten/Web Development/open-cosmology-en-nl (Linux; quote the path). Never run git commands that change anything, never `git stash`, never `npm run build`. Python is `python3 -I -X utf8`. Only write the data/symbols-nl/<course>.json files of YOUR courses, and only through the tool.

### Workflow per course
1. `npm run -s symbols:nl -- <course> > <scratch>/sym/<course>.todo.tsv` lists every meaning still to translate: entry id, key, English text, unit (or -), name, spoken. Last line: the count.
2. Write `<scratch>/sym/<course>.nl.tsv`: one line per meaning, TAB-separated: `<entry id>\t<key>\t<Dutch text>` and, when the English unit contains words (e.g. "m (here pc)", "s (usually billions of years)"), a 4th column with the Dutch unit ("m (hier pc)"). A unit made only of symbols or unit names (m/s², Mpc, notch) needs no 4th column. Columns 5 and 6 (Dutch name, Dutch spoken name) only for a meaning whose English has its own name/spoken that differs from the entry's (rare).
3. `npm run -s symbols:nl -- --write <course> <your .nl.tsv>`: merges; it refuses the whole file if any line is wrong (then fix and rerun). Rerun step 1: the count must reach 0.
Write the TSV with a Python script (raw strings), never with sed/echo/printf (backslashes and tabs break).

### Translating
- Natural Dutch, docs/nl/STIJL.md: short, "je" where a reader is addressed, decimal comma in numbers in prose (2,5), no em dash (—), plain text with Unicode symbols (ρ, ħ, ≈, ², ⁻¹, ∂, ∇, ⟨ ⟩), never TeX, `$` or a backslash.
- Terms: docs/nl/TERMEN.md first (grep it), then the Dutch lessons of the course (content-nl/<year>/<course>/; grep how they say it). Many meanings paraphrase the page where the symbol is used: use the same Dutch words as that Dutch lesson.
- Meaning kept exactly: nothing added, nothing dropped, no reversed comparison. Symbols inside the text stay as they are (H₀, Ω_m, a(t)). Names of people and laws as in TERMEN ("Hubble's law" = "de wet van Hubble"). "at t = 0" = "bij t = 0"; "carries" (energy) = "transporteert"; the speed of light in a material is "de snelheid van het licht", "lichtsnelheid" is c only. "speed": "snelheid" unless the Dutch lesson itself says "baansnelheid" (TERMEN decision 8); "weight" = "zwaartekracht" (decision 24); −GMm/r = "gravitatie-energie" (decision 25). Always prefer the Dutch lesson's own word. Shared choices: "the cosmology note" = "het kosmologiekader"; Hubble parameter = "Hubbleparameter"; gravitational field = "gravitatieveld"; line of sight = "gezichtslijn"; root-mean-square = "effectief (rms)". Before starting, read the review files reviews-nl/symbols/*.md: their fixes show the mistakes to avoid.
- The same English text appears many times (one per page scope): translate it the same way each time (make a dict in your script).
- Common patterns: "The scale factor" → "De schaalfactor"; "The Hubble parameter" → "De Hubbleparameter"; "here" → "hier"; "Problem 3" → "Opgave 3"; "Lecture 5" → "College 5"; "the i-th component" → "de i-de component".

### Report
Per course: count translated (must be all), terms you chose that TERMEN lacks (list), anything left out and why. Keep it short.

## Reviewer: Review of Dutch symbol meanings (FINISH-PLAN Phase 2d)

Repository: /home/raimonvibe/Documenten/Web Development/open-cosmology-en-nl (quote the path). No git commands that change anything, no build. Python: `python3 -I -X utf8`.

For each course given: compare every Dutch meaning in data/symbols-nl/<course>.json with its English meaning in data/symbols.json (the key is the first 8 hex of SHA-1 of the English meaning text; a script can pair them: for each entry id and each meaning, compute the key and look it up). Check:
1. Same meaning: nothing added, dropped, reversed; numbers, symbols and units equal (decimal comma in prose is fine).
2. Terms: docs/nl/TERMEN.md, and the words the Dutch lessons of the course use (content-nl/...).
3. Natural Dutch (docs/nl/STIJL.md), no em dash, no TeX/$/backslash.
4. The same English text translated the same way everywhere.

Fix real errors yourself: write a TSV (entry id TAB key TAB corrected Dutch text [TAB Dutch unit]) and run `npm run -s symbols:nl -- --write <course> <tsv>` (it replaces those lines). Then write reviews-nl/symbols/<course>.md: counts checked, every finding (entry id, before, after, why), and a `## Resolution (2026-12-05, by the reviewer)` section listing what you changed. Report briefly: findings per course.
