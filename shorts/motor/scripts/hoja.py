"""Hoja de control: cuadros en momentos clave de cada escena.  python3 scripts/hoja.py 01 video salida"""
import json, re, subprocess, sys
V = json.load(open(f"src/voz-{sys.argv[1]}.json")); P = json.loads(re.search(r"PAUSA = (\[.*?\])", open(f"src/Short{sys.argv[1]}.tsx").read())[1])
f0 = 0; fs = []
for v, p in zip(V, P):
    n = round((v["dur"]+p)*30); fs += [f0+int(n*x) for x in (.12,.3,.6,.9)]; f0 += n
fs[-1] = f0-1
sel = "+".join(f"eq(n\\,{x})" for x in fs)
subprocess.run(["ffmpeg","-v","error","-y","-i",sys.argv[2],"-vf",f"select='{sel}',scale=300:-1,tile=12x3","-frames:v","1",sys.argv[3]],check=True); print(fs)
