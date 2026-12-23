"""Builds hindi.woff2 from Samyak-Devanagari.ttf (Debian package fonts-samyak-deva 1.2.2).

Changes against the original font: flat feet on the upright strokes, round dots above the
head line, only the Devanagari characters kept, letter size matched to the printed artwork.
Usage: python3 build-hindi.py Samyak-Devanagari.ttf hindi.woff2   (needs fonttools, brotli, skia-pathops)
"""
import sys

import pathops
from fontTools import subset
from fontTools.pens.basePen import BasePen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

SERIF, THICK = 34, 30      # foot: how far it sticks out, how high it is
DOT = 52                   # radius of the round dot
HEAD = 760                 # above this is over the head line
UNITS_PER_EM = 1280        # makes a letter 0.533 em high, as in the artwork


class Flatten(BasePen):
    """Glyph outline as polygons."""

    def __init__(self, glyphs):
        super().__init__(glyphs)
        self.polys = []

    def _moveTo(self, p):
        self.polys.append([p])

    def _lineTo(self, p):
        self.polys[-1].append(p)

    def _curveToOne(self, a, b, c):
        p = self.polys[-1][-1]
        for i in range(1, 9):
            t, u = i / 8, 1 - i / 8
            self.polys[-1].append(tuple(u**3 * p[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t**3 * c[k] for k in (0, 1)))


def spans(polys, y):
    """The filled stretches of the glyph at height y."""
    cross = []
    for c in polys:
        for a, b in zip(c, c[1:] + c[:1]):
            if (a[1] <= y) != (b[1] <= y):
                cross.append((a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1]), 1 if b[1] > a[1] else -1))
    out, wind = [], 0
    for x, d in sorted(cross):
        if wind == 0:
            start = x
        wind += d
        if wind == 0:
            out.append((start, x))
    return out


def stems(polys):
    """Upright strokes that run from the foot to the head line."""
    rows = [spans(polys, y) for y in range(70, 641, 15)]
    cur = rows[0]
    for r in rows[1:]:
        cur = [(max(a, c), min(b, d)) for a, b in cur for c, d in r if min(b, d) - max(a, c) >= 45]
    return [(a, b) for a, b in cur if 45 <= b - a <= 110]


def polygon(pts):
    path = pathops.Path()
    pen = path.getPen()
    pen.moveTo(pts[0])
    for p in pts[1:]:
        pen.lineTo(p)
    pen.closePath()
    return path


def circle(x, y, r):
    k = .5523 * r
    path = pathops.Path()
    pen = path.getPen()
    pen.moveTo((x + r, y))
    pen.curveTo((x + r, y + k), (x + k, y + r), (x, y + r))
    pen.curveTo((x - k, y + r), (x - r, y + k), (x - r, y))
    pen.curveTo((x - r, y - k), (x - k, y - r), (x, y - r))
    pen.curveTo((x + k, y - r), (x + r, y - k), (x + r, y))
    pen.closePath()
    return path


def reshape(glyphs, name):
    """The glyph with flat feet and round dots, or None when nothing changes."""
    path = pathops.Path()
    glyphs[name].draw(path.getPen(glyphSet=glyphs))
    path.simplify(fix_winding=True)
    flat = Flatten(glyphs)
    glyphs[name].draw(flat)

    rest, dots = pathops.Path(), []
    for c in path.contours:
        x0, y0, x1, y1 = c.bounds
        if y0 > HEAD and 50 < x1 - x0 < 145 and y1 - y0 < 145:
            dots.append(circle((x0 + x1) / 2, (y0 + y1) / 2 + 8, DOT))
        else:
            c.draw(rest.getPen())
    feet = stems(flat.polys)
    if not dots and not feet:
        return None

    path = rest
    for d in dots:
        path = pathops.op(path, d, pathops.PathOp.UNION)
    for a, b in feet:
        curl = polygon([(b, -60), (b + 100, -60), (b + 100, 128), (b, 128)])
        below = polygon([(a, 0), (a, -60), (b + 2, -60), (b + 2, 0)])
        foot = polygon([(a - SERIF, 0), (a - SERIF, THICK - 6), (a - 4, THICK + 14), (a, THICK + 44),
                        (b, THICK + 44), (b + 4, THICK + 14), (b + SERIF, THICK - 6), (b + SERIF, 0)])
        path = pathops.op(path, curl, pathops.PathOp.DIFFERENCE)
        path = pathops.op(path, below, pathops.PathOp.DIFFERENCE)
        path = pathops.op(path, foot, pathops.PathOp.UNION)
    pen = TTGlyphPen(None)
    path.draw(Cu2QuPen(pen, 1.0))
    return pen.glyph()


def main(src, out):
    font = TTFont(src)
    glyf, glyphs = font['glyf'], font.getGlyphSet()
    new = {n: reshape(glyphs, n) for n in font.getGlyphOrder() if glyf[n].numberOfContours > 0}
    for name, glyph in new.items():
        if glyph:
            glyph.recalcBounds(glyf)
            glyf[name] = glyph
            font['hmtx'][name] = (font['hmtx'][name][0], glyph.xMin)
    for r in font['name'].names:
        if r.nameID in (1, 4, 16):
            r.string = 'VMM Hindi (from Samyak Devanagari)'
        elif r.nameID == 6:
            r.string = 'VMMHindi'

    opt = subset.Options()
    opt.layout_features = ['*']
    opt.name_IDs = ['*']
    opt.notdef_outline = True
    opt.drop_tables += ['FFTM']
    opt.hinting = False
    sub = subset.Subsetter(opt)
    sub.populate(unicodes=[*range(0x900, 0x980), 0x200c, 0x200d, 0x25cc])
    sub.subset(font)
    font['head'].unitsPerEm = UNITS_PER_EM
    font.flavor = 'woff2'
    font.save(out)


if __name__ == '__main__':
    main(*sys.argv[1:3])
