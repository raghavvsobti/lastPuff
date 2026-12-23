"""Flat illustration motifs for the LastPuff lesson videos, drawn with cairo in the app palette.

Art rules (docs/reviews/PERSONA_REVIEW.md, item 12):
- No gore, no shock, no disgust images. Damage is shown as soft grey, healing as warm colour.
- Nobody is drawn smiling while they hold a cigarette or a vape (person() enforces this).
- Red is for the SOS button and the warning triangle only. No red cross on white (protected emblem).
- A varied cast (CAST): ages, skin tones, hair, hijab, kandura and work clothes.
Most motifs take an optional time `t` in seconds so they can move."""
import math, random
import cairocffi as cairo
import paper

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

SLATE = '#35557C'; DEEP = '#1F3248'; MIST = '#CBD6DC'; PALE = '#86A0B4'; CREAM = '#FBF5E6'
APRICOT = '#EE9443'; APRICOT_SOFT = '#F6D9B4'; GREY = '#9AA3AD'; DULL = '#B9B4AA'; INK = '#17243A'
WOOD = '#C99A58'; WOOD_DARK = '#7E5837'; RED = '#C2412D'; GREEN = '#66863F'; TEAL = '#2A9D8F'
SAND = '#E3C48E'; COOL_SKY = '#9FB3C0'; COOL_FLOOR = '#74899A'; WARM_SKY = '#F3BE7E'
SKIN = ['#EFC09A', '#DDA077', '#BC8055', '#94603D', '#673E29']

def fill(cr, c, a=1.0, **kw):
    """Every shape is a piece of cut paper (paper.py)."""
    paper.fill(cr, rgb(c), a, **kw)

def stroke(cr, c, w, a=1.0, cap=cairo.LINE_CAP_ROUND):
    paper.stroke(cr, rgb(c), w, a, cap)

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
    'sara':   dict(skin=1, hair='long', hair_col='#4A2F22', outfit='shirt', top='#23796F', bottom='#2F3E55'),
    'lina':   dict(skin=0, hair='bun', hair_col='#2B2B33', outfit='hoodie', top='#8A5275', bottom='#2F3E55', build=0.95),
    'zayd':   dict(skin=3, hair='curly', hair_col='#1E1E24', outfit='tee', top='#D4683F', bottom='#3A4658', build=0.98),
    # supporting cast
    'khalid': dict(skin=2, hair='ghutra', hair_col='#8E8E96', beard='beard', beard_col='#A9A9B0', outfit='kandura', top='#FAFAF7', bottom='#FAFAF7', build=1.1),
    'fatima': dict(skin=1, hair='hijab', hair_col='#C06C84', outfit='abaya', top='#33384A', bottom='#33384A'),
    'noura':  dict(skin=3, hair='hijab', hair_col='#E9EEF4', outfit='scrubs', top='#4C9D94', bottom='#4C9D94'),
    'raj':    dict(skin=3, hair='hardhat', hair_col='#1E1E24', beard='moustache', beard_col='#1E1E24', outfit='hivis', top='#F28C28', bottom='#3A4658', build=1.05),
    'tariq':  dict(skin=2, hair='cap', hair_col='#3A4658', beard='stubble', beard_col='#2B2B33', outfit='tee', top='#E2A02B', bottom='#3A4658', build=1.12),
    'grace':  dict(skin=4, hair='bun', hair_col='#B9BDC4', glasses=True, outfit='cardigan', top='#A84F6B', bottom='#4A4458', build=1.05, scale=0.94),
    'james':  dict(skin=0, hair='bald', hair_col='#B9BDC4', beard='stubble', beard_col='#9AA3AD', glasses=True, outfit='tie', top='#E9EEF4', bottom='#2F3E55', build=1.1),
    'mei':    dict(skin=0, hair='pony', hair_col='#1E1E24', outfit='tie', top='#E9EEF4', bottom='#4A4458', build=0.94, scale=0.95),
    'amina':  dict(skin=4, hair='curly', hair_col='#1E1E24', outfit='dress', top='#E2A02B', bottom='#3A4658'),
    'yusuf':  dict(skin=1, hair='short', hair_col='#B9BDC4', beard='beard', beard_col='#D5D8DC', outfit='cardigan', top='#5C7548', bottom='#4A4458', build=1.08, scale=0.96),
    # children and teenagers
    'ali':    dict(skin=2, hair='short', hair_col='#2B2B33', outfit='tee', top=GREEN, bottom='#3A4658', scale=0.6, head=1.28),
    'mira':   dict(skin=1, hair='pony', hair_col='#4A2F22', outfit='dress', top='#D4683F', bottom='#3A4658', scale=0.55, head=1.3),
    'teen_a': dict(skin=2, hair='short', hair_col='#2B2B33', outfit='hoodie', top=SLATE, bottom=INK, scale=0.86, head=1.08),
    'teen_b': dict(skin=4, hair='curly', hair_col='#1E1E24', outfit='tee', top='#E2A02B', bottom='#3A4658', scale=0.84, head=1.08),
    'teen_c': dict(skin=0, hair='long', hair_col='#8B5E3C', outfit='hoodie', top='#8A5275', bottom='#2F3E55', scale=0.82, head=1.08),
    'teen_d': dict(skin=0, hair='bun', hair_col='#2B2B33', outfit='hoodie', top='#8A5275', bottom='#2F3E55', scale=0.84, head=1.08),
}
CROWD = ['khalid', 'noura', 'raj', 'sara', 'james', 'fatima', 'tariq', 'grace', 'zayd', 'mei', 'omar', 'amina', 'yusuf', 'lina']

ARMS = {  # (elbow, hand) for the arm on the viewer's right, origin at the hips, y up is negative
    'down': ((52, -52), (50, 2)), 'up': ((66, -118), (74, -178)), 'out': ((72, -84), (106, -66)),
    'open': ((72, -86), (108, -120)), 'mouth': ((60, -54), (18, -118)), 'hold': ((58, -50), (66, -84)),
    'lap': ((54, -48), (26, -8)), 'fwd': ((62, -92), (98, -100)), 'chest': ((56, -50), (14, -64)),
    'table': ((58, -52), (40, -22)),
}

def _limb(cr, x0, y0, w0, x1, y1, w1):
    """A tapered strip with rounded ends."""
    a = math.atan2(y1 - y0, x1 - x0); nx, ny = -math.sin(a), math.cos(a)
    cr.new_path(); cr.move_to(x0 + nx * w0, y0 + ny * w0)
    cr.arc(x0, y0, w0, a + math.pi / 2, a + 1.5 * math.pi); cr.line_to(x1 - nx * w1, y1 - ny * w1)
    cr.arc(x1, y1, w1, a - math.pi / 2, a + math.pi / 2); cr.close_path()

def _hand(cr, x, y, ang, side, skin):
    """A mitten with a thumb, pointing along the forearm."""
    cr.save(); cr.translate(x, y); cr.rotate(ang)
    rrect(cr, -1, -12 * side - 2.5, 14, 8, 4); fill(cr, mix(skin, INK, 0.06), lift=0.5)
    rrect(cr, -9, -10, 27, 20, 9.5); fill(cr, skin, lift=0.7)
    cr.restore()

def person(cr, cx, base, s=1.0, who='omar', sit=False, l='down', r='down', face='calm', hold=None, lean=0.0, rot=0.0,
           t=None, chair=False, alpha=1.0, **over):
    """A paper puppet: jointed limbs, a cut-out face. (cx, base) is the point between the feet. hold: cig, vape, cup,
    glass, phone, dish (in the hand on the viewer's right). face: calm, smile, laugh, neutral, closed, cough, unsure, down."""
    c = dict(CAST[who]); c.update(over)
    if hold in ('cig', 'vape', 'cig_unlit', 'vape_off') and face in ('smile', 'laugh', 'calm', 'closed'): face = 'neutral'
    k = c.get('scale', 1.0) * s; b = c.get('build', 1.0); skin = SKIN[c['skin'] % len(SKIN)]
    top, bottom, hc, outfit, hair = c['top'], c['bottom'], c['hair_col'], c['outfit'], c['hair']
    long = outfit in ('kandura', 'abaya'); leg = 70 if sit else 116
    dark, lite = mix(top, INK, 0.22), mix(top, CREAM, 0.22)
    ph = 0.0 if t is None else t + c['skin'] * 1.3 + len(who)
    nod = 0.0 if t is None else math.sin(ph * 0.9) * 0.035      # the puppet is nudged a little between frames
    breathe = 0.0 if t is None else math.sin(ph * 1.5) * 1.0
    if alpha < 1.0: cr.push_group()
    cr.save(); cr.translate(cx, base); cr.scale(k, k)
    if rot: cr.translate(0, -150); cr.rotate(rot); cr.translate(0, 150)
    if chair:
        for sx in (-46 * b, 46 * b - 11): cr.rectangle(sx, -leg - 6, 11, leg + 4); fill(cr, WOOD_DARK)
        rrect(cr, -54 * b, -leg - 120, 108 * b, 22, 9); fill(cr, WOOD_DARK)
        rrect(cr, -54 * b, -leg - 82, 108 * b, 20, 9); fill(cr, WOOD_DARK)
        for sx in (-52 * b, 52 * b - 12): cr.rectangle(sx, -leg - 126, 12, 134); fill(cr, mix(WOOD_DARK, INK, 0.12))
    # shoes, then legs
    for sx in (-1, 1):
        fx = sx * (22 if sit else 17) * b
        cr.new_path(); cr.move_to(fx - sx * 11, 1); cr.line_to(fx - sx * 11, -13); cr.curve_to(fx + sx * 4, -19, fx + sx * 22, -12, fx + sx * 24, 1); cr.close_path()
        fill(cr, '#2A2A32' if not long else '#5A4030')
    if not long:
        for sx in (-1, 1):
            if sit: _limb(cr, sx * 17 * b, -leg + 2, 14.5 * b, sx * 21 * b, -17, 10.5 * b)
            else: _limb(cr, sx * 15 * b, -leg + 2, 14.5 * b, sx * 16.5 * b, -19, 9.5 * b)
            fill(cr, bottom if sx < 0 else mix(bottom, CREAM, 0.05))
    cr.translate(0, -leg)
    if lean: cr.rotate(lean)
    cr.translate(0, breathe)
    hs = c.get('head', 1.0)
    def head_space():
        cr.save(); cr.translate(0, -112); cr.rotate(nod); cr.scale(hs, hs); cr.translate(0, 112)
    head_space()
    if hair == 'long':
        cr.new_path(); cr.move_to(-36, -166); cr.curve_to(-52, -130, -48, -104, -40, -84); cr.line_to(-10, -92); cr.line_to(12, -88); cr.line_to(42, -84)
        cr.curve_to(48, -104, 52, -130, 36, -166); cr.close_path(); fill(cr, hc)
    elif hair == 'pony':
        cr.new_path(); cr.move_to(28, -176); cr.curve_to(62, -178, 58, -130, 44, -108); cr.curve_to(40, -130, 38, -146, 24, -156); cr.close_path(); fill(cr, hc)
    elif hair == 'hijab':
        cr.new_path(); cr.move_to(-34, -160); cr.curve_to(-50, -120, -52 * b, -92, -40 * b, -78); cr.line_to(40 * b, -78); cr.curve_to(52 * b, -92, 50, -120, 34, -160); cr.close_path(); fill(cr, mix(hc, INK, 0.14))
    cr.restore()
    # neck, then body
    rrect(cr, -12, -128, 24, 34, 6); fill(cr, mix(skin, INK, 0.16))
    def torso(hem, hw):
        cr.new_path(); cr.move_to(-13, -113); cr.curve_to(-30 * b, -111, -43 * b, -106, -44 * b, -86)
        cr.line_to(-hw * b, hem); cr.line_to(hw * b, hem); cr.line_to(44 * b, -86)
        cr.curve_to(43 * b, -106, 30 * b, -111, 13, -113); cr.close_path()
    if long:
        hem = leg - 14; torso(hem, 53); fill(cr, top)
        if outfit == 'kandura':
            cr.new_path(); cr.move_to(0, -112); cr.line_to(0, -58); stroke(cr, '#BDB9AC', 2.6)
            for sx in (-24, 26): cr.new_path(); cr.move_to(sx, -20); cr.line_to(sx * 1.25, hem - 8); stroke(cr, '#D6D2C5', 2.4)
        else:
            cr.new_path(); cr.move_to(0, -100); cr.line_to(3, hem - 6); stroke(cr, lite, 3)
    elif outfit == 'dress':
        torso(46 if not sit else 14, 57); fill(cr, top)
        rrect(cr, -41 * b, -38, 82 * b, 9, 4); fill(cr, dark, lift=0.4)
        for i in range(5): circle(cr, (-34 + i * 17) * b, 16 - (i % 2) * 24, 4); fill(cr, lite)
    else:
        torso(8, 39); fill(cr, top)
        if outfit in ('shirt', 'cardigan'):
            if outfit == 'cardigan':
                poly(cr, [(-12, -113), (12, -113), (6, 7), (-6, 7)]); fill(cr, mix(top, CREAM, 0.72), lift=0)
            else:
                rrect(cr, -4.5, -108, 9, 114, 3); fill(cr, dark, lift=0.3)
                rrect(cr, 13 * b, -80, 19 * b, 21, 3); fill(cr, dark, lift=0.4)
            for sx in (-1, 1): poly(cr, [(sx * 1, -108), (sx * 15, -119), (sx * 23, -103), (sx * 9, -93)]); fill(cr, lite, lift=0.5)
            for i in range(4): circle(cr, 0, -84 + i * 25, 2.6); fill(cr, CREAM)
        elif outfit == 'tee':
            cr.new_path(); cr.arc(0, -114, 17, 0.08 * math.pi, 0.92 * math.pi); cr.close_path(); fill(cr, mix(skin, INK, 0.08), lift=0)
            for i in range(3): rrect(cr, -40.5 * b, -72 + i * 25, 81 * b, 8.5, 2); fill(cr, lite, lift=0)
        elif outfit == 'tie':
            for sx in (-1, 1): poly(cr, [(0, -106), (sx * 15, -118), (sx * 21, -103), (sx * 8, -94)]); fill(cr, CREAM, lift=0.5)
            poly(cr, [(-5, -106), (5, -106), (8, -48), (0, -36), (-8, -48)]); fill(cr, SLATE, lift=0.5)
        elif outfit == 'scrubs':
            poly(cr, [(-15, -114), (15, -114), (0, -88)]); fill(cr, skin, lift=0)
            rrect(cr, 10 * b, -78, 20, 20, 3); fill(cr, dark, lift=0.4); cr.new_path(); cr.move_to(17 * b, -86); cr.line_to(17 * b, -66); stroke(cr, CREAM, 3)
        elif outfit == 'hivis':
            for sx in (-24 * b, 24 * b - 9): cr.rectangle(sx, -108, 9, 115); fill(cr, '#EFE08A', lift=0.3)
            cr.rectangle(-40 * b, -44, 80 * b, 11); fill(cr, '#EFE08A', lift=0.3)
        elif outfit == 'hoodie':
            cr.new_path(); cr.move_to(-26, -112); cr.curve_to(-20, -84, 20, -84, 26, -112); cr.curve_to(12, -100, -12, -100, -26, -112); cr.close_path(); fill(cr, dark, lift=0.5)
            for sx in (-7, 7): cr.new_path(); cr.move_to(sx, -92); cr.line_to(sx * 1.2, -68); stroke(cr, CREAM, 2.6)
            poly(cr, [(-21 * b, -34), (21 * b, -34), (28 * b, -6), (-28 * b, -6)]); fill(cr, dark, lift=0.4)
    # arms: upper arm, forearm, cuff, hand
    hand = {}
    for side, pose in ((-1, l), (1, r)):
        (ex, ey), (hx, hy) = ARMS[pose]
        X0, Y0, X1, Y1, X2, Y2 = side * 37 * b, -94, side * ex * b, ey, side * hx * b, hy
        ang = math.atan2(Y2 - Y1, X2 - X1)
        _hand(cr, X2, Y2, ang, side if math.cos(ang) >= 0 else -side, skin)
        bare = outfit == 'tee'
        fx, fy = X2 - math.cos(ang) * 8, Y2 - math.sin(ang) * 8
        _limb(cr, X1, Y1, 9.6 * b if not bare else 7.4, fx, fy, 7.6 if not bare else 6.6); fill(cr, lite if not bare else skin, lift=0.8)
        _limb(cr, X0, Y0, 12.5 * b, X1, Y1, 10.2 * b); fill(cr, top, lift=0.8)
        hand[side] = (X2, Y2)
    # head
    head_space()
    if hair == 'ghutra':
        cr.new_path(); cr.move_to(-32, -180); cr.curve_to(-54, -140, -58, -110, -50, -80); cr.line_to(-18, -92); cr.line_to(18, -92); cr.line_to(50, -80); cr.curve_to(58, -110, 54, -140, 32, -180); cr.close_path(); fill(cr, '#F4F0E4')
    if hair == 'curly':
        for i in range(9):
            a_ = math.pi * (0.93 + 1.14 * i / 8); circle(cr, math.cos(a_) * 31, -156 + math.sin(a_) * 30, 15 + (i % 3) * 1.5); fill(cr, hc)
    if hair not in ('hijab', 'ghutra', 'long'):
        for sx in (-1, 1): ellipse(cr, sx * 33.5, -148, 7, 9.5); fill(cr, mix(skin, INK, 0.07), lift=0.6)
    def skull():
        cr.new_path(); cr.move_to(-32, -160); cr.curve_to(-32, -200, 32, -200, 32, -160)
        cr.curve_to(33, -138, 22, -113, 0, -113); cr.curve_to(-22, -113, -33, -138, -32, -160); cr.close_path()
    skull(); fill(cr, skin)
    back = face == 'back'
    beard = None if back else c.get('beard')
    if beard == 'beard':
        cr.new_path(); cr.move_to(-32.5, -152); cr.curve_to(-33, -126, -18, -106, 0, -106); cr.curve_to(18, -106, 33, -126, 32.5, -152)
        cr.curve_to(27, -143, 21, -140, 13, -140); cr.curve_to(6, -143, -6, -143, -13, -140); cr.curve_to(-21, -140, -27, -143, -32.5, -152); cr.close_path(); fill(cr, c.get('beard_col', hc), lift=0.5)
    elif beard == 'stubble':
        cr.new_path(); cr.move_to(-31, -140); cr.curve_to(-26, -120, -14, -113, 0, -113); cr.curve_to(14, -113, 26, -120, 31, -140); cr.curve_to(14, -128, -14, -128, -31, -140); cr.close_path(); fill(cr, mix(skin, c.get('beard_col', hc), 0.32), lift=0)
    if back:
        skull(); fill(cr, hc if hair not in ('bald', 'cap', 'hardhat') else skin); face = 'none'
    # face
    blink = t is not None and (ph % 4.3) < 0.17
    ey = -155
    if face != 'none':
        for sx in (-1, 1): circle(cr, sx * 20, -139, 6.5); fill(cr, '#D4683F', 0.20, grain=False)
        wide = 1.35 if face in ('unsure', 'cough') else 1.0
        if face == 'closed' or blink:
            for ex in (-12.5, 12.5): cr.new_path(); cr.arc(ex, ey - 3, 6, 0.12 * math.pi, 0.88 * math.pi); stroke(cr, INK, 2.8)
        elif face == 'down':
            for ex in (-12.5, 12.5): cr.new_path(); cr.arc(ex, ey, 5.4, 0.0, math.pi); cr.close_path(); fill(cr, INK)
        elif face == 'cough':
            for ex, d in ((-12, -1), (12, 1)): cr.new_path(); cr.move_to(ex - 5 * d, ey - 4); cr.line_to(ex + 4 * d, ey); cr.line_to(ex - 5 * d, ey + 4); stroke(cr, INK, 2.8)
        elif face == 'laugh':
            for ex in (-12.5, 12.5): cr.new_path(); cr.arc(ex, ey + 3, 6, 1.12 * math.pi, 1.88 * math.pi); stroke(cr, INK, 3)
        else:
            for ex in (-12.5, 12.5): ellipse(cr, ex, ey, 3.7, 4.8); fill(cr, INK, grain=False)
        # brows carry the mood
        bi, bo = dict(unsure=(-15, -9), cough=(-8, -13), laugh=(-14, -13), smile=(-13, -12.5), down=(-12, -11)).get(face, (-12, -12))
        bc = INK if hair in ('hijab', 'bald', 'cap', 'hardhat', 'ghutra') or c.get('hair_col') in ('#2B2B33', '#1E1E24') else mix(hc, INK, 0.35)
        for sx in (-1, 1): cr.new_path(); cr.move_to(sx * 7, ey + bi); cr.line_to(sx * 19, ey + bo); stroke(cr, bc, 3.6)
        if c.get('glasses'):
            for ex in (-13, 13): circle(cr, ex, ey, 10); stroke(cr, INK, 2.4)
            cr.new_path(); cr.move_to(-3, ey); cr.line_to(3, ey); stroke(cr, INK, 2.4)
        cr.new_path(); cr.move_to(-1, -153); cr.curve_to(5, -146, 9, -141, 6, -138); cr.line_to(-5, -138); cr.close_path(); fill(cr, mix(skin, '#A0452A', 0.22), lift=0.5)
        my = -128; cr.new_path(); lip = '#7A2E24' if beard != 'beard' else '#E9B9A0'
        if face == 'smile': cr.arc(0, my - 8, 11, 0.16 * math.pi, 0.84 * math.pi); stroke(cr, lip, 3)
        elif face == 'laugh':
            cr.arc(0, my - 5, 11, 0, math.pi); cr.close_path(); fill(cr, '#5A1F1C', lift=0)
            cr.rectangle(-8, my - 5, 16, 3.6); fill(cr, CREAM)
        elif face in ('calm', 'closed'): cr.arc(0, my - 14, 14, 0.32 * math.pi, 0.68 * math.pi); stroke(cr, lip, 3)
        elif face == 'cough': ellipse(cr, 0, my, 6.5, 6.5); fill(cr, '#5A1F1C')
        elif face == 'unsure': cr.move_to(-8, my + 1); cr.curve_to(-3, my - 4, 3, my + 4, 8, my - 1); stroke(cr, lip, 3)
        else: cr.move_to(-7, my); cr.line_to(7, my); stroke(cr, lip, 3)
        if beard == 'moustache':
            cr.new_path(); cr.move_to(0, -138); cr.curve_to(8, -141, 16, -135, 18, -128); cr.curve_to(10, -131, 4, -132, 0, -133); cr.curve_to(-4, -132, -10, -131, -18, -128); cr.curve_to(-16, -135, -8, -141, 0, -138); cr.close_path(); fill(cr, c.get('beard_col', hc), lift=0.4)
    # hair and headwear in front
    if not back or hair in ('cap', 'hardhat', 'ghutra', 'hijab'):
        if hair == 'short':
            cr.new_path(); cr.move_to(-34, -151); cr.curve_to(-41, -196, -14, -205, 6, -202); cr.curve_to(33, -201, 40, -180, 34, -151)
            cr.line_to(29, -168); cr.curve_to(16, -172, 8, -180, 2, -179); cr.curve_to(-10, -172, -20, -171, -29, -168); cr.close_path(); fill(cr, hc)
        elif hair in ('long', 'bun', 'pony'):
            if hair == 'bun': circle(cr, 3, -205, 15); fill(cr, hc)
            cr.new_path(); cr.move_to(-35, -146); cr.curve_to(-42, -196, -18, -203, 0, -203); cr.curve_to(24, -203, 42, -192, 35, -146)
            cr.curve_to(31, -164, 20, -176, -4, -184); cr.curve_to(-14, -172, -30, -168, -35, -146); cr.close_path(); fill(cr, hc)
        elif hair == 'curly':
            for i in range(5): circle(cr, -24 + i * 12, -184 - (2 - abs(i - 2)) * 4, 12); fill(cr, hc)
        elif hair == 'bald':
            for sx in (-1, 1): ellipse(cr, sx * 32, -158, 5.5, 11); fill(cr, hc)
        elif hair == 'hijab':
            cr.new_path(); cr.arc(0, -154, 43, 0.78 * math.pi, 2.22 * math.pi); cr.curve_to(20, -106, -20, -106, 43 * math.cos(0.78 * math.pi), -154 + 43 * math.sin(0.78 * math.pi)); cr.close_path()
            if not back:   # the opening for the face
                cr.set_fill_rule(cairo.FILL_RULE_EVEN_ODD); cr.new_sub_path(); cr.save(); cr.translate(0, -149); cr.scale(28, 33); cr.arc(0, 0, 1, 0, 2 * math.pi); cr.restore(); cr.close_path()
            fill(cr, hc); cr.set_fill_rule(cairo.FILL_RULE_WINDING)
        elif hair == 'ghutra':
            cr.new_path(); cr.move_to(-37, -156); cr.curve_to(-42, -206, 42, -206, 37, -156); cr.curve_to(22, -176, -22, -176, -37, -156); cr.close_path(); fill(cr, '#F4F0E4')
            cr.new_path(); cr.move_to(-36, -180); cr.curve_to(-14, -190, 14, -190, 36, -180); stroke(cr, '#1E1E24', 7, cap=cairo.LINE_CAP_BUTT)
        elif hair == 'cap':
            cr.new_path(); cr.move_to(-35, -166); cr.curve_to(-36, -208, 36, -208, 35, -166); cr.close_path(); fill(cr, hc)
            cr.new_path(); cr.move_to(-6, -170); cr.curve_to(20, -176, 48, -172, 58, -162); cr.line_to(-6, -162); cr.close_path(); fill(cr, mix(hc, INK, 0.3))
        elif hair == 'hardhat':
            cr.new_path(); cr.move_to(-37, -170); cr.curve_to(-38, -214, 38, -214, 37, -170); cr.close_path(); fill(cr, '#E8B62A')
            rrect(cr, -6, -206, 12, 36, 5); fill(cr, '#CF9C17', lift=0.4); rrect(cr, -46, -175, 92, 11, 5); fill(cr, '#CF9C17')
    cr.restore()
    # held object, in the hand on the viewer's right
    if hold:
        hx, hy = hand[1]
        if hold in ('cig', 'cig_unlit'): cigarette(cr, hx + 4, hy - 7, 46, wisp=hold == 'cig', lit=hold == 'cig', t=t, wisp_h=80)
        elif hold in ('vape', 'vape_off'): vape(cr, hx - 9, hy - 46, 0.5, wisp=hold == 'vape' and r in ('mouth', 'hold'), t=t, on=hold == 'vape')
        elif hold == 'cup': cup(cr, hx + 4, hy - 16, 0.42, t=t)
        elif hold == 'glass': glass(cr, hx + 2, hy - 18, 0.5)
        elif hold == 'phone': rrect(cr, hx - 11, hy - 36, 24, 42, 5); fill(cr, DEEP); rrect(cr, hx - 8, hy - 32, 18, 32, 3); fill(cr, MIST)
        elif hold == 'dish':
            ellipse(cr, hx + 10, hy - 6, 36, 10); fill(cr, CREAM); ellipse(cr, hx + 10, hy - 12, 22, 9); fill(cr, '#D4683F')
        rrect(cr, hx - 7, hy - 5, 16, 10, 5); fill(cr, skin, lift=0.4)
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
        rrect(cr, 0, -h / 2, L, h, h / 2); cr.set_dash([13, 11]); stroke(cr, CREAM, 6, alpha); cr.set_dash([])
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
        rrect(cr, x, y, 34 * s, 120 * s, 12 * s); cr.set_dash([13, 11]); stroke(cr, CREAM, 6, alpha); cr.set_dash([])
        rrect(cr, x + 8 * s, y - 26 * s, 18 * s, 26 * s, 6 * s); cr.set_dash([13, 11]); stroke(cr, CREAM, 6, alpha); cr.set_dash([]); return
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
    poly(cr, [(cx - 40 * s, cy - 40 * s), (cx + 40 * s, cy - 40 * s), (cx + 32 * s, cy + 40 * s), (cx - 32 * s, cy + 40 * s)]); fill(cr, '#C4552F')
    cr.new_path(); cr.arc(cx + 42 * s, cy - 6 * s, 16 * s, -math.pi / 2, math.pi / 2); stroke(cr, '#C4552F', 9 * s)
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
        fill(cr, '#FFFFFF')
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
    brass, brass_d = '#D9A441', '#B07D26'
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
        if lab: text(cr, lab, sx, py + 92 * s, 40 * s, CREAM, center=True)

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
    """A side view of a brain with its folds."""
    col = DULL if dull else '#E79AA0'; fold = mix(col, '#8E3B4A', 0.42)
    cr.save(); cr.translate(cx, cy); cr.scale(s, s)
    rrect(cr, 24, 44, 26, 62, 12); fill(cr, mix(col, INK, 0.16))
    ellipse(cr, 66, 52, 36, 24); fill(cr, mix(col, '#8E3B4A', 0.22))
    for i in range(3):
        cr.new_path(); cr.move_to(38, 46 + i * 8); cr.curve_to(56, 42 + i * 10, 78, 46 + i * 9, 96, 52 + i * 5); stroke(cr, fold, 2.2)
    cr.new_path(); cr.move_to(-108, 12); cr.curve_to(-122, -30, -96, -70, -58, -78); cr.curve_to(-30, -102, 14, -102, 40, -84)
    cr.curve_to(82, -80, 114, -46, 108, -6); cr.curve_to(110, 26, 82, 44, 46, 42); cr.curve_to(28, 58, -8, 60, -26, 48)
    cr.curve_to(-56, 58, -100, 46, -108, 12); cr.close_path(); fill(cr, col)
    for pts in (((-88, -4), (-70, -34, -46, -30, -40, -52), (-36, -66, -22, -70, -10, -62)), ((-60, 30), (-50, 6, -24, 12, -14, -8), (-8, -24, 8, -30, 20, -20)),
                ((4, -82), (10, -64, 34, -62, 40, -46), (44, -34, 60, -32, 70, -40)), ((12, 34), (18, 14, 40, 18, 50, 2), (58, -8, 74, -8, 86, 4)), ((-98, 16), (-86, 24, -74, 20, -66, 12), (-62, 8, -58, 2, -54, -6)), ((66, -66), (76, -58, 84, -46, 86, -30), (88, -24, 94, -20, 98, -18))):
        cr.new_path(); cr.move_to(*pts[0]); cr.curve_to(*pts[1]); cr.curve_to(*pts[2]); stroke(cr, fold, 4.6)
    cr.restore()

def body_figure(cr, cx, top, s=1.0, colour='#C5D6EA', glow=0.0, squash=1.0, warm=0.0):
    """A simple standing body with arms and legs (not a pawn). warm 0..1 fills it with warm light from the feet up."""
    if glow > 0:
        g = cairo.RadialGradient(cx, top + 240 * s, 10, cx, top + 240 * s, 340 * s)
        g.add_color_stop_rgba(0, *rgb('#F7C99A', 0.65 * glow)); g.add_color_stop_rgba(1, *rgb('#F7C99A', 0))
        cr.rectangle(cx - 340 * s, top - 110 * s, 680 * s, 700 * s); cr.set_source(g); cr.fill()
    cr.save(); cr.translate(cx, top); cr.scale(s * squash, s)
    def shape():
        """One silhouette, cut from a single sheet."""
        cr.new_path(); cr.move_to(0, 4)
        half = [(26, 4, 37, 22, 36, 46), (35, 68, 26, 84, 17, 92), (16, 104, 22, 108, 34, 112), (62, 116, 80, 126, 84, 156),
                (92, 200, 104, 250, 116, 300), (124, 322, 116, 338, 106, 334), (96, 330, 96, 312, 90, 298), (78, 262, 70, 232, 62, 200),
                (56, 236, 60, 262, 66, 296), (72, 360, 62, 420, 54, 500), (54, 516, 70, 520, 72, 532), (60, 538, 36, 538, 22, 534), (22, 470, 20, 400, 6, 322)]
        for h_ in half: cr.curve_to(*h_)
        # back up the other side, mirrored
        pts = [(0, 4)]
        for h_ in half: pts.append((h_[4], h_[5]))
        cr.line_to(-half[-1][4], half[-1][5])
        for i in range(len(half) - 1, -1, -1):
            x1, y1, x2, y2, _, _ = half[i]; ex, ey = pts[i]
            cr.curve_to(-x2, y2, -x1, y1, -ex, ey)
        cr.close_path()
    shape(); fill(cr, colour)
    if warm > 0:
        cr.save(); shape(); cr.clip(); cr.new_path(); _swell(cr, -140, 540 - 545 * warm + 8, 280, 560, 8, 70, 0); fill(cr, '#F2A45C'); cr.restore()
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
def _swell(cr, x, y, w, bottom, amp, length, ph):
    """A strip of paper with a scalloped top edge, like the waves in a toy theatre."""
    cr.new_path(); cr.move_to(x, y); step = 14; n = int(w / step)
    for i in range(n + 1):
        px = x + w * i / n; u = ((px + ph) / length) % 1.0
        cr.line_to(px, y - amp * (1 - abs(2 * u - 1) ** 1.8))
    cr.line_to(x + w, bottom); cr.line_to(x, bottom); cr.close_path()

def sea(cr, x, y, w, h, sun=True, waves=1.0, calm=False, t=0.0, horizon=0.5, warm=True, sand=0.0, sun_rise=0.0, water=SLATE):
    """Paper sky in bands, a paper sun, and strips of sea which slide past each other. Sand (optional) in front."""
    hy = y + h * horizon; end = y + h * (1 - sand) + (30 if sand else 0)
    bands = ('#F0B878', '#F3C88F', '#F6D8AB', '#F8E6C8') if warm else ('#8FA3B2', '#9DB0BD', '#ACBDC8', '#BCCAD2')
    cr.rectangle(x, y, w, hy - y + 70); fill(cr, bands[0], lift=0)
    for i, f in enumerate((0.34, 0.60, 0.82)):
        _swell(cr, x, y + (hy - y) * f, w, hy + 70, 26 - i * 5, 420 - i * 60, i * 170 + t * 2); fill(cr, bands[i + 1], lift=0.5)
    if sun:
        sx, sy = x + w * 0.70, hy - 10 - sun_rise * 90
        for r, a in ((118, 0.22), (92, 0.32)): circle(cr, sx, sy, r); fill(cr, '#F6C268', a)
        circle(cr, sx, sy, 68); fill(cr, APRICOT)
    for i in range(3):   # gulls
        gx, gy = x + ((w * (0.2 + 0.23 * i) + t * (7 + i * 2)) % (w + 60)) - 30, y + (hy - y) * (0.66 + 0.07 * ((i * 2) % 3)); fl = 5 + 4 * math.sin(t * 5 + i * 2)
        cr.new_path(); cr.move_to(gx - 17, gy - fl); cr.curve_to(gx - 8, gy - fl - 4, gx - 3, gy - 2, gx, gy); cr.curve_to(gx + 3, gy - 2, gx + 8, gy - fl - 4, gx + 17, gy - fl); stroke(cr, mix(INK, '#8A6A50' if warm else '#5B6E7C', 0.35), 3.2)
    if warm and not sand:   # a paper boat, far away
        bx, by = x + w * 0.2 + t * 3, hy + 16 + math.sin(t * 1.2) * 3
        cr.save(); cr.translate(bx, by); cr.rotate(math.sin(t * 1.0) * 0.05)
        poly(cr, [(-4, -8), (-4, -66), (-40, -10)]); fill(cr, CREAM); poly(cr, [(3, -8), (3, -56), (32, -10)]); fill(cr, '#E8D3A8'); poly(cr, [(-46, -6), (46, -6), (30, 18), (-30, 18)]); fill(cr, '#B4553A'); cr.restore()
    n = 6 if not sand else 4
    for i in range(n):
        f = i / n; yy = hy + (end - hy) * (f ** 1.15)
        amp = (3 if calm else 13) * waves * (0.55 + 0.6 * f) + 2
        _swell(cr, x - 40, yy + amp + math.sin(t * 0.9 + i) * 3, w + 80, end + 60, amp, 96 + 40 * i, (1 if i % 2 else -1) * (t * (9 + 5 * i)) + i * 57)
        fill(cr, mix(mix(water, CREAM, 0.30), mix(water, INK, 0.28), f), lift=0.9)
    if sand > 0:
        cr.new_path(); cr.move_to(x, end + 12 + math.sin(t * 0.8) * 4)
        cr.curve_to(x + w * 0.3, end - 26, x + w * 0.7, end + 22, x + w, end - 8); cr.line_to(x + w, y + h); cr.line_to(x, y + h); cr.close_path()
        fill(cr, '#F7EBD0', lift=0.6)
        cr.new_path(); cr.move_to(x, end + 28); cr.curve_to(x + w * 0.3, end - 8, x + w * 0.7, end + 40, x + w, end + 10); cr.line_to(x + w, y + h); cr.line_to(x, y + h); cr.close_path(); fill(cr, SAND)

def wave_path(cr, x, y, w, h, peak=0.5, upto=1.0, amp=1.0):
    """One clear rise, peak, fall line in the box. Returns the point at `upto` (0..1 along the line)."""
    n = 60; last = None
    cr.new_path()
    for i in range(int(n * clamp(upto)) + 1):
        f = i / n
        yy = y + h - h * amp * math.exp(-((f - peak) / 0.19) ** 2)
        (cr.move_to if i == 0 else cr.line_to)(x + w * f, yy); last = (x + w * f, yy)
    return last

def wave_curve(cr, x, y, w, h, peak=0.5, upto=1.0, amp=1.0, colour=SLATE, width=10, fillc=None, fill_a=1.0):
    if fillc:
        wave_path(cr, x, y, w, h, peak, 1.0, amp); cr.line_to(x + w, y + h); cr.line_to(x, y + h); cr.close_path(); fill(cr, fillc, fill_a)
    p = wave_path(cr, x, y, w, h, peak, upto, amp); stroke(cr, colour, width)
    return p

def breathing_circle(cr, cx, cy, r, frac=0.7, label=None):
    """frac 0..1: how full the breath is. Stacked discs open like a flower, each a little after the one inside it."""
    circle(cr, cx, cy, r); fill(cr, CREAM)
    f = clamp(frac)
    for k, col in enumerate(('#C5D3CF', '#93B4B8', '#5E8AA0', SLATE)):
        circle(cr, cx, cy, r * (0.30 + 0.64 * f ** (1 + 0.0 * k) * (1 - k * 0.19) + 0.10 * (3 - k) * 0.55 * (1 - f * 0.55))); fill(cr, col)
    if label: text(cr, label, cx, cy + r * 0.12, r * 0.36, CREAM, center=True)

def plant(cr, cx, base, s=1.0, t=0.0, pot='#C4693D'):
    """A house plant in a clay pot."""
    for i, (a, L) in enumerate(((-1.05, 88), (-0.62, 118), (-0.2, 138), (0.24, 132), (0.66, 112), (1.08, 84))):
        cr.save(); cr.translate(cx, base - 52 * s); cr.rotate(a + math.sin(t * 0.8 + i) * 0.03); cr.scale(s, s)
        cr.new_path(); cr.move_to(0, 6); cr.curve_to(-26, -L * 0.4, -16, -L * 0.8, 0, -L); cr.curve_to(16, -L * 0.8, 26, -L * 0.4, 0, 6); cr.close_path(); fill(cr, ('#55793F', '#7A9A52', '#48693A')[i % 3])
        cr.restore()
    poly(cr, [(cx - 34 * s, base - 58 * s), (cx + 34 * s, base - 58 * s), (cx + 25 * s, base), (cx - 25 * s, base)]); fill(cr, pot)
    rrect(cr, cx - 39 * s, base - 66 * s, 78 * s, 17 * s, 4 * s); fill(cr, mix(pot, CREAM, 0.14))

def frame(cr, x, y, w, h, kind=0):
    """A small framed picture for a wall."""
    rrect(cr, x, y, w, h, 4); fill(cr, WOOD_DARK); rrect(cr, x + 9, y + 9, w - 18, h - 18, 2); fill(cr, CREAM, lift=0.4)
    cr.save(); rrect(cr, x + 18, y + 18, w - 36, h - 36, 2); cr.clip_preserve(); fill(cr, ('#E9B770', '#9FC0C2')[kind % 2], lift=0)
    circle(cr, x + w * 0.62, y + h * 0.42, w * 0.13); fill(cr, ('#D4683F', CREAM)[kind % 2], lift=0.4)
    _swell(cr, x, y + h * 0.66, w, y + h, h * 0.14, w * 0.7, 20 * kind); fill(cr, ('#55793F', SLATE)[kind % 2], lift=0.5); cr.restore()

def tablecloth(cr, x, y, w, drop, bottom, t=0.0, cloth='#F1E3C3', check='#B4553A'):
    """A table with a cloth: checks and a scalloped hem."""
    for sx in (x + 26, x + w - 48): cr.rectangle(sx, y + drop - 20, 22, bottom - y - drop + 20); fill(cr, WOOD_DARK)
    cr.new_path(); cr.move_to(x, y); cr.line_to(x + w, y); cr.line_to(x + w + 6, y + drop); n = max(4, int(w / 52))
    for i in range(n): cr.curve_to(x + w + 6 - (w + 12) * (i + 0.2) / n, y + drop + 18, x + w + 6 - (w + 12) * (i + 0.8) / n, y + drop + 18, x + w + 6 - (w + 12) * (i + 1) / n, y + drop)
    cr.close_path(); p = cr.copy_path(); fill(cr, cloth)
    cr.save(); cr.append_path(p); cr.clip(); cr.new_path()
    for i in range(int(w / 40) + 1): cr.rectangle(x + i * 40 + 8, y, 15, drop + 20); fill(cr, check, 0.42, lift=0)
    for i in range(int(drop / 40) + 1): cr.rectangle(x - 10, y + 16 + i * 40, w + 20, 15); fill(cr, check, 0.42, lift=0)
    cr.restore()
    rrect(cr, x - 10, y - 14, w + 20, 24, 8); fill(cr, cloth)

# ---------------------------------------------------------------- places and props
def door(cr, cx, base, s=1.0, open_=1.0, t=0.0):
    """A door in a dark wall. open_ 0..1; light pours through when open."""
    o = clamp(open_)
    if o > 0:
        poly(cr, [(cx - 76 * s, base), (cx + 76 * s, base), (cx + (76 + 190 * o) * s, base + 150 * s), (cx - (76 + 330 * o) * s, base + 150 * s)]); fill(cr, '#E9A95F', 0.72 * o, lift=0)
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
    fill(cr, RED)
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
