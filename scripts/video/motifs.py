"""Flat illustration motifs for the LastPuff lesson videos, drawn with cairo in the app palette.
Each motif draws into a box (x, y, w, h). No gore, no shock images (copy art direction)."""
import math
import cairocffi as cairo

def rgb(h, a=1.0):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)) + (a,)

SLATE = '#3D5A80'; DEEP = '#22364F'; MIST = '#DCE5F0'; PALE = '#8FA6C2'; CREAM = '#FFFDF8'
APRICOT = '#F0A35E'; APRICOT_SOFT = '#FBE6D2'; GREY = '#9AA3AD'; DULL = '#B9B4AA'; INK = '#17243A'
SKIN = ['#E8B48A', '#C98E66', '#8D5B3E', '#F1C7A3']; SHIRT = ['#3D5A80', '#E07A5F', '#F2B134', '#6A994E', '#8E6C8A']

def fill(cr, c, a=1.0):
    cr.set_source_rgba(*rgb(c, a)); cr.fill()

def stroke(cr, c, w, a=1.0, cap=cairo.LINE_CAP_ROUND):
    cr.set_source_rgba(*rgb(c, a)); cr.set_line_width(w); cr.set_line_cap(cap); cr.stroke()

def rrect(cr, x, y, w, h, r):
    cr.new_sub_path()
    cr.arc(x + w - r, y + r, r, -math.pi / 2, 0); cr.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    cr.arc(x + r, y + h - r, r, math.pi / 2, math.pi); cr.arc(x + r, y + r, r, math.pi, 1.5 * math.pi); cr.close_path()

def circle(cr, x, y, r):
    cr.new_path(); cr.arc(x, y, r, 0, 2 * math.pi)

# ---------------------------------------------------------------- people
def person(cr, cx, base, s=1.0, shirt=0, skin=0, sitting=False, arm_up=False, eyes_closed=False, smile=True, hold=None):
    """Simple friendly figure. base = y of feet. hold: 'cig', 'vape', 'cup', 'phone' in right hand."""
    h = 230 * s
    top = base - h
    # legs
    cr.new_path()
    if sitting:
        cr.move_to(cx - 18 * s, base - 70 * s); cr.line_to(cx + 30 * s, base - 70 * s); cr.line_to(cx + 30 * s, base)
        stroke(cr, INK, 18 * s)
    else:
        cr.move_to(cx - 14 * s, base - 90 * s); cr.line_to(cx - 16 * s, base)
        cr.move_to(cx + 14 * s, base - 90 * s); cr.line_to(cx + 16 * s, base); stroke(cr, INK, 18 * s)
    # body
    rrect(cr, cx - 38 * s, top + 62 * s, 76 * s, (110 if not sitting else 100) * s, 30 * s); fill(cr, SHIRT[shirt % len(SHIRT)])
    # arms
    cr.new_path(); cr.move_to(cx - 34 * s, top + 80 * s); cr.line_to(cx - 52 * s, top + 150 * s); stroke(cr, SHIRT[shirt % len(SHIRT)], 16 * s)
    hx, hy = (cx + 58 * s, top + 70 * s) if arm_up else (cx + 54 * s, top + 148 * s)
    cr.new_path(); cr.move_to(cx + 34 * s, top + 80 * s); cr.line_to(hx, hy); stroke(cr, SHIRT[shirt % len(SHIRT)], 16 * s)
    circle(cr, hx, hy, 8 * s); fill(cr, SKIN[skin % len(SKIN)])
    if hold == 'cig': cigarette(cr, hx + 2 * s, hy - 4 * s, 46 * s, wisp=True)
    elif hold == 'vape': vape(cr, hx - 6 * s, hy - 40 * s, 0.5 * s)
    elif hold == 'cup': cup(cr, hx, hy - 6 * s, 0.6 * s)
    elif hold == 'phone': rrect(cr, hx - 8 * s, hy - 30 * s, 20 * s, 34 * s, 4 * s); fill(cr, DEEP)
    # head
    circle(cr, cx, top + 34 * s, 32 * s); fill(cr, SKIN[skin % len(SKIN)])
    cr.new_path(); cr.arc(cx, top + 26 * s, 33 * s, math.pi * 1.05, math.pi * 1.95); fill(cr, INK)
    if eyes_closed:
        for ex in (-11, 11):
            cr.new_path(); cr.arc(cx + ex * s, top + 36 * s, 5 * s, 0.1 * math.pi, 0.9 * math.pi); stroke(cr, INK, 2.5 * s)
    else:
        for ex in (-11, 11): circle(cr, cx + ex * s, top + 36 * s, 3.2 * s); fill(cr, INK)
    if smile:
        cr.new_path(); cr.arc(cx, top + 44 * s, 9 * s, 0.15 * math.pi, 0.85 * math.pi); stroke(cr, INK, 2.5 * s)
    else:
        cr.new_path(); cr.move_to(cx - 7 * s, top + 52 * s); cr.line_to(cx + 7 * s, top + 52 * s); stroke(cr, INK, 2.5 * s)

def crowd(cr, x, y, w, h):
    n = 6
    for i in range(n):
        s = 0.78 if i % 2 else 0.7
        person(cr, x + w * (i + 0.5) / n, y + h - (8 if i % 2 else 30), s, shirt=i, skin=i, smile=True)

# ---------------------------------------------------------------- objects
def cigarette(cr, x, y, L, wisp=True, lit=True, dashed=False):
    h = L * 0.15
    if dashed:
        rrect(cr, x, y - h / 2, L, h, h / 2); cr.set_dash([6, 6]); stroke(cr, DULL, 2.5); cr.set_dash([]); return
    rrect(cr, x, y - h / 2, L, h, h / 2); fill(cr, CREAM)
    rrect(cr, x, y - h / 2, L * 0.28, h, h / 2); fill(cr, '#E0A877')
    if lit:
        circle(cr, x + L - h * 0.2, y, h * 0.42); fill(cr, APRICOT)
    if wisp:
        smoke(cr, x + L, y - h / 2, L * 1.3)

def smoke(cr, x, y, height, w=6, a=0.75, colour=GREY):
    grad = cairo.LinearGradient(0, y, 0, y - height)
    grad.add_color_stop_rgba(0, *rgb(colour, a)); grad.add_color_stop_rgba(1, *rgb(colour, 0))
    cr.new_path(); cr.move_to(x, y)
    cr.curve_to(x + height * 0.15, y - height * 0.25, x - height * 0.15, y - height * 0.45, x + height * 0.03, y - height * 0.65)
    cr.curve_to(x + height * 0.18, y - height * 0.82, x - height * 0.06, y - height * 0.92, x + height * 0.06, y - height)
    cr.set_source(grad); cr.set_line_width(w); cr.set_line_cap(cairo.LINE_CAP_ROUND); cr.stroke()

def vape(cr, x, y, s=1.0, wisp=True):
    rrect(cr, x, y, 34 * s, 120 * s, 12 * s); fill(cr, DEEP)
    rrect(cr, x + 8 * s, y - 26 * s, 18 * s, 30 * s, 6 * s); fill(cr, PALE)
    circle(cr, x + 17 * s, y + 90 * s, 6 * s); fill(cr, APRICOT)
    if wisp: smoke(cr, x + 17 * s, y - 26 * s, 90 * s, w=10 * s, a=0.45, colour='#C5CFDB')

def shisha(cr, cx, base, s=1.0):
    cr.new_path(); cr.move_to(cx - 50 * s, base); cr.curve_to(cx - 70 * s, base - 80 * s, cx + 70 * s, base - 80 * s, cx + 50 * s, base); cr.close_path(); fill(cr, '#7FA7C9', 0.8)
    rrect(cr, cx - 8 * s, base - 210 * s, 16 * s, 160 * s, 6 * s); fill(cr, '#C9A66B')
    cr.new_path(); cr.move_to(cx - 40 * s, base - 210 * s); cr.line_to(cx + 40 * s, base - 210 * s); cr.line_to(cx + 22 * s, base - 240 * s); cr.line_to(cx - 22 * s, base - 240 * s); cr.close_path(); fill(cr, '#C9A66B')
    cr.new_path(); cr.move_to(cx + 8 * s, base - 120 * s); cr.curve_to(cx + 120 * s, base - 100 * s, cx + 90 * s, base - 10 * s, cx + 140 * s, base - 30 * s); stroke(cr, DEEP, 7 * s)
    smoke(cr, cx, base - 240 * s, 90 * s, w=9 * s, a=0.5)

def cup(cr, cx, cy, s=1.0, steam=True):
    cr.new_path(); cr.move_to(cx - 40 * s, cy - 40 * s); cr.line_to(cx + 40 * s, cy - 40 * s); cr.line_to(cx + 32 * s, cy + 40 * s); cr.line_to(cx - 32 * s, cy + 40 * s); cr.close_path(); fill(cr, CREAM)
    cr.new_path(); cr.arc(cx + 44 * s, cy - 6 * s, 16 * s, -math.pi / 2, math.pi / 2); stroke(cr, CREAM, 8 * s)
    rrect(cr, cx - 40 * s, cy - 44 * s, 80 * s, 10 * s, 4 * s); fill(cr, '#8B5E3C')
    if steam:
        for dx in (-14, 8): smoke(cr, cx + dx * s, cy - 50 * s, 60 * s, w=5 * s, a=0.6, colour='#C5CFDB')

def scale(cr, cx, cy, s=1.0, tilt=0.0, left_label='Gives', right_label='Takes', font=None, left=(), right=()):
    """Balance scale. tilt > 0 tips the right (Takes) side down."""
    rrect(cr, cx - 8 * s, cy - 120 * s, 16 * s, 220 * s, 6 * s); fill(cr, '#C9A66B')
    rrect(cr, cx - 70 * s, cy + 96 * s, 140 * s, 18 * s, 8 * s); fill(cr, '#C9A66B')
    a = tilt * 0.35
    dx, dy = 170 * s * math.cos(a), 170 * s * math.sin(a)
    cr.new_path(); cr.move_to(cx - dx, cy - 110 * s - dy); cr.line_to(cx + dx, cy - 110 * s + dy); stroke(cr, '#C9A66B', 10 * s)
    for sx, sy, label, items in ((cx - dx, cy - 110 * s - dy, left_label, left), (cx + dx, cy - 110 * s + dy, right_label, right)):
        cr.new_path(); cr.move_to(sx, sy); cr.line_to(sx - 60 * s, sy + 90 * s); cr.move_to(sx, sy); cr.line_to(sx + 60 * s, sy + 90 * s); stroke(cr, '#C9A66B', 3 * s)
        cr.new_path(); cr.move_to(sx - 75 * s, sy + 90 * s); cr.curve_to(sx - 60 * s, sy + 130 * s, sx + 60 * s, sy + 130 * s, sx + 75 * s, sy + 90 * s); cr.close_path(); fill(cr, '#D9B77A')
        for k, it in enumerate(items):
            draw_small(cr, it, sx - 40 * s + k * 36 * s, sy + 70 * s, s)
        if font: text(cr, label, sx, sy + 150 * s, 24 * s, INK, font, center=True)

def draw_small(cr, kind, x, y, s):
    if kind == 'feather':
        cr.new_path(); cr.move_to(x, y + 14 * s); cr.curve_to(x + 10 * s, y - 20 * s, x + 30 * s, y - 20 * s, x + 26 * s, y + 10 * s); cr.close_path(); fill(cr, CREAM)
    elif kind == 'coin':
        circle(cr, x + 12 * s, y, 13 * s); fill(cr, '#F2B134')
    elif kind == 'heart':
        heart(cr, x + 14 * s, y, 0.22 * s)
    elif kind == 'moon':
        circle(cr, x + 12 * s, y, 13 * s); fill(cr, '#F2D58A'); circle(cr, x + 18 * s, y - 4 * s, 11 * s); fill(cr, '#D9B77A')
    elif kind == 'clock':
        circle(cr, x + 12 * s, y, 13 * s); fill(cr, CREAM); cr.new_path(); cr.move_to(x + 12 * s, y); cr.line_to(x + 12 * s, y - 8 * s); stroke(cr, INK, 2 * s)
    elif kind == 'lungs':
        lungs(cr, x + 14 * s, y, 0.14 * s)
    elif kind == 'photo':
        rrect(cr, x, y - 14 * s, 28 * s, 24 * s, 3 * s); fill(cr, SLATE)

def heart(cr, cx, cy, s=1.0, colour='#E07A5F'):
    cr.new_path(); cr.move_to(cx, cy + 60 * s)
    cr.curve_to(cx - 120 * s, cy - 20 * s, cx - 60 * s, cy - 110 * s, cx, cy - 50 * s)
    cr.curve_to(cx + 60 * s, cy - 110 * s, cx + 120 * s, cy - 20 * s, cx, cy + 60 * s); fill(cr, colour)

def lungs(cr, cx, cy, s=1.0, healthy=True):
    col = '#F2A7A0' if healthy else '#A9A39B'
    rrect(cr, cx - 8 * s, cy - 150 * s, 16 * s, 90 * s, 6 * s); fill(cr, '#C5CFDB')
    for side in (-1, 1):
        cr.new_path(); cr.move_to(cx + side * 14 * s, cy - 70 * s)
        cr.curve_to(cx + side * 120 * s, cy - 130 * s, cx + side * 150 * s, cy + 60 * s, cx + side * 110 * s, cy + 110 * s)
        cr.curve_to(cx + side * 70 * s, cy + 140 * s, cx + side * 20 * s, cy + 100 * s, cx + side * 14 * s, cy - 70 * s); fill(cr, col)
        cr.new_path(); cr.move_to(cx + side * 14 * s, cy - 60 * s); cr.line_to(cx + side * 60 * s, cy); cr.line_to(cx + side * 80 * s, cy + 60 * s); stroke(cr, '#C5CFDB' if healthy else '#8A847C', 6 * s)

def brain(cr, cx, cy, s=1.0, dull=False):
    col = DULL if dull else '#F4B6C2'
    for (dx, dy, r) in ((-50, -10, 60), (0, -40, 62), (50, -10, 60), (-30, 35, 50), (30, 35, 50)):
        circle(cr, cx + dx * s, cy + dy * s, r * s); fill(cr, col)
    cr.new_path(); cr.move_to(cx, cy - 90 * s); cr.curve_to(cx - 10 * s, cy - 30 * s, cx + 10 * s, cy + 20 * s, cx, cy + 80 * s); stroke(cr, '#C98A97' if not dull else '#8A847C', 4 * s)

def clock(cr, cx, cy, r, hour=3, colour=CREAM):
    circle(cr, cx, cy, r); fill(cr, colour); circle(cr, cx, cy, r); stroke(cr, DEEP, r * 0.08)
    for k in range(12):
        a = k * math.pi / 6; cr.new_path(); cr.move_to(cx + math.cos(a) * r * 0.8, cy + math.sin(a) * r * 0.8); cr.line_to(cx + math.cos(a) * r * 0.9, cy + math.sin(a) * r * 0.9); stroke(cr, DEEP, r * 0.04)
    a = (hour / 12) * 2 * math.pi - math.pi / 2
    cr.new_path(); cr.move_to(cx, cy); cr.line_to(cx + math.cos(a) * r * 0.5, cy + math.sin(a) * r * 0.5); stroke(cr, DEEP, r * 0.07)
    cr.new_path(); cr.move_to(cx, cy); cr.line_to(cx, cy - r * 0.72); stroke(cr, DEEP, r * 0.05)

def coins(cr, cx, base, s=1.0, n=6):
    for k in range(n):
        cr.new_path(); cr.save(); cr.translate(cx, base - 18 * s - k * 22 * s); cr.scale(1, 0.32); cr.arc(0, 0, 70 * s, 0, 2 * math.pi); cr.restore(); fill(cr, '#F2B134')
        cr.new_path(); cr.save(); cr.translate(cx, base - 24 * s - k * 22 * s); cr.scale(1, 0.32); cr.arc(0, 0, 70 * s, 0, 2 * math.pi); cr.restore(); fill(cr, '#F7C95E')
    for k in range(3):
        cr.new_path(); cr.save(); cr.translate(cx + 120 * s, base - 18 * s - k * 22 * s); cr.scale(1, 0.32); cr.arc(0, 0, 55 * s, 0, 2 * math.pi); cr.restore(); fill(cr, '#F2B134')

def calendar(cr, x, y, w, h, grey_days=0, colour_days=0):
    rrect(cr, x, y, w, h, 16); fill(cr, CREAM)
    rrect(cr, x, y, w, h * 0.18, 16); fill(cr, '#E07A5F')
    cols, rows = 7, 4; cw, ch = w / cols, (h * 0.8) / rows
    for k in range(cols * rows):
        cx, cy = x + (k % cols) * cw + cw / 2, y + h * 0.2 + (k // cols) * ch + ch / 2
        c = '#C9C4BA' if k < grey_days else (APRICOT if k < grey_days + colour_days else MIST)
        rrect(cr, cx - cw * 0.35, cy - ch * 0.35, cw * 0.7, ch * 0.7, 6); fill(cr, c)

def sea(cr, x, y, w, h, sun=True, waves=1.0, night=False, calm=False):
    g = cairo.LinearGradient(0, y, 0, y + h)
    if night: g.add_color_stop_rgb(0, *rgb('#22364F')[:3]); g.add_color_stop_rgb(1, *rgb('#3D5A80')[:3])
    else: g.add_color_stop_rgb(0, *rgb('#F3D9BE')[:3]); g.add_color_stop_rgb(1, *rgb('#FBEBDB')[:3])
    cr.rectangle(x, y, w, h * 0.62); cr.set_source(g); cr.fill()
    if sun: circle(cr, x + w * 0.62, y + h * 0.62, w * 0.12); fill(cr, APRICOT if not night else '#F2D58A')
    cr.rectangle(x, y + h * 0.62, w, h * 0.38); fill(cr, SLATE)
    if not calm:
        for k in range(3):
            yy = y + h * (0.66 + k * 0.1)
            cr.new_path(); cr.move_to(x, yy)
            for i in range(9):
                cr.curve_to(x + w * (i + 0.25) / 8, yy - 10 * waves, x + w * (i + 0.75) / 8, yy + 10 * waves, x + w * (i + 1) / 8, yy)
            stroke(cr, '#C5CFDB', 3, 0.7)

def wave_curve(cr, x, y, w, h, peak=0.5):
    cr.new_path(); cr.move_to(x, y + h)
    cr.curve_to(x + w * 0.25, y + h, x + w * (peak - 0.12), y, x + w * peak, y)
    cr.curve_to(x + w * (peak + 0.12), y, x + w * 0.75, y + h, x + w, y + h)
    stroke(cr, SLATE, 8)

def breathing_circle(cr, cx, cy, r, frac=0.7, font=None, label=None):
    circle(cr, cx, cy, r); fill(cr, MIST)
    circle(cr, cx, cy, r * frac); fill(cr, SLATE, 0.85)
    if font and label: text(cr, label, cx, cy + 14, 40, CREAM, font, center=True)

def door(cr, cx, base, s=1.0, open_=True):
    rrect(cr, cx - 90 * s, base - 300 * s, 180 * s, 300 * s, 8 * s); fill(cr, DEEP)
    if open_:
        g = cairo.RadialGradient(cx, base - 150 * s, 10, cx, base - 150 * s, 220 * s)
        g.add_color_stop_rgba(0, *rgb('#FFF4E0', 1)); g.add_color_stop_rgba(1, *rgb('#F7C99A', 0.9))
        rrect(cr, cx - 76 * s, base - 286 * s, 152 * s, 286 * s, 6 * s); cr.set_source(g); cr.fill()
        cr.new_path(); cr.move_to(cx - 76 * s, base - 286 * s); cr.line_to(cx - 130 * s, base - 300 * s); cr.line_to(cx - 130 * s, base + 10 * s); cr.line_to(cx - 76 * s, base); cr.close_path(); fill(cr, SLATE)

def trap(cr, cx, base, s=1.0, bait='cig'):
    rrect(cr, cx - 150 * s, base - 30 * s, 300 * s, 30 * s, 8 * s); fill(cr, '#D9B77A')
    cr.new_path(); cr.move_to(cx - 120 * s, base - 30 * s); cr.line_to(cx - 120 * s, base - 70 * s); cr.line_to(cx + 20 * s, base - 70 * s); stroke(cr, GREY, 6 * s)
    cr.new_path(); cr.arc(cx - 120 * s, base - 30 * s, 16 * s, math.pi, 2 * math.pi); stroke(cr, GREY, 6 * s)
    if bait == 'cig': cigarette(cr, cx + 30 * s, base - 46 * s, 100 * s, wisp=True)
    else: vape(cr, cx + 50 * s, base - 150 * s, 0.9 * s)

def phone(cr, cx, cy, s=1.0, sos=True, font=None):
    rrect(cr, cx - 80 * s, cy - 150 * s, 160 * s, 300 * s, 24 * s); fill(cr, DEEP)
    rrect(cr, cx - 68 * s, cy - 134 * s, 136 * s, 262 * s, 14 * s); fill(cr, '#F5F5F1')
    if sos:
        circle(cr, cx, cy + 70 * s, 34 * s); fill(cr, '#C2412D')
        if font: text(cr, 'SOS', cx, cy + 80 * s, 22 * s, CREAM, font, center=True)
    for k in range(3): rrect(cr, cx - 50 * s, cy - 110 * s + k * 34 * s, 100 * s, 18 * s, 6 * s); fill(cr, MIST)

def binbag(cr, cx, base, s=1.0, items=True):
    cr.new_path(); cr.move_to(cx - 90 * s, base - 200 * s); cr.line_to(cx + 90 * s, base - 200 * s); cr.line_to(cx + 70 * s, base); cr.line_to(cx - 70 * s, base); cr.close_path(); fill(cr, '#5E6878')
    rrect(cr, cx - 100 * s, base - 220 * s, 200 * s, 26 * s, 8 * s); fill(cr, '#4A5568')
    if items:
        rrect(cr, cx - 70 * s, base - 300 * s, 50 * s, 80 * s, 6 * s); fill(cr, '#E07A5F')
        rrect(cr, cx + 10 * s, base - 290 * s, 18 * s, 70 * s, 6 * s); fill(cr, DEEP)
        rrect(cr, cx + 40 * s, base - 270 * s, 26 * s, 46 * s, 6 * s); fill(cr, '#F2B134')

def car(cr, cx, base, s=1.0):
    rrect(cr, cx - 160 * s, base - 90 * s, 320 * s, 60 * s, 24 * s); fill(cr, '#6A994E')
    cr.new_path(); cr.move_to(cx - 90 * s, base - 88 * s); cr.line_to(cx - 60 * s, base - 140 * s); cr.line_to(cx + 70 * s, base - 140 * s); cr.line_to(cx + 100 * s, base - 88 * s); cr.close_path(); fill(cr, '#6A994E')
    cr.new_path(); cr.move_to(cx - 70 * s, base - 92 * s); cr.line_to(cx - 50 * s, base - 128 * s); cr.line_to(cx + 60 * s, base - 128 * s); cr.line_to(cx + 82 * s, base - 92 * s); cr.close_path(); fill(cr, MIST)
    for dx in (-95, 95): circle(cr, cx + dx * s, base - 28 * s, 28 * s); fill(cr, INK); circle(cr, cx + dx * s, base - 28 * s, 12 * s); fill(cr, GREY)

def window_scene(cr, x, y, w, h, night=False):
    rrect(cr, x, y, w, h, 14); fill(cr, '#22364F' if night else '#F3D9BE')
    if night:
        circle(cr, x + w * 0.7, y + h * 0.3, w * 0.1); fill(cr, '#F2D58A'); circle(cr, x + w * 0.74, y + h * 0.27, w * 0.09); fill(cr, '#22364F')
    else:
        circle(cr, x + w * 0.5, y + h * 0.7, w * 0.16); fill(cr, APRICOT)
        cr.rectangle(x, y + h * 0.7, w, h * 0.3); fill(cr, SLATE)
    rrect(cr, x, y, w, h, 14); stroke(cr, CREAM, 10)
    cr.new_path(); cr.move_to(x + w / 2, y); cr.line_to(x + w / 2, y + h); stroke(cr, CREAM, 6)

def globe(cr, cx, cy, r, dots=40):
    circle(cr, cx, cy, r); fill(cr, '#9FC3E7')
    for (dx, dy, rr) in ((-0.3, -0.2, 0.35), (0.25, 0.1, 0.4), (-0.1, 0.45, 0.25)):
        circle(cr, cx + dx * r, cy + dy * r, rr * r); fill(cr, '#6A994E')
    import random
    rnd = random.Random(7)
    for _ in range(dots):
        a, d = rnd.random() * 2 * math.pi, math.sqrt(rnd.random()) * r * 0.9
        circle(cr, cx + math.cos(a) * d, cy + math.sin(a) * d, 4); fill(cr, APRICOT)

def body_outline(cr, cx, top, s=1.0, glow=0.0, colour='#F8E3CC'):
    if glow > 0:
        g = cairo.RadialGradient(cx, top + 200 * s, 10, cx, top + 200 * s, 300 * s)
        g.add_color_stop_rgba(0, *rgb('#F7C99A', 0.6 * glow)); g.add_color_stop_rgba(1, *rgb('#F7C99A', 0))
        cr.rectangle(cx - 320 * s, top - 100 * s, 640 * s, 640 * s); cr.set_source(g); cr.fill()
    circle(cr, cx, top + 50 * s, 48 * s); fill(cr, colour)
    cr.new_path(); cr.move_to(cx - 70 * s, top + 420 * s); cr.curve_to(cx - 90 * s, top + 200 * s, cx - 100 * s, top + 110 * s, cx, top + 108 * s)
    cr.curve_to(cx + 100 * s, top + 110 * s, cx + 90 * s, top + 200 * s, cx + 70 * s, top + 420 * s); cr.close_path(); fill(cr, colour)

def promise_paper(cr, cx, cy, s=1.0):
    rrect(cr, cx - 140 * s, cy - 180 * s, 280 * s, 360 * s, 14 * s); fill(cr, CREAM)
    for k in range(5): rrect(cr, cx - 100 * s, cy - 130 * s + k * 44 * s, (200 if k < 4 else 120) * s, 12 * s, 6 * s); fill(cr, MIST)
    cr.new_path(); cr.move_to(cx - 90 * s, cy + 130 * s); cr.curve_to(cx - 40 * s, cy + 90 * s, cx - 10 * s, cy + 160 * s, cx + 40 * s, cy + 110 * s); cr.curve_to(cx + 60 * s, cy + 100 * s, cx + 70 * s, cy + 130 * s, cx + 90 * s, cy + 115 * s); stroke(cr, SLATE, 5 * s)

def text(cr, s, x, y, size, colour, font, center=False):
    cr.select_font_face(font, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); cr.set_font_size(size)
    ext = cr.text_extents(s)
    cr.move_to(x - ext[4] / 2 if center else x, y); cr.set_source_rgba(*rgb(colour)); cr.show_text(s)
