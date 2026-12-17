"""Which illustration each scene of each lesson video shows. Scenes follow the
"Visual direction" column of content/full_scripts.md. Personal text is never drawn."""
import math
import motifs as M

F = 'Figtree'

def ground(cr, x, y, w, h, colour='#C5CFDB', at=0.82):
    cr.rectangle(x, y + h * at, w, h * (1 - at)); M.fill(cr, colour)

def bubble(cr, cx, cy, r):
    M.circle(cr, cx, cy, r); M.fill(cr, M.CREAM)
    M.circle(cr, cx - r * 0.9, cy + r * 0.9, r * 0.18); M.fill(cr, M.CREAM)
    M.circle(cr, cx - r * 1.2, cy + r * 1.25, r * 0.1); M.fill(cr, M.CREAM)

def label(cr, s, x, y, size=26, colour=M.INK):
    M.text(cr, s, x, y, size, colour, F, center=True)

def mouse(cr, cx, base, s=1.0):
    cr.new_path(); cr.save(); cr.translate(cx, base - 34 * s); cr.scale(1.6, 1); cr.arc(0, 0, 34 * s, 0, 2 * math.pi); cr.restore(); M.fill(cr, '#B7B2C9')
    M.circle(cr, cx + 50 * s, base - 46 * s, 22 * s); M.fill(cr, '#B7B2C9')
    M.circle(cr, cx + 42 * s, base - 70 * s, 14 * s); M.fill(cr, '#E3B7C2')
    M.circle(cr, cx + 60 * s, base - 50 * s, 3.5 * s); M.fill(cr, M.INK)
    cr.new_path(); cr.move_to(cx - 52 * s, base - 30 * s); cr.curve_to(cx - 100 * s, base - 40 * s, cx - 110 * s, base, cx - 140 * s, base - 10 * s); M.stroke(cr, '#B7B2C9', 5 * s)

def seesaw(cr, cx, cy, s=1.0, tilt=0.3):
    M.brain(cr, cx, cy, 1.5 * s)
    cr.new_path(); cr.move_to(cx - 20 * s, cy + 60 * s); cr.line_to(cx, cy + 20 * s); cr.line_to(cx + 20 * s, cy + 60 * s); cr.close_path(); M.fill(cr, M.DEEP)
    dx, dy = 110 * s * math.cos(tilt), 110 * s * math.sin(tilt)
    cr.new_path(); cr.move_to(cx - dx, cy + 20 * s + dy); cr.line_to(cx + dx, cy + 20 * s - dy); M.stroke(cr, M.DEEP, 10 * s)

def graph(cr, x, y, w, h, falling=True):
    cr.new_path(); cr.move_to(x, y + h); cr.line_to(x + w, y + h); cr.move_to(x, y); cr.line_to(x, y + h); M.stroke(cr, M.DEEP, 4)
    cr.new_path(); cr.move_to(x + 10, y + h - 20); cr.curve_to(x + w * 0.3, y + h * 0.5, x + w * 0.4, y + h * 0.1, x + w * 0.5, y + 20)
    if falling: cr.curve_to(x + w * 0.65, y + 30, x + w * 0.8, y + h * 0.6, x + w - 10, y + h * 0.75)
    M.stroke(cr, '#E07A5F', 7)

def face_senses(cr, cx, cy, s, bright):
    col = '#F1C7A3' if bright else '#CFC6BC'
    M.circle(cr, cx, cy, 120 * s); M.fill(cr, col)
    cr.new_path(); cr.move_to(cx, cy - 20 * s); cr.line_to(cx - 14 * s, cy + 30 * s); cr.line_to(cx + 8 * s, cy + 30 * s); M.stroke(cr, '#A9775A' if bright else '#9A9188', 5 * s)
    cr.new_path(); cr.arc(cx, cy + 40 * s, 50 * s, 0.15 * math.pi, 0.85 * math.pi); M.stroke(cr, '#C0504D' if bright else '#8A847C', 8 * s)
    for ex in (-40, 40): M.circle(cr, cx + ex * s, cy - 40 * s, 9 * s); M.fill(cr, M.INK)

def heated(cr, x, y, s=1.0):
    M.rrect(cr, x, y, 70 * s, 150 * s, 22 * s); M.fill(cr, '#E8E9E5')
    M.rrect(cr, x + 22 * s, y - 50 * s, 26 * s, 60 * s, 6 * s); M.fill(cr, M.CREAM)
    M.rrect(cr, x + 22 * s, y - 50 * s, 26 * s, 18 * s, 6 * s); M.fill(cr, '#E0A877')

def midwakh(cr, x, y, s=1.0):
    cr.new_path(); cr.move_to(x, y); cr.line_to(x + 160 * s, y - 20 * s); M.stroke(cr, '#8B5E3C', 10 * s)
    M.rrect(cr, x + 150 * s, y - 48 * s, 30 * s, 34 * s, 6 * s); M.fill(cr, '#C9A66B')
    M.smoke(cr, x + 165 * s, y - 50 * s, 80 * s, w=6 * s, a=0.6)

def emergency_card(cr, cx, cy, s=1.0):
    M.rrect(cr, cx - 170 * s, cy - 120 * s, 340 * s, 240 * s, 20 * s); M.fill(cr, M.CREAM)
    M.rrect(cr, cx - 170 * s, cy - 120 * s, 340 * s, 60 * s, 20 * s); M.fill(cr, '#C2412D')
    cr.rectangle(cx - 170 * s, cy - 80 * s, 340 * s, 20 * s); M.fill(cr, '#C2412D')
    M.rrect(cr, cx - 14 * s, cy - 20 * s, 28 * s, 100 * s, 4 * s); M.fill(cr, '#C2412D')
    M.rrect(cr, cx - 50 * s, cy + 16 * s, 100 * s, 28 * s, 4 * s); M.fill(cr, '#C2412D')

def surfer(cr, cx, base, s=1.0, upright=True):
    cr.new_path(); cr.save(); cr.translate(cx, base); cr.scale(1, 0.22); cr.arc(0, 0, 110 * s, 0, 2 * math.pi); cr.restore(); M.fill(cr, '#F2B134')
    M.person(cr, cx, base - 6 * s, 0.7 * s, shirt=0, arm_up=upright)

def table_scene(cr, x, y, w, h, seated_people=3, empty_chair=False):
    M.rrect(cr, x + w * 0.1, y + h * 0.62, w * 0.8, 24, 10); M.fill(cr, '#C9A66B')
    for k in range(seated_people):
        M.person(cr, x + w * (0.25 + k * 0.25), y + h * 0.95, 0.65, shirt=k + 1, skin=k + 1, sitting=True)
    if empty_chair:
        M.rrect(cr, x + w * 0.85, y + h * 0.55, 18, 140, 6); M.fill(cr, '#8B5E3C')

def tied_bag(cr, cx, base, s=1.0):
    M.binbag(cr, cx, base, s, items=False)

def words_over_sea(cr, x, y, w, h, words):
    M.sea(cr, x, y, w, h)
    for k, wd in enumerate(words):
        M.rrect(cr, x + w * (0.08 + k * 0.31), y + h * (0.18 + (k % 2) * 0.12), w * 0.26, 54, 26); M.fill(cr, M.CREAM)
        label(cr, wd, x + w * (0.21 + k * 0.31), y + h * (0.18 + (k % 2) * 0.12) + 36, 24)

def calendar_waves(cr, x, y, w, h):
    M.sea(cr, x, y, w, h * 0.7, sun=True, waves=3)
    M.calendar(cr, x + w * 0.15, y + h * 0.72, w * 0.7, h * 0.26, 0, 14)

def reasons_placeholder(cr, x, y, w, h):
    # The app draws the user's own reasons over this scene.
    g_top = y + h * 0.2
    for k in range(3):
        M.rrect(cr, x + w * 0.12, g_top + k * 120, w * 0.76, 84, 20); M.fill(cr, M.CREAM, 0.9)

def three_questions(cr, x, y, w, h, n=3):
    for k in range(n):
        M.rrect(cr, x + w * 0.12, y + h * 0.15 + k * 130, w * 0.76, 90, 22); M.fill(cr, M.CREAM)
        label(cr, '?', x + w * 0.2, y + h * 0.15 + k * 130 + 60, 44, M.SLATE)

def sos_glow(cr, x, y, w, h):
    M.phone(cr, x + w / 2, y + h / 2, 1.3, font=F)

# ---------------------------------------------------------------- per-video scene maps
def S(fn, **kw):
    return (fn, kw)

def bg_sea(cr, x, y, w, h, **k): M.sea(cr, x, y, w, h, **k)

TRAP = {
    1: S(lambda cr, x, y, w, h: (ground(cr, x, y, w, h, '#DDE3EA', 0.75), mouse(cr, x + w * 0.25, y + h * 0.78), M.trap(cr, x + w * 0.65, y + h * 0.78, 0.9))),
    2: S(lambda cr, x, y, w, h: (M.trap(cr, x + w * 0.5, y + h * 0.7, 1.2),), bg='#DCE5F0'),
    3: S(lambda cr, x, y, w, h: (cr.rectangle(x, y + h * 0.15, w, h * 0.55), M.fill(cr, '#C9B8A8'), ground(cr, x, y, w, h, '#BFC8B0', 0.8),
                                 M.person(cr, x + w * 0.25, y + h * 0.92, 0.85, shirt=2, skin=3), M.person(cr, x + w * 0.5, y + h * 0.92, 0.9, shirt=0, skin=1, hold='cig', arm_up=True),
                                 M.person(cr, x + w * 0.75, y + h * 0.92, 0.85, shirt=3, skin=2))),
    4: S(lambda cr, x, y, w, h: (M.cup(cr, x + w * 0.2, y + h * 0.3, 1.0), M.cigarette(cr, x + w * 0.32, y + h * 0.38, 120),
                                 M.calendar(cr, x + w * 0.56, y + h * 0.12, w * 0.36, h * 0.32, 10, 0),
                                 M.car(cr, x + w * 0.32, y + h * 0.9, 0.8), M.vape(cr, x + w * 0.75, y + h * 0.55, 0.9))),
    5: S(lambda cr, x, y, w, h: seesaw(cr, x + w / 2, y + h * 0.45, 1.3, 0.25)),
    6: S(lambda cr, x, y, w, h: (M.person(cr, x + w * 0.35, y + h * 0.98, 0.9, shirt=0, sitting=True, smile=False), M.rrect(cr, x + w * 0.05, y + h * 0.78, w * 0.9, 22, 8), M.fill(cr, '#C9A66B'),
                                 M.clock(cr, x + w * 0.8, y + h * 0.22, 60, 11), bubble(cr, x + w * 0.58, y + h * 0.24, 70),
                                 M.cigarette(cr, x + w * 0.5, y + h * 0.2, 90, wisp=False), M.vape(cr, x + w * 0.6, y + h * 0.16, 0.35, wisp=False))),
    7: S(lambda cr, x, y, w, h: (ground(cr, x, y, w, h, '#DDE3EA', 0.75), mouse(cr, x + w * 0.22, y + h * 0.78), M.trap(cr, x + w * 0.68, y + h * 0.78, 0.8),
                                 M.rrect(cr, x + w * 0.45, y + h * 0.12, w * 0.46, 80, 24), M.fill(cr, M.CREAM), label(cr, 'You love this.', x + w * 0.68, y + h * 0.12 + 52, 28))),
    8: S(lambda cr, x, y, w, h: M.crowd(cr, x + 10, y + 40, w - 20, h - 60)),
    9: S(lambda cr, x, y, w, h: (cr.rectangle(x, y, w, h), M.fill(cr, '#2B3A4F'), M.door(cr, x + w * 0.58, y + h * 0.9, 1.3), M.person(cr, x + w * 0.22, y + h * 0.95, 0.9, shirt=0))),
    10: S(lambda cr, x, y, w, h: (cr.rectangle(x, y, w, h), M.fill(cr, '#2B3A4F'), M.door(cr, x + w * 0.5, y + h * 0.92, 1.5))),
}

def scale_scene(left, right, tilt, label_scene=None):
    return S(lambda cr, x, y, w, h: M.scale(cr, x + w / 2, y + h * 0.52, 1.25, tilt=tilt, left=left, right=right, font=F))

GIVES = {
    1: scale_scene([], [], 0), 2: scale_scene(['feather'], [], -0.1), 3: scale_scene(['feather', 'feather'], [], -0.15),
    4: S(lambda cr, x, y, w, h: (M.person(cr, x + w * 0.3, y + h * 0.9, 0.85, shirt=1, hold='cup'), M.person(cr, x + w * 0.62, y + h * 0.9, 0.85, shirt=3, skin=2),
                                 M.cup(cr, x + w * 0.85, y + h * 0.62, 0.6))),
    5: scale_scene(['feather'] * 3, ['coin', 'coin'], 0.5), 6: scale_scene(['feather'] * 3, ['coin', 'lungs'], 0.7),
    7: scale_scene(['feather'] * 3, ['coin', 'lungs', 'heart'], 0.85), 8: scale_scene(['feather'] * 3, ['coin', 'lungs', 'heart', 'clock'], 0.95),
    9: scale_scene(['feather'] * 3, ['coin', 'lungs', 'heart', 'photo'], 1.1), 10: scale_scene([], ['coin', 'lungs', 'heart', 'photo'], 1.3),
    11: S(lambda cr, x, y, w, h: (M.scale(cr, x + w * 0.62, y + h * 0.55, 0.9, tilt=1.3, right=['coin', 'heart'], font=F), M.person(cr, x + w * 0.18, y + h * 0.95, 0.85, shirt=0))),
}

def body_dots(cr, x, y, w, h):
    M.body_outline(cr, x + w / 2, y + 40, 1.1)
    for (dx, dy) in ((0, 70), (0, 110), (0, 140), (-12, 200), (20, 250), (-20, 290), (10, 330), (0, 380)):
        M.circle(cr, x + w / 2 + dx, y + 40 + dy, 10); M.fill(cr, M.APRICOT)

BODY = {
    1: S(lambda cr, x, y, w, h: M.body_outline(cr, x + w / 2, y + 40, 1.1, colour='#C5D6EA')),
    2: S(lambda cr, x, y, w, h: (M.body_outline(cr, x + w / 2, y + 40, 1.1), M.lungs(cr, x + w / 2, y + 280, 0.55),
                                 *[(M.circle(cr, x + w / 2 + math.cos(a) * 180, y + 300 + math.sin(a) * 200, 7), M.fill(cr, '#9AA3AD')) for a in [k * 0.7 for k in range(9)]])),
    3: S(lambda cr, x, y, w, h: M.lungs(cr, x + w / 2, y + h * 0.55, 1.4, healthy=False)),
    4: S(lambda cr, x, y, w, h: (M.lungs(cr, x + w * 0.35, y + h * 0.55, 1.0), M.person(cr, x + w * 0.8, y + h * 0.95, 0.8, shirt=0))),
    5: S(lambda cr, x, y, w, h: (M.heart(cr, x + w / 2, y + h * 0.45, 1.5, colour='#B56A5A'), label(cr, 'CO', x + w * 0.25, y + h * 0.8, 40, '#5E6878'), label(cr, 'CO', x + w * 0.75, y + h * 0.82, 40, '#5E6878'))),
    6: S(lambda cr, x, y, w, h: (M.heart(cr, x + w / 2, y + h * 0.45, 1.5), *[(M.circle(cr, x + w * f, y + h * 0.82, 14), M.fill(cr, '#E07A5F')) for f in (0.2, 0.35, 0.65, 0.8)])),
    7: S(body_dots), 8: S(lambda cr, x, y, w, h: graph(cr, x + 60, y + 60, w - 120, h - 140)),
    9: S(lambda cr, x, y, w, h: (face_senses(cr, x + w * 0.28, y + h * 0.5, 0.9, False), face_senses(cr, x + w * 0.72, y + h * 0.5, 0.9, True))),
    10: S(lambda cr, x, y, w, h: (M.rrect(cr, x + 40, y + h * 0.78, w - 80, 24, 10), M.fill(cr, '#C9A66B'), M.vape(cr, x + w * 0.35, y + h * 0.5, 1.2), heated(cr, x + w * 0.6, y + h * 0.5, 1.0))),
    11: S(lambda cr, x, y, w, h: (M.rrect(cr, x + 40, y + h * 0.86, w - 80, 24, 10), M.fill(cr, '#C9A66B'), M.shisha(cr, x + w * 0.32, y + h * 0.86, 1.2), midwakh(cr, x + w * 0.55, y + h * 0.7, 1.0))),
    12: S(lambda cr, x, y, w, h: M.globe(cr, x + w / 2, y + h / 2, 210, 60)),
    13: S(lambda cr, x, y, w, h: (M.breathing_circle(cr, x + w / 2, y + h * 0.45, 200, 0.55), M.person(cr, x + w / 2, y + h * 0.95, 0.85, shirt=0, sitting=True, eyes_closed=True))),
    14: S(lambda cr, x, y, w, h: (M.body_outline(cr, x + w / 2, y + 20, 1.0, glow=1.0), M.rrect(cr, x + 40, y + h - 50, w - 80, 10, 5), M.fill(cr, M.APRICOT))),
    15: S(lambda cr, x, y, w, h: (M.body_outline(cr, x + w / 2, y + 20, 1.05, glow=1.0),), bg='#22364F'),
}

MINUTES = {
    1: S(lambda cr, x, y, w, h: (table_scene(cr, x, y, w, h, 2, True), M.person(cr, x + w * 0.86, y + h * 0.95, 0.7, shirt=0, hold='cig'))),
    2: S(lambda cr, x, y, w, h: (cr.rectangle(x, y, w, h * 0.8), M.fill(cr, '#F3D9BE'), M.rrect(cr, x + w * 0.1, y + 40, w * 0.5, h * 0.6, 8), M.fill(cr, '#C5CFDB'),
                                 ground(cr, x, y, w, h, '#B9B4AA', 0.8), M.person(cr, x + w * 0.75, y + h * 0.95, 0.9, shirt=0, hold='phone', smile=False))),
    3: S(lambda cr, x, y, w, h: (ground(cr, x, y, w, h, '#A7C796', 0.6), M.rrect(cr, x + w * 0.2, y + h * 0.3, w * 0.35, h * 0.3, 6), M.stroke(cr, M.CREAM, 10),
                                 M.person(cr, x + w * 0.35, y + h * 0.9, 0.55, shirt=2, skin=3, arm_up=True), M.person(cr, x + w * 0.82, y + h * 0.9, 0.7, shirt=0, hold='cig'),
                                 M.rrect(cr, x, y, w, h, 28), M.fill(cr, '#FFFFFF', 0.25))),
    4: S(lambda cr, x, y, w, h: [M.clock(cr, x + w * (0.3 + 0.2 * (k % 3)), y + h * (0.8 - 0.22 * (k // 3)), 70, k, colour='#C9C4BA') for k in range(9)]),
    5: S(lambda cr, x, y, w, h: [M.clock(cr, x + w * (0.3 + 0.2 * (k % 3)), y + h * (0.8 - 0.22 * (k // 3)), 70, k, colour=M.CREAM if k < 6 else '#C9C4BA') for k in range(9)]),
    6: S(lambda cr, x, y, w, h: table_scene(cr, x, y, w, h, 3, False)),
    7: S(lambda cr, x, y, w, h: (cr.rectangle(x, y, w, h * 0.6), M.fill(cr, '#CFE3F2'), ground(cr, x, y, w, h, '#A7C796', 0.6),
                                 M.person(cr, x + w * 0.3, y + h * 0.95, 0.9, shirt=0, arm_up=True), M.person(cr, x + w * 0.62, y + h * 0.95, 0.55, shirt=2, skin=3, arm_up=True),
                                 M.person(cr, x + w * 0.82, y + h * 0.95, 0.5, shirt=4, skin=1))),
    8: S(lambda cr, x, y, w, h: (M.window_scene(cr, x + w * 0.15, y + 40, w * 0.7, h * 0.55), M.breathing_circle(cr, x + w / 2, y + h * 0.8, 70, 0.6))),
}

WAVE = {
    1: S(lambda cr, x, y, w, h: M.sea(cr, x, y, w, h, waves=0.6)),
    2: S(lambda cr, x, y, w, h: (M.sea(cr, x, y, w, h, waves=2), M.person(cr, x + w * 0.2, y + h * 0.98, 0.7, shirt=0))),
    3: S(lambda cr, x, y, w, h: (M.sea(cr, x, y, w, h, sun=False, calm=True), M.wave_curve(cr, x + 40, y + h * 0.25, w - 80, h * 0.4))),
    4: S(lambda cr, x, y, w, h: (M.sea(cr, x, y, w, h * 0.6, waves=1.5), M.clock(cr, x + w / 2, y + h * 0.78, 90, 2))),
    5: S(lambda cr, x, y, w, h: (M.sea(cr, x, y, w, h, waves=4), M.person(cr, x + w * 0.45, y + h * 0.98, 0.8, shirt=0, smile=False, arm_up=True))),
    6: S(lambda cr, x, y, w, h: (M.sea(cr, x, y, w, h, waves=3), surfer(cr, x + w * 0.5, y + h * 0.75, 1.1))),
    7: S(lambda cr, x, y, w, h: M.breathing_circle(cr, x + w / 2, y + h / 2, 230, 0.6), bg='#DCE5F0'),
    8: S(lambda cr, x, y, w, h: (M.person(cr, x + w * 0.3, y + h * 0.95, 0.9, shirt=0, hold='cup'), M.phone(cr, x + w * 0.72, y + h * 0.5, 0.9, font=F))),
    9: S(lambda cr, x, y, w, h: words_over_sea(cr, x, y, w, h, ['Health', 'Family', 'Breath'])),
    10: S(calendar_waves),
    11: S(lambda cr, x, y, w, h: emergency_card(cr, x + w / 2, y + h / 2, 1.3)),
    12: S(lambda cr, x, y, w, h: M.sea(cr, x, y, w, h, waves=0.5)),
}

def balcony(cr, x, y, w, h, person=True, **kw):
    cr.rectangle(x, y, w, h * 0.7); M.fill(cr, '#F3D9BE')
    M.circle(cr, x + w * 0.8, y + h * 0.35, 50); M.fill(cr, M.APRICOT)
    ground(cr, x, y, w, h, '#C5CFDB', 0.7)
    for k in range(8):
        cr.rectangle(x + k * w / 8 + 10, y + h * 0.55, 8, h * 0.15); M.fill(cr, M.CREAM)
    cr.rectangle(x, y + h * 0.53, w, 10); M.fill(cr, M.CREAM)
    if person: M.person(cr, x + w * 0.35, y + h * 0.97, 0.95, shirt=0, sitting=True, **kw)

def hand_object(cr, x, y, w, h, outline=False):
    if outline:
        M.cigarette(cr, x + w * 0.2, y + h * 0.45, 260, dashed=True)
        M.rrect(cr, x + w * 0.62, y + h * 0.55, 60, 180, 18); cr.set_dash([6, 6]); M.stroke(cr, M.DULL, 2.5); cr.set_dash([])
    else:
        M.circle(cr, x + w * 0.5, y + h * 0.62, 120); M.fill(cr, '#E8B48A')
        M.cigarette(cr, x + w * 0.18, y + h * 0.5, 240, wisp=False, lit=False)
        M.vape(cr, x + w * 0.68, y + h * 0.48, 0.9, wisp=False)

def floating_day2(cr, x, y, w, h):
    M.draw_small(cr, 'feather', x + w * 0.2, y + h * 0.3, 3)
    M.scale(cr, x + w * 0.62, y + h * 0.45, 0.6, tilt=0.6, font=None)
    M.clock(cr, x + w * 0.25, y + h * 0.75, 60, 4)

LAST_PUFF = {
    1: S(balcony),
    2: S(lambda cr, x, y, w, h: hand_object(cr, x, y, w, h)),
    3: S(lambda cr, x, y, w, h: (balcony(cr, x, y, w, h, person=False), M.person(cr, x + w * 0.4, y + h * 0.97, 1.0, shirt=0, sitting=True, arm_up=True, eyes_closed=True))),
    4: S(floating_day2),
    5: S(lambda cr, x, y, w, h: (balcony(cr, x, y, w, h, person=False), M.person(cr, x + w * 0.4, y + h * 0.97, 1.0, shirt=0, sitting=True, arm_up=True, eyes_closed=True, hold='cig'))),
    6: S(lambda cr, x, y, w, h: (balcony(cr, x, y, w, h, person=False), M.person(cr, x + w * 0.4, y + h * 0.97, 1.0, shirt=0, sitting=True, smile=False),
                                 M.smoke(cr, x + w * 0.5, y + h * 0.4, 160, w=10, a=0.4))),
    7: S(lambda cr, x, y, w, h: three_questions(cr, x, y, w, h)),
    8: S(reasons_placeholder, bg='#DCE5F0'),
    9: S(lambda cr, x, y, w, h: (cr.new_path(), cr.save(), cr.translate(x + w / 2, y + h * 0.62), cr.scale(1, 0.3), cr.arc(0, 0, 170, 0, 2 * math.pi), cr.restore(), M.fill(cr, '#9AA3AD'),
                                 M.cigarette(cr, x + w * 0.3, y + h * 0.56, 200, wisp=False, lit=False))),
    10: S(lambda cr, x, y, w, h: (ground(cr, x, y, w, h, '#C5CFDB', 0.85), M.binbag(cr, x + w / 2, y + h * 0.9, 1.3))),
    11: S(lambda cr, x, y, w, h: M.breathing_circle(cr, x + w / 2, y + h / 2, 220, 0.6), bg='#DCE5F0'),
    12: S(lambda cr, x, y, w, h: (balcony(cr, x, y, w, h, person=False), M.person(cr, x + w * 0.45, y + h * 0.97, 1.0, shirt=0, arm_up=True))),
}

NO_SMOKE = dict(LAST_PUFF)
NO_SMOKE.update({
    1: S(lambda cr, x, y, w, h: (M.window_scene(cr, x + w * 0.5, y + 40, w * 0.42, h * 0.5), M.person(cr, x + w * 0.25, y + h * 0.97, 0.95, shirt=0, sitting=True))),
    2: S(lambda cr, x, y, w, h: (M.rrect(cr, x + 40, y + h * 0.75, w - 80, 24, 10), M.fill(cr, '#C9A66B'), hand_object(cr, x, y, w, h, outline=True))),
    3: S(lambda cr, x, y, w, h: hand_object(cr, x, y, w, h, outline=True)),
    5: S(lambda cr, x, y, w, h: hand_object(cr, x, y, w, h, outline=True)),
    6: S(lambda cr, x, y, w, h: (hand_object(cr, x, y, w * 0.6, h, outline=True), M.wave_curve(cr, x + w * 0.5, y + h * 0.3, w * 0.45, h * 0.3))),
    9: S(lambda cr, x, y, w, h: None),
    10: S(lambda cr, x, y, w, h: (ground(cr, x, y, w, h, '#C5CFDB', 0.85), M.binbag(cr, x + w / 2, y + h * 0.9, 1.3, items=False))),
    12: S(lambda cr, x, y, w, h: (M.window_scene(cr, x + w * 0.2, y + 40, w * 0.6, h * 0.6), M.person(cr, x + w * 0.5, y + h * 0.98, 0.7, shirt=0, arm_up=True))),
})

SCRIPT = {
    1: S(lambda cr, x, y, w, h: M.sea(cr, x, y, w, h, waves=0.5)),
    2: S(lambda cr, x, y, w, h: (M.sea(cr, x, y, w, h, waves=0.8), M.person(cr, x + w * 0.25, y + h * 0.98, 0.7, shirt=0))),
    3: S(lambda cr, x, y, w, h: (M.sea(cr, x, y, w, h, sun=False, calm=True), M.wave_curve(cr, x + 40, y + h * 0.25, w - 80, h * 0.4))),
    4: S(lambda cr, x, y, w, h: M.scale(cr, x + w / 2, y + h * 0.52, 1.25, tilt=1.3, right=['coin', 'lungs', 'heart'], font=F)),
    5: S(reasons_placeholder, bg='#DCE5F0'),
    6: S(lambda cr, x, y, w, h: M.body_outline(cr, x + w / 2, y + 20, 1.0, glow=1.0)),
    7: S(lambda cr, x, y, w, h: (M.person(cr, x + w * 0.3, y + h * 0.95, 0.9, shirt=0, hold='cup'), M.breathing_circle(cr, x + w * 0.72, y + h * 0.4, 90, 0.6))),
    8: S(lambda cr, x, y, w, h: (M.sea(cr, x, y, w, h, calm=True), M.person(cr, x + w * 0.25, y + h * 0.98, 0.7, shirt=0, arm_up=True))),
    9: S(lambda cr, x, y, w, h: (ground(cr, x, y, w, h, '#C5CFDB', 0.85), M.binbag(cr, x + w / 2, y + h * 0.9, 1.3, items=False))),
    10: S(sos_glow, bg='#DCE5F0'),
}

VIDEOS = {
    'trap': {'section': 'Day 1 > 1.1 Video: The trap', 'day': 'Day 1', 'scenes': TRAP},
    'gives': {'section': 'Day 2 > 2.2 Video: What nicotine gives you', 'day': 'Day 2', 'scenes': GIVES},
    'body': {'section': 'Day 3 > 3.1 Video: Inside your body', 'day': 'Day 3', 'scenes': BODY},
    'minutes': {'section': 'Day 4 > 4.3 Video: The lost minutes', 'day': 'Day 4', 'scenes': MINUTES},
    'wave': {'section': 'Day 6 > 6.1 Video: Ride the wave', 'day': 'Day 6', 'scenes': WAVE},
    'lastPuff': {'section': 'Day 7 > 7.3 Video: The last puff', 'day': 'Day 7', 'scenes': LAST_PUFF},
    'lastPuffNoSmoke': {'section': 'Day 7 > 7.3 Video: The last puff > 7.3 No-smoke version', 'day': 'Day 7', 'scenes': NO_SMOKE},
    'yourScript': {'section': 'Day 7 > 7.5 Video: Your script', 'day': 'Day 7', 'scenes': SCRIPT},
}
