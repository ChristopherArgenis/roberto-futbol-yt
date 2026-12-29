# Motor de los Shorts (Remotion, todo local y gratis)

1. `npm install` y `pip install kokoro-onnx faster-whisper soundfile`
2. `python3 scripts/audio.py` (música y efectos propios) y `python3 scripts/voz.py 01` (voz y tiempos)
3. `npx remotion render Short01 out/crudo.mp4 --crf=18`
4. `python3 scripts/hoja.py out/crudo.mp4 out/hoja.png` para revisar

La voz solo se genera si el guion en `guiones/` dice `"aprobado": true`. Tipografía: Inter (OFL 1.1).
