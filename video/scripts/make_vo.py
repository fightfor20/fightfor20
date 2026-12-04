"""Generate narrator VO with Kokoro (offline TTS).
Model files: download kokoro-v1.0.int8.onnx + voices-v1.0.bin from
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
and set KOKORO_DIR (default: ./.kokoro). Writes public/audio/vo/*.wav and src/vo.json.
"""
import json, os, pathlib
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

ROOT = pathlib.Path(__file__).resolve().parent.parent
KDIR = pathlib.Path(os.environ.get("KOKORO_DIR", ROOT / ".kokoro"))
VOICE, SPEED, LANG = "bm_george", 0.9, "en-gb"

LINES = {
    "s0": "Brad runs a restaurant in Canada. He would like to give us his money.",
    "s1": "John asked the engineer he'd shipped the product with. Privately. One person. A small, quiet question.",
    "s2": "The quiet question was now a public question. This was called broader visibility.",
    "s3": "This was a good answer. It was just not an answer to the question. The question was: what would it take?",
    "s4": "Steve is a senior software engineer. John asked him for an engineering opinion. This is Steve's reply, in full.",
    "s5": "John had already sent it to the channel. The channel is where it started.",
    "s9": "All he needed was low, medium, or high.",
}

k = Kokoro(str(KDIR / "kokoro-v1.0.int8.onnx"), str(KDIR / "voices-v1.0.bin"))
out, meta = ROOT / "public/audio/vo", {}
out.mkdir(parents=True, exist_ok=True)
for key, text in LINES.items():
    # Render sentence by sentence so pauses between sentences are controlled and
    # caption chunks can be timed exactly.
    parts = [p.strip() for p in text.replace("? ", "?|").replace(". ", ".|").split("|") if p.strip()]
    audio, chunks, t = [], [], 0.0
    for i, p in enumerate(parts):
        s, sr = k.create(p, voice=VOICE, speed=SPEED, lang=LANG)
        s = np.trim_zeros(np.where(np.abs(s) < 1e-3, 0, s)) if False else s
        gap = np.zeros(int(sr * (0.38 if i < len(parts) - 1 else 0.0)), dtype=np.float32)
        chunks.append({"text": p, "start": round(t, 3), "end": round(t + len(s) / sr, 3)})
        audio += [s, gap]
        t += (len(s) + len(gap)) / sr
    a = np.concatenate(audio)
    a = a / max(1e-6, np.abs(a).max()) * 0.89
    sf.write(out / f"{key}.wav", a, sr)
    meta[key] = {"text": text, "duration": round(len(a) / sr, 3), "chunks": chunks}
    print(key, meta[key]["duration"])
(ROOT / "src/vo.json").write_text(json.dumps(meta, indent=2))
