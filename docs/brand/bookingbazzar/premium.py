# BookingBazzar — premium loqo konseptləri (v2). Hərflər şriftlərdən vektora çevrilir (Caladea, Inter Display — SIL OFL).
# Hər konsept: uzun (horizontal), iki sətirli (stacked) və kvadrat ikon (favicon / tətbiq / sosial şəbəkə).
# İşə salmaq: pip install fonttools && python premium.py <çıxış_qovluğu>
import math, os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
FONTS = {
    'serif': '/usr/share/fonts/truetype/crosextra/Caladea-Bold.ttf',
    'disp_semi': '/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf',
    'disp_bold': '/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf',
    'disp_black': '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf',
    'disp_med': '/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf',
}
_cache = {}
def font(key):
    if key not in _cache:
        f = TTFont(FONTS[key])
        _cache[key] = (f, f.getGlyphSet(), f.getBestCmap(), f['hmtx'], f['head'].unitsPerEm)
    return _cache[key]

def text(key, s, size, x, base, track=0.0, fill='#000', kern=True):
    """Mətni vektora çevir: size = em ölçüsü (px). Qaytarır: (svg path elementləri, eni)."""
    f, gs, cmap, hmtx, upm = font(key)
    k = size / upm
    pen = SVGPathPen(gs)
    cx = x
    for ch in s:
        g = cmap.get(ord(ch))
        if not g:
            cx += size * 0.3; continue
        gs[g].draw(TransformPen(pen, (k, 0, 0, -k, cx, base)))
        cx += hmtx[g][0] * k + track
    w = cx - x - track
    return f'<path d="{pen.getCommands()}" fill="{fill}"/>', w

def width(key, s, size, track=0.0):
    return text(key, s, size, 0, 0, track)[1]

def cap_h(key, size):
    f, gs, cmap, hmtx, upm = font(key)
    bp = BoundsPen(gs); gs[cmap[ord('H')]].draw(bp)
    return bp.bounds[3] * size / upm

PLANE = 'M11 0 C11 -1.6 9 -2.2 7 -2.2 L2 -2.2 L-5 -10 L-8.5 -10 L-4.5 -2.2 L-10 -2.2 L-13 -6 L-15.5 -6 L-13.5 0 L-15.5 6 L-13 6 L-10 2.2 L-4.5 2.2 L-8.5 10 L-5 10 L2 2.2 L7 2.2 C9 2.2 11 1.6 11 0 Z'

def svg(w, h, defs, body, label='BookingBazzar'):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}" role="img" aria-label="{label}">'
            f'<defs>{defs}</defs>{body}</svg>\n')

# =============================================================== 1 · ROYAL — gecə göyü + qızıl, serif monoqram
NAVY, NAVY2, GOLD1, GOLD2, GOLD3 = '#0b1d39', '#163a6b', '#b8862f', '#e9c46a', '#f8e3a1'
def royal_defs(p):
    return (f'<linearGradient id="{p}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{GOLD3}"/><stop offset=".45" stop-color="{GOLD2}"/><stop offset="1" stop-color="{GOLD1}"/></linearGradient>'
            f'<radialGradient id="{p}n" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="{NAVY2}"/><stop offset="1" stop-color="{NAVY}"/></radialGradient>')
def royal_icon(p, x, y, s):
    """Dairəvi emblem: qızıl halqa, serif "BB" monoqramı, halqa üzərində kiçik təyyarə."""
    c = s / 2
    bb, w = text('serif', 'BB', s * 0.5, 0, 0, track=-s * 0.045, fill=f'url(#{p}g)')
    ch = cap_h('serif', s * 0.5)
    return (f'<g transform="translate({x} {y})">'
            f'<circle cx="{c}" cy="{c}" r="{c}" fill="url(#{p}n)"/>'
            f'<circle cx="{c}" cy="{c}" r="{c*0.86}" fill="none" stroke="url(#{p}g)" stroke-width="{s*0.028:.2f}"/>'
            f'<g transform="translate({c - w/2:.1f} {c + ch/2:.1f})">{bb}</g>'
            f'<path d="{PLANE}" fill="url(#{p}g)" transform="translate({c + c*0.61:.1f} {c - c*0.61:.1f}) rotate(-45) scale({s/140:.3f})"/>'
            f'</g>')
def royal(dark=False):
    p = 'r'; ink = '#ffffff' if dark else NAVY
    s = 72
    icon = royal_icon(p, 0, 4, s)
    b1, w1 = text('serif', 'Booking', 44, s + 18, 56, track=0.2, fill=ink)
    b2, w2 = text('serif', 'Bazzar', 44, s + 18 + w1 + 6, 56, track=0.2, fill=f'url(#{p}g)')
    tag, wt = text('disp_med', 'TOURS · HOTELS · FLIGHTS', 10.5, s + 20, 74, track=2.6, fill=GOLD1 if not dark else GOLD2)
    W = s + 18 + w1 + 6 + w2 + 6
    horiz = svg(W, 80, royal_defs(p), icon + b1 + b2 + tag)
    # iki sətir: BOOKING (geniş aralıqlı, kiçik) / Bazzar (böyük serif)
    t1, wa = text('disp_semi', 'BOOKING', 15, 0, 0, track=6.5)
    t2, wb = text('serif', 'Bazzar', 46, 0, 0)
    sw = max(wa, wb)
    l1, _ = text('disp_semi', 'BOOKING', 15, s + 18 + (sw - wa) / 2, 26, track=6.5, fill=ink)
    l2, _ = text('serif', 'Bazzar', 46, s + 18 + (sw - wb) / 2, 68, fill=f'url(#{p}g)')
    rule = f'<rect x="{s+18}" y="34" width="{sw:.1f}" height="1.4" fill="url(#{p}g)" opacity=".8"/>'
    stacked = svg(s + 18 + sw + 4, 80, royal_defs(p), icon + l1 + rule + l2)
    ico = svg(64, 64, royal_defs(p), royal_icon(p, 0, 0, 64))
    return horiz, stacked, ico

# =============================================================== 2 · EMERALD — zümrüd + şampan, modern sans
EM1, EM2, CH1, CH2, CREAM = '#064e46', '#0f766e', '#d9a441', '#f2d58a', '#fdf8ee'
def emerald_defs(p):
    return (f'<linearGradient id="{p}e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{EM2}"/><stop offset="1" stop-color="{EM1}"/></linearGradient>'
            f'<linearGradient id="{p}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{CH1}"/><stop offset="1" stop-color="{CH2}"/></linearGradient>')
def emerald_icon(p, x, y, s):
    """Yumru kvadrat: ağ "b" — qarnı yer kürəsi (meridian + ekvator), üstündə şampan rəngli günəş."""
    r = s * 0.24
    stem_w = s * 0.12
    cx, cy, R = s * 0.55, s * 0.6, s * 0.2
    return (f'<g transform="translate({x} {y})">'
            f'<rect width="{s}" height="{s}" rx="{r:.1f}" fill="url(#{p}e)"/>'
            f'<rect x="{cx - R - stem_w/2:.1f}" y="{s*0.18:.1f}" width="{stem_w:.1f}" height="{cy - s*0.18 + R*0.05:.1f}" rx="{stem_w/2:.1f}" fill="#fff"/>'
            f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{R:.1f}" fill="none" stroke="#fff" stroke-width="{stem_w:.1f}"/>'
            f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{R*0.42:.1f}" ry="{R:.1f}" fill="none" stroke="#fff" stroke-width="{s*0.035:.1f}"/>'
            f'<path d="M{cx - R:.1f} {cy:.1f} H{cx + R:.1f}" stroke="#fff" stroke-width="{s*0.035:.1f}"/>'
            f'<circle cx="{s*0.79:.1f}" cy="{s*0.24:.1f}" r="{s*0.075:.1f}" fill="url(#{p}c)"/>'
            f'</g>')
def emerald(dark=False):
    p = 'e'; ink = CREAM if dark else EM1
    s = 64
    icon = emerald_icon(p, 0, 6, s)
    b1, w1 = text('disp_bold', 'booking', 42, s + 16, 54, track=-0.6, fill=ink)
    b2, w2 = text('disp_bold', 'bazzar', 42, s + 16 + w1 + 1, 54, track=-0.6, fill=f'url(#{p}c)')
    W = s + 16 + w1 + 1 + w2 + 6
    horiz = svg(W, 76, emerald_defs(p), icon + b1 + b2)
    l1, wa = text('disp_bold', 'booking', 34, 0, 0, track=-0.4)
    l2, wb = text('disp_bold', 'bazzar', 34, 0, 0, track=-0.4)
    a, _ = text('disp_bold', 'booking', 34, s + 16, 34, track=-0.4, fill=ink)
    b, _ = text('disp_bold', 'bazzar', 34, s + 16, 70, track=-0.4, fill=f'url(#{p}c)')
    stacked = svg(s + 16 + max(wa, wb) + 4, 80, emerald_defs(p), emerald_icon(p, 0, 8, s) + a + b)
    ico = svg(64, 64, emerald_defs(p), emerald_icon(p, 0, 0, 64))
    return horiz, stacked, ico

# =============================================================== 3 · HORIZON — gün batımı qradiyenti (bənövşəyi → mərcan → narıncı)
V1, V2, V3, INKD = '#5b21b6', '#e11d48', '#fb923c', '#1e1b2e'
def horizon_defs(p):
    return (f'<linearGradient id="{p}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{V1}"/><stop offset=".55" stop-color="{V2}"/><stop offset="1" stop-color="{V3}"/></linearGradient>'
            f'<linearGradient id="{p}t" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="420" y2="0"><stop offset="0" stop-color="{V1}"/><stop offset=".5" stop-color="{V2}"/><stop offset="1" stop-color="{V3}"/></linearGradient>')
def horizon_icon(p, x, y, s):
    """Squircle: üfüq üzərində yarım günəş (zolaqlı) və yuxarı qalxan uçuş xətti — "səyahətə başla"."""
    c = s / 2
    sunr = s * 0.25
    hy = s * 0.64
    stripes = ''.join(f'<rect x="{c - sunr - 1:.1f}" y="{hy - sunr*(k+1)/4 + sunr*0.12:.1f}" width="{2*sunr + 2:.1f}" height="{s*0.022:.2f}" fill="url(#{p}h)"/>' for k in range(3))
    return (f'<g transform="translate({x} {y})">'
            f'<rect width="{s}" height="{s}" rx="{s*0.28:.1f}" fill="url(#{p}h)"/>'
            f'<clipPath id="{p}cl{int(x)}{int(y)}"><rect x="0" y="0" width="{s}" height="{hy:.1f}"/></clipPath>'
            f'<circle cx="{c:.1f}" cy="{hy:.1f}" r="{sunr:.1f}" fill="#fff" clip-path="url(#{p}cl{int(x)}{int(y)})"/>'
            f'{stripes}'
            f'<rect x="{s*0.16:.1f}" y="{hy + s*0.04:.1f}" width="{s*0.68:.1f}" height="{s*0.05:.1f}" rx="{s*0.025:.1f}" fill="#fff"/>'
            f'<rect x="{s*0.28:.1f}" y="{hy + s*0.13:.1f}" width="{s*0.44:.1f}" height="{s*0.05:.1f}" rx="{s*0.025:.1f}" fill="#fff" opacity=".75"/>'
            f'<path d="M{s*0.14:.1f} {s*0.42:.1f} Q{s*0.4:.1f} {s*0.16:.1f} {s*0.72:.1f} {s*0.2:.1f}" fill="none" stroke="#fff" stroke-width="{s*0.03:.2f}" stroke-dasharray="{s*0.02:.1f} {s*0.07:.1f}" stroke-linecap="round"/>'
            f'<path d="{PLANE}" fill="#fff" transform="translate({s*0.8:.1f} {s*0.22:.1f}) rotate(8) scale({s/150:.3f})"/>'
            f'</g>')
def horizon(dark=False):
    p = 'h'; ink = '#ffffff' if dark else INKD
    s = 66
    icon = horizon_icon(p, 0, 5, s)
    b1, w1 = text('disp_black', 'Booking', 41, s + 16, 53, track=-0.8, fill=ink)
    b2, w2 = text('disp_black', 'Bazzar', 41, s + 16 + w1 + 2, 53, track=-0.8, fill=f'url(#{p}t)')
    W = s + 16 + w1 + 2 + w2 + 6
    horiz = svg(W, 76, horizon_defs(p), icon + b1 + b2)
    l1, wa = text('disp_black', 'Booking', 33, 0, 0, track=-0.6)
    l2, wb = text('disp_black', 'Bazzar', 33, 0, 0, track=-0.6)
    a, _ = text('disp_black', 'Booking', 33, s + 16, 34, track=-0.6, fill=ink)
    b, _ = text('disp_black', 'Bazzar', 33, s + 16, 69, track=-0.6, fill=f'url(#{p}t)')
    stacked = svg(s + 16 + max(wa, wb) + 4, 80, horizon_defs(p), horizon_icon(p, 0, 7, s) + a + b)
    ico = svg(64, 64, horizon_defs(p), horizon_icon(p, 0, 0, 64))
    return horiz, stacked, ico

os.makedirs(OUT, exist_ok=True)
for name, fn in (('royal', royal), ('emerald', emerald), ('horizon', horizon)):
    for dark in (False, True):
        h, st, ic = fn(dark)
        sfx = '-dark' if dark else ''
        open(f'{OUT}/{name}-horizontal{sfx}.svg', 'w').write(h)
        open(f'{OUT}/{name}-stacked{sfx}.svg', 'w').write(st)
        if not dark: open(f'{OUT}/{name}-icon.svg', 'w').write(ic)
print('ok')
