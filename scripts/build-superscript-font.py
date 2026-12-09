"""Build app/fonts/OCSuperscripts.woff2: superscript and subscript characters (U+2070-209F) for body text.

Why: the Source Serif 4 files that next/font/google serves stop at U+206F, so typed superscripts and subscripts
(m·s⁻¹, 10⁻¹⁸, H₀, x⁴) were drawn in a fallback font beside Source Serif's own ¹ ² ³. Source Serif 4 has the
superior and inferior digits and brackets but no ⁺ ⁻ ⁼ ₊ ₋ ₌, so this script derives those six from the font's
own + − =: narrowed to the width of a superior figure and centred on the superior figures' mathematical axis,
while the strokes keep their full thickness (superior figures are drawn heavier than scaled-down digits; the
crossbar of ⁴ is as thick as the minus). It works on the variable font, so every weight from 200 to 900 matches.

Input: the variable Source Serif 4 woff2 that Google Fonts returns for
  https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@200..900&text=<+ = − ¹ ² ³ and U+2070-209F>
(fetched with a browser User-Agent so the answer is woff2). Source Serif 4 is © Adobe, SIL Open Font License 1.1
with Reserved Font Name "Source", so the modified font gets its own name ("OC Superscripts").

Needs fonttools and brotli (pip install fonttools brotli). Not part of the build.
Usage: python scripts/build-superscript-font.py <source.woff2> app/fonts/OCSuperscripts.woff2
"""
import sys

from fontTools.ttLib import TTFont, newTable
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent, GlyphCoordinates
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools import subset

FAMILY = "OC Superscripts"
SX = 0.62          # horizontal scale: superior figures are about 0.62 of lining figure size
SB = 40            # side bearing of the new glyphs (superior figures use 26 to 66, most about 40)
SUB_SHIFT = -632   # the font draws its inferior figures as the superior ones moved down by 632 units
EQ_GAP = 0.62      # the two bars of ⁼ sit this fraction of the full = gap apart


def main(src: str, out: str) -> None:
    f = TTFont(src)
    glyf, gvar, hmtx = f["glyf"], f["gvar"], f["hmtx"]
    for name in ("plus", "minus", "equal", "uni00B9", "uni2070", "uni2074"):
        assert name in glyf, f"source font lacks {name}"

    # Vertical centre of the superior figures (their mathematical axis), from ⁰ and ¹ in the default master.
    def ybounds(name):
        g = glyf[name]
        g.recalcBounds(glyf)
        return g.yMin, g.yMax
    lo, hi = ybounds("uni2070")
    sup_axis = (lo + hi) / 2
    minus_coords = glyf["minus"].getCoordinates(glyf)[0]
    full_axis = (min(y for _, y in minus_coords) + max(y for _, y in minus_coords)) / 2
    dy = round(sup_axis - full_axis)

    adv_full, lsb_full = hmtx["minus"]
    assert hmtx["plus"] == hmtx["minus"], "plus and minus no longer share their metrics"
    rsb_full = adv_full - max(x for x, _ in minus_coords)
    adv_new = round(SX * (adv_full - lsb_full - rsb_full) + 2 * SB)

    def mapx(x):
        return round(SX * (x - lsb_full) + SB)

    # Which axis each point of + − keeps at full size: the horizontal bar keeps its thickness (y), the vertical
    # bar of + keeps its width (x); the other direction is scaled.
    plus_coords, plus_ends, _ = glyf["plus"].getCoordinates(glyf)
    plus_cx = (min(x for x, _ in plus_coords[: plus_ends[0] + 1]) + max(x for x, _ in plus_coords[: plus_ends[0] + 1])) / 2
    new_cx = mapx(plus_cx)
    plus_cy = (min(y for _, y in plus_coords) + max(y for _, y in plus_coords)) / 2

    def derive(src_name, vertical_contours):
        coords, ends, flags = glyf[src_name].getCoordinates(glyf)
        contour_of, c = [], 0
        for i in range(len(coords)):
            contour_of.append(c)
            if i == ends[c]:
                c += 1
        kinds = ["v" if contour_of[i] in vertical_contours else "h" for i in range(len(coords))]
        new = []
        for (x, y), k in zip(coords, kinds):
            if k == "h":   # horizontal bar: width scaled, thickness kept
                new.append((mapx(x), round(y + dy)))
            else:          # vertical bar: width kept, height scaled about the axis
                new.append((round(new_cx + (x - plus_cx)), round(sup_axis + SX * (y - plus_cy))))
        g = Glyph()
        g.numberOfContours = len(ends)
        g.coordinates = GlyphCoordinates(new)
        g.endPtsOfContours = list(ends)
        g.flags = bytearray(flags)
        g.program = glyf[src_name].program if hasattr(glyf[src_name], "program") else None
        if g.program is None:
            from fontTools.ttLib.tables import ttProgram
            g.program = ttProgram.Program()
            g.program.fromBytecode(b"")
        g.recalcBounds(glyf)
        variations = []
        for tv in gvar.variations.get(src_name, []):
            deltas = []
            for i, d in enumerate(tv.coordinates):
                if i < len(coords):
                    if d is None:
                        deltas.append(None)
                        continue
                    ddx, ddy = d
                    if kinds[i] == "h":
                        deltas.append((round(SX * ddx), ddy))
                    else:
                        deltas.append((ddx, round(SX * ddy)))
                else:   # phantom points: origin, advance, top, bottom
                    deltas.append(None if d is None else (round(SX * d[0]), d[1]))
            variations.append(TupleVariation(dict(tv.axes), deltas))
        return g, variations

    new_glyphs = {}
    new_glyphs["uni207B"] = derive("minus", vertical_contours=set())
    new_glyphs["uni207A"] = derive("plus", vertical_contours={0})

    # ⁼: two ⁻ bars, as the font builds = from two minus bars.
    eq = glyf["equal"]
    assert eq.isComposite() and all(c.glyphName == "minus" for c in eq.components)
    eq_gvar = gvar.variations.get("equal", [])
    g = Glyph()
    g.numberOfContours = -1
    g.components = []
    for comp in eq.components:
        gc = GlyphComponent()
        gc.glyphName, gc.x, gc.y, gc.flags = "uni207B", 0, round(EQ_GAP * comp.y), comp.flags
        g.components.append(gc)
    variations = []
    for tv in eq_gvar:
        deltas = [None if d is None else (round(SX * d[0]), round(EQ_GAP * d[1])) for d in tv.coordinates]
        variations.append(TupleVariation(dict(tv.axes), deltas))
    new_glyphs["uni207C"] = (g, variations)

    # ₊ ₋ ₌: the superscripts moved down, as the font does for its own inferior figures.
    for sup, sub in (("uni207A", "uni208A"), ("uni207B", "uni208B"), ("uni207C", "uni208C")):
        g = Glyph()
        g.numberOfContours = -1
        gc = GlyphComponent()
        gc.glyphName, gc.x, gc.y, gc.flags = sup, 0, SUB_SHIFT, 0x4  # ROUND_XY_TO_GRID
        g.components = [gc]
        # Same advance variation as the superscript: its phantom-point deltas, the component itself stays put.
        variations = [TupleVariation(dict(tv.axes), [(0, 0)] + list(tv.coordinates[-4:])) for tv in new_glyphs[sup][1]]
        new_glyphs[sub] = (g, variations)

    # Advance widths: the new glyphs get SX times the advance variation of + − = (HVAR), in a new row.
    hvar = f["HVAR"].table
    vardata = hvar.VarStore.VarData
    old_idx = hvar.AdvWidthMap.mapping["minus"]
    outer, inner = old_idx >> 16, old_idx & 0xFFFF
    row = [round(SX * d) for d in vardata[outer].Item[inner]]
    vardata[outer].Item.append(row)
    vardata[outer].ItemCount = len(vardata[outer].Item)
    new_idx = (outer << 16) | (len(vardata[outer].Item) - 1)

    order = f.getGlyphOrder()
    for name, (g, variations) in new_glyphs.items():
        order.append(name)
        glyf.glyphs[name] = g
        glyf.glyphOrder = order
        gvar.variations[name] = variations
    f.setGlyphOrder(order)
    glyf.setGlyphOrder(order)
    for name, (g, _) in new_glyphs.items():
        g.recalcBounds(glyf)
        hmtx[name] = (adv_new, g.xMin if hasattr(g, "xMin") else SB)
        hvar.AdvWidthMap.mapping[name] = new_idx

    cps = {0x207A: "uni207A", 0x207B: "uni207B", 0x207C: "uni207C", 0x208A: "uni208A", 0x208B: "uni208B", 0x208C: "uni208C"}
    for table in f["cmap"].tables:
        if table.isUnicode():
            table.cmap.update(cps)

    # Keep only U+2070-209F (the font is used for that range alone).
    unicodes = [cp for cp in f.getBestCmap() if 0x2070 <= cp <= 0x209F]
    opts = subset.Options()
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    opts.glyph_names = False
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=unicodes)
    sub.subset(f)

    # Own name: Source is a Reserved Font Name under the OFL, so a modified version may not carry it.
    name = f["name"]
    ps = FAMILY.replace(" ", "")
    for rec in list(name.names):
        if rec.nameID in (1, 16):
            rec.string = FAMILY
        elif rec.nameID == 3:
            rec.string = f"{ps}-Regular; derived from Source Serif 4"
        elif rec.nameID == 4:
            rec.string = f"{FAMILY} Regular"
        elif rec.nameID == 6:
            rec.string = f"{ps}-Regular"
        elif rec.nameID == 25:
            rec.string = ps
    name.setName("Derived from Source Serif 4 (Adobe) for Open Cosmology: the U+2070-209F block only, with "
                 "superscript and subscript plus, minus and equals signs added from the font's own + − =.", 10, 3, 1, 0x409)
    name.setName("This Font Software is licensed under the SIL Open Font License, Version 1.1.", 13, 3, 1, 0x409)
    name.setName("https://openfontlicense.org", 14, 3, 1, 0x409)
    for rec in list(name.names):
        if rec.nameID >= 256 and "Source" in rec.toUnicode():
            rec.string = rec.toUnicode().replace("Source Serif 4", FAMILY)
    f["post"].formatType = 3.0

    f.flavor = "woff2"
    f.save(out)
    check = TTFont(out)
    cmap = check.getBestCmap()
    print(f"{out}: {len(cmap)} characters:", "".join(chr(c) for c in sorted(cmap)))
    print(f"glyph advance {adv_new}, axis {sup_axis:.0f}, shift {dy}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
