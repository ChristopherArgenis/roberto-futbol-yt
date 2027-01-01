# Motor de los Shorts (Remotion, todo local y gratis)

1. `npm install` y `pip install faster-whisper soundfile numpy`; en un entorno aparte, `pip install qwen-tts`
2. `python3 scripts/audio.py` (música y efectos propios). Voz: `qwen.py 01 5` (con el entorno de `qwen-tts`), `cortar.py 01 5 45.06` y `voz.py 01`
3. `npx remotion render Short01 out/crudo.mp4 --crf=18` (o `Short02`; su voz es la toma 5, sin corte manual)
4. `python3 scripts/hoja.py 01 out/crudo.mp4 out/hoja.png` para revisar

La voz solo se genera si el guion en `guiones/` dice `"aprobado": true`. Tipografía: Inter (OFL 1.1).

Voz de Roberto: elegida por el dueño el 2026-12-31 (muestra 2, "Amigo que te cuenta"). Es sintética, diseñada con
Qwen3-TTS (Apache 2.0); la referencia está en `voz-roberto/`.
