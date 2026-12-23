"""Which illustration each scene of each lesson video shows, and how it moves.

A scene drawer is `fn(cr, a)`. It draws into the art card, origin top left, CW x CH pixels.
`a` (render.Anim) gives the time: a.t seconds into the scene, a.T scene length, a.p = 0..1, the caption
segments (a.segs, a.said()), the variant (a.vape, a.product), the lead character (a.lead) and a.state.

Scenes are chosen by plan():
  1. `rules`: the first pattern found in the row's "Visual direction" + "On-screen text" wins. This keeps the
     art right when rows are cut, added or renumbered in content/full_scripts.md.
  2. `scenes`: scene number -> drawer, for rows the rules do not catch.
  3. `default`: every video has one. It is a calm picture which fits any line of that video.
`python3 render.py --list` prints the result for the current script without rendering.

Variants: 'smoke' (default) and 'vape' use the same script and timing. In 'vape' the lead is a different,
younger person, every held or shown product is a vape, and smoke becomes pale mist.
Personal text ([reason 1]) is never drawn: the app overlays it."""
import math, re
import motifs as M
from motifs import ease, lerp, clamp

CW, CH = 660, 780
W, H = CW, CH
P = M.person
CUE = re.compile(r'^(and )?(breathe )?(in|out|hold)\b', re.I)

def S(fn, **kw): return (fn, kw)

# ---------------------------------------------------------------- shared pieces
def floor(cr, at=0.8, colour='#C5CFDB'):
    cr.rectangle(-30, H * at, W + 60, H * (1 - at) + 420); M.fill(cr, colour)

def wall(cr, colour, upto=1.0):
    cr.rectangle(-30, -260, W + 60, H * upto + (260 if upto < 1 else 700)); M.fill(cr, colour, lift=0)

def sea_full(cr, horizon=0.5, sand=0.0, **kw):
    """The sea scene, from edge to edge. horizon and sand are fractions of the art area."""
    top, hh = 240, H + 240 + 330
    M.sea(cr, -30, -top, W + 60, hh, horizon=(top + H * horizon) / hh, sand=(330 + H * sand) / hh if sand else 0.0, **kw)

def thing(a, **kw):
    """What the lead holds or looks at: 'cig' or 'vape'."""
    return 'vape' if a.vape else 'cig'

def product(cr, a, x, y, size=1.0, lit=False, t=None, alpha=1.0, dashed=False, on=True):
    """The user's product lying flat, centred near (x, y)."""
    if a.vape:
        cr.save(); cr.translate(x, y); cr.rotate(-math.pi / 2 + 0.12)
        M.vape(cr, -17 * size * 1.6, -40 * size * 1.6, 1.6 * size, wisp=False, on=on, dashed=dashed, alpha=alpha); cr.restore()
    else:
        M.cigarette(cr, x - 130 * size, y, 260 * size, wisp=lit, lit=lit, t=t, dashed=dashed, alpha=alpha, angle=-0.06)

def puff_cloud(cr, a, x, y, size, alpha, t=None):
    """Smoke (grey wisps) or vape mist (pale cloud). Kept soft and small."""
    if alpha <= 0: return
    if a.vape: M.mist(cr, x, y, size, a=0.6 * alpha, t=t)
    else:
        for k in range(3): M.smoke(cr, x + (k - 1) * size * 0.3, y + size * 0.4, size * 1.3, w=size * 0.12, a=0.5 * alpha, t=(t or 0) + k)

def tile(cr, i, show, fn):
    """One of four picture tiles (2 x 2). show 0..1 pops it in."""
    tw, th = 284, 350
    if show <= 0: return
    x = 30 + (i % 2) * (tw + 32); y = 18 + (i // 2) * (th + 34)
    cr.save(); cr.translate(x + tw / 2, y + th / 2 - (1 - show) * 60); cr.rotate((-0.022, 0.016, 0.019, -0.013)[i % 4]); sc = 0.94 + 0.06 * show; cr.scale(sc, sc); cr.translate(-tw / 2, -th / 2)
    if show < 1: cr.push_group()
    M.rrect(cr, -9, -9, tw + 18, th + 18, 8); M.fill(cr, M.CREAM); M.rrect(cr, 0, 0, tw, th, 5); M.fill(cr, ('#E2AF63', '#8FB3B2', '#C9804F', '#A9B98C')[i % 4], lift=0)
    cr.save(); M.rrect(cr, 0, 0, tw, th, 5); cr.clip(); cr.new_path()
    fn(cr, tw, th)
    cr.restore()
    if show < 1:
        cr.pop_group_to_source(); cr.paint_with_alpha(show)
    cr.restore()

def breath(a):
    """(fill 0..1, count label) for a breathing circle. Follows the spoken counts ("Breathe in, 2, 3, 4.",
    "Hold, ...", "Out, ...") when the scene has them; otherwise a slow steady breath."""
    cues = [s for s in a.segs if s['kind'] == 'say' and CUE.match(s['text'])]
    if not cues:
        return 0.5 - 0.45 * math.cos(2 * math.pi * a.t / 9.0), None
    level, label = 0.12, None
    for s in cues:
        if a.t < s['start']: break
        word = CUE.match(s['text']).group(3).lower()
        nums = [int(x) for x in re.findall(r'\d+', s['text'])]
        n = max(nums) if nums else 4
        f = clamp((a.t - s['start']) / max(0.1, s['dur'] - 0.25))
        target = 1.0 if word == 'in' else (0.08 if word == 'out' else level)
        level = lerp(level, target, ease(f))
        label = str(min(n, int(f * n) + 1)) if f < 1 else None
    return level, label

def soft_bg(cr, a):
    """A sheet of lined paper, taped up, where the app draws the user's own words. Leaves drift past."""
    import paper
    for k in range(7):
        x = (90 + k * 197 + math.sin(a.t * 0.5 + k) * 24) % (W + 40) - 20; y = ((k * 173 + a.t * (15 + k * 2)) % 1300) - 260
        cr.save(); cr.translate(x, y); cr.rotate(a.t * 0.25 + k); cr.new_path(); cr.move_to(0, -34); cr.curve_to(26, -12, 20, 22, 0, 34); cr.curve_to(-20, 22, -26, -12, 0, -34); cr.close_path()
        M.fill(cr, ('#D98440', '#8A9A55', '#B4553A', '#E2AF63')[k % 4]); cr.restore()
    cr.save(); cr.translate(W / 2, 330); cr.rotate(-0.015 + 0.004 * math.sin(a.t * 0.8)); cr.translate(-W / 2, -330)
    M.rrect(cr, 34, 20, W - 68, 650, 5); M.fill(cr, M.CREAM)
    for k in range(8): cr.new_path(); cr.move_to(74, 130 + k * 66); cr.line_to(W - 74, 130 + k * 66); M.stroke(cr, '#9FB7BE', 2.6, 0.8)
    cr.new_path(); cr.move_to(112, 40); cr.line_to(112, 650); M.stroke(cr, '#D98F7A', 2.4, 0.7)
    paper.tape(cr, 90, 26, 130, 36, -0.5); paper.tape(cr, W - 90, 26, 130, 36, 0.45)
    M.heart(cr, W - 116, 610, 0.42 * (1 + 0.04 * math.sin(a.t * 3)), colour='#D4683F'); cr.restore()

def speech(cr, x, y, w, h, tail_x, words=None, size=34, alpha=1.0, dots_t=None):
    M.rrect(cr, x, y, w, h, 28); M.fill(cr, M.CREAM, alpha)
    M.poly(cr, [(tail_x - 16, y + h - 2), (tail_x + 16, y + h - 2), (tail_x, y + h + 26)]); M.fill(cr, M.CREAM, alpha)
    if words: M.text(cr, words, x + w / 2, y + h / 2 + size * 0.35, size, M.INK, center=True, a=alpha)
    if dots_t is not None:
        d = int(dots_t * 2.5) % 3
        for k in range(3): M.circle(cr, x + w / 2 + (k - 1) * 22, y + h / 2, 7); M.fill(cr, M.SLATE, (1.0 if k == d else 0.35) * alpha)

def paper_tape(cr, x, y, rot=-0.05):
    import paper
    paper.tape(cr, x, y, 120, 34, rot)

def dip_chart(cr, a, x, y, w, h, upto):
    """The core picture: a flat line marked Normal. The mood line sags below it as each one wears off.
    A puff lifts it back to the flat line, never above."""
    M.rrect(cr, x, y, w, h, 5); M.fill(cr, M.CREAM)
    ny = y + h * 0.34
    cr.new_path(); cr.move_to(x + 24, ny); cr.line_to(x + w - 24, ny); cr.set_dash([10, 8]); M.stroke(cr, M.PALE, 3.5); cr.set_dash([])
    M.text(cr, 'Normal', x + w - 24 - M.text_width(cr, 'Normal', 24), ny - 12, 24, M.SLATE)
    n, steps = 4, 120
    cr.new_path()
    for i in range(int(steps * clamp(upto)) + 1):
        f = i / steps; u = (f * n) % 1.0
        sag = ease(u / 0.8) if u < 0.8 else 1 - ease((u - 0.8) / 0.2)
        px, py = x + 30 + (w - 60) * f, ny + sag * h * 0.42
        (cr.move_to if i == 0 else cr.line_to)(px, py)
    M.stroke(cr, '#E07A5F', 6)
    for c in range(1, n + 1):
        if upto >= c / n - 0.01:
            M.circle(cr, x + 30 + (w - 60) * c / n, ny, 9); M.fill(cr, M.SLATE)

# ---------------------------------------------------------------- Day 1: The trap
def mouse_room(cr, a, base):
    """A kitchen corner at mouse height: wallpaper, skirting board, a mouse hole, floorboards."""
    for k in range(9): cr.rectangle(-26 + k * 82, -260, 34, base + 200); M.fill(cr, '#8AA9AE', lift=0)
    cr.rectangle(-30, base - 118, W + 60, 96); M.fill(cr, M.CREAM); cr.rectangle(-30, base - 118, W + 60, 14); M.fill(cr, '#E4D5B4')
    cr.new_path(); cr.move_to(30, base - 22); cr.line_to(30, base - 62); cr.curve_to(30, base - 112, 118, base - 112, 118, base - 62); cr.line_to(118, base - 22); cr.close_path(); M.fill(cr, '#26333C', lift=0)
    cr.rectangle(-30, base - 24, W + 60, 900); M.fill(cr, '#9A6B42')
    for k in range(4): cr.rectangle(-30, base + 48 + k * 84, W + 60, 4); M.fill(cr, '#6F4A2B', lift=0)
    for k, x in enumerate((210, 470, 90, 380)): cr.rectangle(x, base + (-22, 50, 134, 134)[k], 4, 74); M.fill(cr, '#6F4A2B', lift=0)

def mouse_walk(cr, a):
    base = 560
    mouse_room(cr, a, base)
    M.circle(cr, 440, base - 120, 230); M.fill(cr, '#F6E3B0', 0.30); M.circle(cr, 470, base - 100, 150); M.fill(cr, '#F9EBC4', 0.45)
    M.trap(cr, 440, base + 56, 1.2, bait='cheese')
    for k, (dx, dy) in enumerate(((-70, -170), (60, -200), (105, -110))):
        tw = (math.sin(a.t * 2.2 + k * 2.1) + 1) / 2
        M.circle(cr, 520 + dx, base + dy, 5 + 6 * tw); M.fill(cr, '#F2B92F', 0.8)
    M.mouse(cr, lerp(74, 176, ease(a.p * 1.2)), base + 150, 1.3, t=a.t, walking=a.p < 0.83)

def mouse_story(cr, a):
    base = 560
    mouse_room(cr, a, base)
    swap = a.ep(0.45, 0.72)
    M.trap(cr, 440, base + 56, 1.2, bait='cheese', swap=swap, product=a.product)
    M.mouse(cr, 176, base + 150, 1.3, t=a.t, unsure=True)
    b = a.ep(0.1, 0.2)
    if b > 0: speech(cr, 240, 170 + (1 - b) * 20, 380, 120, 520, 'You love this.', 46, alpha=b)
    q = (math.sin(a.t * 1.6) + 1) / 2
    M.text(cr, '?', 120, base - 150 - q * 12, 120, M.CREAM, center=True, a=0.95, font=M.TITLE)

def title_card(cr, a):
    for k in range(3):
        f = ((a.t * 0.12 + k / 3) % 1.0)
        M.circle(cr, W / 2, H * 0.52, 150 + f * 260); M.stroke(cr, M.CREAM, 5, 0.25 * (1 - f))
    M.circle(cr, W / 2, H * 0.5, 235); M.fill(cr, '#4F6E96')
    P(cr, W / 2, H * 0.5 + 250, 1.55, who=a.lead, face='calm', t=a.t)

def school(cr, a):
    """New copy: first the teenager with friends, laughing, nothing in the hand. Then the first puff: a cough, not a smile."""
    wall(cr, '#A9C1C6', 0.3)
    cr.rectangle(0, 150, W, 420); M.fill(cr, '#B9764F')
    for r_ in range(7):
        for c in range(6):
            M.rrect(cr, c * 118 - (59 if r_ % 2 else 0) + 6, 160 + r_ * 58, 106, 46, 6); M.fill(cr, M.mix('#C98660', '#A9653F', ((r_ * 7 + c * 5) % 9) / 9), lift=0.5)
    floor(cr, 0.73, '#7F9158')
    teen = 'teen_d' if a.vape else 'teen_a'
    before = bool(re.search(r'nothing in their hand|at a table', a.row['Visual direction'].lower())) and a.p < 0.36
    coughing = not before and a.p < 0.72
    c = (math.sin(a.t * 9) + 1) / 2 if coughing else 0
    side = 'laugh' if before else ('unsure' if coughing else 'smile')
    P(cr, 112, 750, 1.55, who='teen_b', face=side, t=a.t)
    P(cr, 582, 750, 1.5, who='teen_c', face=side, t=a.t + 2)
    if before:
        P(cr, 335, 762, 1.72, who=teen, face='laugh', l='down', r='up', t=a.t)
        return
    P(cr, 335, 762, 1.72, who=teen, face='cough' if coughing else 'neutral', l='mouth' if coughing else 'down', r='hold',
      hold=thing(a), lean=(-0.2 - 0.05 * c) if coughing else 0.0, t=a.t)
    if coughing:
        for k in range(3):
            f = (a.t * 1.6 + k / 3) % 1.0
            M.circle(cr, 236 - f * 70, 372 - k * 16 + f * 20, 8 + f * 13); M.fill(cr, '#FFFFFF', 0.75 * (1 - f))

def routine(cr, a):
    def coffee(c, w, h):
        M.table(c, 20, h * 0.66, w - 40, 22, 90)
        M.cup(c, w * 0.32, h * 0.66 - 62, 1.25, t=a.t)
        if a.vape: M.vape(c, w * 0.66, h * 0.66 - 118, 0.95, wisp=False)
        else: M.cigarette(c, w * 0.52, h * 0.66 - 14, 130, wisp=True, t=a.t, wisp_h=120)
    def office(c, w, h):
        c.rectangle(-5, -5, w + 10, h * 0.8); M.fill(c, '#8FB3B2', lift=0)
        M.rrect(c, 24, 70, 110, h * 0.8 - 70, 8); M.fill(c, M.SLATE)
        for k in range(2): M.rrect(c, 160 + k * 66, 50, 50, 60, 6); M.fill(c, M.CREAM, 0.7)
        c.rectangle(0, h * 0.8, w, h * 0.2); M.fill(c, '#5E7F86')
        P(c, w * 0.68, h * 0.95, 0.78, who=a.lead, face='neutral', r='hold', hold=thing(a), t=a.t)
    def drive(c, w, h):
        c.rectangle(0, h * 0.72, w, h * 0.28); M.fill(c, '#7E5837')
        M.car(c, w / 2, h * 0.78, 0.82)
        M.circle(c, w * 0.5, h * 0.27, 78); M.fill(c, M.MIST)
        M.vape(c, w * 0.5 - 14, h * 0.19, 0.8, t=a.t)
        M.circle(c, w * 0.42, h * 0.52, 12); M.fill(c, M.MIST); M.circle(c, w * 0.4, h * 0.6, 7); M.fill(c, M.MIST)
    def months(c, w, h):
        m = int(a.t / 1.4)
        M.calendar(c, 30, 50, w - 60, h - 100, grey_days=min(28, m * 4 + int((a.t % 1.4) / 1.4 * 4)))
    for i, fn in enumerate((coffee, office, drive, months)): tile(cr, i, a.seq(i, 4, 0.55), fn)

def seesaw(cr, a):
    cx, cy = W / 2, 330
    M.brain(cr, cx, cy - 20, 2.15)
    cyc, u = int(a.t / 6), (a.t % 6) / 6
    low = -0.24
    start, peak = (0.0, 0.3) if cyc == 0 else (low, 0.0)
    if u < 0.14: tilt = lerp(start, peak, ease(u / 0.14))
    else: tilt = lerp(peak, low, ease((u - 0.14) / 0.6))
    ly = cy + 40
    cr.new_path(); cr.move_to(cx - 250, ly); cr.line_to(cx + 250, ly); cr.set_dash([10, 8]); M.stroke(cr, M.DEEP, 3, 0.55); cr.set_dash([])
    M.pill(cr, 'Normal', cx - 215, ly - 34, 24, bg=M.CREAM, fg=M.SLATE)
    M.poly(cr, [(cx - 34, ly + 96), (cx, ly + 8), (cx + 34, ly + 96)]); M.fill(cr, M.DEEP)
    dx, dy = 190 * math.cos(tilt), 190 * math.sin(tilt)
    cr.new_path(); cr.move_to(cx - dx, ly + dy); cr.line_to(cx + dx, ly - dy); M.stroke(cr, M.DEEP, 14)
    M.circle(cr, cx + dx, ly - dy - 26, 22); M.fill(cr, M.APRICOT)
    if u < 0.2: puff_cloud(cr, a, cx - dx, ly + dy - 60, 46, 1 - u / 0.2, a.t)
    # the product which gives the puff, small and plain
    if a.vape: M.vape(cr, 84, 590, 0.9, wisp=False)
    else: M.cigarette(cr, 50, 660, 150, wisp=False, lit=False)
    dip_chart(cr, a, 230, 560, 400, 190, clamp(a.t / max(6.0, a.T - 2)))

def desk(cr, a):
    wall(cr, '#A8B79A', 0.7); floor(cr, 0.7, '#8A6A4B')
    M.clock(cr, 530, 120, 70, hour=11, minute=(a.t * 2.5) % 60)
    bx, by = 165, 135
    M.circle(cr, bx, by, 100); M.fill(cr, M.CREAM); M.circle(cr, bx + 70, by + 104, 17); M.fill(cr, M.CREAM); M.circle(cr, bx + 100, by + 140, 10); M.fill(cr, M.CREAM)
    if a.vape: M.vape(cr, bx - 20, by - 44, 1.1, wisp=False)
    else:
        M.cigarette(cr, bx - 78, by - 30, 110, wisp=False, lit=False)
        M.vape(cr, bx + 34, by - 14, 0.62, wisp=False)
    P(cr, 345, 600, 1.3, who=a.lead, sit=True, face='unsure', l='table', r='table', t=a.t)
    M.rrect(cr, 60, 470, 540, 26, 10); M.fill(cr, M.WOOD)
    cr.rectangle(84, 494, 492, 74); M.fill(cr, M.WOOD_DARK)
    tap = abs(math.sin(a.t * 6))
    for k in range(3):
        cr.new_path(); cr.move_to(430 + k * 12, 458 - tap * 8); cr.line_to(432 + k * 12, 448 - tap * 12); M.stroke(cr, M.SLATE, 3, 0.7)
    dip_chart(cr, a, 40, 566, 580, 190, clamp(a.t / max(6.0, a.T - 3)))

def crowd(cr, a):
    floor(cr, 0.80, '#5E8089')
    M.crowd(cr, 24, 70, W - 48, 690, t=a.t, reveal=clamp(a.t / 4.5))

def door(cr, a):
    floor(cr, 0.8, '#22304A')
    o = a.ep(0.08, 0.5)
    M.door(cr, W * 0.66, H * 0.8, 1.6, open_=o, t=a.t)
    P(cr, 150, H * 0.93, 1.3, who=a.lead, face='smile' if o > 0.8 else 'calm', t=a.t)

def door_open(cr, a):
    floor(cr, 0.8, '#22304A')
    M.door(cr, W * 0.5, H * 0.8, 1.9, open_=1.0, t=a.t)

# ---------------------------------------------------------------- Day 2: the scale
TAKES = [(r'money|coins?|notes', 'coin'), (r'breath|lungs', 'lungs'), (r'health|heart', 'heart'), (r'\btime\b|clock', 'clock'),
         (r'love|family|photo', 'photo'), (r'battery|control', 'battery'), (r'nobody knows|unknown|question mark', 'question'), (r'attention|\beye\b', 'eye')]

def tilt_of(left, right): return 0.42 * len(right) - 0.07 * len(left)

def prepare_gives(rows, variant):
    """Works out what is on each pan in every scene, from the rows as they are now. Items stay once they land.
    A row can land a feather early and lift one off on its last line."""
    left, right, out = [], [], []
    for row in rows:
        vis, ons = row['Visual direction'].lower(), row['On-screen text'].lower()
        st = dict(left=list(left), right=list(right), drop=None, lift=0, inset=None)
        if 'feather' in vis:
            if re.search(r'feather (floats? down|lands?)|feather[^.]*onto', vis) and len(left) < 3:
                st['drop'] = (0, 'feather'); left = left + ['feather']
            if re.search(r'float up|drift|lifts? off|fades? away', vis):
                n = len(left) if re.search(r'three feathers|feathers float|feathers drift', vis) else 1
                st['lift'] = min(n, len(left)); left = left[:len(left) - st['lift']]
        if 'takes' in vis and not st['drop']:
            for pat, kind in TAKES:
                if re.search(pat, ons + ' ' + vis.split('.')[0]) and kind not in right:
                    st['drop'] = (1, kind); right = right + [kind]; break
        if 'storm cloud' in vis: st['inset'] = 'cloud'
        elif re.search(r'cups? of tea|friends chatting', vis): st['inset'] = 'pause'
        elif 'window' in vis: st['inset'] = 'heat'
        elif re.search(r'chart|flat line', vis): st['inset'] = 'dip'
        st['left1'], st['right1'] = list(left), list(right)
        out.append(st)
    return out

FULL_SCALE = dict(left=['feather'], right=['coin', 'lungs', 'heart', 'clock', 'photo'], drop=None, lift=0, inset=None)

def scale_state(a):
    st = a.state if 'left' in a.state else dict(FULL_SCALE, left1=FULL_SCALE['left'], right1=FULL_SCALE['right'])
    left, right = list(st['left']), list(st['right'])
    drop = lift = None
    tilt = tilt_of(left, right)
    if st['drop']:
        f = clamp((a.t - 1.0) / 1.7)
        side, kind = st['drop']
        after = (left + [kind], right) if side == 0 else (left, right + [kind])
        tilt = lerp(tilt, tilt_of(*after), a.e(2.5, 3.6))
        if a.t > 2.7: tilt += 0.05 * math.exp(-(a.t - 2.7) * 2) * math.sin((a.t - 2.7) * 9)
        if f >= 1: left, right = after
        else: drop = (side, kind, f)
    if st['lift']:
        f = a.ep(0.78, 0.96) if st['drop'] else a.ep(0.3, 0.75)
        if f > 0:
            lift = ('feather', st['lift'], f)
            tilt = lerp(tilt, tilt_of(st['left1'], st['right1']), f)
    if not st['drop'] and not st['lift']: tilt += 0.015 * math.sin(a.t * 1.3)
    return left, right, tilt, drop, lift

def scale_room(cr, y):
    """Striped wallpaper and the table the scale stands on."""
    for k in range(8): cr.rectangle(-24 + k * 92, -260, 40, y + 260); M.fill(cr, '#385874', lift=0)
    cr.rectangle(-30, y - 8, W + 60, 900); M.fill(cr, '#7E5837'); cr.rectangle(-30, y - 8, W + 60, 26); M.fill(cr, '#A87444')
    for k in range(3):
        cr.new_path(); cr.move_to(-30, y + 80 + k * 95); cr.curve_to(200, y + 60 + k * 95, 420, y + 108 + k * 95, 690, y + 78 + k * 95); M.stroke(cr, '#694828', 3, 0.6)

def scale_scene(cr, a):
    left, right, tilt, drop, lift = scale_state(a)
    inset = a.state.get('inset')
    scale_room(cr, 468 if inset else 640)
    M.scale(cr, W / 2, 130 if inset else 250, 1.0 if inset else 1.15, tilt=tilt, left=left, right=right, drop=drop, lift=lift)
    if inset == 'cloud':
        f = a.ep(0.2, 0.45) - a.ep(0.5, 0.62) + a.ep(0.7, 0.9) * 1.6
        M.cloud(cr, 330, 560, 0.8, colour=M.mix('#E9EEF4', '#6E7987', clamp(f / 1.6 + 0.15)))
        P(cr, 330, 930, 1.05, who=a.lead, face='unsure', t=a.t)
    elif inset == 'pause':
        tea = a.p > 0.55
        friend = 'sara' if a.lead != 'sara' else 'khalid'
        P(cr, 215, 850, 0.95, who=a.lead, face='smile' if tea else 'neutral', r='hold', hold='cup' if tea else thing(a), t=a.t)
        P(cr, 430, 850, 0.95, who=friend, face='smile' if tea else 'neutral', r='hold', hold='cup' if tea else 'vape', t=a.t + 1)
    elif inset == 'heat':
        cr.save(); M.rrect(cr, 30, 560, 220, 200, 14); cr.clip(); cr.new_path()
        cr.set_source_rgba(*M.rgb(M.WARM_SKY)); cr.paint()
        M.sun(cr, 200, 610, 22, a.t); cr.rectangle(30, 720, 220, 40); M.fill(cr, '#D9C3A8')
        P(cr, 110, 765, 0.5, who=a.lead, face='neutral', r='hold', hold=thing(a))
        cr.restore(); M.rrect(cr, 30, 560, 220, 200, 14); M.stroke(cr, M.CREAM, 10)
    elif inset == 'dip':
        f = a.ep(0.35, 0.5)
        if f > 0:
            cr.push_group(); dip_chart(cr, a, 50, 556, 560, 200, clamp((a.t - a.T * 0.4) / max(3.0, a.T * 0.45)))
            cr.pop_group_to_source(); cr.paint_with_alpha(f)

def scale_person(cr, a):
    left, right, tilt, drop, lift = scale_state(a)
    scale_room(cr, 480)
    M.scale(cr, 420, 190, 0.86, tilt=tilt, left=left, right=right)
    step = a.ep(0.7, 0.95) * 26
    P(cr, 118 - step, 765, 1.35, who=a.lead, face='calm', l='down', r='chest', t=a.t)

# ---------------------------------------------------------------- Day 3: inside your body
def prepare_body(rows, variant):
    """The timeline labels are written once in the script; every scene with the timeline shows the same ones."""
    labels = []
    for row in rows:
        m = re.search(r'(?:labels|bottom):\s*([a-z, ]+)', row['Visual direction'].lower())
        if m and not labels: labels = [w.strip().capitalize() for w in m.group(1).split(',') if w.strip()][:5]
    return [dict(labels=labels if len(labels) >= 3 else None) for _ in rows]

def body_turn(cr, a):
    M.body_figure(cr, W / 2, 60, 1.25, colour='#B7CCE6', squash=0.8 + 0.2 * math.cos(a.t * 0.9))

def body_glow(cr, a):
    g = 0.75 + 0.25 * math.sin(a.t * 1.2)
    M.body_figure(cr, W / 2, 60, 1.25, colour='#F8E3CC', glow=g, warm=1.0)

def smoke_in(cr, a):
    M.body_figure(cr, W / 2, 60, 1.25, colour='#C5D6EA')
    cx, cy = W / 2, 60 + 205 * 1.25
    M.lungs(cr, cx, cy + 20, 0.42, grey=0.5 * a.ep(0.1, 0.6))
    puff_cloud(cr, a, cx, 60 + 20, 40, 1 - a.ep(0.0, 0.3), a.t)
    ends = [(0, -210), (-110, 60), (110, 60), (-40, 330), (40, 330), (-112, 190), (112, 190), (0, 110)]
    for k, (ex, ey) in enumerate(ends):
        for j in range(3):
            f = (a.t * 0.22 + k * 0.13 + j / 3) % 1.0
            M.circle(cr, cx + ex * f, cy + ey * f, 6); M.fill(cr, '#8A95A3', 0.8 * (1 - f) * a.ep(0.1, 0.3))

def lungs_grey(cr, a):
    M.lungs(cr, W / 2, 400, 1.75, grey=0.85 * a.ep(0.1, 0.8))

def lungs_heal(cr, a):
    M.lungs(cr, 215, 300, 1.2, grey=0.85 * (1 - a.ep(0.1, 0.7)))
    M.stairs(cr, 330, 760, 320, 300, 6)
    f = clamp(a.p * 1.15)
    k = min(5, int(f * 6)); hop = abs(math.sin(a.t * 5)) * 6
    P(cr, 330 + 320 * (k + 0.5) / 6, 760 - 300 * (k + 1) / 6 - hop, 0.62, who=a.lead, face='smile', r='up' if k == 5 else 'down', t=a.t)

def blood(cr, a, y, healed):
    cr.rectangle(0, y - 58, W, 116); M.fill(cr, '#F3C9C2', 0.7)
    for k in range(6):
        x = ((a.t * (40 if healed > 0.5 else 60) + k * 130) % (W + 120)) - 60
        M.ellipse(cr, x, y + math.sin(a.t + k) * 8, 34, 26); M.fill(cr, '#D9695A')
        M.ellipse(cr, x, y + math.sin(a.t + k) * 8, 16, 11); M.fill(cr, '#C2564A')
        tagged = k % 3 != 2
        drop = healed if tagged else 0
        if tagged and drop < 1:
            M.rrect(cr, x - 24, y - 60 + drop * 150, 48, 28, 8); M.fill(cr, '#8A95A3', 1 - drop)
        if not tagged or drop > 0.5:
            M.circle(cr, x + 6, y - 44, 15); M.fill(cr, '#BFE3F5', 1.0 if not tagged else (drop - 0.5) * 2)

def heart_co(cr, a):
    beat = max(0, math.sin(a.t * 2 * math.pi * 1.8)) ** 3
    M.heart(cr, W / 2, 270, 1.7 * (1 + 0.06 * beat), colour='#C9776A')
    blood(cr, a, 610, 0.0)
    m = re.search(r'tags?(?: marked)? ["“]([^"”]+)["”]', a.row['Visual direction'])
    lab = m.group(1) if m else 'CO'
    wd = M.text_width(cr, lab, 28) + 96
    M.rrect(cr, W / 2 - wd / 2, 470, wd, 56, 28); M.fill(cr, M.CREAM)
    M.rrect(cr, W / 2 - wd / 2 + 16, 484, 48, 28, 8); M.fill(cr, '#8A95A3')
    M.text(cr, lab, W / 2 - wd / 2 + 76, 508, 28, M.DEEP)

def heart_heal(cr, a):
    rate = lerp(1.8, 1.0, a.ep(0.1, 0.7))
    beat = max(0, math.sin(a.t * 2 * math.pi * rate)) ** 3
    M.heart(cr, W / 2, 250, 1.55 * (1 + 0.05 * beat), colour=M.mix('#C9776A', '#E07A5F', a.p))
    cr.new_path()
    n = int(200 * a.ep(0.15, 0.9))
    for i in range(n + 1):
        f = i / 200; u = (f * 5) % 1.0
        yy = 470 - (46 * math.exp(-((u - 0.5) / 0.05) ** 2) - 14 * math.exp(-((u - 0.6) / 0.04) ** 2))
        (cr.move_to if i == 0 else cr.line_to)(50 + 560 * f, yy)
    M.stroke(cr, M.SLATE, 5)
    blood(cr, a, 640, a.ep(0.15, 0.6))

def spots(cr, a):
    M.body_figure(cr, W / 2, 60, 1.25, colour='#C5D6EA')
    pts = [(0, 62), (0, 100), (0, 118), (0, 160), (-26, 190), (26, 190), (-14, 250), (16, 262), (-24, 290), (0, 318)]
    for k, (dx, dy) in enumerate(pts):
        f = a.seq(k, len(pts), 0.75, 0.5)
        if f > 0:
            M.circle(cr, W / 2 + dx * 1.25, 60 + dy * 1.25, 9 + 3 * math.sin(a.t * 2 + k)); M.fill(cr, M.APRICOT, f)

def graph(cr, a):
    M.rrect(cr, 24, 40, 612, 640, 4); M.fill(cr, M.CREAM); paper_tape(cr, 330, 42)
    x, y, w, h = 80, 100, 490, 450
    cr.new_path(); cr.move_to(x, y); cr.line_to(x, y + h); cr.line_to(x + w, y + h); M.stroke(cr, M.DEEP, 5)
    n = int(100 * a.ep(0.05, 0.85)); cr.new_path()
    for i in range(n + 1):
        f = i / 100
        v = ease(f / 0.45) if f < 0.45 else 1 - 0.72 * ease((f - 0.45) / 0.55)
        (cr.move_to if i == 0 else cr.line_to)(x + 14 + (w - 28) * f, y + h - 20 - (h - 60) * v)
    M.stroke(cr, '#E07A5F', 8)
    cr.new_path(); cr.move_to(x + w * 0.45, y + 10); cr.line_to(x + w * 0.45, y + h); cr.set_dash([8, 8]); M.stroke(cr, M.PALE, 3); cr.set_dash([])
    for k in range(5):
        M.rrect(cr, x + w * 0.5 + k * 52, y + h + 24, 42, 42, 8); M.fill(cr, M.MIST if a.p * 7 < k + 2.5 else M.APRICOT)

def spots_graph(cr, a):
    f = a.ep(0.45, 0.55)
    if f < 1: spots(cr, a)
    if f > 0:
        cr.push_group(); cr.rectangle(-60, -300, W + 120, 1500); M.fill(cr, '#8FA88F', lift=0)
        t0 = a.t; a.t = max(0.0, a.t - a.T * 0.45); a.p = a.t / (a.T * 0.55); graph(cr, a); a.t = t0; a.p = t0 / a.T
        cr.pop_group_to_source(); cr.paint_with_alpha(f)

def senses(cr, a):
    M.face_senses(cr, W / 2, 380, 2.0, a.ep(0.35, 0.8))

def vapes(cr, a):
    names = re.findall(r'["“]([^"”]+)["”]', a.row['Visual direction'])
    if 'bar' not in a.row['Visual direction'].lower() or len(names) < 2:
        M.table(cr, 40, 560, W - 80, 28, 200)
        M.vape(cr, 190, 400, 1.3, t=a.t); M.heated(cr, 400, 410, 1.0)
        return
    M.table(cr, 20, 640, 250, 24, 130)
    M.vape(cr, 70, 510, 1.05, t=a.t); M.heated(cr, 160, 520, 0.78)
    base = 700
    g1, g2 = a.ep(0.05, 0.25), a.ep(0.2, 0.4)
    cr.new_path(); cr.move_to(300, base); cr.line_to(640, base); M.stroke(cr, M.DEEP, 4)
    M.rrect(cr, 330, base - 560 * g1, 120, 560 * g1, 10); M.fill(cr, '#8A95A3')
    M.rrect(cr, 490, base - 150 * g2, 120, 150 * g2, 10); M.fill(cr, M.PALE)
    M.text(cr, names[0], 390, base + 44, 28, M.DEEP, center=True)
    M.text(cr, names[1], 550, base + 44, 28, M.DEEP, center=True)
    for k, lab in enumerate(names[2:5]):
        f = M.ease((a.p - 0.45 - k * 0.12) / 0.08)
        if f > 0: M.pill(cr, lab, 540, base - 210 - k * 70, 25, a=f, pad=16)

def shisha(cr, a):
    M.table(cr, 30, 620, W - 60, 28, 140)
    M.shisha(cr, 185, 620, 1.75, t=a.t)
    M.midwakh(cr, 340, 520, 1.25, t=a.t)

def globe(cr, a):
    M.globe(cr, W / 2, H / 2, 250, 60, turn=a.t * 0.06)

def body_breathe(cr, a):
    fr, lab = breath(a)
    M.breathing_circle(cr, W / 2, 270, 215, fr, lab)
    P(cr, W / 2, 1010, 1.5, who=a.lead, sit=True, face='closed', l='lap', r='lap')

def timeline(cr, a, y=690, dark=False):
    """The healing timeline. Labels come from the script ("labels: minutes, days, weeks, years")."""
    m = re.search(r'(?:labels|bottom):\s*([a-z, ]+)', a.row['Visual direction'].lower())
    labels = [w.strip().capitalize() for w in m.group(1).split(',') if w.strip()][:5] if m else []
    if len(labels) < 3: labels = a.state.get('labels') or ['Minutes', 'Days', 'Weeks', 'Months', 'Years']
    n = len(labels)
    cr.new_path(); cr.move_to(70, y); cr.line_to(W - 70, y); M.stroke(cr, M.PALE, 6)
    for k, lab in enumerate(labels):
        x = 70 + (W - 140) * k / (n - 1)
        on = a.said(lab.lower()); lit = (a.t >= on) if on is not None else (a.p * (n + 0.5) > k + 0.5)
        M.circle(cr, x, y, 15); M.fill(cr, M.APRICOT if lit else M.CREAM); M.circle(cr, x, y, 15); M.stroke(cr, M.SLATE, 3)
        M.text(cr, lab, x, y + 52, 26, (M.CREAM if dark else M.DEEP) if lit else ('#B9C9D6' if dark else '#6A5A3C'), center=True)

def heal_timeline(cr, a):
    M.body_figure(cr, W / 2, 24, 1.04, colour='#C5D6EA', glow=a.p, warm=a.ep(0.05, 0.85))
    timeline(cr, a, 650)

def stand_glow(cr, a):
    g = 0.8 + 0.2 * math.sin(a.t * 1.2)
    import cairocffi as cairo
    gr = cairo.RadialGradient(W / 2, 380, 20, W / 2, 380, 420)
    gr.add_color_stop_rgba(0, *M.rgb('#F7C99A', 0.85 * g)); gr.add_color_stop_rgba(1, *M.rgb('#F7C99A', 0))
    cr.rectangle(0, 0, W, H); cr.set_source(gr); cr.fill()
    if 'timeline' in a.row['Visual direction'].lower():
        P(cr, W / 2, 590, 1.65, who=a.lead, face='calm', t=a.t); timeline(cr, a, 636, dark=True)
    else: P(cr, W / 2, 730, 1.9, who=a.lead, face='calm', t=a.t)

# ---------------------------------------------------------------- Day 4: the lost minutes
def family(a):
    return ('sara', 'ali', 'yusuf') if a.lead != 'sara' else ('omar', 'ali', 'grace')

def dinner(cr, a, stay):
    wall(cr, '#D9A56C', 0.84); floor(cr, 0.84, '#8E5F3C')
    # balcony door on the right
    M.rrect(cr, 470, 110, 170, 548, 10); M.fill(cr, '#AEBFD3' if not stay else '#56698A')
    if stay:
        M.circle(cr, 590, 200, 26); M.fill(cr, '#F6E3B0')
        for (sx, sy) in ((500, 180), (530, 260), (600, 300), (560, 150)): M.circle(cr, sx, sy, 3.5); M.fill(cr, M.CREAM)
    M.rrect(cr, 470, 110, 170, 548, 10); M.stroke(cr, M.CREAM, 12)
    if stay: cr.new_path(); cr.move_to(476, 390); cr.line_to(634, 390); M.stroke(cr, M.CREAM, 9)
    M.frame(cr, 60, 60, 110, 130, 0); M.frame(cr, 330, 90, 96, 84, 1)
    # lamp
    cr.new_path(); cr.move_to(240, 0); cr.line_to(240, 120); M.stroke(cr, M.DEEP, 4)
    M.poly(cr, [(190, 170), (290, 170), (268, 112), (212, 112)]); M.fill(cr, M.APRICOT)
    partner, child, elder = family(a)
    leaves = not stay and not a.vape
    away = bool(re.search(r'chair is empty|back to the table|through a glass door', a.row['Visual direction'].lower()))
    out = (1.0 if away else a.ep(0.3, 0.42)) if leaves else 0.0
    gone = (1.0 if away else a.ep(0.2, 0.3)) if leaves else 0.0
    if out > 0:  # outside, behind the glass, small, alone and apart, never smiling
        P(cr, 556, 640, 0.86 if away else 1.02, who=a.lead, face='back' if away else 'neutral', r='hold', hold='cig', t=a.t, alpha=out)
        M.rrect(cr, 476, 116, 158, 536, 8); M.fill(cr, '#DCE5F0', 0.38 * out)
    seats = [(88, partner), (228, child), (368, a.lead)]
    for x, who in seats:
        lead = who == a.lead
        ch = dict(chair=True)
        if lead:
            if gone >= 1:
                M.rrect(cr, x - 60, 720 - 87 * 1.2 - 150, 120, 180, 16); M.fill(cr, M.WOOD_DARK); continue
            if stay: P(cr, x, 720, 1.2, who=who, sit=True, face='laugh', r='fwd', hold='dish', t=a.t, **ch)
            elif a.vape: P(cr, x, 720, 1.2, who=who, sit=True, face='down', r='hold', hold='vape', t=a.t, **ch)
            else: P(cr, x, 720, 1.2, who=who, sit=True, face='neutral', t=a.t, alpha=1 - gone, **ch)
        else:
            sc = 1.2 if who != child else 1.5
            P(cr, x, 720, sc, who=who, sit=True, face='smile' if not stay else 'laugh', l='table', r='table', t=a.t + x, **ch)
    # table in front of the seated family
    M.tablecloth(cr, 16, 600, 440, 92, 790)
    for x in (88, 228, 368):
        M.ellipse(cr, x, 592, 46, 11); M.fill(cr, M.CREAM)
        M.ellipse(cr, x, 588, 24, 7); M.fill(cr, ('#E07A5F', '#6A994E', '#F2B134')[x % 3])
    # the chat goes on
    d = int(a.t / 2.2) % 2
    speech(cr, (40, 180)[d], 268, 120, 64, (88, 228)[d] + 10, dots_t=a.t)

def dinner_leave(cr, a): dinner(cr, a, False)
def dinner_stay(cr, a): dinner(cr, a, True)

def outside(cr, a):
    wet = a.ep(0.46, 0.56)
    wall(cr, M.mix(M.WARM_SKY, '#8C9DA8', wet), 0.8)
    M.rrect(cr, 30, 60, 330, 570, 4); M.fill(cr, '#A9634A'); M.rrect(cr, 18, 44, 354, 30, 4); M.fill(cr, '#7E4632')
    for r_ in range(3):
        for c in range(3): M.rrect(cr, 56 + c * 100, 150 + r_ * 100, 74, 70, 6); M.fill(cr, '#F3D48F' if (r_ + c) % 3 else '#6D8794')
    M.rrect(cr, 150, 450, 96, 180, 6); M.fill(cr, M.DEEP)
    hot = re.search(r'["“](\d+ ?°C)["”]', a.row['Visual direction'])
    if hot and wet < 1: M.pill(cr, hot.group(1), 198, 410, 30, bg=M.APRICOT, fg=M.INK, a=1 - wet)
    floor(cr, 0.8, M.mix('#B9794E', '#5F737E', wet))
    if wet < 1:
        cr.push_group(); M.sun(cr, 540, 120, 52, a.t)
        for k in range(3):
            cr.new_path(); yy = 560 - k * 40
            cr.move_to(400, yy)
            for i in range(4): cr.curve_to(415 + i * 50, yy - 10 + math.sin(a.t * 3 + i + k) * 5, 435 + i * 50, yy + 10, 450 + i * 50, yy)
            M.stroke(cr, M.APRICOT, 3, 0.5)
        cr.pop_group_to_source(); cr.paint_with_alpha(1 - wet)
    if wet > 0:
        M.cloud(cr, 500, 110, 1.5, colour='#8A95A3', a=wet); M.rain(cr, 370, 150, 290, 480, a.t, wet)
    P(cr, 500, 745, 1.3, who=a.lead, face='down', r='hold', hold='phone', t=a.t)
    if not a.vape: M.cigarette(cr, 424, 600, 50, wisp=False, angle=math.pi); M.smoke(cr, 374, 596, 70, w=3, a=0.6, t=a.t)
    else: M.vape(cr, 420, 556, 0.5, wisp=False)

def foggy(cr, a):
    part = min(2, int(a.p * 3)); lt = (a.p * 3) % 1.0 if a.p < 1 else 1.0
    cr.save(); M.rrect(cr, 30, 40, 600, 700, 18); cr.clip(); cr.new_path()
    if part == 0:   # the goal goes in, the child is alone; the parent is out of sight round the corner
        cr.set_source_rgba(*M.rgb('#CFE3F2')); cr.paint(); cr.rectangle(0, 470, W, 320); M.fill(cr, '#A7C796')
        M.goal(cr, 70, 600, 250, 190)
        M.ball(cr, 190, 560 - abs(math.sin(a.t * 4)) * 26, 22)
        hop = abs(math.sin(a.t * 5)) * 12
        P(cr, 400, 700 - hop, 1.35, who='ali', face='laugh', l='up', r='up', t=a.t)
        cr.rectangle(540, 200, 120, 520); M.fill(cr, '#C7B29C')
        for r_ in range(9): M.rrect(cr, 548, 210 + r_ * 56, 80, 44, 5); M.fill(cr, '#B9A38C', 0.7)
        puff_cloud(cr, a, 600, 150, 44, 0.9, a.t)
    elif part == 1:  # a film on pause, nobody on the sofa
        cr.set_source_rgba(*M.rgb('#56698A')); cr.paint()
        M.rrect(cr, 150, 120, 360, 230, 14); M.fill(cr, M.DEEP); M.rrect(cr, 166, 136, 328, 198, 8); M.fill(cr, '#8FA6C2')
        blink = 0.6 + 0.4 * math.sin(a.t * 3)
        for dx in (-22, 10): M.rrect(cr, 330 + dx, 200, 18, 70, 5); M.fill(cr, M.CREAM, blink)
        M.rrect(cr, 110, 480, 440, 150, 40); M.fill(cr, '#8E6C8A'); M.rrect(cr, 90, 560, 480, 120, 30); M.fill(cr, '#7A5C77')
        M.rrect(cr, 150, 520, 90, 70, 18); M.fill(cr, M.APRICOT_SOFT)
    else:            # a friend tells a story to an empty chair
        cr.set_source_rgba(*M.rgb('#EADFD0')); cr.paint(); cr.rectangle(0, 640, W, 140); M.fill(cr, '#C9B8A2')
        friend = 'zayd' if a.lead != 'zayd' else 'mei'
        P(cr, 210, 700, 1.3, who=friend, sit=True, chair=True, face='smile', r='out', t=a.t)
        speech(cr, 270, 190, 130, 70, 300, dots_t=a.t)
        M.rrect(cr, 420, 700 - 91 - 166, 136, 196, 18); M.fill(cr, M.WOOD_DARK)
        for sx in (428, 536): cr.rectangle(sx, 610, 12, 90); M.fill(cr, M.WOOD_DARK)
        M.rrect(cr, 410, 600, 156, 22, 8); M.fill(cr, M.WOOD)
    cr.rectangle(0, 0, W, H); M.fill(cr, '#FFFFFF', 0.2 + 0.5 * (1 - ease(lt * 6)) + 0.5 * ease((lt - 0.88) * 8) * (part < 2))
    for k in range(4):
        M.circle(cr, 120 + k * 150 + math.sin(a.t * 0.4 + k) * 20, 120 + (k % 2) * 480, 90); M.fill(cr, '#FFFFFF', 0.13)
    cr.restore()
    M.rrect(cr, 30, 40, 600, 700, 18); M.stroke(cr, M.CREAM, 14)
    cr.new_path(); cr.move_to(W / 2, 40); cr.line_to(W / 2, 740); M.stroke(cr, M.CREAM, 6, 0.8)

def clock_grid(cr, a, colour):
    n = 12
    keep = colour and bool(re.search(r'stay grey', a.row['Visual direction'].lower()))
    for k in range(n):
        col, row = k % 3, k // 3
        x, y = 140 + col * 190, 668 - row * 172
        grey = k % 4 != 1
        if keep:   # the lost minutes stay grey at the bottom; new clocks land on top in full colour
            if row < 2:
                M.clock(cr, x, y, 78, hour=k, colour='#C9C4BA', minute=k * 7, rim='#8A857C'); continue
            f = a.seq(k - 6, 6, 0.8, 0.5)
            if f <= 0: continue
            M.clock(cr, x, lerp(-100, y, f * f), 78, hour=k, colour=M.CREAM, minute=(a.t * 3 + k * 7) % 60, rim=M.DEEP)
            if f >= 1: M.circle(cr, x, y, 86); M.stroke(cr, M.APRICOT, 5)
        elif colour:
            f = a.seq(k, n, 0.8, 0.6) if grey else 1.0
            face = M.mix('#C9C4BA', M.CREAM, f); rim = M.mix('#8A857C', M.DEEP, f)
            M.clock(cr, x, y, 78, hour=k, colour=face, minute=(a.t * 3 + k * 7) % 60 if f > 0.5 else k * 7, rim=rim)
            if grey and 0 < f < 1: M.circle(cr, x, y, 78 + 14 * f); M.stroke(cr, M.APRICOT, 5, 1 - f)
        else:
            f = a.seq(k, n, 0.75, 0.5)
            if f <= 0: continue
            M.clock(cr, x, lerp(-100, y, f * f), 78, hour=k, colour='#C9C4BA' if grey else M.CREAM, minute=k * 7, rim='#8A857C' if grey else M.DEEP)

def clocks_stack(cr, a): clock_grid(cr, a, False)
def clocks_colour(cr, a): clock_grid(cr, a, True)

def cheer(cr, a):
    wall(cr, '#9CC3CC', 0.62); floor(cr, 0.6, '#7F9A4E')
    M.sun(cr, 560, 110, 50, a.t)
    M.cloud(cr, 140, 90, 1.2, colour=M.CREAM); M.cloud(cr, 400, 190, 0.8, colour=M.CREAM)
    for k in range(6): M.circle(cr, 30 + k * 125, 462, 62 + (k % 2) * 14); M.fill(cr, ('#55793F', '#6B8C46')[k % 2])
    floor(cr, 0.6, '#7F9A4E')
    M.goal(cr, 40, 560, 250, 200)
    M.ball(cr, 150, 520 - abs(math.sin(a.t * 3)) * 30, 24)
    hop = abs(math.sin(a.t * 5)) * 14
    P(cr, 330, 730 - hop, 1.4, who='ali', face='laugh', l='up', r='up', t=a.t)
    P(cr, 520, 745 - abs(math.sin(a.t * 5 + 1)) * 8, 1.4, who=a.lead, face='laugh', l='up', r='up', t=a.t)

def window_calm(cr, a):
    wall(cr, '#C98F66')
    M.window_scene(cr, 70, 60, 520, 420, warm=True, sun=0.62)
    P(cr, 230, 1010, 1.6, who=a.lead, face='calm', t=a.t)
    fr, _ = breath(a)
    M.breathing_circle(cr, 500, 630, 100, fr)

# ---------------------------------------------------------------- Day 6: ride the wave
def sea_calm(cr, a):
    sea_full(cr, waves=0.6, t=a.t, horizon=0.48, sun_rise=a.p)

def beach(cr, a):
    flat = bool(re.search(r'flat', a.row['Visual direction'].lower()))
    sea_full(cr, waves=0.3 if flat else 1.0, calm=flat, t=a.t, horizon=0.3, sand=0.5)
    if not flat:   # one wave starts to rise far out
        g = a.ep(0.1, 0.9)
        M.wave_path(cr, 40, H * 0.32 - 100 * g, 400, 20 + 100 * g); cr.close_path(); M.fill(cr, '#4F7299')
    P(cr, 470, 770, 1.5, who=a.lead, face='calm', t=a.t)

def wave_one(cr, a):
    """One clear wave: rise, peak, fall."""
    x, y, w, h = 40, 230, 580, 330
    for k, (dy, col) in enumerate(((0, '#6F93AE'),)): cr.rectangle(-30, y + h - 4, W + 60, 800); M.fill(cr, col)
    draw_t = min(a.T * 0.7, 9.0)
    if a.t <= draw_t: upto = ease(a.t / draw_t)
    else: upto = ((a.t - draw_t) / 5.0) % 1.0
    M.wave_curve(cr, x, y, w, h, upto=1.0 if a.t > draw_t else upto, colour=M.CREAM, fillc='#4F7299')
    for k in range(3): M._swell(cr, -30, y + h + 60 + k * 70, W + 60, 1300, 12, 130 + 30 * k, (1 if k % 2 else -1) * a.t * 14 + k * 60); M.fill(cr, ('#5A7F9F', '#44668C', '#35557C')[k])
    px, py = M.wave_path(cr, x, y, w, h, upto=upto); cr.new_path()
    M.circle(cr, px, py, 26); M.fill(cr, M.APRICOT, 0.3); M.circle(cr, px, py, 15); M.fill(cr, M.APRICOT)
    if re.search(r'rise', a.row['On-screen text'].lower()):
        done = a.t > draw_t
        for lab, at, lx, ly in (('Rise', 0.3, 122, 330), ('Peak', 0.5, W / 2, 168), ('Fall', 0.72, 540, 330)):
            f = 1.0 if done else ease((upto - at + 0.08) * 10)
            if f > 0: M.pill(cr, lab, lx, ly, 34, a=f)

def timer_wave(cr, a):
    M.timer(cr, W / 2, 245, 165, a.p)
    amp = 1 - 0.82 * a.ep(0.08, 0.95)
    cr.rectangle(-30, 716, W + 60, 600); M.fill(cr, '#44668C')
    M.wave_curve(cr, 10, 480, 640, 240, amp=amp, colour=M.CREAM, fillc='#4F7299')
    M._swell(cr, -30, 770, W + 60, 1300, 12, 140, a.t * 14); M.fill(cr, '#35557C')

def fight(cr, a):
    sea_full(cr, waves=1.6, t=a.t, horizon=0.3, warm=False, sun=False, water='#4B7590')
    wx = lerp(760, -330, a.ep(0.12, 0.8))
    hit = a.ep(0.38, 0.5); up = a.ep(0.72, 0.9)
    rot = -1.25 * hit * (1 - up) - 0.12 * up
    y = 690 + 40 * hit * (1 - up) + math.sin(a.t * 3) * 4
    face = 'unsure' if hit < 0.5 else ('cough' if up < 0.5 else 'down')
    arms = 'fwd' if hit < 0.5 else 'down'
    M.wave_path(cr, wx - 120, 330, 600, 300); cr.line_to(wx + 480, 900); cr.line_to(wx - 120, 900); cr.close_path(); M.fill(cr, '#5E86A6')
    M.wave_curve(cr, wx - 120, 330, 600, 300, colour=M.CREAM, width=12)
    P(cr, 300 - 50 * hit, y, 1.3, who=a.lead, face=face, l='down' if hit < 0.5 else 'out', r=arms, rot=rot, t=a.t)
    for k in range(3): M._swell(cr, -30, 622 + k * 58, W + 60, 1300, 20, 150 + 30 * k, (1 if k % 2 else -1) * a.t * 40 + k * 50); M.fill(cr, ('#5C8AA3', '#44708D', '#325877')[k])

def surf(cr, a):
    sea_full(cr, waves=0.8, t=a.t, horizon=0.26, sun_rise=0.5)
    f = a.ep(0.0, 1.0)
    wx = lerp(-190, 20, f)
    M.wave_path(cr, wx - 300, 330, 1300, 300, peak=0.5); cr.line_to(wx + 1000, 1300); cr.line_to(wx - 300, 1300); cr.close_path(); M.fill(cr, '#4F7F9C')
    M.wave_curve(cr, wx - 300, 330, 1300, 300, peak=0.5, colour=M.CREAM, width=12)
    for k in range(2): M._swell(cr, -30, 600 + k * 90, W + 60, 1300, 16, 170 + 40 * k, (1 - 2 * k) * a.t * 26); M.fill(cr, ('#3F6788', '#30507A')[k])
    sx = wx + 430; sy = 372 + math.sin(a.t * 1.7) * 7
    cr.save(); cr.translate(sx, sy); cr.rotate(0.12)
    M.ellipse(cr, 0, 0, 150, 20); M.fill(cr, '#F2B134')
    P(cr, 0, -8, 1.02, who=a.lead, face='smile', l='out', r='out', t=a.t)
    cr.restore()

def breathe_close(cr, a):
    fr, lab = breath(a)
    M.breathing_circle(cr, W / 2, 285, 225, fr, lab)
    P(cr, W / 2, 1020, 1.5, who=a.lead, sit=True, face='closed', l='lap', r='lap')

def move(cr, a):
    def water(c, w, h): P(c, w * 0.45, h + 150, 1.25, who=a.lead, face='calm', r='hold', hold='glass', t=a.t)
    def walk(c, w, h):
        c.rectangle(0, h * 0.8, w, h * 0.2); M.fill(c, '#7F9158')
        for k in range(3): M.rrect(c, ((k * 140 - a.t * 40) % 420) - 80, 90 + (k % 2) * 40, 80, h * 0.8 - 90 - (k % 2) * 40, 8); M.fill(c, '#B07A55')
        P(c, w / 2, h * 0.92 - abs(math.sin(a.t * 5)) * 7, 0.88, who=a.lead, face='calm', l='fwd' if math.sin(a.t * 5) > 0 else 'down', r='down' if math.sin(a.t * 5) > 0 else 'fwd', t=a.t)
    def chat(c, w, h): M.phone(c, w / 2, h / 2, 0.98, sos=False, chat=True, t=a.t)
    def sos(c, w, h): M.phone(c, w / 2, h / 2, 0.98, sos=True, t=a.t)
    def phone(c, w, h): M.phone(c, w / 2, h / 2, 0.98, sos=a.p > 0.8, chat=True, t=a.t)
    def gum(c, w, h):   # nicotine gum: medicine is help
        M.rrect(c, 50, 90, 200, 150, 16); M.fill(c, '#35557C')
        for k in range(8):
            M.rrect(c, 70 + (k % 4) * 44, 110 + (k // 4) * 60, 32, 44, 10); M.fill(c, M.CREAM if k != 5 else '#AEB9C6')
        M.rrect(c, 128, 270 + math.sin(a.t * 1.5) * 5, 44, 58, 12); M.fill(c, M.CREAM); M.rrect(c, 128, 270 + math.sin(a.t * 1.5) * 5, 44, 58, 12); M.stroke(c, M.PALE, 3)
    shots = (gum, water, walk, phone) if 'gum' in a.row['Visual direction'].lower() else (water, walk, chat, sos)
    for i, fn in enumerate(shots): tile(cr, i, a.seq(i, 4, 0.6), fn)

def words(cr, a):
    sea_full(cr, waves=0.7, t=a.t, horizon=0.56, sun_rise=0.6)
    ws = re.findall(r'["“]([^"”]+)["”]', a.row['Visual direction'])[:4]
    for k, wd in enumerate(ws):
        f = a.seq(k, len(ws), 0.5, 0.8)
        if f > 0: M.pill(cr, wd.strip('.'), W * (0.24 + 0.26 * k) if len(ws) <= 3 else W * (0.16 + 0.22 * k), 150 + (k % 2) * 120 + math.sin(a.t * 1.1 + k * 2) * 10 + (1 - f) * 30, 40, a=f)

def weeks(cr, a):
    wall(cr, M.WARM_SKY, 0.45)
    M.circle(cr, 470, 340, 80); M.fill(cr, M.APRICOT)
    cr.rectangle(-30, 350, W + 60, 1000); M.fill(cr, M.SLATE); cr.rectangle(-30, 600, W + 60, 900); M.fill(cr, '#B98B5E')
    upto = a.ep(0.05, 0.85)
    for row in range(2):
        cr.new_path(); n = int(160 * upto)
        for i in range(n + 1):
            f = i / 160
            yy = 400 + row * 80 - math.sin(f * 2 * math.pi * 5 + a.t * 1.5 + row) * (46 - row * 10) * math.exp(-f * 3.2)
            (cr.move_to if i == 0 else cr.line_to)(f * W, yy)
        M.stroke(cr, M.CREAM, 8)
    for k in range(4):
        x = 24 + k * 156
        lit = upto * 4 > k + 0.3
        M.rrect(cr, x, 620, 144, 140, 16); M.fill(cr, M.CREAM)
        M.rrect(cr, x, 620, 144, 30, 14); M.fill(cr, M.SLATE if lit else M.PALE)
        for d in range(7): M.rrect(cr, x + 10 + (d % 4) * 33, 664 + (d // 4) * 44, 25, 34, 6); M.fill(cr, M.APRICOT if lit else M.MIST)

def prepare_wave(rows, variant):
    out = []
    for row in rows:
        st = {}
        vis = row['Visual direction']
        if re.search(r'emergency|signs|short list', (vis + row['On-screen text']).lower()):
            listed = [q for q in re.findall(r'["“]([^"”]+)["”]', vis) if q.lower() != 'emergency']
            st['signs'] = listed[:5] if len(listed) >= 2 else find_signs(row['Voice-over'])
            st['static'] = len(listed) >= 2
            st['word'] = 'emergency' in vis.lower()
        out.append(st)
    return out

def find_signs(vo):
    """The danger signs, as the script words them, for the on-screen list."""
    vo = re.sub(r'\s*\[[^\]]*\]', '', vo)
    sents = [s.strip() for s in re.findall(r'[^.!?]+[.!?]+', vo)]
    start = next((i for i, s in enumerate(sents) if re.search(r'help fast|these signs|some signs', s, re.I)), None)
    signs = []
    if start is not None:
        for s in sents[start + 1:]:
            if re.match(r'(these|those|call|tap|they)\b', s, re.I): break
            signs.append(s.rstrip('.'))
    if len(signs) < 2:
        m = next((s for s in sents if re.search(r'chest pain', s, re.I)), None)
        if m:
            m = re.split(r'\b(?:are|is|always|never)\b', m)[0]
            signs = [p.strip().capitalize() for p in re.split(r',| or | and ', m) if len(p.strip()) > 2]
    return signs[:5]

def emergency(cr, a):
    """Calm card: the word, a warning triangle (no red cross: protected emblem) and the signs as a list which stays."""
    M.rrect(cr, 30, 30, 600, 720, 26); M.fill(cr, M.CREAM)
    M.warning_triangle(cr, 110 if a.state.get('word', True) else W / 2, 118, 0.85)
    if a.state.get('word', True): M.text(cr, 'Emergency', 180, 138, 54, M.DEEP, font=M.TITLE)
    cr.new_path(); cr.move_to(60, 196); cr.line_to(600, 196); M.stroke(cr, M.MIST, 4)
    signs = a.state.get('signs') or []
    y = 250
    for k, s in enumerate(signs):
        key = re.escape(s.split(',')[0][:14])
        on = a.said(key)
        f = ease((a.t - on) / 0.5) if on is not None else a.seq(k, len(signs), 0.6)
        if a.state.get('static'): f = ease(a.t / 0.5 - k * 0.5)
        head, _, tail = s.partition(',')
        lines = [head.strip() + (',' if tail else '')]
        if tail:
            words_, cur = tail.strip().split(), ''
            for w_ in words_:
                if M.text_width(cr, (cur + ' ' + w_).strip(), 27) > 480: lines.append(cur); cur = w_
                else: cur = (cur + ' ' + w_).strip()
            if cur: lines.append(cur)
        if f > 0:
            M.circle(cr, 78, y - 11, 9); M.fill(cr, M.RED, f)
            big = 44 if a.state.get('static') else 36
            for j, ln in enumerate(lines):
                M.text(cr, ln, 104, y + j * 36 + (big - 36) * 0.3, big if j == 0 else 27, M.INK if j == 0 else '#4A5568', a=f)
        y += (86 if a.state.get('static') else 62) + (len(lines) - 1) * 36
    # phone: call for help
    py = 668; pulse = (math.sin(a.t * 2) + 1) / 2
    M.rrect(cr, 60, py - 44, 540, 96, 48); M.fill(cr, M.MIST)
    M.circle(cr, 112, py + 4, 34 + 4 * pulse); M.fill(cr, M.RED, 0.2); M.circle(cr, 112, py + 4, 30); M.fill(cr, M.RED)
    cr.new_path(); cr.arc(112, py + 14, 16, 1.15 * math.pi, 1.85 * math.pi); M.stroke(cr, M.CREAM, 7)
    M.text(cr, 'SOS', 170, py + 18, 40, M.DEEP)

# ---------------------------------------------------------------- Day 7: the last puff
def balcony(cr, a, warm=0.0):
    """warm 0: cool grey-blue morning, no sun (every scene before the smoke-free end). warm 1: sunrise."""
    sky = M.mix(M.COOL_SKY, M.WARM_SKY, warm)
    wall(cr, sky, 0.72)
    if warm > 0:
        M.circle(cr, 500, 430 - 250 * warm, 250); M.fill(cr, '#FBE6D2', 0.6 * warm)
        M.sun(cr, 500, 430 - 250 * warm, 62, a.t)
    for k, (bx, bw, bh) in enumerate(((20, 110, 190), (150, 80, 260), (250, 130, 150), (420, 90, 230), (530, 120, 170))):
        M.rrect(cr, bx, 548 - bh, bw, bh + 10, 6); M.fill(cr, M.mix('#8298A8', '#D98F62', warm))
        for q in range(int(bh // 46)):
            for c_ in range(int(bw // 34)):
                if (q * 5 + c_ * 3 + k) % 4: M.rrect(cr, bx + 10 + c_ * 33, 566 - bh + q * 44, 15, 22, 2); M.fill(cr, M.mix('#A9BAC4', '#F6D08A', warm), lift=0)
    floor(cr, 0.72, M.mix(M.COOL_FLOOR, '#B9794E', warm))
    for k in range(9): cr.rectangle(k * W / 8.2 + 8, 450, 9, H * 0.72 - 450); M.fill(cr, M.CREAM)
    cr.rectangle(-30, 438, W + 60, 17); M.fill(cr, M.CREAM)
    M.plant(cr, 54, 606, 0.9, a.t)

def side_table(cr, a, x=520, with_product=True):
    M.rrect(cr, x - 70, 610, 140, 16, 8); M.fill(cr, M.WOOD_DARK); cr.rectangle(x - 8, 624, 16, 130); M.fill(cr, M.WOOD_DARK)
    if with_product:
        if a.vape: product(cr, a, x, 598, 0.42, on=False)
        else: M.cigarette(cr, x - 46, 603, 92, wisp=False, lit=False)

def lp_sit(cr, a):
    balcony(cr, a); side_table(cr, a)
    drop = (1 - a.ep(0.0, 0.2)) * 20
    P(cr, 260, 752 - drop, 1.6, who=a.lead, sit=True, chair=True, face='calm', l='lap', r='lap', t=a.t)

def palm(cr, a, cx, cy, s=1.0):
    """An open hand, cut from one sheet."""
    c = M.CAST[a.lead]; skin = M.SKIN[c['skin']]; shade = M.mix(skin, M.INK, 0.2)
    cr.save(); cr.translate(cx, cy); cr.scale(s, s)
    M.poly(cr, [(-104, 250), (104, 250), (126, 900), (-126, 900)]); M.fill(cr, c['top'])
    cr.new_path(); cr.move_to(-66, 262); cr.curve_to(-60, 190, -120, 130, -124, 20); cr.curve_to(-128, -30, -128, -70, -126, -130)
    for x0, top_, w in ((-126, -196, 54), (-66, -240, 58), (-2, -232, 58), (62, -186, 52)):   # little finger to first finger
        cr.line_to(x0, -90); cr.line_to(x0, top_ + 26); cr.curve_to(x0, top_ - 8, x0 + w, top_ - 8, x0 + w, top_ + 26); cr.line_to(x0 + w, -92)
    cr.curve_to(118, -40, 120, -20, 122, 4)
    cr.curve_to(150, -30, 168, -80, 186, -96); cr.curve_to(212, -112, 232, -88, 220, -62); cr.curve_to(200, 0, 160, 90, 112, 140); cr.curve_to(76, 190, 66, 230, 66, 262); cr.close_path(); M.fill(cr, skin)
    for x0, y0 in ((-99, -96), (-37, -104), (27, -102), (88, -94)): cr.new_path(); cr.move_to(x0 - 17, y0); cr.curve_to(x0 - 6, y0 + 6, x0 + 6, y0 + 6, x0 + 17, y0); M.stroke(cr, shade, 3.4)
    for p in (((-100, -20), (-50, -50, 20, -46, 76, -66)), ((-104, 30), (-50, 4, 20, 14, 92, -18)), ((96, 0), (30, 40, 10, 110, 4, 190))): cr.new_path(); cr.move_to(*p[0]); cr.curve_to(*p[1]); M.stroke(cr, shade, 4)
    M.rrect(cr, -112, 236, 224, 44, 8); M.fill(cr, M.mix(c['top'], M.CREAM, 0.22)); cr.restore()

def lp_palm(cr, a):
    bob = math.sin(a.t * 0.9) * 5
    palm(cr, a, W / 2, 400 + bob, 1.15)
    if a.vape: product(cr, a, W / 2, 380 + bob, 1.05, on=False)
    else: M.cigarette(cr, W / 2 - 170, 388 + bob, 330, wisp=False, lit=False, angle=-0.05)

def lp_smell(cr, a):
    balcony(cr, a)
    P(cr, W / 2, 1090 + math.sin(a.t * 0.8) * 4, 2.7, who=a.lead, face='down', r='chest', hold='vape_off' if a.vape else 'cig_unlit', t=a.t)

def lp_float(cr, a):
    """Small pictures from Day 2 drift past, hung on threads."""
    for k in range(4): M.cloud(cr, ((a.t * (6 + k * 3) + k * 210) % (W + 260)) - 130, (-60, 300, 560, 830)[k], (1.5, 1.1, 1.7, 1.3)[k], colour='#B7C6CF')
    def hang(k, x0, y0, L):
        sw = math.sin(a.t * 0.9 + k * 2.1) * 0.07; x = x0 + math.sin(a.t * 0.35 + k) * 26
        cr.save(); cr.translate(x, -320); cr.rotate(sw); cr.new_path(); cr.move_to(0, 0); cr.line_to(0, y0 + 320 - L); M.stroke(cr, M.CREAM, 3, 0.9); cr.translate(0, y0 + 320)
    hang(0, 170, 190, 70); M.item(cr, 'feather', 0, 0, 3.4); cr.restore()
    hang(1, 440, 330, 10); M.scale(cr, 0, 0, 0.78, tilt=1.2, left=['feather'], right=['coin', 'heart', 'clock'], left_label=None, right_label=None); cr.restore()
    hang(2, 180, 600, 92); M.clock(cr, 0, 0, 96, hour=4, minute=(a.t * 4) % 60); cr.restore()

def lp_seat(cr, a, face, r, hold):
    balcony(cr, a); side_table(cr, a, with_product=False)
    P(cr, 270, 752, 1.6, who=a.lead, sit=True, chair=True, face=face, l='lap', r=r, hold=hold, t=a.t)

def lp_puff(cr, a):
    """One slow puff: open eyes, neutral face, cool light. Never a pleasure picture."""
    lp_seat(cr, a, 'neutral', 'hold', thing(a))

def lp_exhale(cr, a):
    lp_seat(cr, a, 'neutral', 'lap', 'vape_off' if a.vape else 'cig_unlit')
    f = clamp(a.t / min(a.T, 12.0))
    puff_cloud(cr, a, 330 + f * 260, 330 - f * 150, 50 + f * 50, (1 - f) * 0.9, a.t)

def question_marks(cr, a, pts):
    keys = [r'given', r'taken', r'worth']
    for k, (x, y) in enumerate(pts):
        on = a.said(keys[k])
        f = ease((a.t - on) / 0.6) if on is not None else a.seq(k, 3, 0.6)
        if f > 0:
            M.circle(cr, x, y + (1 - f) * 20 + math.sin(a.t * 1.2 + k) * 5, 58); M.fill(cr, M.CREAM, f)
            M.text(cr, '?', x, y + 26 + (1 - f) * 20 + math.sin(a.t * 1.2 + k) * 5, 76, M.SLATE, center=True, a=f)

def lp_questions(cr, a):
    lp_seat(cr, a, 'neutral', 'lap', 'vape_off' if a.vape else 'cig_unlit')
    question_marks(cr, a, [(440, 130), (560, 250), (480, 380)])

def lp_out(cr, a):
    """The cigarette pressed out (the smoke stops), or the vape switched off and put down."""
    cr.rectangle(-30, 440, W + 60, 900); M.fill(cr, M.WOOD_DARK); cr.rectangle(-30, 440, W + 60, 26); M.fill(cr, M.WOOD)
    c = M.CAST[a.lead]; skin = M.SKIN[c['skin']]
    away = a.ep(0.45, 0.8)
    hx, hy = 452 + away * 330, 452 - away * 190
    if a.vape:
        on = a.p < 0.35
        product(cr, a, W / 2 - 20, 540, 1.1, on=on)
        if on: M.circle(cr, W / 2 - 20 - 96, 540 + 12, 22 + 4 * math.sin(a.t * 4)); M.fill(cr, '#8FD3C8', 0.25)
    else:
        M.ashtray(cr, W / 2, 560, 1.5)
        M.stub(cr, W / 2 - 40, 540, 250)
        fade = 1 - a.ep(0.1, 0.5)
        if fade > 0: M.smoke(cr, W / 2 + 62, 512, 240 * (0.4 + 0.6 * fade), w=12, a=0.6 * fade, t=a.t)
    top = c['top']
    M._limb(cr, hx + 330, hy - 250, 74, hx + 74, hy - 52, 52); M.fill(cr, top)
    M._limb(cr, hx + 96, hy - 70, 56, hx + 78, hy - 56, 56); M.fill(cr, M.mix(top, M.CREAM, 0.22))
    cr.save(); cr.translate(hx, hy); cr.rotate(0.66)     # the hand, seen from the side: fingers pinch, thumb below
    M._limb(cr, 44, -8, 48, -34, 6, 40); M.fill(cr, skin)
    for k in range(3): M._limb(cr, -30, -18 + k * 24, 17, -92 + k * 8, 24 + k * 16, 14); M.fill(cr, M.mix(skin, M.INK, 0.03 * k), lift=0.6)
    M._limb(cr, 18, 34, 18, -48, 62, 15); M.fill(cr, M.mix(skin, M.INK, 0.08), lift=0.7)
    cr.restore()

def bags(cr, a):
    """Packs, lighters and pipes go in one bag. The vape, pods and charger go in a second, smaller bag with a
    battery mark, or into a battery / e-waste bin. No vape or battery is ever shown going into the house rubbish."""
    vis = a.row['Visual direction'].lower()
    two = bool(re.search(r'second|two tied bags|battery mark|both bags', vis))
    ebin = not two or bool(re.search(r'e-waste|battery box|battery bin', vis))
    floor(cr, 0.82, '#6E8288')
    if 'door' in vis:
        M.rrect(cr, 478, 72, 230, 580, 4); M.fill(cr, M.CREAM); M.rrect(cr, 496, 90, 212, 562, 3); M.fill(cr, '#2C6E69')
        for q in range(2): M.rrect(cr, 534, 130 + q * 250, 150, 200, 4); M.fill(cr, '#235A56')
        M.circle(cr, 516, 390, 11); M.fill(cr, M.APRICOT)
    base = 690
    bx = 170
    sx_, ex = (360, 545) if (two and ebin) else (455, 480)
    tied = a.ep(0.72, 0.9)
    to_bag, to_bin = ['pack', 'lighter', 'pipe'], ['vape', 'pod', 'charger']
    order = [(k, 0) for k in to_bag] + [(k, 1) for k in to_bin]
    if a.vape: order = [(k, 1) for k in to_bin] + [(k, 0) for k in to_bag]
    n = len(order)
    t2 = a.said(r'\b(vapes?|pods?)\b')
    if t2 and (t2 < 2.5 or t2 > a.T * 0.6): t2 = None
    tx = sx_ if two else ex
    ttop = base - (200 * 0.95 if two else 206 * 1.5)
    for i, (kind, where) in enumerate(order):
        if t2 and not a.vape:      # each thing falls while the narrator talks about it
            k, m = (i, len(to_bag)) if where == 0 else (i - len(to_bag), len(to_bin))
            t0, t1 = (0.6, t2 - 0.3) if where == 0 else (t2 + 0.3, min(a.T * 0.72, t2 + 9))
            f = clamp((a.t - t0 - (t1 - t0) * k / m) / min(2.6, (t1 - t0) / m * 0.95))
        else: f = clamp((a.p - 0.05 - i * 0.62 / n) / (0.62 / n * 0.95))
        if 0 < f < 1:
            x = bx if where == 0 else tx
            top = base - 200 * 1.4 if where == 0 else ttop
            cr.save(); cr.rectangle(0, 0, W, top + 6); cr.clip(); cr.new_path()
            M.small_thing(cr, kind, x + math.sin(f * 5 + i) * 14, lerp(40, top + 50, f * f), 1.7)
            cr.restore()
    M.bag(cr, bx, base, 1.4, tied=tied)
    if two: M.bag(cr, sx_, base, 0.95, tied=tied, colour='#7F93AB', battery=True)
    if ebin: M.battery_bin(cr, ex, base, 1.5 if not two else 1.0)

def lp_breathe(cr, a):
    balcony(cr, a)
    fr, lab = breath(a)
    M.breathing_circle(cr, W / 2, 250, 215, fr, lab)
    P(cr, W / 2, 1020, 1.5, who=a.lead, sit=True, face='closed', l='lap', r='lap')

def lp_final(cr, a):
    """The only warm scene: sunrise, standing, arms open, nothing in the hands."""
    warm = 0.55 + 0.45 * a.ep(0.0, 0.5)
    balcony(cr, a, warm)
    M.bag(cr, 560, 752, 0.5, tied=1.0); M.bag(cr, 618, 752, 0.36, tied=1.0, colour='#7F93AB', battery=True)
    P(cr, 280, 752, 1.65, who=a.lead, face='smile', l='open', r='open', t=a.t)

# ---------------------------------------------------------------- Day 7: no-smoke version
def room(cr, a, warm=0.0, open_=False, pictures=True):
    wall(cr, M.mix('#A3B2B8', '#E9BE8A', warm), 0.8); floor(cr, 0.8, M.mix(M.COOL_FLOOR, '#B9794E', warm))
    if warm > 0.5: M.window_scene(cr, 330, 70, 280, 380, warm=True, sun=0.75 - 0.25 * warm, open_=open_)
    else: M.window_scene(cr, 330, 70, 280, 380, warm=False)
    if pictures: M.frame(cr, 60, 40, 130, 150, 0); M.frame(cr, 210, 90, 90, 80, 1)
    M.plant(cr, 590, 690, 1.25, a.t)

def ns_sit(cr, a):
    room(cr, a)
    P(cr, 200, 752, 1.55, who=a.lead, sit=True, chair=True, face='calm', l='lap', r='lap', t=a.t)

def prepare_nosmoke(rows, variant):
    out, alpha = [], 1.0
    for row in rows:
        vis = row['Visual direction'].lower()
        st = dict(a0=alpha)
        if 'fades a little' in vis: alpha = 0.55
        elif re.search(r'fades away|to nothing', vis): alpha = 0.0
        st['a1'] = alpha; out.append(st)
    return out

def outline(cr, a, cx=W / 2, alpha=1.0, y=560):
    if alpha <= 0.01: return
    if a.vape: product(cr, a, cx, y - 40, 1.0, dashed=True, alpha=alpha)
    else: M.cigarette(cr, cx - 150, y - 6, 300, dashed=True, alpha=alpha)

def ns_table(cr, a, warm=0.0):
    room(cr, a, warm)
    f_ = 'closed' if re.search(r'smell|picture', a.row['On-screen text'].lower()) else ('smile' if warm > 0.6 else 'neutral')
    P(cr, 250, 742, 1.5, who=a.lead, sit=True, chair=True, face=f_, l='table', r='table', t=a.t)
    M.tablecloth(cr, 6, 610, 648, 96, 800, check='#3E6B73')

def ns_outline(cr, a):
    st = a.state; a0, a1 = st.get('a0', 1.0), st.get('a1', 1.0)
    al = lerp(a0, a1, a.ep(0.15, 0.8)) * (a.ep(0.0, 0.12) if a0 == 1.0 and a1 == 1.0 and int(a.row['Scene']) <= 2 else 1.0)
    ns_table(cr, a)
    outline(cr, a, 250, al * (0.85 + 0.15 * math.sin(a.t * 1.4)))

def ns_fade(cr, a):
    """The outline fades to nothing while warm light comes into the room: never an empty panel."""
    st = a.state; f = a.ep(0.1, 0.75)
    ns_table(cr, a, warm=f * 0.9)
    outline(cr, a, 250, lerp(st.get('a0', 0.55), 0.0, f))

def ns_wave(cr, a):
    ns_table(cr, a)
    outline(cr, a, 250, a.state.get('a1', 0.55))
    dip_chart(cr, a, 30, 20, 290, 240, clamp(a.t / max(4.0, a.T - 2)))

def ns_questions(cr, a):
    room(cr, a, pictures=False)
    P(cr, 190, 752, 1.5, who=a.lead, sit=True, chair=True, face='neutral', l='lap', r='lap', t=a.t)
    question_marks(cr, a, [(84, 130), (222, 106), (150, 232)])

def ns_breathe(cr, a):
    wall(cr, '#93B0B4')
    fr, lab = breath(a)
    M.breathing_circle(cr, W / 2, 285, 225, fr, lab)
    P(cr, W / 2, 1020, 1.5, who=a.lead, sit=True, face='closed', l='lap', r='lap')

def ns_final(cr, a):
    warm = 0.6 + 0.4 * a.ep(0.0, 0.5)
    room(cr, a, warm, open_=True)
    M.poly(cr, [(330, 450), (610, 450), (520, 1200), (-40, 1200)]); M.fill(cr, '#F9DFA8', 0.34 * warm, lift=0)
    P(cr, 230, 752, 1.6, who=a.lead, face='smile', l='open', r='open', t=a.t)

# ---------------------------------------------------------------- Day 7.5: your script
def scale_tipped(cr, a):
    left, right, tilt, _, _ = scale_state(a)
    scale_room(cr, 640)
    M.scale(cr, W / 2, 250, 1.15, tilt=tilt, left=left, right=right)

def tools(cr, a):
    def water(c, w, h): M.glass(c, w / 2, h / 2 + 10, 1.9)
    def walk(c, w, h):
        c.rectangle(0, h * 0.8, w, h * 0.2); M.fill(c, '#7F9158')
        s = math.sin(a.t * 5)
        P(c, w / 2, h * 0.92 - abs(s) * 7, 0.88, who=a.lead, face='calm', l='fwd' if s > 0 else 'down', r='down' if s > 0 else 'fwd', t=a.t)
    def circle_(c, w, h):
        fr, _ = 0.5 - 0.45 * math.cos(2 * math.pi * a.t / 8.0), None
        M.breathing_circle(c, w / 2, h / 2, 120, fr)
    def no(c, w, h):
        P(c, w * 0.36, h + 120, 1.25, who=a.lead, face='smile', r='fwd', t=a.t)
        c.new_path(); c.move_to(w + 30, h * 0.42); c.line_to(w - 34, h * 0.42); M.stroke(c, '#6A7F5E', 40)
        M.circle(c, w - 40, h * 0.42, 22); M.fill(c, M.SKIN[3])
        if a.vape: M.vape(c, w - 62, h * 0.42 - 70, 0.55, wisp=False, on=False)
        else: M.cigarette(c, w - 96, h * 0.42 - 10, 56, wisp=False, lit=False)
    for i, fn in enumerate((water, walk, circle_, no)): tile(cr, i, a.seq(i, 4, 0.6), fn)

def sos(cr, a):
    M.phone(cr, W / 2, H / 2, 2.1, sos=True, t=a.t)

# ---------------------------------------------------------------- registry
DRAW = {
    'mouse_walk': S(mouse_walk, bg='#7D9CA3'), 'mouse_story': S(mouse_story, bg='#7D9CA3'), 'title': S(title_card, bg=M.SLATE, cam='none'), 'school': S(school),
    'routine': S(routine, bg='#B98B5E', cam='none'), 'seesaw': S(seesaw, bg='#E5CFA0', cam='none'), 'desk': S(desk, cam='none'), 'crowd': S(crowd, bg='#86A9AE'),
    'door': S(door, bg='#2B3A4F'), 'door_open': S(door_open, bg='#2B3A4F'),
    'scale': S(scale_scene, bg='#2F4B66', cam='none'), 'scale_person': S(scale_person, bg='#2F4B66'), 'scale_tipped': S(scale_tipped, bg='#2F4B66'),
    'body_turn': S(body_turn, bg='#35506A'), 'body_glow': S(body_glow, bg='#2F4B66'), 'smoke_in': S(smoke_in, bg='#35506A'), 'lungs_grey': S(lungs_grey, bg='#A9B2AE'), 'lungs_heal': S(lungs_heal, bg='#EBD3A6'),
    'heart_co': S(heart_co, bg='#A9B2AE'), 'heart_heal': S(heart_heal, bg='#EBD3A6'), 'spots': S(spots, bg='#35506A'), 'spots_graph': S(spots_graph, bg='#35506A', cam='none'), 'graph': S(graph, bg='#C9D3C8', cam='none'), 'senses': S(senses),
    'vapes': S(vapes, bg='#A9BBAF'), 'shisha': S(shisha, bg='#8FA88F'), 'globe': S(globe), 'body_breathe': S(body_breathe, bg='#93B0B4', cam='none'),
    'heal_timeline': S(heal_timeline, bg='#EBD3A6', cam='none'), 'stand_glow': S(stand_glow, bg='#22364F'),
    'dinner_leave': S(dinner_leave), 'dinner_stay': S(dinner_stay), 'outside': S(outside), 'foggy': S(foggy, bg='#6F8796', cam='none'),
    'clocks_stack': S(clocks_stack, bg='#6F8796', cam='none'), 'clocks_colour': S(clocks_colour, bg='#6F8796', cam='none'), 'cheer': S(cheer), 'window_calm': S(window_calm),
    'sea': S(sea_calm), 'beach': S(beach), 'wave_one': S(wave_one, bg='#D8DDC9', cam='none'), 'timer': S(timer_wave, bg='#D8DDC9', cam='none'),
    'fight': S(fight), 'surf': S(surf), 'breathe': S(breathe_close, bg='#93B0B4', cam='none'), 'move': S(move, bg='#5E8089', cam='none'), 'words': S(words),
    'weeks': S(weeks, cam='none'), 'emergency': S(emergency, bg='#86A0AE', cam='none'),
    'lp_sit': S(lp_sit, bg=M.COOL_SKY), 'lp_palm': S(lp_palm, bg='#9FB3C0'), 'lp_smell': S(lp_smell, bg=M.COOL_SKY, cam='none'), 'lp_float': S(lp_float, bg='#9FB3C0', cam='none'),
    'lp_puff': S(lp_puff, bg=M.COOL_SKY, cam=(1.03, 1.3, 330, 600)), 'lp_exhale': S(lp_exhale, bg=M.COOL_SKY, cam=(1.12, 1.62, 330, 560)), 'lp_questions': S(lp_questions, bg=M.COOL_SKY, cam='none'),
    'soft': S(soft_bg, bg='#C99A66', cam='none'), 'lp_out': S(lp_out, bg='#9FB3C0'), 'bags': S(bags, bg='#A9B8B4', cam='none'),
    'lp_breathe': S(lp_breathe, bg=M.COOL_SKY, cam='none'), 'lp_final': S(lp_final, bg=M.WARM_SKY),
    'ns_sit': S(ns_sit), 'ns_outline': S(ns_outline, cam='none'), 'ns_fade': S(ns_fade, cam='none'), 'ns_wave': S(ns_wave, cam='none'),
    'ns_questions': S(ns_questions, cam='none'), 'ns_breathe': S(ns_breathe, cam='none'), 'ns_final': S(ns_final),
    'tools': S(tools, bg='#5E8089', cam='none'), 'sos': S(sos, bg='#93B0B4', cam='none'),
}

VIDEOS = {
    'trap': dict(section='Day 1 > 1.1 Video: The trap', day='Day 1', default='title',
        rules=[(r'speech bubble|looks unsure|you love this', 'mouse_story'), (r'mouse|cheese', 'mouse_walk'), (r'title card', 'title'),
               (r'school|teenager|first puff', 'school'), (r'coffee|calendar|months', 'routine'), (r'see-saw|seesaw|brain', 'seesaw'),
               (r'desk|thought bubble|flat line', 'desk'), (r'crowd|nurse|builder', 'crowd'), (r'stays open', 'door_open'), (r'door.*open|light pours', 'door'), (r'\bdoor\b', 'door_open')],
        scenes={1: 'mouse_walk', 2: 'title', 3: 'school', 4: 'routine', 5: 'seesaw', 6: 'desk', 7: 'mouse_story', 8: 'crowd', 9: 'door', 10: 'door_open'}),
    'gives': dict(section='Day 2 > 2.2 Video: What nicotine gives you', day='Day 2', default='scale', prepare=prepare_gives,
        rules=[(r'stands? beside the scale|nod and step back', 'scale_person'), (r'scale|\bpan\b|feather|"takes"|"gives"', 'scale')], scenes={}),
    'body': dict(section='Day 3 > 3.1 Video: Inside your body', day='Day 3', default='body_glow', prepare=prepare_body,
        rules=[(r'stands up|tall and calm', 'stand_glow'), (r'timeline|fills with warm', 'heal_timeline'), (r'circle grows|breathing slowly|soft circle', 'body_breathe'),
               (r'globe', 'globe'), (r'shisha|midwakh', 'shisha'), (r'\bvape|heated tobacco', 'vapes'), (r'tongue|a nose and|taste, smell', 'senses'),
               (r'spots.*graph|graph.*spots', 'spots_graph'), (r'graph|line rises|bends down', 'graph'), (r'spots|amber|cancer', 'spots'), (r'tags drop|bubbles return|heart heals|steady', 'heart_heal'),
               (r'heart', 'heart_co'), (r'lungs glow|airways open|stairs|lungs heal', 'lungs_heal'), (r'smoke goes into|every organ|rivers', 'smoke_in'),
               (r'lungs|airways', 'lungs_grey'), (r'outline of a human body|body outline', 'body_turn')], scenes={}),
    'minutes': dict(section='Day 4 > 4.3 Video: The lost minutes', day='Day 4', default='clocks_colour',
        rules=[(r'foggy|football goal|goal while|alone at the goal', 'foggy'), (r'stays at the (dinner )?table|laughing, passing|passes a dish', 'dinner_stay'),
               (r'dinner|at the table', 'dinner_leave'), (r'office|in the heat|in the rain', 'outside'), (r'turns? to colour|one by one', 'clocks_colour'),
               (r'clock', 'clocks_stack'), (r'cheers|park|child\'s game|touchline', 'cheer'), (r'window|circle pulses', 'window_calm')], scenes={}),
    'wave': dict(section='Day 6 > 6.1 Video: Ride the wave', day='Day 6', default='sea', prepare=prepare_wave,
        rules=[(r'emergency|red cross|short list|phone icon', 'emergency'), (r'calendar|each week', 'weeks'), (r'words float', 'words'),
               (r'glass of cold water|texts a friend|sos button', 'move'), (r'eyes closed|circle grows|counter', 'breathe'), (r'surfboard|rides the wave', 'surf'),
               (r'pushes against|knocks', 'fight'), (r'timer', 'timer'), (r'curved line|rises, peaks', 'wave_one'), (r'beach|watches', 'beach'),
               (r'calm (ocean|sea)|sunrise', 'sea')], scenes={}),
    'lastPuff': dict(section='Day 7 > 7.3 Video: The last puff', day='Day 7', default='lp_sit',
        rules=[(r'light fills|warm light|fresh air', 'lp_final'), (r'circle grows|counter', 'lp_breathe'), (r'\bbags?\b|\bbin\b', 'bags'),
               (r'ashtray|presses the|switches the vape off|puts? (it|the vape) down', 'lp_out'), (r'reasons appear', 'soft'), (r'questions', 'lp_questions'),
               (r'breathes out|drifts away', 'lp_exhale'), (r'lights the|slow puff', 'lp_puff'), (r'feather|float past', 'lp_float'),
               (r'close to the face|smell', 'lp_smell'), (r'open hand|close-up of one', 'lp_palm'), (r'balcony|sits down', 'lp_sit')], scenes={}),
    'lastPuffNoSmoke': dict(section='Day 7 > 7.3 Video: The last puff > 7.3 No-smoke version', day='Day 7', default='ns_sit', prepare=prepare_nosmoke,
        lead=dict(smoke='sara', vape='lina'),
        rules=[(r'light fills|open window', 'ns_final'), (r'circle grows|counter', 'ns_breathe'), (r'\bbags?\b|\bbin\b', 'bags'), (r'reasons appear', 'soft'),
               (r'questions', 'ns_questions'), (r'fades away|to nothing', 'ns_fade'), (r'wave rises', 'ns_wave'), (r'feather|float past', 'lp_float'),
               (r'outline', 'ns_outline')], scenes={1: 'ns_sit'}),
    'yourScript': dict(section='Day 7 > 7.5 Video: Your script', day='Day 7', default='sea',
        rules=[(r'sos', 'sos'), (r'\bbags?\b|\bbin\b', 'bags'), (r'reasons appear', 'soft'), (r'glass of cold water|walking|shaking', 'tools'),
               (r'body outline|glowing', 'body_glow'), (r'scale', 'scale_tipped'), (r'wave rises|single wave', 'wave_one'), (r'beach', 'beach'),
               (r'\bsea\b|ocean|sunrise', 'sea')], scenes={}),
}
for _v in VIDEOS.values(): _v.setdefault('lead', dict(smoke='omar', vape='lina'))

def choose(spec, row):
    text = (row.get('Visual direction', '') + ' | ' + row.get('On-screen text', '')).lower()
    for pat, name in spec['rules']:
        if re.search(pat, text): return name
    try: n = int(row['Scene'])
    except (KeyError, ValueError): n = None
    return spec['scenes'].get(n, spec['default'])

def plan(spec, rows, variant='smoke'):
    """Returns (picks, states): for each row the (name, (drawer, options)) and the per-scene state."""
    states = spec['prepare'](rows, variant) if 'prepare' in spec else [{} for _ in rows]
    picks = []
    for row in rows:
        name = choose(spec, row)
        picks.append((name, DRAW.get(name, DRAW[spec['default']])))
    return picks, states
