import sys, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
kdir, D = sys.argv[1], sys.argv[2]
names = sys.argv[3:]
k = Kokoro(f"{kdir}/kokoro-v1.0.onnx", f"{kdir}/voices-v1.0.bin")
N = json.load(open(f"{D}/narration.json"))
for name in names:
    sr = 24000; lead = 0.12; gap = 0.18
    parts = [np.zeros(int(sr*lead))]; t = lead; B = []; E = []
    for txt in N[name]:
        s, sr = k.create(txt, voice="pm_santa", speed=1.15, lang="fr-fr")
        a = np.abs(s) > 0.01; idx = np.where(a)[0]
        s = s[max(0, idx[0]-240): idx[-1]+600]
        B.append(round(t, 3)); t += len(s)/sr; E.append(round(t, 3))
        parts += [s, np.zeros(int(sr*gap))]; t += gap
    tail = 1.1; parts.append(np.zeros(int(sr*tail)))
    v = np.concatenate(parts); v = v/np.max(np.abs(v))*0.89
    sf.write(f"{D}/out/{name}.voice.wav", v, sr)
    json.dump({"B": B, "E": E, "dur": round(len(v)/sr, 3)}, open(f"{D}/out/{name}.beats.json", "w"))
    print(name, "durée", round(len(v)/sr, 1), "s")
