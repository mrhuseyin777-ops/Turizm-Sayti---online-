# BookingBazzar loqosu: Inter ExtraBold hərfləri vektora çevrilir (SIL Open Font License),
# birinci "o" yer kürəsi, "i"-nin nöqtəsi günəş, üstdə uçuş izi və təyyarə, altda oxsuz gülüş.
# İşə salmaq: pip install fonttools && python generate.py <çıxış_qovluğu>
import math, os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
FONT = '/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
f = TTFont(FONT)
gs = f.getGlyphSet()
cmap = f.getBestCmap()
hmtx = f['hmtx']
XH = f['OS/2'].sxHeight
DEEP, ORANGE, SUN, WARM, INK = '#e8590c', '#ff7a00', '#ffc23c', '#ff9f1c', '#2a1a10'
S = 34 / XH            # x-hündürlük = 34 px
TRACK = -0.6           # hərflər arası (px)
BASE = 86              # baza xətti (y)

def glyph(ch):
    return cmap[ord(ch)]

def glyph_path(name, x, base):
    pen = SVGPathPen(gs)
    tp = TransformPen(pen, (S, 0, 0, -S, x, base))
    gs[name].draw(tp)
    return pen.getCommands()

def bounds(name):
    bp = BoundsPen(gs); gs[name].draw(bp); return bp.bounds  # xmin, ymin, xmax, ymax (font vahidi)

def layout(word, x0=0):
    """Hər hərf üçün (simvol, glif adı, x) — sadə advance + izləmə."""
    out, x = [], x0
    for ch in word:
        name = glyph('ı') if ch == 'ı' else glyph(ch)
        out.append((ch, name, x))
        x += hmtx[name][0] * S + TRACK
    return out, x

def globe(cx, cy, r, col, sw):
    return (f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="none" stroke="{col}" stroke-width="{sw:.1f}"/>'
            f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{r*0.42:.1f}" ry="{r-0.5:.1f}" fill="none" stroke="{col}" stroke-width="{sw*0.5:.1f}"/>'
            f'<path d="M{cx-r+1:.1f} {cy:.1f} H{cx+r-1:.1f}" stroke="{col}" stroke-width="{sw*0.5:.1f}"/>')

def sun(cx, cy, r=6.4, ray=WARM):
    s = f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r}" fill="url(#gsun)"/>'
    for k in range(8):
        a = k * math.pi / 4
        s += (f'<line x1="{cx+math.cos(a)*(r+3):.1f}" y1="{cy+math.sin(a)*(r+3):.1f}" '
              f'x2="{cx+math.cos(a)*(r+7):.1f}" y2="{cy+math.sin(a)*(r+7):.1f}" stroke="{ray}" stroke-width="2.8" stroke-linecap="round"/>')
    return s

PLANE = 'M11 0 C11 -1.6 9 -2.2 7 -2.2 L2 -2.2 L-5 -10 L-8.5 -10 L-4.5 -2.2 L-10 -2.2 L-13 -6 L-15.5 -6 L-13.5 0 L-15.5 6 L-13 6 L-10 2.2 L-4.5 2.2 L-8.5 10 L-5 10 L2 2.2 L7 2.2 C9 2.2 11 1.6 11 0 Z'
def flight(x0, y0, cx, cy, x1, y1):
    ang = math.degrees(math.atan2(y1 - cy, x1 - cx))
    bx, by = x1 - math.cos(math.radians(ang)) * 12, y1 - math.sin(math.radians(ang)) * 12
    return (f'<path d="M{x0:.1f} {y0:.1f} Q{cx:.1f} {cy:.1f} {bx:.1f} {by:.1f}" fill="none" stroke="{WARM}" stroke-width="2.6" stroke-dasharray="1 6" stroke-linecap="round"/>'
            f'<path d="{PLANE}" fill="{ORANGE}" transform="translate({x1:.1f} {y1:.1f}) rotate({ang:.1f}) scale(.8)"/>')

def smile(x0, x1, y):
    return f'<path d="M{x0:.1f} {y:.1f} Q{(x0+x1)/2:.1f} {y+16:.1f} {x1:.1f} {y-2:.1f}" fill="none" stroke="url(#gtext)" stroke-width="4.6" stroke-linecap="round"/>'

def build(variant, dark=False):
    ink = '#fff7ed' if dark else INK
    word = 'Bookıng' + 'Bazzar'
    items, width = layout(word, x0=8)
    split = len('Bookıng')
    o_name = glyph('o')
    ob = bounds(o_name)
    parts, xs = [], {}
    body_fill_first = 'url(#gtext)' if variant == 'gradient' else ink
    for idx, (ch, name, x) in enumerate(items):
        fill = body_fill_first if idx < split else 'url(#gtext)'
        if idx == 1:  # birinci "o" → yer kürəsi
            cx = x + (ob[0] + ob[2]) / 2 * S
            cy = BASE - (ob[1] + ob[3]) / 2 * S
            r = (ob[3] - ob[1]) / 2 * S - 3.6
            col = ORANGE if variant != 'gradient' else DEEP
            parts.append(globe(cx, cy, r, col, 7.2))
            xs['globe'] = (cx, cy, r)
            continue
        parts.append(f'<path d="{glyph_path(name, x, BASE)}" fill="{fill}"/>')
        if ch == 'ı':
            ib = bounds(name)
            xs['i'] = x + (ib[0] + ib[2]) / 2 * S
        xs.setdefault('starts', []).append(x)
        if idx == split: xs['bz0'] = x
    xs['end'] = width
    top_x = BASE - XH * S
    parts.append(sun(xs['i'], top_x - 12))
    if variant in ('classic', 'gradient'):
        gx, gy, gr = xs['globe']
        # uçuş izi: kürədən başlayır, günəşin üstündən keçir, sonda təyyarə
        parts.append(flight(gx - gr + 2, gy - gr - 6, (gx + width) / 2, -6, width - 4, top_x - 22))
        parts.append(smile(xs['bz0'] - 2, width - 6, BASE + 10))
    return parts, width

DEFS = (f'<defs><linearGradient id="gtext" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="0">'
        f'<stop offset="0" stop-color="{DEEP}"/><stop offset=".55" stop-color="{ORANGE}"/><stop offset="1" stop-color="{SUN}"/></linearGradient>'
        f'<radialGradient id="gsun" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffe08a"/><stop offset=".6" stop-color="{SUN}"/><stop offset="1" stop-color="{ORANGE}"/></radialGradient></defs>')

def svg(parts, width, h, prefix=''):
    w = math.ceil(width + 10)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="BookingBazzar">'
            f'{DEFS}{prefix}{"".join(parts)}</svg>\n')

ICON = (f'<g><rect x="2" y="{{y}}" width="64" height="64" rx="15" fill="url(#gicon)"/>'
        '</g>')

os.makedirs(OUT, exist_ok=True)
for v in ('classic', 'gradient'):
    for dark in (False, True):
        p, w = build(v, dark)
        open(f'{OUT}/bookingbazzar-{v}{"-dark" if dark else ""}.svg', 'w').write(svg(p, w, 112))

# Variant 3: ikon + yazı (uçuş izi və gülüş yoxdur — sayt başlığı üçün ən yığcam)
icon_defs = (f'<linearGradient id="gicon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{DEEP}"/><stop offset="1" stop-color="{SUN}"/></linearGradient>')
for dark in (False, True):
    p, w = build('compact', dark)
    shift = 76
    iy = BASE - 34 - 15
    icon = (f'<defs>{icon_defs}</defs><rect x="4" y="{iy-14}" width="64" height="64" rx="15" fill="url(#gicon)"/>'
            + globe(36, iy + 18, 17, '#fff', 5) +
            f'<path d="{PLANE}" fill="#fff" transform="translate(54 {iy+1}) rotate(-28) scale(.82)"/>')
    body = f'<g transform="translate({shift} 0)">{"".join(p)}</g>'
    open(f'{OUT}/bookingbazzar-compact{"-dark" if dark else ""}.svg', 'w').write(svg([icon, body], w + shift, 100))
print('ok')
