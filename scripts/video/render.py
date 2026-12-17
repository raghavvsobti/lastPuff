"""Renders one LastPuff lesson video from the approved scene table.

Usage:
  python3 render.py <video_key> <out.mp4> <poster.jpg> [smoke|vape] [--scenes 3,5] [--voice path.onnx]
  python3 render.py --list [smoke|vape]        # prints which art each scene of every video gets, renders nothing

Reads src/content/generated/scripts.json (the parsed approved copy; build it with
`node scripts/build-content.mjs`) and scenes.py (which art each scene shows).

- Voice: Piper (offline), voice file in $PIPER_VOICE or --voice.
- Timing: every scene lasts exactly its Sec value from the copy, so the app's transcript highlighting
  and scene seeking stay in step. If the voice runs long, it is spoken a little faster to fit.
- Picture: 720x1280, 12 fps. The art card fills most of the frame (660x780), the caption sits below it.
  Every frame is drawn (cairo) and piped to ffmpeg, so scenes move: breathing circles, waves, a slow push-in,
  and a short crossfade at each scene change. Static layers (header, title, caption) are drawn once per caption.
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
import scenes as SC

W, H = 720, 1280
FPS = 12
CARD = (30, 200, SC.CW, SC.CH)        # 660 x 780 art card
CAP_TOP = CARD[1] + CARD[3] + 18      # caption box top
CAP_H = H - CAP_TOP - 24
XFADE = 0.42                          # seconds of crossfade at a scene change
RATE = 22050
LENGTH_SCALE = 1.08
GAP = 0.28                            # silence after each caption group

# ---------------------------------------------------------------- voice
_voice = None
def tts(text, length_scale):
    """Returns 16-bit mono PCM at RATE for the text."""
    global _voice
    path = os.environ.get('PIPER_VOICE', '/home/claude/tts/en_US-lessac-medium.onnx')
    try:
        try: from piper_tts import PiperVoice, SynthesisConfig
        except ImportError: from piper import PiperVoice, SynthesisConfig
        if _voice is None: _voice = PiperVoice.load(path)
        chunks = list(_voice.synthesize(text, SynthesisConfig(length_scale=length_scale)))
        assert chunks and chunks[0].sample_rate == RATE, 'unexpected voice sample rate'
        return (b'\x00\x00' * int(RATE * 0.2)).join(c.audio_int16_bytes for c in chunks)
    except ImportError:
        tmp = tempfile.mktemp(suffix='.wav')
        subprocess.run([sys.executable, '-m', 'piper', '-m', path, '-f', tmp, '--length-scale', str(length_scale), '--sentence-silence', '0.2'],
                       input=text.encode(), check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        with wave.open(tmp) as w:
            assert w.getframerate() == RATE
            pcm = w.readframes(w.getnframes())
        os.unlink(tmp); return pcm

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
        if len(lines) <= max_lines: return size, lines
    return sizes[-1], lines[:max_lines]

def chrome(day_label, title, caption):
    """Header, title and caption: the static layer, drawn once per caption."""
    s = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); cr = cairo.Context(s)
    cr.set_source_rgba(*M.rgb('#F5F5F1')); cr.paint()
    M.circle(cr, 46, 52, 9); M.fill(cr, M.APRICOT)
    M.text(cr, 'LastPuff', 64, 62, 28, M.INK, font=M.TITLE)
    wd = M.text_width(cr, day_label, 26)
    M.text(cr, day_label, W - 34 - wd, 61, 26, '#4A5568')
    x, y, w, h = CARD
    if title:
        parts = [p.strip() for p in title.split(' / ')]
        if len(parts) > 1:
            size, lines = (34, parts[:3]) if max(M.text_width(cr, p, 34, M.TITLE) for p in parts) <= W - 60 else fit(cr, title, (32, 28), W - 60, 3, M.TITLE)
        else:
            size, lines = fit(cr, title, (50, 44, 40), W - 70, 1, M.TITLE)
            if len(wrap(cr, title, size, W - 70, M.TITLE)) > 1: size, lines = fit(cr, title, (38, 34, 30), W - 70, 2, M.TITLE)
        lh = size * 1.14
        ty = 92 + (y - 92) / 2 - (len(lines) - 1) * lh / 2 + size * 0.34
        for i, ln in enumerate(lines): M.text(cr, ln, W / 2, ty + i * lh, size, M.DEEP, font=M.TITLE, center=True)
    M.rrect(cr, x, CAP_TOP, w, CAP_H, 26); M.fill(cr, M.SLATE)
    if caption:
        size, lines = fit(cr, caption, (38, 34, 31, 28), w - 56, 4)
        lh = size * 1.28
        ty = CAP_TOP + CAP_H / 2 - (len(lines) - 1) * lh / 2 + size * 0.35
        for i, ln in enumerate(lines): M.text(cr, ln, W / 2, ty + i * lh, size, '#FFFFFF', center=True)
    return s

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
        if a.startswith('--'): opts[a[2:]] = next(it, '') if a in ('--scenes', '--voice', '--variant') else True
    variant = opts.get('variant') or next((a for a in args if a in ('smoke', 'vape')), 'smoke')
    args = [a for a in args if a not in ('smoke', 'vape')]
    assert variant in ('smoke', 'vape'), 'variant is smoke or vape'
    if opts.get('voice'): os.environ['PIPER_VOICE'] = opts['voice']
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
    t_voice = time.time()
    wav = os.path.join(work, 'voice.wav')
    with wave.open(wav, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(b''.join(s['pcm'] for s in scenes))

    # 2. picture: draw every frame, pipe to ffmpeg
    keys, acc = [], 0.0
    for s in scenes: keys.append(f'{acc:.3f}'); acc += s['T']
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr0', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', wav,
                           '-c:v', 'libx264', '-preset', 'medium', '-crf', '31', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-g', str(FPS * 10),
                           '-force_key_frames', ','.join(keys), '-c:a', 'aac', '-b:a', '40k', '-ac', '1', '-t', f'{total:.3f}', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); cr = cairo.Context(surf)
    prev = None; poster_done = False; nframes = 0
    x, y, w, h = CARD
    for si, s in enumerate(scenes):
        name, (draw, sargs) = s['pick']
        a = Anim(s['T'], s['segs'], variant, lead, s['state'], s['row'])
        chromes = {}
        cam = sargs.get('cam', 'push')
        for f in range(int(round(s['T'] * FPS))):
            t = f / FPS; a.at(t)
            cap = a.seg['text']
            if cap not in chromes: chromes[cap] = chrome(spec['day'], s['title'], cap)
            cr.set_source_surface(chromes[cap], 0, 0); cr.paint()
            cr.save()
            M.rrect(cr, x, y, w, h, 30); cr.clip(); cr.new_path()
            cr.set_source_rgba(*M.rgb(sargs.get('bg', '#DCE5F0'))); cr.paint()
            cr.translate(x, y)
            if cam == 'push':
                z = 1.0 + 0.045 * M.ease(t / s['T'])
                cr.translate(w / 2, h / 2); cr.scale(z, z); cr.translate(-w / 2, -h / 2)
            cr.save(); draw(cr, a); cr.restore()
            cr.restore(); cr.new_path()
            if a.seg['kind'] == 'pause' and a.seg['dur'] >= 1.5:   # a quiet ring: the screen stays alive in a pause
                fr = (t - a.seg['start']) / a.seg['dur']
                M.circle(cr, W - 66, CAP_TOP + 34, 12); M.stroke(cr, '#FFFFFF', 4, 0.3)
                cr.new_path(); cr.arc(W - 66, CAP_TOP + 34, 12, -math.pi / 2, -math.pi / 2 + 2 * math.pi * fr); M.stroke(cr, '#FFFFFF', 4, 0.95)
            if prev is not None and t < XFADE:
                cr.set_source_surface(prev, 0, 0); cr.paint_with_alpha(1 - M.ease(t / XFADE))
            surf.flush()
            if not poster_done and (t >= 1.5 or f == int(round(s['T'] * FPS)) - 1):
                surf.write_to_png(os.path.join(work, 'poster.png')); poster_done = True
            ff.stdin.write(surf.get_data()); nframes += 1
        prev = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); pc = cairo.Context(prev); pc.set_source_surface(surf, 0, 0); pc.paint()
    ff.stdin.close()
    if ff.wait() != 0: raise SystemExit('ffmpeg failed')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(work, 'poster.png'), '-q:v', '4', poster], check=True)
    dt = time.time() - t_start
    print(f'{key} ({variant}): {total:.0f}s, {len(scenes)} scenes, {nframes} frames -> {out} '
          f'[{os.path.getsize(out) / 1e6:.2f} MB, render {dt:.0f}s: voice {t_voice - t_start:.0f}s, picture {time.time() - t_voice:.0f}s]')

if __name__ == '__main__':
    main(sys.argv[1:])
