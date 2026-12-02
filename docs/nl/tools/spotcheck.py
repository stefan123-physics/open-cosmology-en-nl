"""Spot checks for Dutch pages that reviewers often miss (2026-12-02).

Usage (from the repository root):  python -I -X utf8 docs/nl/tools/spotcheck.py <dutch .mdx file> ...

1. Bracket at first use: for every "term (english words)" in the body, the
   Dutch term must not occur earlier on the page without its bracket.
2. Pronoun gender: "zijn"/"hem" within a few words after a de-word that the
   site treats as feminine (integraal, afgeleide, functie, ...). Only a hint:
   "zijn" is also the verb "to be", so read each hit.
3. Maths left as plain text in title/label/caption attributes: a lone letter
   (not "a"), "=", or "A(0)" style outside $...$.

Not part of the build; prints hits, exits 0.
"""
import re
import sys

FEMININE = ["integraal", "afgeleide", "functie", "kromme", "reeks", "limiet",
            "grafiek", "vergelijking", "som", "primitieve", "lading", "kracht",
            "snelheid", "versnelling", "veldlijn", "matrix", "determinant"]
# A bracket like "de integraal (integral)": capture up to three Dutch words before it.
BRACKET = re.compile(r"((?:[\w'-]+ ){0,2}[\w'-]+) \(([a-z][a-z' -]*)\)")
STOP = {"de", "het", "een", "van", "en", "of", "in", "op", "met", "voor", "die", "dat"}
# Brackets that hold Dutch, not an English term ("(zie onderdeel b)", "(dagen)").
DUTCH = {"de", "het", "een", "zie", "onderdeel", "naast", "dagen", "uur", "jaar", "graden",
         "doorgetrokken", "gestreept", "vak", "wil", "bij", "liggen", "volgende", "of", "en",
         "in", "met", "voor", "niet", "is", "dus", "ook", "keer", "per", "seconde", "meter"}


def body(text):
    parts = text.split("\n---", 1)
    return parts[1] if text.startswith("---") and len(parts) > 1 else text


def strip_maths(s):
    s = re.sub(r"\$[^$]*\$", " ", s)
    return re.sub(r'\b(tex|expr|value|at|cite|id)="[^"]*"', " ", s)


def first_use(path, text):
    b = body(text)
    # Headings and short labels are not running text: a bracket belongs in the
    # first sentence that uses the term, so blank them (keeping line numbers).
    b = re.sub(r"(?m)^#.*$", "", b)
    b = re.sub(r'\b(title|label|caption|xLabel|yLabel)="[^"]*"', " ", b)
    clean = strip_maths(b)
    seen = set()
    for m in BRACKET.finditer(clean):
        words = [w for w in m.group(1).split() if w.lower() not in STOP]
        eng = m.group(2).split()
        if (not words or len(m.group(2)) < 3 or any(w in DUTCH for w in eng)
                or any(len(w) == 1 or w.isdigit() for w in words)):
            continue
        term = " ".join(words)
        key = term.lower()
        if key in seen:
            continue
        seen.add(key)
        earlier = clean[: m.start()].lower()
        pos = re.search(r"(?<![\w-])" + re.escape(key) + r"(?![\w-])", earlier)
        if pos:
            line = b[: b.lower().find(key)].count("\n") + 1 if key in b.lower() else "?"
            print(f"{path}: bracket '{term} ({m.group(2)})' is not at the first use; "
                  f"'{term}' already occurs earlier (body line ~{line})")


def pronouns(path, text):
    for i, line in enumerate(body(text).splitlines(), 1):
        clean = strip_maths(line).lower()
        for noun in FEMININE:
            for m in re.finditer(r"\bde " + noun + r"\b", clean):
                after = clean[m.end(): m.end() + 60]
                hit = re.search(r"\b(zijn|hem)\b", after)
                if hit and not re.search(r"\b(zijn|is)\b.*\b(zijn)\b", after[: hit.end()]) :
                    print(f"{path}:{i}: after 'de {noun}': …{after[:hit.end()+15].strip()}…  (check: haar/die?)")


def plain_maths(path, text):
    for i, line in enumerate(text.splitlines(), 1):
        for m in re.finditer(r'\b(title|label|caption)="([^"]*)"', line):
            v = re.sub(r"\$[^$]*\$", "", m.group(2))
            v = re.sub(r"\((?:[a-h]|i{1,3})\)", "", v)  # part letters "(b)"
            if m.group(1) == "label" and len(v.strip()) <= 2:
                continue
            hits = re.findall(r"(?<![\w'’-])(?!a\b|e\b|A\b|I\b)[A-Za-z](?![\w'’-])|=|\b[A-Za-z]\(\w\)", v)
            if hits:
                print(f"{path}:{i}: {m.group(1)} has maths as plain text {hits}: {m.group(2)[:90]}")


for p in sys.argv[1:]:
    t = open(p, encoding="utf8").read()
    first_use(p, t)
    pronouns(p, t)
    plain_maths(p, t)
