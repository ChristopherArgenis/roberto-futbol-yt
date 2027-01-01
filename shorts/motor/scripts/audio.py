"""Música y efectos originales, sintetizados con numpy (sin derechos de terceros)."""
import numpy as np, soundfile as sf, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")); R = 44100; rng = np.random.default_rng(7)
t = lambda d: np.arange(int(R * d)) / R
def env(d, a, r): x = t(d); return np.minimum(x / a, 1) * np.exp(-x * r)
def low(x, n): return np.convolve(x, np.ones(n) / n, "same")
def save(n, x, p=.8): sf.write(f"public/audio/{n}.wav", x / np.abs(x).max() * p, R)
kick = lambda: np.sin(2*np.pi*(45*t(.35) + 9*(1-np.exp(-t(.35)*28)))) * env(.35, .002, 11)
hat = lambda: np.diff(rng.normal(size=int(R*.06)+1)) * env(.06, .001, 70)
clap = lambda: low(rng.normal(size=int(R*.2)), 5) * env(.2, .002, 24)
B = 60/112; bars = 8; N = int(R*B*4*bars); m = np.zeros(N)
def mix(x, at, v):
    i = int(at*R) % N; e = min(len(x), N-i); m[i:i+e] += x[:e]*v; m[:len(x)-e] += x[e:]*v
hz = lambda n: 440*2**((n-69)/12)
def plk(n, d, r=6): x=t(d); return sum(np.sin(2*np.pi*hz(n)*h*x)/h**1.6 for h in range(1,6))*env(d,.004,r)
ch = [(45,(57,60,64)),(41,(57,60,65)),(48,(55,60,64)),(43,(55,59,62))]
for b in range(bars):
    root, c = ch[b % 4]; s = b*4*B
    for q in range(4):
        mix(kick(), s+q*B, .9)
        mix(hat(), s+(q+.5)*B, .10)
        if q % 2: mix(clap(), s+q*B, .5)
    for e in range(8):
        mix(plk(root, .3, 9), s+e*B/2, .34 if e % 2 else .2)
        mix(plk(c[[0,1,2,1,2,0,1,2][e]]+12, .5), s+e*B/2, .11)
save("musica", m, .7)
x = t(.45); n = rng.normal(size=len(x)); save("whoosh", low(n, 12)*np.sin(np.pi*x/.45)**2)
x = t(.14); save("pop", np.sin(2*np.pi*(380*x+1800*x*x))*env(.14,.002,26))
save("ding", (plk(88,1.1,4)+.6*plk(95,1.1,5)))
x = t(.6); save("reja", sum(np.sin(2*np.pi*f*x)*np.exp(-x*d) for f,d in [(113,9),(367,12),(811,16),(1493,22)])+.5*low(rng.normal(size=len(x)),4)*np.exp(-x*30))
x = t(.35); save("error", np.sign(np.sin(2*np.pi*(170-90*x)*x))*env(.35,.004,7), .5)
d=2.6; x = t(d); n = low(rng.normal(size=len(x)),9)-low(rng.normal(size=len(x)),60); save("publico", n*np.minimum(x/.25,1)*np.exp(-np.maximum(x-.9,0)*1.7)*(1+.25*np.sin(2*np.pi*5*x)))
x = t(.7); save("silbato", np.sin(2*np.pi*2900*x+6*np.sin(2*np.pi*32*x))*np.minimum(x/.02,1)*np.minimum((.7-x)/.05,1), .5)
d=6; n=rng.normal(size=int(R*d)); f=np.fft.rfft(n); q=np.fft.rfftfreq(len(n),1/R); save("lluvia", np.fft.irfft(f*np.clip(q/400,0,1)/(1+(q/2500)**2), len(n)), .6)  # ruido periódico: bucle sin corte
