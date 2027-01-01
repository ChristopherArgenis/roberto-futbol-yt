# Render final de un Short:  bash scripts/render.sh 03 03-tabla-laliga-cierre-2026
set -e; cd "$(dirname "$0")/.."
npx tsc; npx remotion bundle --out-dir /tmp/b$1 --log=error
npx remotion render /tmp/b$1 Short$1 out/crudo$1.mp4 --concurrency=4 --crf=18 --log=error
ffmpeg -v error -y -i out/crudo$1.mp4 -c:v copy -af "volume=-0.5dB,alimiter=limit=0.8:level=false" -c:a aac -b:a 192k -ar 48000 -movflags +faststart ../videos/$2.mp4
python3 scripts/hoja.py $1 out/crudo$1.mp4 out/h$1.png
