# Instructions for a translator (Open Cosmology, Dutch, university Year I)

You translate English pages of Open Cosmology (a free physics course site) into Dutch. Repository: C:/Users/rober/Documents/Web Development/open-cosmology-en-nl (Windows, Git Bash; branch nl/a). Do NOT run git, do NOT commit, do NOT run npm run build or npm run content:check (the orchestrator runs them). `npm run -s nl:hash -- <slug>` is fine.

## Read first, completely
- docs/nl/STIJL.md (binding). Above all: §1 same meaning, same order, nothing added; §2 English term in brackets at its FIRST use on a page for EVERY subject term, also basic ones (the most common review finding); §3 stand-alone English words and written-out unit words in `\text{}` inside formulas ARE translated, unit symbols and sub/superscript labels never; §4 numbers (decimal comma, thousands with a space, semicolons between decimal-comma numbers, "bij t = 14 s"); §5a mistakes the pilot reviews found more than once.
- The term extract the orchestrator names in your task (binding Dutch terms for this block, the decisions, and the terms already chosen in earlier Dutch pages: use the same). For a term not in it, grep docs/nl/TERMEN.md (do not read that file whole); if it is not there either, choose one and list it in your report.
- docs/DUTCH-PLAN.md section 3.3 "Dutch lesson files" (which frontmatter fields are allowed).
- Model pages (reviewed and fixed; read them with their English twins and their reviews): content-nl/year-1/18.02/greens-theorem.mdx and content-nl/year-1/18.02/flux.mdx (reviews in reviews-nl/18.02/). Level: first-year university, not VWO.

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

## University additions (2026-12-03, binding)
- Term extract: the term extract the orchestrator names (build it with the command in docs/nl/tools/README.md) (TERMEN.md Decisions, the 8.02 and 18.02 main lists and every additions section). Use the terms already used on the earlier Dutch 18.02 pages (grep content-nl/year-1/18.02/ for a term before choosing a new one).
- After writing, run from the repository root: `python -I -X utf8 docs/nl/tools/parity.py . <slug> ...` (must say OK for every page) and `python -I -X utf8 docs/nl/tools/spotcheck.py content-nl/year-1/18.02/<slug>.mdx ...` (read each hit; fix the real ones: bracket at first use from the TOP of the page, pronoun gender such as de integraal: ze/haar, de functie: ze/haar).
- If the ENGLISH page has maths as plain text in a title, label or caption (outside `$...$`), copy it as it is and report it to the orchestrator; do not fix the English yourself.
- Free-standing `\text{}` words in Formula tex and in frontmatter maths are translated; `\text{}` after `_` or `^` and unit symbols must equal the English.
- When applying a review: append to the review file a section `## Resolution (2026-12-03, by the translator)` listing per finding what you did (applied, or not and why), then "parity.py: OK. spotcheck.py: <result>. status: draft." Leave `status: draft`; the orchestrator sets reviewed.

## Problem sets (when your task is a problem set)
- Model pair: content/year-1/18.01/18-01-problem-set-1.mdx and content-nl/year-1/18.01/18-01-problem-set-1.mdx, with reviews-nl/18.01/18-01-problem-set-1.md. Follow STIJL.md §6.
- Frontmatter as for lessons (translatedFrom, status: draft, title "Opgavenset N: …", summary; quiz/flashcards/leadsTo only if the English has them). Nothing else.
- Keep every `<Exercise>`, `<Part>`, `<Answer>`, `<Hint>`, `<Solution>` attribute that is not reader text character for character (id, points, mit, value, expr, tolerance, vars, scale, alsoAccept values, calc, choices' answer index, mistakes' values). Translate reader text only: titles, labels, units written as words, statements, hints, solutions, mistake notes, "How to answer" ("Zo geef je antwoord"; the button is "Controleren"; typing examples in Dutch notation where they are text, never change what a box accepts). `## Opgave N` headings.
- Every statement must still ask exactly what its answer box checks.
