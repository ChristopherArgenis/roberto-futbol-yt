"""Limpia la voz de scripts/qwen.py y mide el tiempo real de cada palabra (Whisper).
   python3 scripts/voz.py 01
En el guion, 55{cincuenta y cinco} se muestra "55" y se pronuncia lo de las llaves."""
import difflib, json, os, re, subprocess, sys, unicodedata
import numpy as np
import soundfile as sf
from faster_whisper import WhisperModel
from numeros import letras
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
V = sys.argv[1]; g = json.load(open(f"guiones/{V}.json"))
assert g["aprobado"], "Guion sin aprobar"
w = WhisperModel("small", device="cpu", compute_type="int8")
SIL = "silenceremove=start_periods=1:start_threshold=-45dB"
F = (f"highpass=f=60,{SIL},areverse,{SIL},areverse,apad=pad_dur=0.12,"
     "acompressor=threshold=-20dB:ratio=2:attack=12:release=180,loudnorm=I=-16:TP=-1.5")
norm = lambda s: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", letras(s).lower()).encode("ascii", "ignore").decode())
os.makedirs(f"public/voz/{V}", exist_ok=True); out = []
for i, e in enumerate(g["escenas"], 1):
    toks = [(m[1], m[2] or m[1]) for m in re.finditer(r"([^\s{]+)(?:\{([^}]*)\})?", e)]
    f = f"public/voz/{V}/{i}.wav"; r = f"out/crudo-voz/{V}/{i}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", r, "-af", F, "-ar", "44100", "-ac", "1", f], check=True)
    dur = sf.info(f).duration
    pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
    hw = [x for sg in w.transcribe(pcm, language="es", word_timestamps=True, beam_size=5)[0] for x in sg.words]
    # alinea por letras el texto conocido con lo que oyó Whisper
    a, own = "", []
    for n, (_, d) in enumerate(toks):
        c = norm(d); a += c; own += [n] * len(c)
    b, tb = "", []
    for x in hw:
        c = norm(x.word); b += c; tb += [x.start + (x.end - x.start) * j / max(len(c), 1) for j in range(len(c))]
    st = {}
    for m in difflib.SequenceMatcher(None, a, b, False).get_matching_blocks():
        for j in range(m.size):
            st.setdefault(own[m.a + j], tb[m.b + j])
    known = sorted(st.items()); t = []
    for n in range(len(toks)):
        if n in st: t.append(st[n]); continue
        p = max((q for q in known if q[0] < n), default=(-1, 0)); q = min((q for q in known if q[0] > n), default=(len(toks), dur))
        t.append(p[1] + (q[1] - p[1]) * (n - p[0]) / (q[0] - p[0]))
    for n in range(1, len(t)): t[n] = max(t[n], t[n - 1])
    out.append({"dur": round(dur, 3), "palabras": [{"t": x[0], "s": round(y, 2)} for x, y in zip(toks, t)]})
    print(i, round(dur, 2), f"{len(st)}/{len(toks)}", "|", "".join(x.word for x in hw))
json.dump(out, open(f"src/voz-{V}.json", "w"), ensure_ascii=False, indent=1)
print("total", sum(x["dur"] for x in out))
