# Miniaturas (primer cuadro, sin subtítulo):  bash scripts/mini.sh 05 04 ...
set -e; cd "$(dirname "$0")/.."
npx tsc; npx remotion bundle --out-dir /tmp/bmini --log=error
for n in "$@"; do echo "$n"; done | xargs -P2 -I{} sh -c 'npx remotion still /tmp/bmini Short{} ../miniaturas/$(basename ../videos/{}-*.mp4 .mp4).png --frame=0 --props="{\"mini\":true}" --log=error'
