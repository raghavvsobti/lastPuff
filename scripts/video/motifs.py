"""Flat illustration motifs for the LastPuff lesson videos, drawn with cairo in the app palette.

Art rules (docs/reviews/PERSONA_REVIEW.md, item 12):
- No gore, no shock, no disgust images. Damage is shown as soft grey, healing as warm colour.
- Nobody is drawn smiling while they hold a cigarette or a vape (person() enforces this).
- Red is for the SOS button and the warning triangle only. No red cross on white (protected emblem).
- A varied cast (CAST): ages, skin tones, hair, hijab, kandura and work clothes.
Most motifs take an optional time `t` in seconds so they can move."""
import math, random
import cairocffi as cairo

FONT = 'Figtree'
TITLE = 'Bricolage Grotesque'

def rgb(h, a=1.0):
    if isinstance(h, tuple): return tuple(h[:3]) + (a,)
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)) + (a,)

def mix(c1, c2, f):
    """Colour between c1 and c2 (f = 0..1)."""
    a, b = rgb(c1), rgb(c2); f = max(0.0, min(1.0, f))
    return tuple(a[i] + (b[i] - a[i]) * f for i in range(3))

def clamp(x, lo=0.0, hi=1.0): return max(lo, min(hi, x))
def ease(x):
    x = clamp(x); return x * x * (3 - 2 * x)
def lerp(a, b, f): return a + (b - a) * f

SLATE = '#3D5A80'; DEEP = '#22364F'; MIST = '#DCE5F0'; PALE = '#8FA6C2'; CREAM = '#FFFDF8'
APRICOT = '#F0A35E'; APRICOT_SOFT = '#FBE6D2'; GREY = '#9AA3AD'; DULL = '#B9B4AA'; INK = '#17243A'
WOOD = '#C9A66B'; WOOD_DARK = '#8B6B4A'; RED = '#C2412D'; GREEN = '#6A994E'; TEAL = '#2A9D8F'
SAND = '#EBD9B8'; COOL_SKY = '#C9D4E0'; COOL_FLOOR = '#AEB9C6'; WARM_SKY = '#F8D9B4'
SKIN = ['#F3CDAA', '#E3B088', '#C68F66', '#A26D49', '#74482F']

def fill(cr, c, a=1.0):
    cr.set_source_rgba(*rgb(c, a)); cr.fill()

def stroke(cr, c, w, a=1.0, cap=cairo.LINE_CAP_ROUND):
    cr.set_source_rgba(*rgb(c, a)); cr.set_line_width(w); cr.set_line_cap(cap); cr.set_line_join(cairo.LINE_JOIN_ROUND); cr.stroke()

def rrect(cr, x, y, w, h, r):
    r = min(r, w / 2, h / 2)
    cr.new_sub_path()
    cr.arc(x + w - r, y + r, r, -math.pi / 2, 0); cr.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    cr.arc(x + r, y + h - r, r, math.pi / 2, math.pi); cr.arc(x + r, y + r, r, math.pi, 1.5 * math.pi); cr.close_path()

def circle(cr, x, y, r):
    cr.new_path(); cr.arc(x, y, max(0.01, r), 0, 2 * math.pi)

def ellipse(cr, x, y, rx, ry):
    cr.new_path(); cr.save(); cr.translate(x, y); cr.scale(max(0.01, rx), max(0.01, ry)); cr.arc(0, 0, 1, 0, 2 * math.pi); cr.restore()

def poly(cr, pts, close=True):
    cr.new_path(); cr.move_to(*pts[0])
    for p in pts[1:]: cr.line_to(*p)
    if close: cr.close_path()

def text(cr, s, x, y, size, colour=INK, font=FONT, center=False, a=1.0, bold=True):
    cr.select_font_face(font, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL); cr.set_font_size(size)
    if center:
        ext = cr.text_extents(s); x = x - ext[4] / 2
    cr.move_to(x, y); cr.set_source_rgba(*rgb(colour, a)); cr.show_text(s); cr.new_path()

def text_width(cr, s, size, font=FONT):
    cr.select_font_face(font, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); cr.set_font_size(size)
    return cr.text_extents(s)[4]

def pill(cr, s, cx, cy, size=30, bg=CREAM, fg=INK, a=1.0, pad=22):
    """A word on a rounded label. Returns the label width."""
    w = text_width(cr, s, size) + pad * 2; h = size * 1.75
    rrect(cr, cx - w / 2, cy - h / 2, w, h, h / 2); fill(cr, bg, a)
    text(cr, s, cx, cy + size * 0.34, size, fg, center=True, a=a)
    return w

# ---------------------------------------------------------------- people
# hair: short, long, bun, pony, curly, bald, hijab, ghutra, cap, hardhat. outfit: shirt, tee, hoodie, tie,
# scrubs, hivis, cardigan, kandura, abaya, dress. scale < 1 with head > 1 draws a child.
CAST = {
    # leads
    'omar':   dict(skin=2, hair='short', hair_col='#2B2B33', beard='beard', beard_col='#55555F', outfit='shirt', top=SLATE, bottom=INK, build=1.06),
    'sara':   dict(skin=1, hair='long', hair_col='#4A2F22', outfit='shirt', top=TEAL, bottom='#2F3E55'),
    'lina':   dict(skin=0, hair='bun', hair_col='#2B2B33', outfit='hoodie', top='#8E6C8A', bottom='#2F3E55', build=0.95),
    'zayd':   dict(skin=3, hair='curly', hair_col='#1E1E24', outfit='tee', top='#E07A5F', bottom='#3A4658', build=0.98),
    # supporting cast
    'khalid': dict(skin=2, hair='ghutra', hair_col='#8E8E96', beard='beard', beard_col='#A9A9B0', outfit='kandura', top='#FAFAF7', bottom='#FAFAF7', build=1.1),
    'fatima': dict(skin=1, hair='hijab', hair_col='#C98BA0', outfit='abaya', top='#33384A', bottom='#33384A'),
    'noura':  dict(skin=3, hair='hijab', hair_col='#E9EEF4', outfit='scrubs', top='#5FB3A8', bottom='#5FB3A8'),
    'raj':    dict(skin=3, hair='hardhat', hair_col='#1E1E24', beard='moustache', beard_col='#1E1E24', outfit='hivis', top='#F28C28', bottom='#3A4658', build=1.05),
    'tariq':  dict(skin=2, hair='cap', hair_col='#3A4658', beard='stubble', beard_col='#2B2B33', outfit='tee', top='#F2B134', bottom='#3A4658', build=1.12),
    'grace':  dict(skin=4, hair='bun', hair_col='#B9BDC4', glasses=True, outfit='cardigan', top='#B56A8A', bottom='#4A4458', build=1.05, scale=0.94),
    'james':  dict(skin=0, hair='bald', hair_col='#B9BDC4', beard='stubble', beard_col='#9AA3AD', glasses=True, outfit='tie', top='#E9EEF4', bottom='#2F3E55', build=1.1),
    'mei':    dict(skin=0, hair='pony', hair_col='#1E1E24', outfit='tie', top='#E9EEF4', bottom='#4A4458', build=0.94, scale=0.95),
    'amina':  dict(skin=4, hair='curly', hair_col='#1E1E24', outfit='dress', top='#F2B134', bottom='#3A4658'),
    'yusuf':  dict(skin=1, hair='short', hair_col='#B9BDC4', beard='beard', beard_col='#D5D8DC', outfit='cardigan', top='#6A7F5E', bottom='#4A4458', build=1.08, scale=0.96),
    # children and teenagers
    'ali':    dict(skin=2, hair='short', hair_col='#2B2B33', outfit='tee', top=GREEN, bottom='#3A4658', scale=0.6, head=1.28),
    'mira':   dict(skin=1, hair='pony', hair_col='#4A2F22', outfit='dress', top='#E07A5F', bottom='#3A4658', scale=0.55, head=1.3),
    'teen_a': dict(skin=2, hair='short', hair_col='#2B2B33', outfit='hoodie', top=SLATE, bottom=INK, scale=0.86, head=1.08),
    'teen_b': dict(skin=4, hair='curly', hair_col='#1E1E24', outfit='tee', top='#F2B134', bottom='#3A4658', scale=0.84, head=1.08),
    'teen_c': dict(skin=0, hair='long', hair_col='#8B5E3C', outfit='hoodie', top='#8E6C8A', bottom='#2F3E55', scale=0.82, head=1.08),
    'teen_d': dict(skin=0, hair='bun', hair_col='#2B2B33', outfit='hoodie', top='#8E6C8A', bottom='#2F3E55', scale=0.84, head=1.08),
}
CROWD = ['khalid', 'noura', 'raj', 'sara', 'james', 'fatima', 'tariq', 'grace', 'zayd', 'mei', 'omar', 'amina', 'yusuf', 'lina']

ARMS = {  # (elbow, hand) for the arm on the viewer's right, origin at the hips, y up is negative
    'down': ((52, -52), (50, 2)), 'up': ((66, -118), (74, -178)), 'out': ((72, -84), (106, -66)),
    'open': ((72, -86), (108, -120)), 'mouth': ((60, -54), (18, -118)), 'hold': ((58, -50), (66, -84)),
    'lap': ((54, -48), (26, -8)), 'fwd': ((62, -92), (98, -100)), 'chest': ((56, -50), (14, -64)),
    'table': ((58, -52), (40, -22)),
}

def person(cr, cx, base, s=1.0, who='omar', sit=False, l='down', r='down', face='calm', hold=None, lean=0.0, rot=0.0,
           t=None, chair=False, alpha=1.0, **over):
    """A friendly flat figure. (cx, base) is the point between the feet. hold: cig, vape, cup, glass, phone, dish
    (in the hand on the viewer's right). face: calm, smile, laugh, neutral, closed, cough, unsure, down."""
    c = dict(CAST[who]); c.update(over)
    if hold in ('cig', 'vape', 'cig_unlit', 'vape_off') and face in ('smile', 'laugh', 'calm', 'closed'): face = 'neutral'
    k = c.get('scale', 1.0) * s
    b = c.get('build', 1.0)
    skin = SKIN[c['skin'] % len(SKIN)]
    top, bottom, hc = c['top'], c['bottom'], c['hair_col']
    outfit, hair = c['outfit'], c['hair']
    long = outfit in ('kandura', 'abaya')
    leg = 70 if sit else 112
    if alpha < 1.0: cr.push_group()
    cr.save(); cr.translate(cx, base); cr.scale(k, k)
    if rot:
        cr.translate(0, -150); cr.rotate(rot); cr.translate(0, 150)
    if chair:
        rrect(cr, -52 * b, -leg - 128, 104 * b, 150, 14); fill(cr, WOOD_DARK)
        for sx in (-44 * b, 44 * b - 10): cr.rectangle(sx, -leg + 10, 10, leg - 10); fill(cr, WOOD_DARK)
    # legs and shoes
    if not long:
        legcol = bottom
        cr.new_path()
        for sx in (-1, 1):
            if sit:
                cr.move_to(sx * 17 * b, -leg); cr.line_to(sx * 24 * b, -leg + 12); cr.line_to(sx * 24 * b, -8)
            else:
                cr.move_to(sx * 17 * b, -leg); cr.line_to(sx * 18 * b, -8)
        stroke(cr, legcol, 24 * b)
    for sx in (-1, 1):
        fx = sx * ((24 if sit else 18) * b + 4)
        ellipse(cr, fx, -6, 17, 8); fill(cr, '#2B2B33' if not long else '#5A4A3A')
    cr.translate(0, -leg)
    if lean: cr.rotate(lean)
    hs = c.get('head', 1.0)
    # back layers of hair
    def head_space():
        cr.save(); cr.translate(0, -118); cr.scale(hs, hs); cr.translate(0, 118)
    head_space()
    if hair == 'long':
        rrect(cr, -41, -188, 82, 98, 38); fill(cr, hc)
    elif hair == 'pony':
        ellipse(cr, 36, -150, 11, 26); fill(cr, hc)
    cr.restore()
    # body
    if long:
        hem = leg - 12
        poly(cr, [(-40 * b, -100), (40 * b, -100), (54 * b, hem), (-54 * b, hem)]); fill(cr, top)
        rrect(cr, -42 * b, -116, 84 * b, 60, 26); fill(cr, top)
        if outfit == 'kandura':
            poly(cr, [(-40 * b, -100), (-54 * b, hem), (54 * b, hem), (40 * b, -100)], close=False); stroke(cr, '#CFD3D8', 2)
            cr.new_path(); cr.move_to(0, -112); cr.line_to(0, -62); stroke(cr, '#CFD3D8', 2.5)
    else:
        rrect(cr, -42 * b, -116, 84 * b, 122, 28); fill(cr, top)
        if outfit == 'dress':
            poly(cr, [(-42 * b, -30), (42 * b, -30), (54 * b, 44 if not sit else 16), (-54 * b, 44 if not sit else 16)]); fill(cr, top)
        elif outfit == 'tie':
            poly(cr, [(-6, -112), (6, -112), (8, -50), (0, -38), (-8, -50)]); fill(cr, SLATE)
        elif outfit == 'scrubs':
            poly(cr, [(-12, -116), (12, -116), (0, -94)]); fill(cr, skin)
            rrect(cr, 12 * b, -84, 18, 12, 3); fill(cr, CREAM)
        elif outfit == 'hivis':
            for sx in (-20 * b, 20 * b - 8): cr.rectangle(sx, -114, 8, 112); fill(cr, '#F7E27A')
            cr.rectangle(-42 * b, -46, 84 * b, 9); fill(cr, '#F7E27A')
        elif outfit == 'hoodie':
            cr.new_path(); cr.arc(0, -112, 20, 0.1 * math.pi, 0.9 * math.pi); stroke(cr, mix(top, INK, 0.25), 4)
            rrect(cr, -20 * b, -40, 40 * b, 22, 8); fill(cr, mix(top, INK, 0.18))
        elif outfit == 'cardigan':
            cr.rectangle(-7, -114, 14, 118); fill(cr, mix(top, CREAM, 0.75))
    # arms
    hand = {}
    for side, pose in ((-1, l), (1, r)):
        (ex, ey), (hx, hy) = ARMS[pose]
        cr.new_path(); cr.move_to(side * 38 * b, -100); cr.line_to(side * ex * b, ey); cr.line_to(side * hx * b, hy)
        stroke(cr, top, 20 * b)
        circle(cr, side * hx * b, hy, 11.5); fill(cr, skin)
        hand[side] = (side * hx * b, hy)
    # head
    cr.rectangle(-9, -126, 18, 16); fill(cr, mix(skin, INK, 0.12))
    head_space()
    if hair == 'hijab':
        ellipse(cr, 0, -110, 47 * b, 24); fill(cr, hc)
        circle(cr, 0, -152, 41); fill(cr, hc)
    elif hair == 'ghutra':
        for sx in (-1, 1):
            poly(cr, [(sx * 34, -176), (sx * 58, -84), (sx * 26, -84), (sx * 20, -150)]); cr.set_source_rgba(*rgb('#FAFAF7')); cr.fill_preserve(); stroke(cr, '#CFD3D8', 2)
        circle(cr, 0, -155, 40); fill(cr, '#FAFAF7')
    circle(cr, 0, -152, 34 if hair not in ('hijab',) else 32); fill(cr, skin)
    # beard under the face features
    beard = c.get('beard')
    if beard in ('beard', 'stubble'):
        cr.new_path(); cr.arc(0, -152, 34.6, 0.04 * math.pi, 0.96 * math.pi)
        cr.curve_to(-25, -141, -15, -127, 0, -127); cr.curve_to(15, -127, 25, -141, 34.3, -147.7); cr.close_path()
        fill(cr, c.get('beard_col', hc), 0.95 if beard == 'beard' else 0.3)
    back = face == 'back'
    if back:
        circle(cr, 0, -152, 34.5); fill(cr, hc if hair not in ('bald', 'cap', 'hardhat') else skin)
        beard = None; face = 'none'
    # eyes
    blink = t is not None and ((t + c['skin'] * 0.7) % 4.3) < 0.17
    ey = -154
    if face in ('closed',) or blink:
        for ex in (-12, 12):
            cr.new_path(); cr.arc(ex, ey - 2, 5.5, 0.12 * math.pi, 0.88 * math.pi); stroke(cr, INK, 2.8)
    elif face == 'down':
        for ex in (-12, 12):
            cr.new_path(); cr.arc(ex, ey + 1, 5, 0.05 * math.pi, 0.95 * math.pi); cr.close_path(); fill(cr, INK)
    elif face == 'cough':
        for ex, d in ((-12, -1), (12, 1)):   # eyes squeezed shut
            cr.new_path(); cr.move_to(ex - 5 * d, ey - 4); cr.line_to(ex + 4 * d, ey); cr.line_to(ex - 5 * d, ey + 4); stroke(cr, INK, 2.6)
    elif face != 'none':
        for ex in (-12, 12): circle(cr, ex, ey, 3.9); fill(cr, INK)
    if face == 'unsure':
        cr.new_path(); cr.move_to(-18, ey - 13); cr.line_to(-6, ey - 10); cr.move_to(6, ey - 12); cr.line_to(18, ey - 16); stroke(cr, INK, 2.6)
    if c.get('glasses') and not back:
        for ex in (-12, 12): circle(cr, ex, ey, 9.5); stroke(cr, INK, 2.2)
        cr.new_path(); cr.move_to(-2.5, ey); cr.line_to(2.5, ey); stroke(cr, INK, 2.2)
    # mouth
    my = -137
    cr.new_path()
    if face == 'smile':
        cr.arc(0, my - 6, 11, 0.15 * math.pi, 0.85 * math.pi); stroke(cr, INK, 2.8)
    elif face == 'laugh':
        cr.arc(0, my - 4, 10, 0, math.pi); cr.close_path(); fill(cr, '#5A2A2A')
    elif face in ('calm', 'closed'):
        cr.arc(0, my - 11, 13, 0.3 * math.pi, 0.7 * math.pi); stroke(cr, INK, 2.8)
    elif face == 'cough':
        ellipse(cr, 0, my + 1, 6, 7); fill(cr, '#5A2A2A')
    elif face == 'unsure':
        cr.move_to(-8, my + 1); cr.curve_to(-3, my - 3, 3, my + 4, 8, my - 1); stroke(cr, INK, 2.8)
    elif face != 'none':
        cr.move_to(-7, my); cr.line_to(7, my); stroke(cr, INK, 2.8)
    if beard == 'moustache':
        cr.new_path(); cr.arc(0, my - 2, 11, 1.15 * math.pi, 1.85 * math.pi); stroke(cr, c.get('beard_col', hc), 5)
    # hair and headwear in front
    def cap(col, lift=-176, r_=35.4, cy=-152):
        cr.new_path(); cr.arc(0, cy, r_, math.pi, 2 * math.pi); cr.curve_to(r_ * 0.62, lift, -r_ * 0.62, lift, -r_, cy); cr.close_path(); fill(cr, col)
    if hair in ('short', 'long', 'bun', 'pony'):
        cap(hc, -180 if hair == 'short' else -172)
        if hair == 'bun': circle(cr, 0, -193, 14); fill(cr, hc)
    elif hair == 'curly':
        for i in range(8):
            a_ = math.pi * (1.0 + i / 7); circle(cr, math.cos(a_) * 29, -156 + math.sin(a_) * 29, 13.5); fill(cr, hc)
    elif hair == 'bald':
        for sx in (-1, 1): ellipse(cr, sx * 33, -150, 5, 12); fill(cr, hc)
    elif hair == 'hijab':
        cap(hc, -164, 33.5)
    elif hair == 'ghutra':
        cap('#FAFAF7', -166, 36)
        cr.new_path(); cr.arc(0, -150, 38, 1.2 * math.pi, 1.8 * math.pi); stroke(cr, '#1E1E24', 6.5, cap=cairo.LINE_CAP_BUTT)
    elif hair == 'cap':
        cap(hc, -166, 36)
        rrect(cr, -4, -172, 52, 9, 4); fill(cr, mix(hc, INK, 0.3))
    elif hair == 'hardhat':
        cr.new_path(); cr.arc(0, -162, 38, math.pi, 2 * math.pi); cr.close_path(); fill(cr, '#F2C230')
        rrect(cr, -46, -166, 92, 10, 5); fill(cr, '#E0AE1C')
    cr.restore()
    # held object, in the hand on the viewer's right
    if hold:
        hx, hy = hand[1]
        if hold in ('cig', 'cig_unlit'): cigarette(cr, hx + 4, hy - 6, 44, wisp=hold == 'cig', lit=hold == 'cig', t=t, wisp_h=70)
        elif hold in ('vape', 'vape_off'): vape(cr, hx - 9, hy - 44, 0.5, wisp=hold == 'vape' and r in ('mouth', 'hold'), t=t, on=hold == 'vape')
        elif hold == 'cup': cup(cr, hx + 4, hy - 16, 0.42, t=t)
        elif hold == 'glass': glass(cr, hx + 2, hy - 18, 0.5)
        elif hold == 'phone': rrect(cr, hx - 11, hy - 34, 24, 40, 5); fill(cr, DEEP); rrect(cr, hx - 8, hy - 30, 18, 30, 3); fill(cr, MIST)
        elif hold == 'dish':
            ellipse(cr, hx + 10, hy - 6, 34, 9); fill(cr, CREAM); ellipse(cr, hx + 10, hy - 12, 20, 8); fill(cr, '#E07A5F')
        if hold in ('cup', 'glass'):
            circle(cr, hx, hy, 11.5); fill(cr, skin)
    cr.restore()
    if alpha < 1.0:
        cr.pop_group_to_source(); cr.paint_with_alpha(alpha)

def crowd(cr, x, y, w, h, t=0.0, reveal=1.0):
    """A real crowd: three rows, 14 different people of different ages and dress, back rows smaller and higher."""
    rows = [(0.7, 0.46, 5, -22), (0.84, 0.72, 5, 22), (1.0, 1.0, 4, 0)]
    idx = 0
    for sc, at, n, shift in rows:
        for i in range(n):
            who = CROWD[idx % len(CROWD)]; show = clamp(reveal * 15 - idx); idx += 1
            if show <= 0: continue
            person(cr, x + w * (i + 0.5) / n + shift, y + h * at + (1 - ease(show)) * 30, sc, who=who,
                   face='smile' if idx % 3 == 0 else 'calm', t=t + idx, alpha=1.0 if show >= 1 else show)

# ---------------------------------------------------------------- smoke, mist and small objects
def smoke(cr, x, y, height, w=6, a=0.75, colour=GREY, t=None, drift=0.0):
    """A soft wisp rising from (x, y). With t it sways."""
    ph = 0.0 if t is None else t * 1.1
    sw = lambda k: math.sin(ph + k) * height * 0.07
    grad = cairo.LinearGradient(0, y, 0, y - height)
    grad.add_color_stop_rgba(0, *rgb(colour, a)); grad.add_color_stop_rgba(1, *rgb(colour, 0))
    cr.new_path(); cr.move_to(x, y)
    cr.curve_to(x + height * 0.15 + sw(0), y - height * 0.25, x - height * 0.15 + sw(1.3) + drift * 0.4, y - height * 0.45, x + height * 0.03 + sw(2.1) + drift * 0.7, y - height * 0.65)
    cr.curve_to(x + height * 0.18 + sw(3.0) + drift * 0.8, y - height * 0.82, x - height * 0.06 + sw(4.2) + drift * 0.9, y - height * 0.92, x + height * 0.06 + sw(5) + drift, y - height)
    cr.set_source(grad); cr.set_line_width(w); cr.set_line_cap(cairo.LINE_CAP_ROUND); cr.stroke()

def mist(cr, x, y, size, a=0.5, t=None, colour='#EEF2F6'):
    """A pale vapour cloud (vapes make mist, not smoke): wider, shorter, paler."""
    ph = 0.0 if t is None else t * 0.8
    for k, (dx, dy, r) in enumerate(((0, 0, 0.5), (0.45, -0.25, 0.42), (-0.4, -0.3, 0.38), (0.1, -0.6, 0.34))):
        circle(cr, x + dx * size + math.sin(ph + k) * size * 0.06, y + dy * size - (math.sin(ph * 0.7 + k) + 1) * size * 0.05, r * size); fill(cr, colour, a * (1 - k * 0.15))

def cigarette(cr, x, y, L, wisp=True, lit=True, dashed=False, t=None, wisp_h=None, angle=0.0, alpha=1.0):
    h = L * 0.15
    cr.save(); cr.translate(x, y); cr.rotate(angle)
    if dashed:
        rrect(cr, 0, -h / 2, L, h, h / 2); cr.set_dash([8, 7]); stroke(cr, '#7F8A96', 4, alpha); cr.set_dash([])
        cr.restore(); return
    rrect(cr, 0, -h / 2, L, h, h / 2); fill(cr, CREAM, alpha)
    rrect(cr, 0, -h / 2, L, h, h / 2); stroke(cr, '#C9C4BA', max(1.0, L * 0.012), alpha)
    rrect(cr, 0, -h / 2, L * 0.28, h, h / 2); fill(cr, '#E0A877', alpha)
    if lit:
        circle(cr, L - h * 0.2, 0, h * 0.42); fill(cr, '#B9B4AA', alpha)
    cr.restore()
    if wisp:
        smoke(cr, x + L * math.cos(angle), y + L * math.sin(angle) - h / 2, wisp_h or L * 1.3, w=max(3, L * 0.05), a=0.6, t=t)

def stub(cr, x, y, L, alpha=1.0):
    """A cigarette pressed out: short, bent, no glow, no smoke."""
    h = L * 0.15
    cr.save(); cr.translate(x, y); cr.rotate(-0.5)
    rrect(cr, 0, -h / 2, L * 0.5, h, h / 2); fill(cr, CREAM, alpha)
    rrect(cr, 0, -h / 2, L * 0.28, h, h / 2); fill(cr, '#E0A877', alpha)
    cr.translate(L * 0.48, 0); cr.rotate(1.1)
    rrect(cr, -h * 0.2, -h / 2, L * 0.2, h, h / 3); fill(cr, '#D8D4CA', alpha)
    cr.restore()

def vape(cr, x, y, s=1.0, wisp=True, t=None, on=True, dashed=False, alpha=1.0, colour=DEEP):
    """A pod vape, (x, y) = top left of the body. on=False: the light is off."""
    if dashed:
        rrect(cr, x, y, 34 * s, 120 * s, 12 * s); cr.set_dash([8, 7]); stroke(cr, '#7F8A96', 4, alpha); cr.set_dash([])
        rrect(cr, x + 8 * s, y - 26 * s, 18 * s, 26 * s, 6 * s); cr.set_dash([8, 7]); stroke(cr, '#7F8A96', 4, alpha); cr.set_dash([]); return
    rrect(cr, x + 8 * s, y - 26 * s, 18 * s, 34 * s, 6 * s); fill(cr, PALE, alpha)
    rrect(cr, x, y, 34 * s, 120 * s, 12 * s); fill(cr, colour, alpha)
    rrect(cr, x + 5 * s, y + 8 * s, 6 * s, 60 * s, 3 * s); fill(cr, CREAM, 0.18 * alpha)
    circle(cr, x + 17 * s, y + 92 * s, 6 * s); fill(cr, '#8FD3C8' if on else '#55627A', alpha)
    if wisp: mist(cr, x + 17 * s, y - 44 * s, 34 * s, a=0.55, t=t)

def heated(cr, x, y, s=1.0):
    rrect(cr, x, y, 70 * s, 150 * s, 22 * s); fill(cr, '#E8E9E5')
    rrect(cr, x + 22 * s, y - 50 * s, 26 * s, 60 * s, 6 * s); fill(cr, CREAM)
    rrect(cr, x + 22 * s, y - 50 * s, 26 * s, 18 * s, 6 * s); fill(cr, '#E0A877')
    circle(cr, x + 35 * s, y + 110 * s, 7 * s); fill(cr, PALE)

def shisha(cr, cx, base, s=1.0, t=None):
    cr.new_path(); cr.move_to(cx - 50 * s, base); cr.curve_to(cx - 70 * s, base - 80 * s, cx + 70 * s, base - 80 * s, cx + 50 * s, base); cr.close_path(); fill(cr, '#7FA7C9', 0.85)
    rrect(cr, cx - 8 * s, base - 210 * s, 16 * s, 160 * s, 6 * s); fill(cr, WOOD)
    poly(cr, [(cx - 40 * s, base - 210 * s), (cx + 40 * s, base - 210 * s), (cx + 22 * s, base - 240 * s), (cx - 22 * s, base - 240 * s)]); fill(cr, WOOD)
    cr.new_path(); cr.move_to(cx + 8 * s, base - 120 * s); cr.curve_to(cx + 120 * s, base - 100 * s, cx + 90 * s, base - 10 * s, cx + 140 * s, base - 30 * s); stroke(cr, DEEP, 7 * s)
    smoke(cr, cx, base - 240 * s, 90 * s, w=9 * s, a=0.5, t=t)

def midwakh(cr, x, y, s=1.0, t=None):
    """A midwakh pipe with its bowl, and a dokha tin beside it."""
    cr.new_path(); cr.move_to(x, y); cr.line_to(x + 200 * s, y - 26 * s); stroke(cr, '#8B5E3C', 14 * s)
    cr.new_path(); cr.move_to(x, y); cr.line_to(x + 40 * s, y - 5 * s); stroke(cr, '#2B2B33', 14 * s)
    rrect(cr, x + 184 * s, y - 70 * s, 40 * s, 52 * s, 9 * s); fill(cr, WOOD)
    rrect(cr, x + 184 * s, y - 70 * s, 40 * s, 12 * s, 5 * s); fill(cr, '#8B5E3C')
    smoke(cr, x + 204 * s, y - 72 * s, 90 * s, w=6 * s, a=0.55, t=t)
    rrect(cr, x + 60 * s, y + 26 * s, 90 * s, 46 * s, 10 * s); fill(cr, '#6A7F5E')
    rrect(cr, x + 60 * s, y + 26 * s, 90 * s, 14 * s, 7 * s); fill(cr, '#8B6B4A')

def cup(cr, cx, cy, s=1.0, steam=True, t=None):
    poly(cr, [(cx - 40 * s, cy - 40 * s), (cx + 40 * s, cy - 40 * s), (cx + 32 * s, cy + 40 * s), (cx - 32 * s, cy + 40 * s)]); fill(cr, CREAM)
    cr.new_path(); cr.arc(cx + 44 * s, cy - 6 * s, 16 * s, -math.pi / 2, math.pi / 2); stroke(cr, CREAM, 8 * s)
    rrect(cr, cx - 40 * s, cy - 44 * s, 80 * s, 10 * s, 4 * s); fill(cr, '#8B5E3C')
    if steam:
        for dx in (-14, 8): smoke(cr, cx + dx * s, cy - 50 * s, 60 * s, w=5 * s, a=0.6, colour='#EEF2F6', t=None if t is None else t + dx)

def glass(cr, cx, cy, s=1.0):
    poly(cr, [(cx - 34 * s, cy - 50 * s), (cx + 34 * s, cy - 50 * s), (cx + 27 * s, cy + 50 * s), (cx - 27 * s, cy + 50 * s)]); fill(cr, '#EEF4FA', 0.9)
    poly(cr, [(cx - 31 * s, cy - 14 * s), (cx + 31 * s, cy - 14 * s), (cx + 27 * s, cy + 50 * s), (cx - 27 * s, cy + 50 * s)]); fill(cr, '#8EC3E8')
    poly(cr, [(cx - 34 * s, cy - 50 * s), (cx + 34 * s, cy - 50 * s), (cx + 27 * s, cy + 50 * s), (cx - 27 * s, cy + 50 * s)]); stroke(cr, '#9DB4CF', 3 * s)

def cheese(cr, cx, base, s=1.0, alpha=1.0):
    poly(cr, [(cx - 52 * s, base), (cx + 52 * s, base), (cx + 52 * s, base - 34 * s), (cx - 10 * s, base - 70 * s)]); fill(cr, '#F6C445', alpha)
    poly(cr, [(cx - 52 * s, base), (cx - 10 * s, base - 70 * s), (cx - 52 * s, base - 22 * s)]); fill(cr, '#E5AE2B', alpha)
    for dx, dy, r in ((10, -18, 9), (34, -12, 6), (-8, -38, 7), (26, -34, 5)):
        circle(cr, cx + dx * s, base + dy * s, r * s); fill(cr, '#E5AE2B', alpha)

def trap(cr, cx, base, s=1.0, bait='cheese', swap=0.0, product='cig', t=None):
    """A wooden trap in soft, friendly colours. It is baited with cheese (the script's 'treat').
    swap 0..1 fades the cheese into the product, for the scene where the trap's story is told."""
    rrect(cr, cx - 160 * s, base - 30 * s, 320 * s, 30 * s, 10 * s); fill(cr, '#E3C38C')
    rrect(cr, cx - 160 * s, base - 30 * s, 320 * s, 10 * s, 5 * s); fill(cr, '#EDD3A3')
    cr.new_path(); cr.move_to(cx - 126 * s, base - 30 * s); cr.line_to(cx - 126 * s, base - 74 * s); cr.line_to(cx + 6 * s, base - 74 * s); stroke(cr, '#AFC0D2', 7 * s)
    cr.new_path(); cr.arc(cx - 126 * s, base - 30 * s, 16 * s, math.pi, 2 * math.pi); stroke(cr, '#AFC0D2', 7 * s)
    bx = cx + 76 * s
    if bait == 'cheese' and swap < 1: cheese(cr, bx, base - 30 * s, 0.9 * s, alpha=1 - swap)
    if swap > 0 or bait != 'cheese':
        al = swap if bait == 'cheese' else 1.0
        if product == 'vape': vape(cr, bx - 15 * s, base - 136 * s, 0.85 * s, wisp=False, alpha=al)
        else: cigarette(cr, bx - 55 * s, base - 42 * s, 116 * s, wisp=False, alpha=al)

def mouse(cr, cx, base, s=1.0, t=0.0, walking=False, unsure=False):
    hop = abs(math.sin(t * 7)) * 5 * s if walking else 0
    tilt = math.sin(t * 1.6) * 0.12 if unsure else 0
    col = '#B7B2C9'
    cr.new_path(); cr.move_to(cx - 52 * s, base - 30 * s - hop); cr.curve_to(cx - 100 * s, base - 40 * s - math.sin(t * 3) * 10 * s, cx - 110 * s, base, cx - 140 * s, base - 10 * s); stroke(cr, col, 5 * s)
    ellipse(cr, cx, base - 34 * s - hop, 54 * s, 34 * s); fill(cr, col)
    for dx in (-26, 22):
        ph = math.sin(t * 7 + dx) * 6 * s if walking else 0
        ellipse(cr, cx + dx * s + ph, base - 4 * s, 12 * s, 6 * s); fill(cr, '#9F99B5')
    cr.save(); cr.translate(cx + 50 * s, base - 46 * s - hop); cr.rotate(tilt)
    circle(cr, -8 * s, -24 * s, 15 * s); fill(cr, '#E3B7C2')
    circle(cr, 0, 0, 23 * s); fill(cr, col)
    circle(cr, 10 * s, -4 * s, 3.8 * s); fill(cr, INK)
    circle(cr, 23 * s, 4 * s, 4.5 * s); fill(cr, '#E3B7C2')
    if unsure:
        cr.new_path(); cr.move_to(3 * s, -14 * s); cr.line_to(15 * s, -11 * s); stroke(cr, INK, 2.4 * s)
    cr.restore()

# ---------------------------------------------------------------- the Day 2 scale
ITEM_LABEL = {}

def item(cr, kind, cx, cy, s=1.0, alpha=1.0):
    """One thing on the scale, drawn about 60 px wide at s=1, centred on (cx, cy)."""
    cr.save(); cr.translate(cx, cy); cr.scale(s, s)
    if alpha < 1: cr.push_group()
    if kind == 'feather':
        cr.new_path(); cr.move_to(-22, 22); cr.curve_to(-26, -14, 6, -34, 26, -26); cr.curve_to(30, -4, 10, 24, -22, 22); cr.close_path()
        cr.set_source_rgba(*rgb('#FFFFFF')); cr.fill_preserve(); stroke(cr, SLATE, 3)
        cr.new_path(); cr.move_to(-30, 30); cr.line_to(20, -20); stroke(cr, SLATE, 3)
        for k in (0.3, 0.55, 0.8):
            px, py = -30 + 50 * k, 30 - 50 * k
            cr.new_path(); cr.move_to(px, py); cr.line_to(px - 9, py - 9); cr.move_to(px, py); cr.line_to(px + 9, py + 9); stroke(cr, PALE, 2)
    elif kind == 'coin':
        for k in range(3):
            ellipse(cr, 0, 16 - k * 13, 28, 11); fill(cr, '#D99A1E'); ellipse(cr, 0, 12 - k * 13, 28, 11); fill(cr, '#F2B134')
    elif kind == 'heart':
        heart(cr, 0, 6, 0.3)
    elif kind == 'lungs':
        lungs(cr, 0, 6, 0.2)
    elif kind == 'clock':
        clock(cr, 0, 0, 27, 4)
    elif kind == 'photo':
        rrect(cr, -30, -26, 60, 52, 6); fill(cr, WOOD_DARK); rrect(cr, -24, -20, 48, 40, 3); fill(cr, MIST)
        for dx, col in ((-10, SLATE), (8, '#E07A5F')):
            circle(cr, dx, -4, 7); fill(cr, '#E3B088'); rrect(cr, dx - 9, 4, 18, 16, 6); fill(cr, col)
    elif kind == 'battery':
        rrect(cr, -18, -24, 36, 52, 6); fill(cr, DEEP); rrect(cr, -8, -31, 16, 9, 3); fill(cr, DEEP); rrect(cr, -12, 8, 24, 14, 3); fill(cr, '#8FD3C8')
    elif kind == 'question':
        circle(cr, 0, 0, 28); fill(cr, GREY); text(cr, '?', 0, 14, 40, CREAM, center=True)
    elif kind == 'eye':
        cr.new_path(); cr.move_to(-30, 0); cr.curve_to(-12, -24, 12, -24, 30, 0); cr.curve_to(12, 24, -12, 24, -30, 0); cr.close_path(); fill(cr, CREAM)
        circle(cr, 0, 0, 12); fill(cr, SLATE); circle(cr, 0, 0, 5); fill(cr, INK)
    if alpha < 1:
        cr.pop_group_to_source(); cr.paint_with_alpha(alpha)
    cr.restore()

def scale(cr, cx, cy, s=1.0, tilt=0.0, left=(), right=(), left_label='Gives', right_label='Takes', drop=None, lift=None):
    """Balance scale, (cx, cy) = the pivot. tilt > 0 tips the right (Takes) side down.
    drop = (side, kind, f): an item falling into a pan, f = 0..1. lift = (kind, n, f): n left items floating away.
    Items stay on their pan once they have landed."""
    brass, brass_d = '#C99B45', '#A87C2E'
    rrect(cr, cx - 9 * s, cy - 6 * s, 18 * s, 330 * s, 7 * s); fill(cr, brass)
    rrect(cr, cx - 90 * s, cy + 316 * s, 180 * s, 22 * s, 10 * s); fill(cr, brass_d)
    a = max(-0.5, min(0.5, tilt * 0.3))
    arm = 170 * s
    dx, dy = arm * math.cos(a), arm * math.sin(a)
    cr.new_path(); cr.move_to(cx - dx, cy - dy); cr.line_to(cx + dx, cy + dy); stroke(cr, brass, 12 * s)
    circle(cr, cx, cy, 13 * s); fill(cr, brass_d)
    sp, isz = 60 * s, 1.05 * s
    def slot(k, n, sx, py):
        col, row = k % 3, k // 3
        return sx + (col - (min(n - row * 3, 3) - 1) / 2) * sp, py - 26 * s - row * 50 * s
    for side, sx, sy, lab, items in ((0, cx - dx, cy - dy, left_label, list(left)), (1, cx + dx, cy + dy, right_label, list(right))):
        py = sy + 150 * s
        cr.new_path(); cr.move_to(sx, sy); cr.line_to(sx - 88 * s, py); cr.move_to(sx, sy); cr.line_to(sx + 88 * s, py); stroke(cr, brass_d, 3 * s)
        n = len(items)
        total = n + (1 if drop and drop[0] == side and drop[2] < 1 else 0)
        for k, it in enumerate(items):
            if side == 0 and lift and k >= n - lift[1]: continue
            ix, iy = slot(k, total, sx, py); item(cr, it, ix, iy, isz)
        if lift and side == 0:
            f = ease(lift[2])
            for k in range(lift[1]):
                ix, iy = slot(n - lift[1] + k, n, sx, py)
                item(cr, lift[0], ix + math.sin(f * 4 + k) * 26 * s, iy - f * 340 * s, isz, alpha=1 - f * f)
        if drop and drop[0] == side and drop[2] < 1:
            f = drop[2]
            ix, iy = slot(n, total, sx, py)
            flo = math.sin(f * 9) * 30 * s * (1 - f) if drop[1] == 'feather' else 0
            item(cr, drop[1], ix + flo, lerp(py - 430 * s, iy, f if drop[1] == 'feather' else f * f), isz * (1.6 - 0.6 * f))
        cr.new_path(); cr.move_to(sx - 94 * s, py); cr.curve_to(sx - 72 * s, py + 48 * s, sx + 72 * s, py + 48 * s, sx + 94 * s, py); cr.close_path(); fill(cr, brass)
        rrect(cr, sx - 98 * s, py - 5 * s, 196 * s, 10 * s, 5 * s); fill(cr, brass_d)
        if lab: text(cr, lab, sx, py + 88 * s, 38 * s, DEEP, center=True)

# ---------------------------------------------------------------- body
def heart(cr, cx, cy, s=1.0, colour='#E07A5F'):
    cr.new_path(); cr.move_to(cx, cy + 60 * s)
    cr.curve_to(cx - 120 * s, cy - 20 * s, cx - 60 * s, cy - 110 * s, cx, cy - 50 * s)
    cr.curve_to(cx + 60 * s, cy - 110 * s, cx + 120 * s, cy - 20 * s, cx, cy + 60 * s); fill(cr, colour)

def lungs(cr, cx, cy, s=1.0, healthy=True, grey=None):
    """grey 0..1 mixes from warm pink to soft grey (no dark or damaged-looking detail)."""
    g = (0.0 if healthy else 1.0) if grey is None else grey
    col = mix('#F2A7A0', '#B4AEA6', g); vein = mix('#FBE3DF', '#928C84', g)
    rrect(cr, cx - 8 * s, cy - 150 * s, 16 * s, 90 * s, 6 * s); fill(cr, '#C5CFDB')
    for side in (-1, 1):
        cr.new_path(); cr.move_to(cx + side * 14 * s, cy - 70 * s)
        cr.curve_to(cx + side * 120 * s, cy - 130 * s, cx + side * 150 * s, cy + 60 * s, cx + side * 110 * s, cy + 110 * s)
        cr.curve_to(cx + side * 70 * s, cy + 140 * s, cx + side * 20 * s, cy + 100 * s, cx + side * 14 * s, cy - 70 * s); fill(cr, col)
        cr.new_path(); cr.move_to(cx + side * 14 * s, cy - 60 * s); cr.line_to(cx + side * 60 * s, cy); cr.line_to(cx + side * 80 * s, cy + 60 * s)
        cr.move_to(cx + side * 60 * s, cy); cr.line_to(cx + side * 96 * s, cy - 10 * s); stroke(cr, vein, lerp(7, 4, g) * s)

def brain(cr, cx, cy, s=1.0, dull=False):
    col = DULL if dull else '#F4B6C2'
    for (dx, dy, r) in ((-50, -10, 60), (0, -40, 62), (50, -10, 60), (-30, 35, 50), (30, 35, 50)):
        circle(cr, cx + dx * s, cy + dy * s, r * s); fill(cr, col)
    cr.new_path(); cr.move_to(cx, cy - 90 * s); cr.curve_to(cx - 10 * s, cy - 30 * s, cx + 10 * s, cy + 20 * s, cx, cy + 80 * s); stroke(cr, '#C98A97' if not dull else '#8A847C', 4 * s)

def body_figure(cr, cx, top, s=1.0, colour='#C5D6EA', glow=0.0, squash=1.0, warm=0.0):
    """A simple standing body with arms and legs (not a pawn). warm 0..1 fills it with warm light from the feet up."""
    if glow > 0:
        g = cairo.RadialGradient(cx, top + 240 * s, 10, cx, top + 240 * s, 340 * s)
        g.add_color_stop_rgba(0, *rgb('#F7C99A', 0.65 * glow)); g.add_color_stop_rgba(1, *rgb('#F7C99A', 0))
        cr.rectangle(cx - 340 * s, top - 110 * s, 680 * s, 700 * s); cr.set_source(g); cr.fill()
    cr.save(); cr.translate(cx, top); cr.scale(s * squash, s)
    def shape():
        cr.new_path(); cr.arc(0, 50, 46, 0, 2 * math.pi)
        rrect(cr, -66, 106, 132, 210, 44)
        for sx in (-1, 1):
            rrect(cr, sx * 92 - 20, 116, 40, 200, 20)
            rrect(cr, sx * 32 - 25, 280, 50, 250, 24)
    shape(); fill(cr, colour)
    if warm > 0:
        shape(); cr.clip(); cr.rectangle(-130, 530 - 540 * warm, 260, 540 * warm + 10); fill(cr, '#F7C99A')
    cr.restore()

def face_senses(cr, cx, cy, s, bright):
    """bright 0..1: dull to bright."""
    b = float(bright)
    circle(cr, cx, cy, 120 * s); fill(cr, mix('#CFC6BC', '#F1C7A3', b))
    cr.new_path(); cr.move_to(cx, cy - 20 * s); cr.line_to(cx - 14 * s, cy + 30 * s); cr.line_to(cx + 8 * s, cy + 30 * s); stroke(cr, mix('#9A9188', '#A9775A', b), 5 * s)
    cr.new_path(); cr.arc(cx, cy + 36 * s, 52 * s, 0.15 * math.pi, 0.85 * math.pi); cr.close_path(); fill(cr, mix('#D8D2C8', '#FFFFFF', b))
    cr.new_path(); cr.arc(cx, cy + 36 * s, 52 * s, 0.15 * math.pi, 0.85 * math.pi); cr.close_path(); stroke(cr, mix('#8A847C', '#C0504D', b), 6 * s)
    for ex in (-40, 40): circle(cr, cx + ex * s, cy - 40 * s, 9 * s); fill(cr, INK)

# ---------------------------------------------------------------- time
def clock(cr, cx, cy, r, hour=3, colour=CREAM, minute=None, rim=DEEP):
    circle(cr, cx, cy, r); fill(cr, colour); circle(cr, cx, cy, r); stroke(cr, rim, r * 0.08)
    for k in range(12):
        a = k * math.pi / 6; cr.new_path(); cr.move_to(cx + math.cos(a) * r * 0.8, cy + math.sin(a) * r * 0.8); cr.line_to(cx + math.cos(a) * r * 0.9, cy + math.sin(a) * r * 0.9); stroke(cr, rim, r * 0.04)
    a = (hour / 12) * 2 * math.pi - math.pi / 2
    cr.new_path(); cr.move_to(cx, cy); cr.line_to(cx + math.cos(a) * r * 0.5, cy + math.sin(a) * r * 0.5); stroke(cr, rim, r * 0.07)
    m = -math.pi / 2 if minute is None else (minute / 60) * 2 * math.pi - math.pi / 2
    cr.new_path(); cr.move_to(cx, cy); cr.line_to(cx + math.cos(m) * r * 0.72, cy + math.sin(m) * r * 0.72); stroke(cr, rim, r * 0.05)

def timer(cr, cx, cy, r, frac):
    """A kitchen timer. frac 0..1 = how far the hand has gone round."""
    rrect(cr, cx - r * 0.25, cy - r * 1.28, r * 0.5, r * 0.3, r * 0.08); fill(cr, DEEP)
    circle(cr, cx, cy, r); fill(cr, CREAM); circle(cr, cx, cy, r); stroke(cr, DEEP, r * 0.09)
    cr.new_path(); cr.move_to(cx, cy); cr.arc(cx, cy, r * 0.8, -math.pi / 2, -math.pi / 2 + 2 * math.pi * clamp(frac)); cr.close_path(); fill(cr, APRICOT, 0.55)
    for k in range(12):
        a = k * math.pi / 6; cr.new_path(); cr.move_to(cx + math.cos(a) * r * 0.82, cy + math.sin(a) * r * 0.82); cr.line_to(cx + math.cos(a) * r * 0.92, cy + math.sin(a) * r * 0.92); stroke(cr, DEEP, r * 0.04)
    a = -math.pi / 2 + 2 * math.pi * clamp(frac)
    cr.new_path(); cr.move_to(cx, cy); cr.line_to(cx + math.cos(a) * r * 0.74, cy + math.sin(a) * r * 0.74); stroke(cr, DEEP, r * 0.07)
    circle(cr, cx, cy, r * 0.09); fill(cr, DEEP)

def calendar(cr, x, y, w, h, grey_days=0, colour_days=0, mark=None):
    rrect(cr, x, y, w, h, 16); fill(cr, CREAM)
    rrect(cr, x, y, w, h * 0.2, 16); fill(cr, SLATE)
    cr.rectangle(x, y + h * 0.12, w, h * 0.08); fill(cr, SLATE)
    cols, rows = 7, 4; cw, ch = w / cols, (h * 0.76) / rows
    for k in range(cols * rows):
        cx, cy = x + (k % cols) * cw + cw / 2, y + h * 0.22 + (k // cols) * ch + ch / 2
        c = '#C9C4BA' if k < grey_days else (APRICOT if k < grey_days + colour_days else MIST)
        if mark is not None and k == mark: c = SLATE
        rrect(cr, cx - cw * 0.35, cy - ch * 0.35, cw * 0.7, ch * 0.7, 6); fill(cr, c)

# ---------------------------------------------------------------- sea and waves
def sea(cr, x, y, w, h, sun=True, waves=1.0, calm=False, t=0.0, horizon=0.5, warm=True, sand=0.0, sun_rise=0.0, water=SLATE):
    """Sky, sea and (optionally) a sand strip at the bottom. Waves move gently with t."""
    g = cairo.LinearGradient(0, y, 0, y + h * horizon)
    if warm: g.add_color_stop_rgb(0, *rgb('#F3D9BE')[:3]); g.add_color_stop_rgb(1, *rgb('#FBEBDB')[:3])
    else: g.add_color_stop_rgb(0, *rgb('#C3CFDD')[:3]); g.add_color_stop_rgb(1, *rgb('#DCE5F0')[:3])
    cr.rectangle(x, y, w, h * horizon + 2); cr.set_source(g); cr.fill()
    if sun: circle(cr, x + w * 0.68, y + h * horizon - sun_rise * h * 0.1, w * 0.11); fill(cr, APRICOT)
    cr.rectangle(x, y + h * horizon, w, h * (1 - horizon)); fill(cr, water)
    n = 4
    for k in range(n):
        yy = y + h * (horizon + 0.05 + k * (1 - horizon - sand) / (n + 0.3))
        amp = (3 if calm else 9) * waves * (0.7 + k * 0.25)
        ph = t * (0.5 + k * 0.13) + k * 1.7
        cr.new_path(); cr.move_to(x - 40, yy)
        segs = 6
        for i in range(segs + 1):
            x0 = x - 40 + (w + 80) * i / segs + math.sin(ph) * 16
            cr.curve_to(x0 + w * 0.045, yy - amp, x0 + w * 0.12, yy + amp, x0 + (w + 80) / segs, yy)
        stroke(cr, '#C5CFDB', 3.5, 0.75)
    if sand > 0:
        cr.new_path(); cr.move_to(x, y + h * (1 - sand) + 14 + math.sin(t * 0.8) * 4)
        cr.curve_to(x + w * 0.3, y + h * (1 - sand) - 14, x + w * 0.7, y + h * (1 - sand) + 20, x + w, y + h * (1 - sand) - 4)
        cr.line_to(x + w, y + h); cr.line_to(x, y + h); cr.close_path(); fill(cr, SAND)

def wave_path(cr, x, y, w, h, peak=0.5, upto=1.0, amp=1.0):
    """One clear rise, peak, fall line in the box. Returns the point at `upto` (0..1 along the line)."""
    n = 60; last = None
    cr.new_path()
    for i in range(int(n * clamp(upto)) + 1):
        f = i / n
        yy = y + h - h * amp * math.exp(-((f - peak) / 0.19) ** 2)
        (cr.move_to if i == 0 else cr.line_to)(x + w * f, yy); last = (x + w * f, yy)
    return last

def wave_curve(cr, x, y, w, h, peak=0.5, upto=1.0, amp=1.0, colour=SLATE, width=10, fillc=None):
    if fillc:
        wave_path(cr, x, y, w, h, peak, 1.0, amp); cr.line_to(x + w, y + h); cr.line_to(x, y + h); cr.close_path(); fill(cr, fillc, 0.5)
    p = wave_path(cr, x, y, w, h, peak, upto, amp); stroke(cr, colour, width)
    return p

def breathing_circle(cr, cx, cy, r, frac=0.7, label=None):
    """frac 0..1: how full the breath is. The inner disc really grows and shrinks."""
    circle(cr, cx, cy, r); fill(cr, CREAM, 0.7)
    circle(cr, cx, cy, r); stroke(cr, PALE, 3)
    circle(cr, cx, cy, r * (0.34 + 0.62 * clamp(frac))); fill(cr, SLATE, 0.88)
    if label: text(cr, label, cx, cy + r * 0.11, r * 0.34, CREAM, center=True)

# ---------------------------------------------------------------- places and props
def door(cr, cx, base, s=1.0, open_=1.0, t=0.0):
    """A door in a dark wall. open_ 0..1; light pours through when open."""
    o = clamp(open_)
    if o > 0:
        poly(cr, [(cx - 76 * s, base), (cx + 76 * s, base), (cx + (76 + 190 * o) * s, base + 150 * s), (cx - (76 + 330 * o) * s, base + 150 * s)]); fill(cr, '#F7C99A', 0.5 * o)
    rrect(cr, cx - 92 * s, base - 304 * s, 184 * s, 304 * s, 8 * s); fill(cr, '#101B2B')
    g = cairo.RadialGradient(cx, base - 150 * s, 10, cx, base - 150 * s, 230 * s)
    pulse = 0.04 * math.sin(t * 1.5)
    g.add_color_stop_rgba(0, *rgb('#FFF4E0', 1)); g.add_color_stop_rgba(1, *rgb('#F7C99A', 0.9 + pulse))
    wd = 152 * s * o
    if o > 0.01:
        cr.rectangle(cx + 76 * s - wd, base - 290 * s, wd, 290 * s); cr.set_source(g); cr.fill()
    # the door leaf swings to the left
    lw = 152 * s * (1 - o) + 34 * s * o
    poly(cr, [(cx - 76 * s, base - 290 * s), (cx - 76 * s + lw, base - 290 * s + 16 * s * o), (cx - 76 * s + lw, base + 12 * s * o), (cx - 76 * s, base)]); fill(cr, SLATE)
    circle(cr, cx - 76 * s + lw - 14 * s, base - 140 * s, 6 * s); fill(cr, APRICOT)

def phone(cr, cx, cy, s=1.0, sos=True, t=0.0, chat=False):
    rrect(cr, cx - 84 * s, cy - 156 * s, 168 * s, 312 * s, 26 * s); fill(cr, DEEP)
    rrect(cr, cx - 72 * s, cy - 140 * s, 144 * s, 280 * s, 14 * s); fill(cr, '#F5F5F1')
    if chat:
        rrect(cr, cx - 58 * s, cy - 110 * s, 88 * s, 34 * s, 14 * s); fill(cr, MIST)
        rrect(cr, cx - 22 * s, cy - 62 * s, 80 * s, 34 * s, 14 * s); fill(cr, SLATE)
        d = int(t * 2) % 3
        rrect(cr, cx - 58 * s, cy - 14 * s, 66 * s, 34 * s, 14 * s); fill(cr, MIST)
        for k in range(3): circle(cr, cx - 40 * s + k * 15 * s, cy + 3 * s, 4.5 * s); fill(cr, SLATE, 1.0 if k == d else 0.35)
    else:
        for k in range(3): rrect(cr, cx - 54 * s, cy - 116 * s + k * 36 * s, 108 * s, 20 * s, 7 * s); fill(cr, MIST)
    if sos:
        p = (math.sin(t * 2.2) + 1) / 2
        circle(cr, cx, cy + 74 * s, (44 + 14 * p) * s); fill(cr, RED, 0.18)
        circle(cr, cx, cy + 74 * s, 38 * s); fill(cr, RED)
        text(cr, 'SOS', cx, cy + 84 * s, 26 * s, CREAM, center=True)

def warning_triangle(cr, cx, cy, s=1.0):
    """Red warning triangle with an exclamation mark. Used instead of a red cross (a protected emblem)."""
    cr.new_path(); cr.move_to(cx, cy - 46 * s); cr.line_to(cx + 52 * s, cy + 40 * s); cr.line_to(cx - 52 * s, cy + 40 * s); cr.close_path()
    cr.set_source_rgba(*rgb(RED)); cr.set_line_width(14 * s); cr.set_line_join(cairo.LINE_JOIN_ROUND); cr.stroke_preserve(); cr.fill()
    rrect(cr, cx - 5 * s, cy - 22 * s, 10 * s, 34 * s, 5 * s); fill(cr, CREAM)
    circle(cr, cx, cy + 26 * s, 6 * s); fill(cr, CREAM)

def bag(cr, cx, base, s=1.0, tied=0.0, colour='#5E6878', battery=False):
    """A bag. tied 0..1 closes the top. battery=True: the smaller bag for the vape, pods and charger,
    marked for a battery or e-waste point (never the house rubbish)."""
    _bag(cr, cx, base, s, tied, colour)
    if battery:
        rrect(cr, cx - 40 * s, base - 124 * s, 70 * s, 42 * s, 8 * s); fill(cr, CREAM)
        rrect(cr, cx + 30 * s, base - 113 * s, 9 * s, 20 * s, 3 * s); fill(cr, CREAM)
        poly(cr, [(cx + 2 * s, base - 119 * s), (cx - 14 * s, base - 101 * s), (cx - 3 * s, base - 101 * s), (cx - 9 * s, base - 87 * s), (cx + 9 * s, base - 106 * s), (cx - 2 * s, base - 106 * s)]); fill(cr, GREEN)

def _bag(cr, cx, base, s, tied, colour):
    cr.new_path(); cr.move_to(cx - 80 * s, base); cr.curve_to(cx - 120 * s, base - 100 * s, cx - 70 * s, base - 190 * s, cx - (56 - 44 * tied) * s, base - 200 * s)
    cr.line_to(cx + (56 - 44 * tied) * s, base - 200 * s); cr.curve_to(cx + 70 * s, base - 190 * s, cx + 120 * s, base - 100 * s, cx + 80 * s, base); cr.close_path(); fill(cr, colour)
    if tied > 0.5:
        poly(cr, [(cx - 14 * s, base - 198 * s), (cx + 14 * s, base - 198 * s), (cx + 34 * s, base - 240 * s), (cx - 34 * s, base - 240 * s)]); fill(cr, colour)
        rrect(cr, cx - 18 * s, base - 206 * s, 36 * s, 10 * s, 5 * s); fill(cr, APRICOT)
    else:
        ellipse(cr, cx, base - 200 * s, (56 - 44 * tied) * s, 12 * s); fill(cr, mix(colour, INK, 0.35))

def battery_bin(cr, cx, base, s=1.0):
    """A battery / e-waste collection bin (vapes hold a battery: never the house rubbish)."""
    rrect(cr, cx - 80 * s, base - 190 * s, 160 * s, 190 * s, 14 * s); fill(cr, GREEN)
    rrect(cr, cx - 90 * s, base - 206 * s, 180 * s, 26 * s, 10 * s); fill(cr, '#557C3E')
    rrect(cr, cx - 40 * s, base - 200 * s, 80 * s, 10 * s, 5 * s); fill(cr, '#2F4A22')
    # battery symbol
    rrect(cr, cx - 44 * s, base - 130 * s, 80 * s, 46 * s, 8 * s); fill(cr, CREAM)
    rrect(cr, cx + 36 * s, base - 118 * s, 10 * s, 22 * s, 3 * s); fill(cr, CREAM)
    poly(cr, [(cx + 2 * s, base - 124 * s), (cx - 16 * s, base - 104 * s), (cx - 4 * s, base - 104 * s), (cx - 10 * s, base - 90 * s), (cx + 10 * s, base - 110 * s), (cx - 2 * s, base - 110 * s)]); fill(cr, GREEN)
    # recycling arrows as three chevrons
    for k in range(3):
        a = k * 2 * math.pi / 3 - math.pi / 2
        px, py = cx + math.cos(a) * 22 * s, base - 46 * s + math.sin(a) * 22 * s
        cr.new_path(); cr.arc(cx, base - 46 * s, 22 * s, a + 0.35, a + 1.6); stroke(cr, CREAM, 5 * s)
        circle(cr, px, py, 5 * s); fill(cr, CREAM)

def small_thing(cr, kind, cx, cy, s=1.0):
    if kind == 'pack':
        rrect(cr, cx - 24 * s, cy - 36 * s, 48 * s, 72 * s, 6 * s); fill(cr, '#D8D4CA'); rrect(cr, cx - 24 * s, cy - 36 * s, 48 * s, 22 * s, 6 * s); fill(cr, GREY)
    elif kind == 'lighter':
        rrect(cr, cx - 12 * s, cy - 26 * s, 24 * s, 52 * s, 6 * s); fill(cr, '#F2B134'); rrect(cr, cx - 12 * s, cy - 36 * s, 24 * s, 14 * s, 4 * s); fill(cr, GREY)
    elif kind == 'vape':
        vape(cr, cx - 13 * s, cy - 30 * s, 0.75 * s, wisp=False, on=False)
    elif kind == 'pod':
        rrect(cr, cx - 14 * s, cy - 18 * s, 28 * s, 36 * s, 7 * s); fill(cr, PALE)
    elif kind == 'pipe':
        cr.new_path(); cr.move_to(cx - 30 * s, cy + 10 * s); cr.line_to(cx + 24 * s, cy - 6 * s); stroke(cr, '#8B5E3C', 9 * s)
        rrect(cr, cx + 16 * s, cy - 28 * s, 22 * s, 28 * s, 5 * s); fill(cr, WOOD)
    elif kind == 'charger':
        rrect(cr, cx - 16 * s, cy - 16 * s, 32 * s, 32 * s, 6 * s); fill(cr, CREAM); cr.new_path(); cr.move_to(cx, cy + 16 * s); cr.curve_to(cx, cy + 50 * s, cx + 30 * s, cy + 30 * s, cx + 30 * s, cy + 60 * s); stroke(cr, CREAM, 4 * s)

def ashtray(cr, cx, cy, s=1.0):
    ellipse(cr, cx, cy, 150 * s, 44 * s); fill(cr, '#8A95A3')
    ellipse(cr, cx, cy - 8 * s, 120 * s, 30 * s); fill(cr, '#6E7987')

def car(cr, cx, base, s=1.0):
    rrect(cr, cx - 160 * s, base - 90 * s, 320 * s, 60 * s, 24 * s); fill(cr, GREEN)
    poly(cr, [(cx - 90 * s, base - 88 * s), (cx - 60 * s, base - 140 * s), (cx + 70 * s, base - 140 * s), (cx + 100 * s, base - 88 * s)]); fill(cr, GREEN)
    poly(cr, [(cx - 70 * s, base - 92 * s), (cx - 50 * s, base - 128 * s), (cx + 60 * s, base - 128 * s), (cx + 82 * s, base - 92 * s)]); fill(cr, MIST)
    for dx in (-95, 95): circle(cr, cx + dx * s, base - 28 * s, 28 * s); fill(cr, INK); circle(cr, cx + dx * s, base - 28 * s, 12 * s); fill(cr, GREY)

def window_scene(cr, x, y, w, h, warm=True, sun=0.7, open_=False):
    """A window. warm=False: cool grey-blue morning with no sun."""
    rrect(cr, x, y, w, h, 14); fill(cr, WARM_SKY if warm else COOL_SKY)
    if warm:
        circle(cr, x + w * 0.5, y + h * sun, w * 0.16); fill(cr, APRICOT)
    cr.rectangle(x, y + h * 0.7, w, h * 0.3); fill(cr, SLATE if warm else '#7F93AB')
    rrect(cr, x, y, w, h, 14); stroke(cr, CREAM, 12)
    if not open_:
        cr.new_path(); cr.move_to(x + w / 2, y); cr.line_to(x + w / 2, y + h); stroke(cr, CREAM, 7)

def globe(cr, cx, cy, r, dots=40, turn=0.0):
    circle(cr, cx, cy, r); fill(cr, '#B9CBDD')
    cr.save(); circle(cr, cx, cy, r); cr.clip()
    for (dx, dy, rr) in ((-0.3, -0.2, 0.35), (0.25, 0.1, 0.4), (-0.1, 0.45, 0.25), (1.2, -0.3, 0.3), (-1.3, 0.2, 0.35)):
        px = ((dx + turn + 1.6) % 3.2) - 1.6
        ellipse(cr, cx + px * r, cy + dy * r, rr * r * max(0.2, math.cos(px * 0.9)), rr * r); fill(cr, '#9DB08F')
    rnd = random.Random(7)
    for _ in range(dots):
        a, d = rnd.random() * 2 * math.pi, math.sqrt(rnd.random()) * r * 0.9
        circle(cr, cx + math.cos(a) * d, cy + math.sin(a) * d, 4); fill(cr, '#6E7987')
    cr.restore()

def table(cr, x, y, w, h=26, legs=120):
    for sx in (x + 26, x + w - 44): cr.rectangle(sx, y + h - 4, 18, legs); fill(cr, WOOD_DARK)
    rrect(cr, x, y, w, h, 10); fill(cr, WOOD)

def sun(cr, cx, cy, r, t=0.0, colour=APRICOT):
    for k in range(10):
        a = k * math.pi / 5 + t * 0.2
        cr.new_path(); cr.move_to(cx + math.cos(a) * r * 1.3, cy + math.sin(a) * r * 1.3); cr.line_to(cx + math.cos(a) * r * 1.65, cy + math.sin(a) * r * 1.65); stroke(cr, colour, r * 0.14)
    circle(cr, cx, cy, r); fill(cr, colour)

def cloud(cr, cx, cy, s=1.0, colour='#E9EEF4', a=1.0):
    for dx, dy, r in ((-40, 6, 30), (0, -12, 40), (42, 4, 32), (0, 14, 34)):
        circle(cr, cx + dx * s, cy + dy * s, r * s); fill(cr, colour, a)

def rain(cr, x, y, w, h, t=0.0, a=1.0):
    rnd = random.Random(3)
    for _ in range(26):
        px = x + rnd.random() * w; ph = rnd.random()
        py = y + ((ph + t * 0.9) % 1.0) * h
        cr.new_path(); cr.move_to(px, py); cr.line_to(px - 6, py + 22); stroke(cr, '#7F93AB', 3, 0.8 * a)

def goal(cr, x, base, w, h):
    cr.new_path(); cr.move_to(x, base); cr.line_to(x, base - h); cr.line_to(x + w, base - h); cr.line_to(x + w, base); stroke(cr, CREAM, 9)
    for k in range(1, 5):
        cr.new_path(); cr.move_to(x + w * k / 5, base - h); cr.line_to(x + w * k / 5, base); stroke(cr, CREAM, 2, 0.7)
    for k in range(1, 4):
        cr.new_path(); cr.move_to(x, base - h * k / 4); cr.line_to(x + w, base - h * k / 4); stroke(cr, CREAM, 2, 0.7)

def ball(cr, cx, cy, r):
    circle(cr, cx, cy, r); fill(cr, CREAM); circle(cr, cx, cy, r); stroke(cr, INK, 2.5)
    circle(cr, cx, cy, r * 0.36); fill(cr, INK)

def stairs(cr, x, base, w, h, n=5):
    for k in range(n):
        cr.rectangle(x + w * k / n, base - h * (k + 1) / n, w * (n - k) / n, h / n + 1); fill(cr, mix('#C5CFDB', '#AEB9C6', k / n))

def promise_paper(cr, cx, cy, s=1.0):
    rrect(cr, cx - 140 * s, cy - 180 * s, 280 * s, 360 * s, 14 * s); fill(cr, CREAM)
    for k in range(5): rrect(cr, cx - 100 * s, cy - 130 * s + k * 44 * s, (200 if k < 4 else 120) * s, 12 * s, 6 * s); fill(cr, MIST)
