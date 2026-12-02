"""Pilot parity check (stand-in until Account A's check in content:check): English vs Dutch lesson.
Usage: python3 -I parity.py <repo> <slug> [<slug> ...]"""
import re, sys, pathlib, collections

repo = pathlib.Path(sys.argv[1])

def split(text):
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    return (m.group(1), m.group(2)) if m else ("", text)

def tags(body, name):
    return re.findall(rf"<{name}\b[^>]*?/?>", body, re.S)

KEEP_ATTRS = re.compile(r'\b(tex|cite|at|id|expr|x|y|domain|range|variable|value|tolerance|vars|answer|points|params|curves|from|to|of|tangentOf|secantOf|kind|scale|alsoAccept|mistakes)=("[^"]*"|\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\})', re.S)

def words_out(tex):
    # Words in \text{} that stand on their own may be translated (STIJL.md §3); units and sub/superscript labels may not.
    U = "m s g kg km cm mm nm μm h hr min d yr yrs Myr Gyr kyr K N J W Pa Hz kHz MHz GHz pc kpc Mpc Gpc ly AU au eV keV MeV GeV TeV erg sr rad mol A V C T Å L cal F Ω S Wb Wh Gy Sv Bq dB u kWh mA kV ms km/h".split()
    def is_unit(t): return all(x in U for x in re.split(r"\s*/\s*|\s+|\\[,;]|·", t.strip()) if x) and t.strip() != ""
    class _U:
        @staticmethod
        def match(t): return is_unit(t) or re.search(r"\d", t)
    UNIT = _U
    return re.sub(r"(?<![_^])(?<![_^]\s)\\text\s*\{([^{}]*)\}", lambda m: m.group(0) if UNIT.match(m.group(1)) else "\\text{_}", tex)

def fixed_attrs(tag):
    # attributes that must not change; strip reader-text fields inside JS objects (label:, caption:)
    out = []
    for k, v in KEEP_ATTRS.findall(tag):
        v = re.sub(r'\b(label|caption|hint|title|note)\s*:\s*"(?:[^"\\]|\\.)*"', r"\1:_", v)
        out.append(f"{k}={words_out(v) if k == 'tex' else v}")
    return out

def prose_numbers(body, english):
    if english:  # "the 1700s" is "de 18e eeuw" in Dutch: compare as the century number
        body = re.sub(r"\b(1\d)00s\b", lambda m: str(int(m.group(1)) + 1), body)
    b = re.sub(r"\$[^$]*\$", " ", body)
    b = re.sub(r"<[^>]*>", " ", b, flags=re.S)
    nums = re.findall(r"(?<![\w.,])\d+(?:(?:[.,]|[ \u202f\u2009](?=\d{3}\b))\d+)*", b)
    def norm(n):
        n = n.strip().replace(" ", " ").replace(" ", " ")
        n = re.sub(r"(?<=\d)[ ](?=\d{3}\b)", "", n)          # Dutch thousands space
        if english and re.fullmatch(r"\d{1,3}(,\d{3})+(\.\d+)?", n): n = n.replace(",", "")  # English thousands comma
        n = n.replace(",", ".")                               # Dutch decimal comma
        return n
    return collections.Counter(norm(n) for n in nums)

bad = 0
for slug in sys.argv[2:]:
    en_f = next(repo.glob(f"content/**/{slug}.mdx")); nl_f = repo / en_f.relative_to(repo).as_posix().replace("content/", "content-nl/", 1)
    if not nl_f.exists():
        print(f"{slug}: no Dutch file"); bad += 1; continue
    (efm, eb), (nfm, nb) = split(en_f.read_text(encoding="utf-8")), split(nl_f.read_text(encoding="utf-8"))
    problems = []
    for name in ["Formula", "Plot", "VectorDiagram", "ExpansionDiagram", "ParallaxDiagram", "PhET", "Answer", "Exercise", "Part", "WorkedExample", "Step", "Callout", "Hint", "Solution", "Problem"]:
        a, b = tags(eb, name), tags(nb, name)
        if len(a) != len(b): problems.append(f"{name}: {len(a)} vs {len(b)}"); continue
        for i, (x, y) in enumerate(zip(a, b)):
            if fixed_attrs(x) != fixed_attrs(y): problems.append(f"{name} #{i+1} attributes differ")
    ei, ni = collections.Counter(map(words_out, re.findall(r"(?<!\\)\$([^$\n]+)\$", eb))), collections.Counter(map(words_out, re.findall(r"(?<!\\)\$([^$\n]+)\$", nb)))
    if ei != ni:
        problems.append(f"inline maths differs: only English {list((ei - ni).elements())[:4]}, only Dutch {list((ni - ei).elements())[:4]}")
    if len(re.findall(r"^## ", eb, re.M)) != len(re.findall(r"^## ", nb, re.M)): problems.append("## headings differ in number")
    eq, nq = efm.count("- question:"), nfm.count("- question:")
    if eq != nq: problems.append(f"quiz questions {eq} vs {nq}")
    efq = re.findall(r'(?<!\\)\$([^$\n]+)\$', efm); nfq = re.findall(r'(?<!\\)\$([^$\n]+)\$', nfm)
    if collections.Counter(map(words_out, efq)) != collections.Counter(map(words_out, nfq)): problems.append("maths in quiz/frontmatter differs")
    def fm_text(fm, dutch):
        keys = r"(?:summary|question|choices|explanation|front|back|why)"
        out, in_leads = [], False
        for line in fm.split("\n"):
            if dutch and re.match(r"^leadsTo\s*:", line): in_leads = True; out.append(line.split(":", 1)[1]); continue
            if in_leads and re.match(r"^\s+-", line): out.append(line); continue
            in_leads = False
            if re.match(rf"^\s*(?:-\s*)?{keys}\s*:", line) or re.match(r"^title\s*:", line): out.append(line.split(":", 1)[1])
        return "\n".join(out)
    pe, pn = prose_numbers(eb + "\n" + fm_text(efm, False), True), prose_numbers(nb + "\n" + fm_text(nfm, True), False)
    if pe != pn: problems.append(f"prose numbers differ: only English {dict(pe - pn)}, only Dutch {dict(pn - pe)}")
    if "—" in nb or "—" in nfm: problems.append("em dash")
    print(f"{slug}: " + ("OK" if not problems else "; ".join(problems)))
    bad += bool(problems)
sys.exit(1 if bad else 0)
