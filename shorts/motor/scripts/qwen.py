"""Voz de Roberto (Qwen3-TTS Base, Apache 2.0, local) a partir de voz-roberto/referencia.*
   ~/.cache/roberto/q/bin/python scripts/qwen.py 01 [semillas]
Graba el guion entero en una sola toma (mismo tono en todas las escenas) → out/crudo-voz/01/toma-S.wav.
"cola" es texto que se dice y luego se recorta, para que el final enlace con el inicio.
Después: python3 scripts/cortar.py 01 S   y   python3 scripts/voz.py 01"""
import json, os, re, sys, time, torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
V = sys.argv[1]; g = json.load(open(f"guiones/{V}.json")); assert g["aprobado"], "Guion sin aprobar"
txt = re.sub(r"\S+\{([^}]*)\}", r"\1", " ".join(g["escenas"])) + " " + g.get("cola", "")
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.bfloat16)
p = m.create_voice_clone_prompt(ref_audio="voz-roberto/referencia.wav", ref_text=open("voz-roberto/referencia.txt").read().strip())
os.makedirs(f"out/crudo-voz/{V}", exist_ok=True)
n = [int(x) for x in sys.argv[2:]] or [5]; torch.manual_seed(n[0]); a = time.time()
w, sr = m.generate_voice_clone(text=[txt] * len(n), language=["Spanish"] * len(n), voice_clone_prompt=p, max_new_tokens=900)
for i, x in zip(n, w): sf.write(f"out/crudo-voz/{V}/toma-{i}.wav", x, sr); print(i, round(len(x) / sr, 1), "s;", round(time.time() - a), "s de cálculo", flush=True)
