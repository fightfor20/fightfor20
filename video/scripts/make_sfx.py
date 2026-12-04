"""Synthesize every sound effect + music bed from scratch (no samples)."""
import pathlib
import numpy as np, soundfile as sf

SR = 44100
OUT = pathlib.Path(__file__).resolve().parent.parent / "public/audio/sfx"
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)

def t(d): return np.arange(int(SR * d)) / SR
def env(n, a=0.002, r=0.05):
    x = np.arange(n) / SR
    e = np.minimum(1, x / max(a, 1e-4)) * np.exp(-x / r)
    return e
def lp(x, k):  # one-pole lowpass, k in (0,1]
    y = np.zeros_like(x); acc = 0.0
    for i, v in enumerate(x):
        acc += k * (v - acc); y[i] = acc
    return y
def save(name, x, peak=0.9):
    x = x / max(1e-9, np.abs(x).max()) * peak
    sf.write(OUT / f"{name}.wav", x.astype(np.float32), SR)

# Keyboard click: short filtered noise tick + tiny body thump
for i in range(4):
    n = int(SR * 0.05)
    noise = rng.standard_normal(n) * env(n, 0.0005, 0.006)
    hp = noise - lp(noise, 0.25)
    body = np.sin(2 * np.pi * (180 + 30 * i) * t(0.05)) * env(n, 0.001, 0.01) * 0.4
    save(f"key{i}", hp + body, 0.5)

# Error thunk: low, soft, short
x = t(0.35)
thunk = np.sin(2 * np.pi * (95 - 30 * x) * x) * env(len(x), 0.004, 0.09)
thunk += lp(rng.standard_normal(len(x)), 0.05) * env(len(x), 0.002, 0.03) * 0.6
save("thunk", thunk, 0.8)

# Message pop: quick upward blip (generic, not any product's sound)
x = t(0.12)
f = 600 + 900 * (x / 0.12)
pop = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(x), 0.002, 0.03)
save("pop", pop, 0.55)

# Soft whoosh (email send) and phone whoosh (shorter, brighter)
def whoosh(d, k0, k1, peak):
    n = int(SR * d); x = np.arange(n) / n
    noise = rng.standard_normal(n); y = np.zeros(n); acc = 0.0
    ks = k0 + (k1 - k0) * np.sin(np.pi * x) ** 2
    for i in range(n):
        acc += ks[i] * (noise[i] - acc); y[i] = acc
    save_env = np.sin(np.pi * x) ** 1.5
    return y * save_env
save("whoosh", whoosh(0.7, 0.01, 0.12, 0.5), 0.5)
save("phone", whoosh(0.4, 0.03, 0.3, 0.5), 0.5)

# Clock tick loop: 2 seconds, tick-tock (1 per second each)
loop = np.zeros(int(SR * 2.0))
for k, (pos, fr) in enumerate([(0.0, 3200), (1.0, 2600)]):
    n = int(SR * 0.03); s = int(SR * pos)
    tk = rng.standard_normal(n) * env(n, 0.0003, 0.004)
    tk = (tk - lp(tk, 0.3)) + np.sin(2 * np.pi * fr * t(0.03)) * env(n, 0.0003, 0.003) * 0.5
    loop[s:s + n] += tk
save("tick", loop, 0.6)

# Orchestral sting: brass/string-like stack + low hit, swell then ring out
d = 3.2; x = t(d)
chord = [65.41, 130.81, 155.56, 196.00, 261.63, 311.13, 392.00]  # C minor
sting = np.zeros(len(x))
for j, f0 in enumerate(chord):
    vib = 1 + 0.004 * np.sin(2 * np.pi * 5.2 * x + j)
    ph = 2 * np.pi * np.cumsum(f0 * vib) / SR
    saw = sum(np.sin(h * ph) / h for h in range(1, 9))
    sting += saw * (0.9 if f0 < 100 else 0.5)
sting = lp(sting, 0.08)
amp = np.minimum(1, x / 0.03) * (0.55 + 0.45 * np.exp(-x / 0.25)) * np.exp(-np.maximum(0, x - 0.6) / 0.9)
sting *= amp
hit = np.sin(2 * np.pi * (70 - 25 * x) * x) * np.exp(-x / 0.35) * 2.2
hit += lp(rng.standard_normal(len(x)), 0.04) * np.exp(-x / 0.08) * 1.5
save("sting", sting + hit, 0.9)

# Muzak loop: soft electric-piano bossa progression, 8 bars @ 100 bpm (~19.2s)
bpm = 100; beat = 60 / bpm; bars = 8
L = int(SR * beat * 4 * bars); mz = np.zeros(L)
def note(f, start, dur, vel=0.3, bright=4):
    s = int(SR * start); n = int(SR * dur)
    if s >= L: return
    n = min(n, L - s); x = np.arange(n) / SR
    tone = sum(np.sin(2 * np.pi * f * h * x) * (0.6 ** (h - 1)) for h in range(1, bright + 1))
    tone += 0.15 * np.sin(2 * np.pi * f * 14 * x) * np.exp(-x / 0.02)  # tine
    mz[s:s + n] += tone * vel * np.minimum(1, x / 0.005) * np.exp(-x / 0.9)
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
prog = [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 60, 64, 67],
        [62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [60, 64, 67, 71]]
bass = [38, 43, 36, 45, 38, 43, 36, 36]
for b, ch in enumerate(prog):
    t0 = b * 4 * beat
    for off in [0, 1.5, 2.5, 3.5]:
        for m in ch: note(mid(m), t0 + off * beat, beat * 1.2, 0.08)
    note(mid(bass[b]), t0, beat * 1.4, 0.35, 2); note(mid(bass[b] + 7), t0 + 2 * beat, beat * 1.4, 0.3, 2)
    mel = [ch[3] + 2, ch[2] + 12, ch[3], ch[1] + 12]
    for i, m in enumerate(mel): note(mid(m), t0 + i * beat, beat * 0.9, 0.07, 3)
# shaker
for i in range(int(bars * 8)):
    n = int(SR * 0.05); s = int(i * beat / 2 * SR)
    sh = rng.standard_normal(n); sh = (sh - lp(sh, 0.4)) * env(n, 0.004, 0.015) * (0.05 if i % 2 else 0.08)
    mz[s:s + n] += sh[: max(0, min(n, L - s))]
save("muzak", lp(mz, 0.35), 0.6)
print("sfx written to", OUT)
