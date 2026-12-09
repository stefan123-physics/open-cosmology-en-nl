"""Build the superscript fonts for the two sans reading fonts: app/fonts/OCSuperscriptsLegible-{400,700}.woff2
(from Atkinson Hyperlegible, reading option "hyperlegible") and app/fonts/OCSuperscriptsDyslexia-{400,700}.woff2
(from Lexend, reading option "dyslexia"). Companion of scripts/build-superscript-font.py, which does the same for
Source Serif 4.

Why: typed superscripts and subscripts (m·s⁻¹, 10⁻¹⁸, H₀, Ωₘ) were drawn in a fallback font in these reading fonts,
so the superscript minus looked like a low dash. Atkinson Hyperlegible has only ¹ ² ³ ⁴; Lexend has ⁰-⁹ and ₀-₉ but
no ⁺ ⁻ ⁼, brackets or letters, and the "latin" files that next/font/google serves leave out U+2070-209F altogether.

How: each font keeps its own superscripts and subscripts where it has them. Every other character of U+2070-209F is
drawn from the font's own full-size glyph (4 for ⁴, − for ⁻, n for ⁿ and ₙ, …): its strokes are thickened
(each point moved outward along the outline's normal, as FreeType's FT_Outline_EmboldenXY does), then it is scaled
and raised, or lowered for a subscript. Thickening, scale, height and side bearings are measured on the font's own
superior figures (¹ ² ³ ⁴ against 1 2 3 4), so the new glyphs match them in size, weight and position; subscripts
sit where the font's own ₁ sits (Lexend) or as low as Lexend's and Source Serif's (Atkinson, which has none).
Static fonts at 400 and 700 (Lexend's variable font is instanced at those weights), unhinted.

Input: the four source files are Google Fonts subsets, fetched once with curl (no User-Agent gives TTF; with a
browser User-Agent Lexend comes as a variable woff2, which needs brotli). TEXT is the URL-encoded string of
"0123456789+=−()aehiklmnopstx¹²³" plus every character U+2070-209F:
  https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400&text=TEXT  -> Atk400.ttf
  https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@700&text=TEXT  -> Atk700.ttf
  https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&text=TEXT (browser UA) -> LexendVar.woff2
Both are SIL Open Font License 1.1 (Atkinson Hyperlegible © 2020 Braille Institute of America, no Reserved Font
Name; Lexend © 2019 The Lexend Project Authors, Reserved Font Name "RevReading Lexend"); the modified fonts carry
their own names.

Needs fonttools and brotli (pip install fonttools brotli). Not part of the build.
Usage: python scripts/build-sans-superscripts.py <folder with the source files> app/fonts
"""
import math
import os
import sys

from fontTools import subset
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.statisticsPen import StatisticsPen
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables import ttProgram
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphCoordinates
from fontTools.varLib import instancer

SUP = {0x2070: "0", 0x2071: "i", 0x2074: "4", 0x2075: "5", 0x2076: "6", 0x2077: "7", 0x2078: "8", 0x2079: "9",
       0x207A: "+", 0x207B: "−", 0x207C: "=", 0x207D: "(", 0x207E: ")", 0x207F: "n"}
SUB = {0x2080 + d: str(d) for d in range(10)}
SUB.update({0x208A: "+", 0x208B: "−", 0x208C: "=", 0x208D: "(", 0x208E: ")", 0x2090: "a", 0x2091: "e", 0x2092: "o",
            0x2093: "x", 0x2095: "h", 0x2096: "k", 0x2097: "l", 0x2098: "m", 0x2099: "n", 0x209A: "p", 0x209B: "s",
            0x209C: "t"})
SUB_BOTTOM = -202   # bottom of a subscript digit when the font has none of its own (Lexend -202, Source Serif -205)

FONTS = [
    # (family, file name, source, weight, licence holder)
    ("OC Superscripts Legible", "OCSuperscriptsLegible-400.woff2", "Atk400.ttf", 400, "Atkinson Hyperlegible"),
    ("OC Superscripts Legible", "OCSuperscriptsLegible-700.woff2", "Atk700.ttf", 700, "Atkinson Hyperlegible"),
    ("OC Superscripts Dyslexia", "OCSuperscriptsDyslexia-400.woff2", "LexendVar.woff2", 400, "Lexend"),
    ("OC Superscripts Dyslexia", "OCSuperscriptsDyslexia-700.woff2", "LexendVar.woff2", 700, "Lexend"),
]


def contours(font, ch):
    """The outline of a character as a list of contours, each a list of (x, y, on_curve)."""
    glyf = font["glyf"]
    g = glyf[font.getBestCmap()[ord(ch)]]
    coords, ends, flags = g.getCoordinates(glyf)
    out, start = [], 0
    for end in ends:
        out.append([(coords[i][0], coords[i][1], bool(flags[i] & 1)) for i in range(start, end + 1)])
        start = end + 1
    return out


def advance(font, ch):
    return font["hmtx"][font.getBestCmap()[ord(ch)]][0]


def embolden(cs, e):
    """Move every point by e outward along the outline (TrueType contours: ink on the right of the direction)."""
    if e == 0:
        return cs
    out = []
    for c in cs:
        n = len(c)
        new = []
        for i, (x, y, on) in enumerate(c):
            # nearest distinct neighbours, so coincident points do not give a zero-length edge
            j = (i - 1) % n
            while (c[j][0], c[j][1]) == (x, y) and j != i:
                j = (j - 1) % n
            k = (i + 1) % n
            while (c[k][0], c[k][1]) == (x, y) and k != i:
                k = (k + 1) % n
            ix, iy = x - c[j][0], y - c[j][1]
            ox, oy = c[k][0] - x, c[k][1] - y
            li, lo = math.hypot(ix, iy) or 1, math.hypot(ox, oy) or 1
            ix, iy, ox, oy = ix / li, iy / li, ox / lo, oy / lo
            d = 1 + ix * ox + iy * oy
            if d < 0.0625:          # a hairpin turn: move along the edge normal only
                d = 1
            sx, sy = -(iy + oy), ix + ox  # sum of the left normals = outward
            new.append((x + e * sx / d, y + e * sy / d, on))
        out.append(new)
    return out


def bounds(cs):
    xs = [p[0] for c in cs for p in c]
    ys = [p[1] for c in cs for p in c]
    return min(xs), min(ys), max(xs), max(ys)


def make_glyph(cs):
    g = Glyph()
    flat = [p for c in cs for p in c]
    g.numberOfContours = len(cs)
    g.coordinates = GlyphCoordinates([(round(x), round(y)) for x, y, _ in flat])
    ends, n = [], 0
    for c in cs:
        n += len(c)
        ends.append(n - 1)
    g.endPtsOfContours = ends
    g.flags = bytearray(1 if on else 0 for _, _, on in flat)
    g.program = ttProgram.Program()
    g.program.fromBytecode(b"")
    return g


def area(cs):
    pen = StatisticsPen()
    make_glyph(cs).draw(pen, None)
    return abs(pen.area)


def glyph_area(font, cp):
    gs = font.getGlyphSet()
    pen = StatisticsPen(glyphset=gs)
    gs[font.getBestCmap()[cp]].draw(pen)
    return abs(pen.area)


def glyph_bounds(font, cp):
    gs = font.getGlyphSet()
    pen = BoundsPen(gs)
    gs[font.getBestCmap()[cp]].draw(pen)
    return pen.bounds


def calibrate(font):
    """Thickening e, scale s, raise dy and side-bearing offset dx that turn 1 2 3 4 into the font's ¹ ² ³ ⁴."""
    pairs = [(ch, cp) for ch, cp in (("1", 0xB9), ("2", 0xB2), ("3", 0xB3), ("4", 0x2074)) if cp in font.getBestCmap()]
    es, ss, dys, dxs = [], [], [], []
    for ch, cp in pairs:
        base = contours(font, ch)
        ox0, oy0, ox1, oy1 = glyph_bounds(font, cp)
        target = glyph_area(font, cp)
        lo, hi = 0.0, 120.0
        for _ in range(40):  # bisection: the scaled, thickened digit has the area of the font's own superscript
            e = (lo + hi) / 2
            b = embolden(base, e)
            x0, y0, x1, y1 = bounds(b)
            s = (oy1 - oy0) / (y1 - y0)
            if area(b) * s * s < target:
                lo = e
            else:
                hi = e
        b = embolden(base, e)
        x0, y0, x1, y1 = bounds(b)
        s = (oy1 - oy0) / (y1 - y0)
        es.append(e)
        ss.append(s)
        dys.append(oy0 - s * y0)
        dxs.append(ox0 - s * x0)
    mean = lambda v: sum(v) / len(v)
    return mean(es), mean(ss), mean(dys), mean(dxs), pairs


def build(family, out, src, weight, holder):
    font = TTFont(src)
    if "fvar" in font:
        font = instancer.instantiateVariableFont(font, {"wght": weight})
    cmap = font.getBestCmap()
    e, s, dy, dx, pairs = calibrate(font)

    # Subscripts: the font's own ₁ below its ¹, else bottom of a subscript digit at SUB_BOTTOM.
    if 0x2081 in cmap and 0xB9 in cmap:
        sub_shift = glyph_bounds(font, 0x2081)[1] - glyph_bounds(font, 0xB9)[1]
    else:
        sup_bottom = glyph_bounds(font, 0x2074 if 0x2074 in cmap else 0xB9)[1]
        sub_shift = SUB_BOTTOM - sup_bottom

    glyf, hmtx = font["glyf"], font["hmtx"]
    order = font.getGlyphOrder()
    new_cmap, made = {}, []
    for table, shift in ((SUP, 0), (SUB, sub_shift)):
        for cp, ch in table.items():
            if cp in cmap:  # the font's own glyph
                new_cmap[cp] = cmap[cp]
                continue
            b = embolden(contours(font, ch), e)
            cs = [[(s * x + dx, s * y + dy + shift, on) for x, y, on in c] for c in b]
            name = f"uni{cp:04X}"
            g = make_glyph(cs)
            g.recalcBounds(glyf)
            order.append(name)
            glyf.glyphs[name] = g
            # advance: the base advance thickened and scaled, with the same side bearings as the own superscripts
            hmtx[name] = (round(s * (advance(font, ch) + 2 * e) + 2 * dx), g.xMin)
            new_cmap[cp] = name
            made.append(chr(cp))
    font.setGlyphOrder(order)
    glyf.setGlyphOrder(order)
    for t in font["cmap"].tables:
        if t.isUnicode():
            t.cmap.update(new_cmap)

    opts = subset.Options()
    opts.layout_features = []
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    opts.glyph_names = False
    opts.hinting = False
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=sorted(new_cmap))
    sub.subset(font)
    for tag in ("STAT", "GDEF", "GPOS", "GSUB"):
        if tag in font:
            del font[tag]

    name = font["name"]
    style = "Bold" if weight == 700 else "Regular"
    ps = family.replace(" ", "") + "-" + style
    copyright_ = name.getDebugName(0)
    name.names = []
    for nid, text in ((0, copyright_), (1, family), (2, style), (3, f"{ps}; derived from {holder}"),
                      (4, f"{family} {style}"), (5, "Version 1.000"), (6, ps),
                      (10, f"Derived from {holder} for Open Cosmology: the U+2070-209F block only; characters the "
                           f"font lacks are drawn from its own full-size glyphs."),
                      (13, "This Font Software is licensed under the SIL Open Font License, Version 1.1."),
                      (14, "https://openfontlicense.org")):
        name.setName(text, nid, 3, 1, 0x409)
    font["OS/2"].usWeightClass = weight
    font["post"].formatType = 3.0

    font.flavor = "woff2"
    font.save(out)
    check = TTFont(out)
    print(f"{out}: {len(check.getBestCmap())} characters, {len(made)} drawn ({''.join(made)}); "
          f"thicken {e:.1f}, scale {s:.3f}, raise {dy:.0f}, sub shift {sub_shift:.0f}, "
          f"calibrated on {''.join(ch for ch, _ in pairs)}")


def main(src_dir, out_dir):
    for family, out, src, weight, holder in FONTS:
        build(family, os.path.join(out_dir, out), os.path.join(src_dir, src), weight, holder)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
