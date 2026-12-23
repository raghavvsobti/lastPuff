"""Renders one LastPuff lesson video from the approved scene table.

Usage:
  python3 render.py <video_key> <out.mp4> <poster.jpg> [smoke|vape] [--scenes 3,5]
  python3 render.py --list [smoke|vape]        # prints which art each scene of every video gets, renders nothing

Reads src/content/generated/scripts.json (the parsed approved copy; build it with
`node scripts/build-content.mjs`) and scenes.py (which art each scene shows).

- Voice: Kokoro (voice.py). Piano, paper and sea: sound.py.
- Timing: every scene lasts exactly its Sec value from the copy, so the app's transcript highlighting
  and scene seeking stay in step. If the voice runs long, it is spoken a little faster to fit.
- Picture: 720x1280, 12 fps, paper cut-out (paper.py). Art fills the screen, the caption sits on a torn strip.
  Every frame is drawn (cairo) and piped to ffmpeg. Paper and camera are nudged twice a second, like stop-motion.
- Captions show the sentence being spoken. Very short sentences are joined to their neighbour.
- Source tags ([NHS]) are never spoken or shown. Personal placeholders ([reason 1]) are never drawn:
  the app overlays them.
- variant: 'smoke' (default) or 'vape'. Same script and timing, vape in the art. See scenes.py."""
import json, math, os, re, subprocess, sys, tempfile, time, wave

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
FONTS = os.path.join(ROOT, 'node_modules', '@expo-google-fonts')

def _setup_fonts():
    """Makes the app fonts (Figtree, Bricolage Grotesque) visible to cairo without installing them."""
    conf = os.path.join(tempfile.gettempdir(), 'lastpuff-fonts.conf')
    with open(conf, 'w') as f:
        f.write('<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig>'
                f'<dir>{os.path.join(FONTS, "figtree")}</dir><dir>{os.path.join(FONTS, "bricolage-grotesque")}</dir>'
                f'<cachedir>{os.path.join(tempfile.gettempdir(), "lastpuff-fc-cache")}</cachedir>'
                '<include ignore_missing="yes">/etc/fonts/fonts.conf</include></fontconfig>')
    os.environ['FONTCONFIG_FILE'] = conf
_setup_fonts()

import cairocffi as cairo
sys.path.insert(0, HERE)
import motifs as M
import paper
import scenes as SC

W, H = 720, 1280
FPS = 12
SLIDE = 5                             # frames a new page takes to slide in
LENGTH_SCALE = 1.09
GAP = 0.34                            # silence after each caption group

# ---------------------------------------------------------------- voice
import voice as V
RATE = V.RATE
def tts(text, length_scale):
    return V.tts(text, 1 / length_scale)

def silence(sec):
    return b'\x00\x00' * max(0, int(round(RATE * sec)))

def secs(pcm): return len(pcm) / 2 / RATE

# ---------------------------------------------------------------- script text
CUE = re.compile(r'^(and )?(breathe )?(in|out|hold)\b', re.I)

def split_voice(vo):
    """Splits a voice-over into ('say', sentence) and ('pause', seconds) parts."""
    parts = []
    for chunk in re.split(r'(\(pause(?: \d+s)?\))', vo):
        chunk = chunk.strip()
        if not chunk: continue
        m = re.match(r'\(pause(?: (\d+)s)?\)', chunk)
        if m: parts.append(('pause', float(m.group(1) or 2)))
        else:
            for sent in re.findall(r'[^.!?]+[.!?]+["”’\']?|[^.!?]+$', chunk):
                if sent.strip(): parts.append(('say', sent.strip()))
    return parts

def group_captions(parts):
    """Joins fragment sentences ('A fit.', 'It isn't.') to a neighbour so a caption is a full thought.
    Breathing counts ('Breathe in, 2, 3, 4.') stay on their own: the breathing circle follows them."""
    out = []
    for kind, val in parts:
        if kind == 'say' and out and out[-1][0] == 'say' and not CUE.match(val) and not CUE.match(out[-1][1].split('. ')[-1]):
            prev = out[-1][1]
            if (len(prev.split()) < 5 or len(val.split()) < 4) and len(prev) + len(val) < 105:
                out[-1] = ('say', prev + ' ' + val); continue
        out.append((kind, val))
    return out

def clean_onscreen(t):
    if not t or t.strip() == '(none)': return ''
    t = re.sub(r'When data exists, add:.*$', '', t).strip()
    if '[' in t: return ''  # personal data: the app draws it over the video
    return t

def build_scene_audio(vo, target, warn):
    """Returns (pcm of exactly `target` seconds, segments). A segment is dict(start, dur, kind, text)."""
    parts = group_captions(split_voice(vo))
    pauses = sum(v for k, v in parts if k == 'pause')
    says = [v for k, v in parts if k == 'say']
    lead = 0.35
    def synth(ls): return [tts(s, ls) for s in says]
    ls, gap = LENGTH_SCALE, GAP
    clips = synth(ls)
    speech = sum(secs(c) for c in clips)
    need = lambda: lead + speech + pauses + gap * len(says)
    if need() > target and says:
        gap = 0.12
        room = target - lead - pauses - gap * len(says)
        if speech > room:
            ls = max(0.8, ls * room / speech * 0.985)
            clips = synth(ls); speech = sum(secs(c) for c in clips)
            warn(f'voice spoken faster to fit {target:.0f}s (length scale {ls:.2f})')
    elif says:      # room to spare: longer breaths between sentences, not one long silence at the end
        spare = target - need() - 1.1
        if spare > 0: gap += min(0.95, spare / len(says))
    pscale = 1.0
    if need() > target:
        over = need() - target
        if pauses > 0:
            pscale = max(0.4, (pauses - over) / pauses); pauses *= pscale
            warn(f'pauses shortened to {pscale:.0%} to fit')
    segs, pcm, t, ci, last = [], [silence(lead)], lead, 0, ''
    first = says[0] if says else ''
    for kind, val in parts:
        if kind == 'pause':
            d = val * pscale; pcm.append(silence(d)); segs.append(dict(start=t, dur=d, kind='pause', text=last)); t += d
        else:
            clip = clips[ci] + silence(gap); ci += 1
            pcm.append(clip); segs.append(dict(start=t, dur=secs(clip), kind='say', text=val)); t += secs(clip); last = val
    data = b''.join(pcm)
    want = int(round(target * RATE)) * 2
    if len(data) > want:
        warn(f'voice still {secs(data) - target:.1f}s too long: cut at the scene end. Raise Sec in the script.')
        data = data[:want]
    else:
        data += b'\x00' * (want - len(data))
    if segs: segs[-1]['dur'] = max(segs[-1]['dur'], target - segs[-1]['start'])
    segs.insert(0, dict(start=0.0, dur=lead, kind='lead', text=first))
    return data, segs

# ---------------------------------------------------------------- layout
def wrap(cr, text, size, width, font=M.FONT):
    words, lines, cur = text.split(), [], ''
    for w_ in words:
        t = (cur + ' ' + w_).strip()
        if M.text_width(cr, t, size, font) <= width: cur = t
        else:
            if cur: lines.append(cur)
            cur = w_
    if cur: lines.append(cur)
    return lines

def fit(cr, text, sizes, width, max_lines, font=M.FONT):
    for size in sizes:
        lines = wrap(cr, text, size, width, font)
        if len(lines) <= max_lines:
            lo = width * 0.5      # even line lengths: no single word left on the last line
            for w_ in range(int(lo), int(width), 14):
                even = wrap(cr, text, size, w_, font)
                if len(even) == len(lines) and max(M.text_width(cr, l, size, font) for l in even) <= width: return size, even
            return size, lines
    return sizes[-1], lines[:max_lines]

ART_Y = 188                           # the 660 x 780 art area sits here, scaled to the full width; its paper runs on to every edge
ART_K = W / SC.CW
CAP_TOP = 1068

def chrome(title, caption, boil):
    """Title and caption: a layer with a clear background, drawn once per caption and per hand-cut variant."""
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); cr = cairo.Context(s)
    paper.tick(boil + 50)
    if title:
        parts = [p.strip() for p in title.split(' / ')]
        if len(parts) > 1: size, lines = fit_parts(cr, parts[:3])
        else:
            size, lines = fit(cr, title, (62, 56, 50), W - 90, 1, M.TITLE)
            if len(wrap(cr, title, size, W - 90, M.TITLE)) > 1: size, lines = fit(cr, title, (52, 46, 40), W - 90, 2, M.TITLE)
        lh = size * 1.1
        ty = 112 - (len(lines) - 1) * lh / 2 + size * 0.34
        pad = 30; wd = max(M.text_width(cr, ln, size, M.TITLE) for ln in lines) + pad * 2; ht = len(lines) * lh + 34
        cr.save(); cr.translate(W / 2, 112); cr.rotate(-0.012); cr.translate(-W / 2, -112)
        paper.torn(cr, W / 2 - wd / 2, 112 - ht / 2, wd, ht, M.rgb(M.CREAM), seed=len(title) + boil, edges='tblr', rough=3.0, lift=0.9)
        for i, ln in enumerate(lines): M.text(cr, ln, W / 2, ty + i * lh, size, M.INK, font=M.TITLE, center=True)
        cr.restore()
    if caption:
        size, lines = fit(cr, caption, (42, 38, 35, 32), W - 92, 4)
        lh = size * 1.26
        ht = max(150, len(lines) * lh + 62)
        top = H - ht - 8
        paper.torn(cr, -20, top, W + 40, ht + 60, M.rgb(M.CREAM), seed=7 + boil, edges='t', rough=6.0)
        ty = top + 8 + (H - top) / 2 - (len(lines) - 1) * lh / 2 + size * 0.33
        for i, ln in enumerate(lines): M.text(cr, ln, W / 2, ty + i * lh, size, M.INK, center=True)
    return s

def fit_parts(cr, parts):
    for size in (48, 42, 37, 33):
        if max(M.text_width(cr, p, size, M.TITLE) for p in parts) <= W - 90: break
    return size, parts

class Anim:
    """What a scene drawer knows about time: t (seconds into the scene), T (scene length), p (0..1), the caption segments."""
    def __init__(self, T, segs, variant, lead, state, row):
        self.T, self.segs, self.variant, self.vape, self.lead, self.state, self.row = T, segs, variant, variant == 'vape', lead, state or {}, row
        self.t = 0.0; self.p = 0.0; self.seg = segs[0]; self.w, self.h = SC.CW, SC.CH
        self.product = 'vape' if self.vape else 'cig'
    def at(self, t):
        self.t = t; self.p = t / self.T if self.T else 0.0
        for s in self.segs:
            if t >= s['start']: self.seg = s
        return self
    def e(self, t0, t1):
        """Eased 0..1 between two times (seconds)."""
        return M.ease((self.t - t0) / max(0.001, t1 - t0))
    def ep(self, p0, p1):
        """Eased 0..1 between two fractions of the scene."""
        return M.ease((self.p - p0) / max(0.001, p1 - p0))
    def seq(self, i, n, span=0.7, each=0.7):
        """Reveal of item i of n: items arrive one by one over the first `span` of the scene."""
        start = self.T * span * i / max(1, n)
        return M.ease((self.t - start) / each)
    def said(self, pattern):
        """Time at which the caption matching the pattern starts, or None."""
        for s in self.segs:
            if s['kind'] == 'say' and re.search(pattern, s['text'], re.I): return s['start']
        return None

def main(argv):
    args = [a for a in argv if not a.startswith('--')]
    opts = {}
    it = iter(argv)
    for a in it:
        if a.startswith('--'): opts[a[2:]] = next(it, '') if a in ('--scenes', '--variant') else True
    variant = opts.get('variant') or next((a for a in args if a in ('smoke', 'vape')), 'smoke')
    args = [a for a in args if a not in ('smoke', 'vape')]
    assert variant in ('smoke', 'vape'), 'variant is smoke or vape'
    data = json.load(open(os.path.join(ROOT, 'src/content/generated/scripts.json')))
    if opts.get('list'):
        for key, spec in SC.VIDEOS.items():
            if args and key not in args: continue
            rows = data['sections'][spec['section']]['tables'][spec.get('table', 0)]['rows']
            print(f'== {key} ({variant}): {len(rows)} scenes, {sum(float(r["Sec"]) for r in rows):.0f}s')
            picks, _ = SC.plan(spec, rows, variant)
            for row, (name, _) in zip(rows, picks):
                print(f'  {row["Scene"]:>3} {float(row["Sec"]):>4.0f}s  {name:<14} {row["Visual direction"][:90]}')
        return
    key, out, poster = args[:3]
    only = {int(x) for x in opts['scenes'].split(',')} if opts.get('scenes') else None
    spec = SC.VIDEOS[key]
    rows = data['sections'][spec['section']]['tables'][spec.get('table', 0)]['rows']
    picks, states = SC.plan(spec, rows, variant)
    lead = spec.get('lead', {}).get(variant, 'omar')
    t_start = time.time()
    work = tempfile.mkdtemp(prefix=f'vid-{key}-')

    # 1. voice for every scene, each exactly Sec long
    scenes = []
    for i, row in enumerate(rows):
        n = int(row['Scene'])
        if only and n not in only: continue
        target = float(row['Sec'])
        vo = re.sub(r'\s*\[[^\]]*\]', '', row['Voice-over'])  # source tags are never spoken (docs/CONTENT.md)
        pcm, segs = build_scene_audio(vo, target, lambda m, n=n: print(f'  {key} scene {n}: {m}', file=sys.stderr))
        scenes.append(dict(n=n, T=target, pcm=pcm, segs=segs, title=clean_onscreen(row.get('On-screen text', '')), pick=picks[i], state=states[i], row=row))
    total = sum(s['T'] for s in scenes)
    wav = os.path.join(work, 'mix.wav')
    import sound
    sound.mix(key, scenes, wav)

    t_voice = time.time()
    # 2. picture: draw every frame, pipe to ffmpeg
    keys, acc = [], 0.0
    for s in scenes: keys.append(f'{acc:.3f}'); acc += s['T']
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr0', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', wav,
                           '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-g', str(FPS * 10), '-force_key_frames', ','.join(keys),
                           '-c:a', 'aac', '-b:a', '192k', '-t', f'{total:.3f}', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    prev = None; nframes = 0
    for s in scenes:
        page = Page(s, variant, lead)
        for f in range(int(round(s['T'] * FPS))):
            surf = page.frame(f)
            if prev is not None and f < SLIDE: surf = slide(prev, surf, (f + 1) / (SLIDE + 1))
            surf.flush(); ff.stdin.write(surf.get_data()); nframes += 1
        prev = page.frame(int(round(s['T'] * FPS)) - 1)
    ff.stdin.close()
    if ff.wait() != 0: raise SystemExit('ffmpeg failed')
    first = Page(scenes[0], variant, lead)
    first.frame(int(min(scenes[0]['T'] - 0.2, 6) * FPS)).write_to_png(os.path.join(work, 'poster.png'))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(work, 'poster.png'), '-q:v', '3', poster], check=True)
    dt = time.time() - t_start
    print(f'{key} ({variant}): {total:.0f}s, {len(scenes)} scenes, {nframes} frames -> {out} '
          f'[{os.path.getsize(out) / 1e6:.2f} MB, render {dt:.0f}s: voice {t_voice - t_start:.0f}s, picture {time.time() - t_voice:.0f}s]')

class Page:
    """One scene: draws any frame of it."""
    def __init__(self, s, variant, lead):
        self.s = s; self.name, (self.draw, self.args) = s['pick']
        self.a = Anim(s['T'], s['segs'], variant, lead, s['state'], s['row']); self.layers = {}
        self.bg = None
    def frame(self, f):
        s, a, t = self.s, self.a, f / FPS; a.at(t)
        surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); cr = cairo.Context(surf)
        boil = (f // 6) % 3; step = f // 6 * 6 / FPS       # paper and camera are nudged together, twice a second
        paper.tick(0)
        if self.bg is None:
            self.bg = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); c = cairo.Context(self.bg)
            c.rectangle(-20, -20, W + 40, H + 40); M.fill(c, self.args.get('bg', '#DCE5F0'), lift=0)
        cr.set_source_surface(self.bg, 0, 0); cr.paint()
        paper.tick(boil)
        cr.save()
        cam = self.args.get('cam', 'push'); z, fx, fy = 1.03, W / 2, ART_Y + 425
        if cam == 'push': z += 0.05 * M.ease(step / s['T'])
        elif cam != 'none': z = M.lerp(cam[0], cam[1], M.ease(step / s['T'])); fx, fy = cam[2], cam[3]
        cr.translate(fx, fy); cr.scale(z, z); cr.translate(-fx, -fy)
        cr.translate(0, ART_Y); cr.scale(ART_K, ART_K)
        self.draw(cr, a); cr.restore(); cr.new_path()
        key = (a.seg['text'], boil)
        if key not in self.layers: self.layers[key] = chrome(s['title'], a.seg['text'], boil)
        cr.set_source_surface(self.layers[key], 0, 0); cr.paint()
        light(cr)
        return surf

_light = None
def light(cr):
    """One lamp above on the left: warm there, darker in the far corners."""
    global _light
    if _light is None:
        _light = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); c = cairo.Context(_light)
        g = cairo.RadialGradient(W * 0.36, H * 0.30, 60, W * 0.46, H * 0.44, H * 0.74)
        for at, al in ((0, 0), (0.45, 0.0), (0.75, 0.09), (1, 0.27)): g.add_color_stop_rgba(at, 0.09, 0.07, 0.12, al)
        c.set_source(g); c.paint()
        g = cairo.RadialGradient(W * 0.28, H * 0.12, 10, W * 0.28, H * 0.12, H * 0.55)
        g.add_color_stop_rgba(0, 1, 0.90, 0.68, 0.13); g.add_color_stop_rgba(1, 1, 0.90, 0.68, 0); c.set_source(g); c.paint()
    cr.set_source_surface(_light, 0, 0); cr.paint()

def slide(prev, new, u):
    """The next sheet slides over the last one from the right, with its shadow in front of it."""
    out = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); cr = cairo.Context(out)
    cr.set_source_surface(prev, 0, 0); cr.paint()
    x = W * (1 - M.ease(u)) ** 1.4
    g = cairo.LinearGradient(x - 40, 0, x, 0); g.add_color_stop_rgba(0, 0.05, 0.06, 0.1, 0); g.add_color_stop_rgba(1, 0.05, 0.06, 0.1, 0.35)
    cr.rectangle(x - 40, 0, 40, H); cr.set_source(g); cr.fill()
    cr.set_source_surface(new, x, 0); cr.paint()
    return out

def stills(shots, out, cols=5, width=300, variant='smoke'):
    """Contact sheet of single frames, without rendering the voice: shots = [(video, scene, fraction 0..1), ...]."""
    import numpy as np, cv2
    data = json.load(open(os.path.join(ROOT, 'src/content/generated/scripts.json')))
    ims = []
    for key, n, p in shots:
        spec = SC.VIDEOS[key]; rows = data['sections'][spec['section']]['tables'][spec.get('table', 0)]['rows']
        picks, states = SC.plan(spec, rows, variant); i = n - 1; row = rows[i]; T = float(row['Sec'])
        says = [v for k, v in group_captions(split_voice(re.sub(r'\s*\[[^\]]*\]', '', row['Voice-over']))) if k == 'say']
        tot = sum(len(v) for v in says) or 1; segs = []; t = 0.3
        for v in says: d = (T - 0.3) * len(v) / tot; segs.append(dict(start=t, dur=d, kind='say', text=v)); t += d
        segs.insert(0, dict(start=0, dur=0.3, kind='lead', text=says[0] if says else ''))
        s = dict(n=n, T=T, segs=segs, title=clean_onscreen(row.get('On-screen text', '')), pick=picks[i], state=states[i], row=row)
        surf = Page(s, variant, spec.get('lead', {}).get(variant, 'omar')).frame(int(T * p * FPS)); surf.flush()
        im = np.frombuffer(surf.get_data(), np.uint8).reshape(H, W, 4)[..., :3].copy()
        ims.append(im if width == W else cv2.resize(im, (width, width * H // W), interpolation=cv2.INTER_AREA))
    while len(ims) % cols: ims.append(np.full_like(ims[0], 255))
    g = 8; ims = [cv2.copyMakeBorder(i, g, g, g, g, cv2.BORDER_CONSTANT, value=(255, 255, 255)) for i in ims]
    cv2.imwrite(out, np.vstack([np.hstack(ims[r:r + cols]) for r in range(0, len(ims), cols)]))

if __name__ == '__main__':
    main(sys.argv[1:])
