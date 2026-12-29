"""Hoja de control: cuadros en momentos clave de cada escena.  python3 scripts/hoja.py video salida"""
import json, subprocess, sys
V = json.load(open("src/voz-01.json")); P = [.1,.2,.15,.2,.2,.25,.2,.55,0]
f0 = 0; fs = []
for v, p in zip(V, P):
    n = round((v["dur"]+p)*30); fs += [f0+int(n*x) for x in (.12,.3,.6,.9)]; f0 += n
fs[-1] = f0-1
sel = "+".join(f"eq(n\\,{x})" for x in fs)
subprocess.run(["ffmpeg","-v","error","-y","-i",sys.argv[1],"-vf",f"select='{sel}',scale=300:-1,tile=12x3","-frames:v","1",sys.argv[2]],check=True); print(fs)
