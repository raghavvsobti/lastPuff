"""The narrator. Kokoro-82M (Apache 2.0), offline, with every clip cached on disk.

Model files (about 350 MB, not in the repo):
  https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0  (kokoro-v1.0.onnx, voices-v1.0.bin)
Set KOKORO_DIR to the folder which holds them. KOKORO_VOICE picks the speaker."""
import hashlib, os, re
import numpy as np

RATE = 24000
DIR = os.environ.get('KOKORO_DIR', '/home/claude/tts/kokoro')
VOICE = os.environ.get('KOKORO_VOICE', 'af_heart')
CACHE = os.environ.get('VOICE_CACHE', os.path.join(DIR, 'cache'))
_k = None

# How to say things the model reads wrongly. Never changes the caption, only the sound.
SAY = [(r'(\d+) ?°C', r'\1 degrees'), (r'\bSOS\b', 'S O S'), (r'\bCOPD\b', 'C O P D'), (r'\blozenge', 'lozzinge'), (r'\bDokha\b', 'Dohka'), (r'\bdokha\b', 'dohka'),
       (r'\bMidwakh\b', 'Midwahk'), (r'\bmidwakh\b', 'midwahk'), (r'[“”"]', '')]

def spoken(text):
    for pat, rep in SAY: text = re.sub(pat, rep, text)
    return text.strip()

def _trim(a, thr=0.004, pad=0.03):
    """Cuts the silence the model leaves at both ends, so pauses are set by the script."""
    hot = np.flatnonzero(np.abs(a) > thr)
    if not len(hot): return a
    p = int(pad * RATE)
    return a[max(0, hot[0] - p): hot[-1] + 3 * p]

def tts(text, speed=0.92):
    """16-bit mono PCM at RATE."""
    global _k
    text = spoken(text); speed = round(speed, 2)
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, hashlib.sha1(f'{VOICE}|{speed}|{text}'.encode()).hexdigest() + '.npy')
    if os.path.exists(path): return np.load(path).tobytes()
    if _k is None:
        from kokoro_onnx import Kokoro
        _k = Kokoro(os.path.join(DIR, 'kokoro-v1.0.onnx'), os.path.join(DIR, 'voices-v1.0.bin'))
    a, r = _k.create(text, voice=VOICE, speed=speed, lang='en-us' if VOICE[0] == 'a' else 'en-gb')
    assert r == RATE
    pcm = (np.clip(_trim(a), -1, 1) * 32767).astype(np.int16)
    np.save(path + '.tmp.npy', pcm); os.replace(path + '.tmp.npy', path)
    return pcm.tobytes()
