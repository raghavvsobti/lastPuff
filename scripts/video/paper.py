"""Paper cut-out look for the lesson videos.

motifs.py draws with two calls: fill() and stroke(). Here both become pieces of cut paper:
- the edge is cut by hand: flat facets and a slow wobble, never a perfect curve
- each piece throws a shadow on the paper below it (light from the top left) and shows a thin lit rim
- the paper has grain and fibres, fixed to the piece
Pieces are re-cut a few times a second (tick), the way real stop-motion paper never sits twice in the same place."""
import math, random
import cairocffi as cairo
import numpy as np
import cv2

INK = (0.09, 0.10, 0.14)
_state = dict(boil=0, n=0, on=True)

def tick(boil):
    """Call once per drawn layer. `boil` picks the hand-cut variant; the piece counter starts again."""
    _state['boil'] = boil; _state['n'] = 0

# ---------------------------------------------------------------- the paper itself
SIZE = 768
def _tile_noise(rng, cell, blur=0):
    """Smooth noise which repeats at SIZE."""
    n = SIZE // cell
    g = rng.normal(0, 1, (n, n)).astype(np.float32)
    g = np.tile(g, (3, 3)); g = cv2.resize(g, (SIZE * 3, SIZE * 3), interpolation=cv2.INTER_CUBIC)
    g = g[SIZE:2 * SIZE, SIZE:2 * SIZE]
    return g / (g.std() + 1e-6)

def _make_grain(seed=5, strength=1.0):
    rng = np.random.default_rng(seed)
    v = 0.72 * _tile_noise(rng, 1) + 0.55 * _tile_noise(rng, 3) + 0.16 * _tile_noise(rng, 32) + 0.10 * _tile_noise(rng, 192)
    fib = np.zeros((SIZE, SIZE), np.float32)
    r = random.Random(seed)
    for _ in range(520):   # fibres
        x, y, a = r.random() * SIZE, r.random() * SIZE, r.random() * math.pi
        pts = []
        for _k in range(6):
            pts.append((x, y)); a += r.uniform(-0.5, 0.5); x += math.cos(a) * 5; y += math.sin(a) * 5
        cv2.polylines(fib, [np.array(pts, np.float32).round().astype(np.int32)], False, r.choice((-1.6, 1.8)), 1, cv2.LINE_AA)
    v = v + fib
    a = np.clip(np.abs(v) * 0.036 * strength, 0, 0.26)
    light = v > 0
    out = np.zeros((SIZE, SIZE, 4), np.uint8)
    A = (a * 255).astype(np.uint8)
    out[..., 3] = A
    for c, dark in enumerate((38, 28, 24)):
        out[..., c] = np.where(light, A, (a * dark).astype(np.uint8))
    data = bytearray(out.tobytes())
    return cairo.ImageSurface(cairo.FORMAT_ARGB32, SIZE, SIZE, data, SIZE * 4)

_grain = None
def _pattern(k, seed):
    global _grain
    if _grain is None: _grain = _make_grain()
    p = cairo.SurfacePattern(_grain); p.set_extend(cairo.EXTEND_REPEAT); p.set_filter(cairo.FILTER_FAST)
    p.set_matrix(cairo.Matrix(k, 0, 0, k, (seed * 211) % SIZE, (seed * 97) % SIZE))
    return p

# ---------------------------------------------------------------- cutting
def _unit(cr):
    dx, dy = cr.user_to_device_distance(1, 0); ex, ey = cr.user_to_device_distance(0, 1)
    return max(1e-3, math.sqrt(abs(dx * ey - dy * ex)))

def _subpaths(cr):
    subs, cur = [], None
    for kind, pts in cr.copy_path_flat():
        if kind == cairo.PATH_MOVE_TO:
            cur = [[pts], False]; subs.append(cur)
        elif kind == cairo.PATH_LINE_TO:
            if cur is None: cur = [[pts], False]; subs.append(cur)
            cur[0].append(pts)
        elif kind == cairo.PATH_CLOSE_PATH and cur: cur[1] = True
    return [s for s in subs if len(s[0]) > 1]

def _cut(subs, k, seed, amp):
    """Hand-cut version of the outline. amp in screen pixels."""
    A = amp / k; step = 34 / k
    p1, p2, p3 = seed * 1.7, seed * 2.9 + 1, seed * 4.1 + 2
    out = []
    for pts, closed in subs:
        new = []; s = 0.0
        ring = pts + [pts[0]] if closed and pts[0] != pts[-1] else pts
        px, py = ring[0]; new.append((px, py, 0.0))
        for x, y in ring[1:]:
            d = math.hypot(x - px, y - py)
            m = int(d / step)
            for j in range(1, m + 1): f = j / (m + 1); new.append((px + (x - px) * f, py + (y - py) * f, s + d * f))
            s += d; new.append((x, y, s)); px, py = x, y
        L = max(s, 1e-6)
        same = math.hypot(new[0][0] - new[-1][0], new[0][1] - new[-1][1]) < 1e-6
        w1, w2 = max(1, round(L * k / 150)) * 2 * math.pi / L, max(2, round(L * k / 62)) * 2 * math.pi / L
        res = [(x + A * (math.sin(q * w1 + p1) * 0.75 + math.sin(q * w2 + p2) * 0.45), y + A * (math.sin(q * w1 + p3) * 0.75 + math.cos(q * w2 + p1) * 0.45)) for x, y, q in new]
        out.append((res, closed or same))
    return out

def _trace(cr, subs, dx=0.0, dy=0.0):
    cr.new_path()
    for pts, closed in subs:
        x, y = pts[0]; cr.move_to(x + dx, y + dy)
        for x, y in pts[1:]: cr.line_to(x + dx, y + dy)
        if closed: cr.close_path()

def _dev(cr, x, y):
    return cr.device_to_user_distance(x, y)

def _seed():
    """(shape of the cut, place of the grain). The cut changes with the boil; the grain stays with the piece."""
    _state['n'] += 1
    return _state['n'] * 7.13 + _state['boil'] * 0.9, _state['n']

def fill(cr, col, a=1.0, lift=1.0, amp=None, grain=True):
    """Fills the current path as a cut piece of paper. col is an rgb tuple. lift: how high it sits (shadow)."""
    k = _unit(cr); tol = cr.get_tolerance()
    x0, y0, x1, y1 = cr.fill_extents(); w, h = (x1 - x0) * k, (y1 - y0) * k
    small = min(w, h)
    if small < 0.5: cr.new_path(); return
    cr.set_tolerance(0.7 if small > 40 else 0.25)
    subs = _subpaths(cr); cr.set_tolerance(tol)
    seed, grain_at = _seed()
    if amp is None: amp = 1.7 if small > 90 else (1.1 if small > 36 else 0.45)
    subs = _cut(subs, k, seed, amp)
    if a >= 0.75 and small > 13 and lift > 0:
        e = lift * (1.0 if small > 60 else 0.6)
        for ox, oy, al in ((1.4, 2.2, 0.17), (3.4, 5.4, 0.10), (6.0, 9.5, 0.055)):
            dx, dy = _dev(cr, ox * e, oy * e); _trace(cr, subs, dx, dy); cr.set_source_rgba(*INK, al * a); cr.fill()
        dx, dy = _dev(cr, -0.9, -1.1); _trace(cr, subs, dx, dy)
        cr.set_source_rgba(*[c + (1 - c) * 0.42 for c in col[:3]], a); cr.fill()
    _trace(cr, subs)
    cr.set_source_rgba(*col[:3], a)
    if grain and small > 9:
        cr.fill_preserve(); cr.set_source(_pattern(k, grain_at if min(w, h) < 600 else 1))
        if a < 0.98:
            cr.save(); cr.clip(); cr.paint_with_alpha(a); cr.restore()
        else: cr.fill()
    else: cr.fill()

def stroke(cr, col, w, a=1.0, cap=cairo.LINE_CAP_ROUND, lift=1.0):
    """Thick lines are strips of paper. Thin lines are drawn with a soft pencil."""
    k = _unit(cr); dash = cr.get_dash()[0]
    tol = cr.get_tolerance(); cr.set_tolerance(0.5); subs = _subpaths(cr); cr.set_tolerance(tol)
    seed, grain_at = _seed(); wd = w * k
    subs = _cut(subs, k, seed, 0.9 if wd > 8 else 0.55)
    cr.set_line_width(w); cr.set_line_cap(cap); cr.set_line_join(cairo.LINE_JOIN_ROUND)
    if wd > 7 and a >= 0.75 and lift > 0 and not dash:
        e = lift * (0.9 if wd > 24 else 0.5)
        for ox, oy, al in ((1.4, 2.2, 0.17), (3.4, 5.4, 0.10)):
            dx, dy = _dev(cr, ox * e, oy * e); _trace(cr, subs, dx, dy); cr.set_source_rgba(*INK, al * a); cr.stroke()
        dx, dy = _dev(cr, -0.8, -1.0); _trace(cr, subs, dx, dy); cr.set_source_rgba(*[c + (1 - c) * 0.4 for c in col[:3]], a); cr.stroke()
    _trace(cr, subs); cr.set_source_rgba(*col[:3], a)
    if wd > 3: cr.stroke_preserve(); cr.set_source(_pattern(k, grain_at)); cr.stroke()
    else: cr.stroke()

# ---------------------------------------------------------------- torn paper
def torn(cr, x, y, w, h, col, seed=1, edges='t', rough=7.0, lift=1.4):
    """A sheet with torn edges: the white core of the paper shows along the tear. edges: any of t b l r."""
    rnd = random.Random(seed)
    def edge(n, base):
        v, out = 0.0, []
        for _ in range(n):
            v = v * 0.72 + rnd.uniform(-1, 1) * rough * 0.62; out.append(base + v + rnd.uniform(-1.2, 1.2))
        return out
    n = max(6, int(w / 11)); m = max(6, int(h / 11))
    top = edge(n, 0) if 't' in edges else [0] * n
    bot = edge(n, 0) if 'b' in edges else [0] * n
    lef = edge(m, 0) if 'l' in edges else [0] * m
    rig = edge(m, 0) if 'r' in edges else [0] * m
    def outline(inset, jit):
        r2 = random.Random(seed + 99); j = lambda: r2.uniform(0.35, 1.4) * inset if jit else 0
        P = [(x + w * i / (n - 1), y + top[i] + (j() if 't' in edges else 0)) for i in range(n)]
        P += [(x + w + rig[i] - (j() if 'r' in edges else 0), y + h * i / (m - 1)) for i in range(1, m - 1)] if 'r' in edges else []
        P += [(x + w * i / (n - 1), y + h + bot[i] - (j() if 'b' in edges else 0)) for i in reversed(range(n))]
        P += [(x + lef[i] + (j() if 'l' in edges else 0), y + h * i / (m - 1)) for i in reversed(range(1, m - 1))] if 'l' in edges else []
        return [(P, True)]
    core = outline(0, False)
    for ox, oy, al in ((0, -2, 0.10), (2, 4, 0.13), (5, 9, 0.08)) if 't' in edges and 'b' not in edges else ((1.5, 3, 0.18), (4, 7, 0.10), (7, 12, 0.05)):
        _trace(cr, core, ox * lift, oy * lift); cr.set_source_rgba(*INK, al); cr.fill()
    _trace(cr, core); cr.set_source_rgba(0.985, 0.975, 0.95, 1); cr.fill_preserve(); cr.set_source(_pattern(1, seed)); cr.fill()
    _trace(cr, outline(5.0, True)); cr.set_source_rgba(*col[:3], 1); cr.fill_preserve(); cr.set_source(_pattern(1, seed + 3)); cr.fill()

def tape(cr, x, y, w, h, rot, col=(0.95, 0.88, 0.70)):
    cr.save(); cr.translate(x, y); cr.rotate(rot)
    pts = [(-w / 2, -h / 2)]
    for i in range(5): pts.append((-w / 2 + (3 if i % 2 else 0), -h / 2 + h * (i + 0.5) / 5))
    pts += [(-w / 2, h / 2), (w / 2, h / 2)]
    for i in reversed(range(5)): pts.append((w / 2 - (3 if i % 2 else 0), -h / 2 + h * (i + 0.5) / 5))
    pts.append((w / 2, -h / 2))
    _trace(cr, [(pts, True)], 1, 2); cr.set_source_rgba(*INK, 0.10); cr.fill()
    _trace(cr, [(pts, True)]); cr.set_source_rgba(*col, 0.78); cr.fill_preserve(); cr.set_source(_pattern(1, 8)); cr.fill()
    cr.restore()
