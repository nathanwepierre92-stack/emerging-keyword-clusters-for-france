import sys, json, numpy as np, soundfile as sf
D,name=sys.argv[1],sys.argv[2]
v,sr=sf.read(f"{D}/out/{name}.voice.wav")
info=json.load(open(f"{D}/out/{name}.beats.json"))
def pop(f0=700,f1=280,d=0.08):
    n=int(sr*d); tt=np.arange(n)/sr; f=np.linspace(f0,f1,n)
    return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-tt*40)
p=pop()
for b in info["B"]:
    i=int(b*sr)
    if i+len(p)<len(v): v[i:i+len(p)]+=p*0.10
v=np.clip(v,-1,1)
sf.write(f"{D}/out/{name}.final.wav", np.stack([v,v],1), sr)
