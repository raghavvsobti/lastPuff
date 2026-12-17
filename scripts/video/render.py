"""Renders one LastPuff lesson video from the approved scene table.

Usage: python3 render.py <video_key> <out.mp4> <poster.jpg>
Reads src/content/generated/scripts.json (the parsed approved copy) and scenes.py (motif per scene).
Voice: Piper (offline), voice file in $PIPER_VOICE. Each scene lasts its Sec value from the copy,
so the app's transcript highlighting stays in step. Captions show the sentence being spoken.
Personal placeholders ([reason 1], [my no line]) are never drawn: the app overlays them."""
import json, os, re, subprocess, sys, tempfile, wave
import cairocffi as cairo
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import motifs as M
from scenes import VIDEOS

FONTS = os.path.join(ROOT, 'node_modules', '@expo-google-fonts')
TITLE_FONT = os.path.join(FONTS, 'bricolage-grotesque', '600SemiBold', 'BricolageGrotesque_600SemiBold.ttf')
BODY_FONT = os.path.join(FONTS, 'figtree', '600SemiBold', 'Figtree_600SemiBold.ttf')
VOICE = os.environ.get('PIPER_VOICE', '/home/claude/tts/en_US-lessac-medium.onnx')
W, H = 720, 1280
CARD = (40, 300, 640, 560)
RATE = 22050

def tts(text, path, length_scale=1.1):
    subprocess.run([sys.executable, '-m', 'piper', '-m', VOICE, '-f', path, '--length-scale', str(length_scale), '--sentence-silence', '0.25'],
                   input=text.encode(), check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    with wave.open(path) as w:
        return w.readframes(w.getnframes()), w.getframerate()

def silence(sec):
    return b'\x00\x00' * int(RATE * sec)

def split_voice(vo):
    """Splits a voice-over into (kind, value) parts: ('say', sentence) and ('pause', seconds)."""
    parts = []
    for chunk in re.split(r'(\(pause(?: \d+s)?\))', vo):
        chunk = chunk.strip()
        if not chunk: continue
        m = re.match(r'\(pause(?: (\d+)s)?\)', chunk)
        if m:
            parts.append(('pause', float(m.group(1) or 2)))
        else:
            for sent in re.findall(r'[^.!?]+[.!?]+["”]?|[^.!?]+$', chunk):
                if sent.strip(): parts.append(('say', sent.strip()))
    return parts

def wrap(draw, text, font, width):
    words, lines, cur = text.split(), [], ''
    for w_ in words:
        t = (cur + ' ' + w_).strip()
        if draw.textlength(t, font=font) <= width: cur = t
        else: lines.append(cur); cur = w_
    if cur: lines.append(cur)
    return lines

def clean_onscreen(t):
    if not t or t.strip() == '(none)': return ''
    t = re.sub(r'When data exists, add:.*$', '', t).strip()
    if '[' in t: return ''  # personal data: the app draws it over the video
    return t

def frame(day_label, title, caption, draw_scene, scene_args):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); cr = cairo.Context(s)
    cr.set_source_rgba(*M.rgb('#F5F5F1')); cr.paint()
    x, y, w, h = CARD
    M.rrect(cr, x, y, w, h, 28); cr.save(); cr.clip()
    cr.set_source_rgba(*M.rgb(scene_args.get('bg', '#E9EEF4'))); cr.paint()
    draw_scene(cr, x, y, w, h)
    cr.restore()
    M.circle(cr, 52, 70, 8); M.fill(cr, M.APRICOT)
    path = tempfile.mktemp(suffix='.png'); s.write_to_png(path)
    im = Image.open(path).convert('RGB'); os.unlink(path)
    d = ImageDraw.Draw(im)
    d.text((68, 70), 'LastPuff', font=ImageFont.truetype(TITLE_FONT, 26), fill=M.INK, anchor='lm')
    d.text((W - 40, 70), day_label, font=ImageFont.truetype(BODY_FONT, 24), fill='#4A5568', anchor='rm')
    if title:
        f = ImageFont.truetype(TITLE_FONT, 46)
        lines = wrap(d, title, f, W - 100)[:3]
        ty = 220 - (len(lines) - 1) * 28
        for i, ln in enumerate(lines):
            d.text((W / 2, ty + i * 56), ln, font=f, fill='#22364F', anchor='mm')
    if caption:
        f = ImageFont.truetype(BODY_FONT, 34)
        lines = wrap(d, caption, f, W - 140)[:4]
        bh = 60 + len(lines) * 46
        top = 920
        d.rounded_rectangle((40, top, W - 40, top + bh), radius=22, fill='#3D5A80')
        for i, ln in enumerate(lines):
            d.text((W / 2, top + 30 + 23 + i * 46), ln, font=f, fill='#FFFFFF', anchor='mm')
    return im

def main(key, out, poster):
    spec = VIDEOS[key]
    data = json.load(open(os.path.join(ROOT, 'src/content/generated/scripts.json')))
    sec = data['sections'][spec['section']]
    rows = sec['tables'][spec.get('table', 0)]['rows']
    work = tempfile.mkdtemp(prefix=f'vid-{key}-')
    concat, audio = [], []
    tot = 0.0
    for i, row in enumerate(rows):
        n = int(row['Scene'])
        draw_scene, args = spec['scenes'].get(n, spec['scenes'].get('default'))
        title = clean_onscreen(row.get('On-screen text', ''))
        target = float(row['Sec'])
        # Source tags ([NHS], [WHO 2023]) are never spoken or shown inline (docs/CONTENT.md).
        vo = re.sub(r'\s*\[[^\]]*\]', '', row['Voice-over'])
        parts = split_voice(vo)
        segs = []  # (caption, pcm)
        for kind, val in parts:
            if kind == 'pause':
                segs.append((segs[-1][0] if segs else '', silence(val)))
            else:
                pcm, rate = tts(val, os.path.join(work, 'tmp.wav'))
                assert rate == RATE, rate
                segs.append((val, pcm))
        length = sum(len(p) for _, p in segs) / 2 / RATE
        if length > target:
            print(f'  scene {n}: voice {length:.1f}s > {target:.0f}s, keeps voice length', file=sys.stderr)
        pad = max(0.0, target - length)
        segs[-1] = (segs[-1][0], segs[-1][1] + silence(pad))
        lead = 0.0
        for j, (cap, pcm) in enumerate(segs):
            dur = len(pcm) / 2 / RATE
            im = frame(spec['day'], title, cap, lambda cr, x, y, w, h: draw_scene(cr, x, y, w, h, **{k: v for k, v in args.items() if k != 'bg'}), args)
            p = os.path.join(work, f'f{n:02d}_{j:02d}.png'); im.save(p)
            if i == 0 and j == 0: im.save(poster, quality=82)
            concat.append((p, dur)); audio.append(pcm); tot += dur
    with open(os.path.join(work, 'list.txt'), 'w') as f:
        for p, d in concat: f.write(f"file '{p}'\nduration {d:.3f}\n")
        f.write(f"file '{concat[-1][0]}'\n")
    with wave.open(os.path.join(work, 'voice.wav'), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(b''.join(audio))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', os.path.join(work, 'list.txt'), '-i', os.path.join(work, 'voice.wav'),
                    '-vf', 'fps=24,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '30', '-tune', 'animation',
                    '-c:a', 'aac', '-b:a', '64k', '-ac', '1', '-shortest', '-movflags', '+faststart', out], check=True)
    print(f'{key}: {tot:.0f}s -> {out}')

if __name__ == '__main__':
    main(*sys.argv[1:4])
