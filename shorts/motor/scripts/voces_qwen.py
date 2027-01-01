"""Voces diseñadas por descripción (Qwen3-TTS, Apache 2.0, local). Con ~/.cache/roberto/q/bin/python."""
import os, sys, time, torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
T = "El Barça paga cincuenta y cinco millones por ti… ¡y aun así no puedes jugar! Olmo entró al descanso… ¡y metió el gol de la victoria!"
D = {
 "1": "Voz masculina adulta de un hombre mexicano de 25 años, tono medio, barítono ligero, timbre claramente varonil, nunca infantil. Habla ágil, con energía y emoción, como un youtuber de fútbol que cuenta algo increíble.",
 "2": "Voz masculina adulta de un hombre mexicano de 27 años, barítono cálido y varonil, tono medio-grave. Conversacional, natural y con una sonrisa en la voz, como quien le cuenta una historia a un amigo; no suena a locutor.",
 "3": "Narrador masculino latinoamericano de unos 30 años, voz grave, profunda e intrigante. Ritmo ágil, pausas dramáticas y mucha expresividad, como un documental deportivo.",
 "4": "Comentarista de fútbol latinoamericano de unos 28 años, voz potente y apasionada, muy expresivo; empieza con intriga y termina gritando de alegría el gol.",
}
D = {k: v for k, v in D.items() if k in (sys.argv[1:] or D)}
torch.manual_seed(11); a = time.time()
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.bfloat16)
print("carga", time.time() - a, flush=True)
w, sr = m.generate_voice_design(text=[T] * len(D), instruct=list(D.values()), language=["Spanish"] * len(D), max_new_tokens=260)
for k, x in zip(D, w): sf.write(f"out/voces2/{k}.raw.wav", x, sr); print(k, len(x) / sr, flush=True)
print("total", time.time() - a)
