"""Sound for the lesson videos: the narrator, a quiet piano, paper and sea.

- Piano: recordings of a real upright piano, VSCO 2 Community Edition (CC0). Set PIANO_DIR to its "Upright Piano" folder:
  https://github.com/sgossner/VSCO-2-CE  (Keys/Upright Piano)
- Each video has its own short written piece (PIECES): a chord line and one simple tune, played by hand-like timing.
- The piano steps back while the narrator speaks and comes forward in the pauses."""
import os, random, wave
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt, resample_poly
from scipy.ndimage import minimum_filter1d, uniform_filter1d
import voice as V

SR = 44100
PIANO = os.environ.get('PIANO_DIR', '/tmp/w/vsco/Keys/Upright Piano')

# chords as (bass, [upper notes]) in MIDI numbers, one per bar; tune as (bar, beat, note, length in beats)
PIECES = {
    'trap': dict(bpm=58, chords=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62])],
                 tune=[(0, 1, 76, 2), (0, 3, 72, 1), (1, 1, 74, 1.5), (1, 2.5, 72, 1.5), (2, 1, 67, 3), (4, 1, 76, 2), (4, 3, 79, 1), (5, 1, 77, 1.5), (5, 2.5, 76, 1.5), (6, 1, 72, 3), (7, 2, 71, 2)]),
    'gives': dict(bpm=62, chords=[(50, [57, 62, 65]), (46, [58, 62, 65]), (41, [57, 60, 65]), (48, [55, 60, 64])],
                  tune=[(0, 2, 74, 1), (0, 3, 77, 1), (1, 1, 74, 3), (2, 2, 72, 1), (2, 3, 69, 1), (3, 1, 67, 3), (4, 2, 74, 1), (4, 3, 77, 1), (5, 1, 81, 3), (6, 1, 79, 1.5), (6, 2.5, 77, 1.5), (7, 1, 76, 3)]),
    'body': dict(bpm=56, chords=[(41, [57, 60, 64]), (48, [55, 60, 64]), (50, [57, 62, 65]), (46, [58, 62, 65])],
                 tune=[(0, 1, 72, 3), (1, 1, 76, 1.5), (1, 2.5, 74, 1.5), (2, 1, 69, 3), (4, 1, 72, 3), (5, 1, 79, 1.5), (5, 2.5, 76, 1.5), (6, 1, 77, 2), (7, 1, 74, 3)]),
    'minutes': dict(bpm=54, chords=[(43, [59, 62, 67]), (40, [59, 64, 67]), (48, [60, 64, 67]), (50, [57, 62, 66])],
                    tune=[(0, 1, 74, 2), (0, 3, 71, 1), (1, 1, 67, 3), (2, 1, 76, 2), (2, 3, 74, 1), (3, 1, 69, 3), (4, 1, 74, 2), (4, 3, 79, 1), (5, 1, 76, 3), (6, 1, 72, 1.5), (6, 2.5, 71, 1.5), (7, 1, 69, 3)]),
    'wave': dict(bpm=52, chords=[(38, [57, 62, 66]), (43, [59, 62, 67]), (47, [59, 62, 66]), (45, [57, 61, 64])],
                 tune=[(0, 1, 78, 2), (0, 3, 76, 1), (1, 1, 74, 3), (2, 1, 71, 1.5), (2, 2.5, 74, 1.5), (3, 1, 73, 3), (4, 1, 78, 2), (4, 3, 81, 1), (5, 1, 79, 3), (6, 1, 78, 1.5), (6, 2.5, 74, 1.5), (7, 1, 76, 3)]),
    'lastPuff': dict(bpm=46, chords=[(45, [57, 60, 64]), (43, [59, 62, 67]), (41, [57, 60, 65]), (48, [55, 60, 64])],
                     tune=[(0, 1, 76, 3), (2, 1, 72, 3), (3, 1, 74, 2), (4, 1, 76, 3), (6, 1, 77, 2), (6, 3, 76, 1), (7, 1, 72, 3)], last=dict(shift=3)),
}
PIECES['lastPuffNoSmoke'] = PIECES['lastPuff']; PIECES['yourScript'] = PIECES['wave']
SEA = {'sea', 'beach', 'wave_one', 'fight', 'surf', 'words', 'weeks', 'timer'}

_notes = {}
def _load(path):
    import soundfile as sf
    a, r = sf.read(path, dtype='float32', always_2d=True)
    if r != SR: a = resample_poly(a, SR, r, axis=0).astype(np.float32)
    return a if a.shape[1] == 2 else np.repeat(a, 2, 1)

def note(midi):
    """The recorded key nearest to `midi`, softly struck, tuned the last step or two."""
    if midi not in _notes:
        idx = min(range(0, 45, 2), key=lambda i: abs(21 + 2 * i - midi))      # every fourth half step was recorded
        a = _load(os.path.join(PIANO, f'Player_dyn1_rr1_{idx:03d}.wav'))[: SR * 7]
        d = midi - (21 + 2 * idx)
        if d:
            q = np.arange(0, len(a) - 1, 2 ** (d / 12)); a = np.stack([np.interp(q, np.arange(len(a)), a[:, c]) for c in (0, 1)], 1).astype(np.float32)
        a = a / (np.abs(a[: SR]).max() + 1e-6); a[-SR:] *= np.linspace(1, 0, SR)[:, None]
        _notes[midi] = a
    return _notes[midi]

def piano(key, total, seed=3):
    p = PIECES[key]; rnd = random.Random(seed); beat = 60 / p['bpm']; bar = 4 * beat
    out = np.zeros((int((total + 9) * SR), 2), np.float32)
    def play(t, m, g, hold):
        a = note(m); n = min(len(a), int((hold + 0.9) * SR)); env = np.ones(n, np.float32); r = min(n, int(0.8 * SR)); env[-r:] *= np.linspace(1, 0, r) ** 1.6
        i = int(max(0, t + rnd.gauss(0, 0.014)) * SR); n = min(n, len(out) - i)
        if n > 0: out[i:i + n] += a[:n] * env[:n, None] * g * rnd.uniform(0.86, 1.08)
    bars = int(total / bar); C = p['chords']
    for b in range(bars):
        t0 = 0.6 + b * bar; phrase = (b // 8) % 3; bass, up = C[b % len(C)]
        if b >= bars - 1: play(t0, bass, 0.6, 6); [play(t0 + 0.05 * i, n, 0.35, 6) for i, n in enumerate(up)]; break
        play(t0, bass, 0.55, bar)
        if phrase == 1:                                         # rocking left hand
            for k, n in enumerate((up[0], up[2], up[1], up[2])): play(t0 + k * beat, n, 0.30, beat * 1.6)
        else:                                                   # a slow rolled chord
            for k, n in enumerate(up): play(t0 + beat + k * 0.09, n, 0.28, bar - beat)
        if phrase != 2 and b // 8 > 0 or phrase == 0:
            for (tb, tt, n, ln) in p['tune']:
                if tb == b % 8: play(t0 + (tt - 1) * beat, n, 0.50, ln * beat)
    # a small room
    rng = np.random.default_rng(1); L = int(2.2 * SR); ir = rng.normal(0, 1, (L, 2)) * np.exp(-np.arange(L) / (0.42 * SR))[:, None]
    ir = sosfilt(butter(2, [180, 4200], 'band', fs=SR, output='sos'), ir, axis=0); ir /= np.sqrt((ir ** 2).sum(0))
    wet = np.stack([fftconvolve(out[:, c], ir[:, c])[: len(out)] for c in (0, 1)], 1)
    x = out * 0.8 + wet * 0.38
    x = sosfilt(butter(1, 5200, 'low', fs=SR, output='sos'), x, axis=0)
    n = int(total * SR); x = x[:n]; f = int(3.0 * SR); x[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.3
    return x / (np.sqrt((x ** 2).mean()) + 1e-9)

def paper_slide(seed):
    """A sheet of paper sliding over another: soft noise with small crackles."""
    rng = np.random.default_rng(seed); n = int(0.62 * SR); t = np.arange(n) / SR
    x = sosfilt(butter(2, [1400, 6800], 'band', fs=SR, output='sos'), rng.normal(0, 1, n)) * (np.sin(np.pi * np.clip(t / 0.5, 0, 1)) ** 1.4) * 0.5
    for _ in range(26):
        i = int(rng.uniform(0.02, 0.5) * SR); m = int(rng.uniform(0.002, 0.009) * SR)
        x[i:i + m] += rng.normal(0, 1, m) * np.exp(-np.arange(m) / (m / 4)) * rng.uniform(0.2, 0.8)
    x = sosfilt(butter(1, 5200, 'low', fs=SR, output='sos'), x); x /= np.abs(x).max()
    pan = np.linspace(0.75, 0.35, n); return np.stack([x * (1 - pan * 0.6), x * (0.4 + pan * 0.6)], 1)

def sea(total, seed=2):
    """Slow waves on sand."""
    rng = np.random.default_rng(seed); n = int(total * SR); out = np.zeros((n, 2))
    for c in (0, 1):
        w = rng.normal(0, 1, n); low = sosfilt(butter(1, [90, 520], 'band', fs=SR, output='sos'), w); hi = sosfilt(butter(1, [900, 5200], 'band', fs=SR, output='sos'), w)
        t = np.arange(n) / SR + c * 0.35; u = (t / 7.3 + 0.03 * np.sin(t * 0.21)) % 1.0
        swell = np.where(u < 0.38, (u / 0.38) ** 2.2, np.exp(-(u - 0.38) * 5.2))
        out[:, c] = low * (0.55 + 0.6 * swell) + hi * (0.04 + 0.5 * swell)
    return out / (np.sqrt((out ** 2).mean()) + 1e-9)

db = lambda d: 10 ** (d / 20)

def mix(key, scenes, path):
    """Writes the finished stereo track, exactly as long as the scenes."""
    total = sum(s['T'] for s in scenes); n = int(round(total * SR))
    v = np.concatenate([np.frombuffer(s['pcm'], np.int16) for s in scenes]).astype(np.float32) / 32768
    v = resample_poly(v, 147, 80).astype(np.float32)[:n]; v = np.pad(v, (0, n - len(v)))      # 24000 -> 44100
    v = sosfilt(butter(2, 70, 'high', fs=SR, output='sos'), v); body = sosfilt(butter(1, [140, 320], 'band', fs=SR, output='sos'), v); v = v + 0.18 * body
    talk = np.abs(v) > 0.01; v = v / (np.sqrt((v[talk] ** 2).mean()) + 1e-9) * db(-16.2)
    env = uniform_filter1d((np.abs(v) > db(-42)).astype(np.float32), int(0.9 * SR)); duck = 1 - np.clip(env * 2.2, 0, 1)      # 1 in pauses, 0 while speaking
    duck = uniform_filter1d(duck, int(0.8 * SR))
    out = np.repeat(v[:, None], 2, 1)
    out += piano(key, total) * (db(-39) + (db(-29) - db(-39)) * duck)[:, None]
    t = 0.0; gate = np.zeros(n, np.float32)
    for i, s in enumerate(scenes):
        a, b = int(t * SR), int((t + s['T']) * SR)
        if s['pick'][0] in SEA: gate[a:b] = 1
        if i:
            p = paper_slide(i + len(key)) * db(-25); a = max(0, a - int(0.05 * SR)); m = min(len(p), n - a); out[a:a + m] += p[:m]
        t += s['T']
    if gate.any(): out += sea(total) * (uniform_filter1d(gate, int(1.6 * SR)) * db(-41) * (1 + 0.8 * duck))[:, None]
    # a gentle limiter, then a safe peak
    g = np.minimum(1, 0.70 / (np.abs(out).max(1) + 1e-9)); out *= uniform_filter1d(minimum_filter1d(g, 401), 201)[:, None]
    out = np.clip(out, -0.72, 0.72)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
