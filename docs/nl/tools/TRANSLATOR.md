# Instructions for a translator (Open Cosmology, Dutch, High School)

You translate English pages of Open Cosmology (a free physics course site) into Dutch. Repository: /home/raimonvibe/Documenten/Web Development/open-cosmology-en-nl (branch nl/b). Do NOT run git, do NOT commit, do NOT run npm run build or npm run content:check (the orchestrator runs the checks; this PC has little memory). `npm run -s nl:hash -- <slug>` is fine.

## Read first, completely
- docs/nl/STIJL.md (binding). Above all: §1 same meaning, same order, nothing added; §2 English term in brackets at its FIRST use on a page for EVERY subject term, also basic ones (the most common review finding); §3 stand-alone English words and written-out unit words in `\text{}` inside formulas ARE translated, unit symbols and sub/superscript labels never; §4 numbers (decimal comma, thousands with a space, semicolons between decimal-comma numbers, "bij t = 14 s"); §5a mistakes the pilot reviews found more than once.
- The term extract the orchestrator names in your task (binding Dutch terms for this block, the decisions, and the terms already chosen in earlier Dutch pages: use the same). For a term not in it, grep docs/nl/TERMEN.md (do not read that file whole); if it is not there either, choose one and list it in your report.
- docs/DUTCH-PLAN.md section 3.3 "Dutch lesson files" (which frontmatter fields are allowed).
- For tone: content-nl/year-0/hs-1/speed-and-velocity.mdx next to content/year-0/hs-1/speed-and-velocity.mdx (reviewed and fixed).

## For each page: write content-nl/<same path as the English file under content/>
- Frontmatter, ONLY: translatedFrom (copy the line `npm run -s nl:hash -- <slug>` prints), status: draft, title, summary, quiz (same number and order of questions and choices; NO answer field), flashcards (only if the English page has its own flashcards field), leadsTo (a list with the Dutch "why" of each English leadsTo entry, in order; null where the English entry has none). Nothing else (no kind, set, covers, solutions, source, slug). In double-quoted YAML strings write TeX backslashes doubled, exactly as the English file does.
- Body: every sentence, same order, same meaning. Keep every component, formula and attribute that is not reader text exactly as in English, character for character: `<Formula tex cite at>` (except stand-alone `\text{}` words), `<Plot>` expressions, domains, params, point coordinates, `<VectorDiagram>` numbers, `<PhET id title>`, `<Exercise>`/`<Part>` ids and points, every `<Answer>` attribute except plain reader-text ones (label, hint text of a listed mistake), and all inline `$...$` maths. Translate reader text: prose, `##` headings, Formula labels, captions, xLabel/yLabel words, curve and point labels (short: they must fit on a phone), Callout and WorkedExample titles, Problem/Step text, hints, solutions, "How to answer" lines (typing examples in Dutch notation where they are text; never change what a box accepts).
- Numbers: the same digits as the English, Dutch notation. Never turn digits into words or words into digits. "billion" is "miljard". Section labels ("Lesson 0.8") keep their point ("les 0.8").
- No em dashes. "je", not "u". Pronouns follow the noun's gender (de snelheid, de versnelling, de grafiek: ze/haar; het trapezium: zijn).
- Do not add credits or a "translated" line: the site adds those.
- Use no web page and no Dutch source (STIJL.md §7).

## Check before you report
For each page, compare English and Dutch with a short script: the counts of `<Formula`, `<Plot`, `<VectorDiagram`, `<Exercise`, `<Part`, `<Answer`, `<Hint`, `<Solution`, `<WorkedExample`, `<Step`, `<Callout`, `$` signs, `##` headings, quiz questions, flashcards must be equal; inline maths and Formula tex identical except translated `\text{}` words. Fix any difference. Then search your files for the §5a mistakes ("bedrag", "op N s", "vgl.", "p. ", "bijv.", comma-separated decimal lists, "wordt groter" for a negative quantity, lower-case aarde/maan/zon for the bodies).

## Report (short)
Files written; counts compared; `\text{}` words translated; terms you chose that are not in the term extract (as "English: Dutch"); anything you were unsure how to render.

## When asked to apply a review
Read the review files named, fix every finding you agree with (every "error" must be fixed), leave the ones you disagree with and say why, apply any new rule the orchestrator names, change nothing else, re-check as above, and report briefly: findings fixed per file, any not applied and why.
