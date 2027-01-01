"""Parte una toma en escenas, cortando en el silencio entre ellas.  python3 scripts/cortar.py 01 5 [fin]
"fin" (segundos) fija a mano el corte final si la última palabra va pegada a la cola."""
import difflib, json, os, re, subprocess, sys, unicodedata
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel
from numeros import letras
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
V, S = sys.argv[1:3]; g = json.load(open(f"guiones/{V}.json")); D = f"out/crudo-voz/{V}/"
norm = lambda s: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", letras(s).lower()).encode("ascii", "ignore").decode())
x, sr = sf.read(D + f"toma-{S}.wav")
pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", D + f"toma-{S}.wav", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
hw = [w for s in WhisperModel("small", device="cpu", compute_type="int8").transcribe(pcm, language="es", word_timestamps=True)[0] for w in s.words]
print("".join(w.word for w in hw))
b, t0, t1 = "", [], []
for w in hw:
    c = norm(w.word); b += c; t0 += [w.start] * len(c); t1 += [w.end] * len(c)
a, lim = "", []
for e in g["escenas"]:
    a += norm(re.sub(r"\S+\{([^}]*)\}", r"\1", e)); lim.append(len(a))
a += norm(g.get("cola", ""))
par = {}
for m in difflib.SequenceMatcher(None, a, b, False).get_matching_blocks():
    for j in range(m.size): par[m.a + j] = m.b + j
h = int(sr * .02); rms = np.sqrt(np.convolve(x ** 2, np.ones(h) / h, "same")); cortes = [0]
for L in lim:
    i = max(k for k in par if k < L); d = min((k for k in par if k >= L), default=None)
    if d is None: cortes.append(len(x)); continue
    lo, hi = int((t1[par[i]] - .15) * sr), int((t0[par[d]] + .15) * sr)
    cortes.append(lo + int(rms[lo:hi].argmin()))
if len(sys.argv) > 3: cortes[-1] = int(float(sys.argv[3]) * sr)
for n in range(len(lim)):
    y = x[cortes[n]:cortes[n + 1]].copy(); f = int(.008 * sr); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    sf.write(D + f"{n + 1}.wav", y, sr)
    p = y; f0 = []
    w = int(sr * .06)
    for q in range(0, len(p) - w, w // 2):
        z = p[q:q + w]
        if np.sqrt((z ** 2).mean()) < .03: continue
        r = np.correlate(z - z.mean(), z - z.mean(), "full")[w - 1:]; l = int(sr / 400) + r[int(sr / 400):int(sr / 70)].argmax()
        if r[l] > .5 * r[0]: f0.append(sr / l)
    print(n + 1, f"{len(y) / sr:.2f}s", f"{np.median(f0):.0f}Hz")
