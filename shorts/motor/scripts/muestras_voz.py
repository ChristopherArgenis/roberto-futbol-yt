"""Muestras de voces locales y gratuitas con la misma frase → out/voces/*.wav y out/muestras-voz.mp4"""
import os, subprocess, wave
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from piper import PiperVoice, SynthesisConfig
from faster_whisper import WhisperModel
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
C = os.path.expanduser("~/.cache/roberto/")
T = "El Barça paga cincuenta y cinco millones por ti… y aun así no puedes jugar. Olmo entró al descanso… ¡y metió el gol de la victoria!"
F = ("highpass=f=70,equalizer=f=200:t=q:w=1:g=1.5,highshelf=f=7000:g=-4,"
     "acompressor=threshold=-20dB:ratio=2:attack=12:release=180,loudnorm=I=-16:TP=-1.5")
k = Kokoro(C + "kokoro.onnx", C + "voices.bin")
mez = lambda **m: sum(k.get_voice_style(n) * w for n, w in m.items())
# letra: (nombre, motor, voz, velocidad, tono)
M = {"A": ("Alex (la actual)", "k", mez(em_alex=1), 1.08, 1), "B": ("Santa", "k", mez(em_santa=1), 1.08, 1),
     "C": ("Alex juvenil", "k", mez(em_alex=.65, am_puck=.35), 1.05, 1.07), "D": ("Alex + Michael", "k", mez(em_alex=.65, am_michael=.35), 1.08, 1),
     "E": ("Ald, mexicana", "p", "es_MX-ald-medium", 1.0, 1), "F": ("Dave, de España", "p", "es_ES-davefx-medium", 1.0, 1)}
w = WhisperModel("small", device="cpu", compute_type="int8"); clips = []
for l, (n, mot, v, vel, tono) in M.items():
    r = f"out/voces/{l}.raw.wav"; o = f"out/voces/{l}.wav"
    if mot == "k":
        s, sr = k.create(T, voice=v, speed=vel / tono, lang="es-419"); sf.write(r, s, sr)
    else:
        with wave.open(r, "wb") as f: PiperVoice.load(f"{C}piper/{v}.onnx").synthesize_wav(T, f, syn_config=SynthesisConfig(length_scale=1 / vel))
        sr = sf.info(r).samplerate
    ton = f"asetrate={int(sr * tono)}," if tono != 1 else ""
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", r, "-af", ton + F + ",apad=pad_dur=0.7", "-ar", "44100", "-ac", "1", o], check=True); os.remove(r)
    pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", o, "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
    print(l, n, round(sf.info(o).duration, 1), "|", "".join(x.text for x in w.transcribe(pcm, language="es")[0]))
    t = "drawtext=fontfile=public/fonts/Inter-Black.otf:x=(w-text_w)/2"
    m = f"out/voces/{l}.mp4"; clips.append(m)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "color=0x14357A:s=720x720:r=30", "-i", o, "-vf",
        f"{t}:text='{l}':fontsize=300:y=170:fontcolor=0xDCA846,{t}:text='{n}':fontsize=54:y=500:fontcolor=0xF3EFE3", "-shortest", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", m], check=True)
open("out/voces/l.txt", "w").write("".join(f"file '{os.path.basename(c)}'\n" for c in clips))
subprocess.run("ffmpeg -v error -y -f concat -safe 0 -i out/voces/l.txt -c copy -movflags +faststart out/muestras-voz.mp4", shell=True, check=True)
