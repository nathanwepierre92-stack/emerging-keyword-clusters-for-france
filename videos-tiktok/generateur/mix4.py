import json, sys, numpy as np, soundfile as sf
name=sys.argv[1]; cams=json.loads(sys.argv[2]); booms=json.loads(sys.argv[3]); rings=json.loads(sys.argv[4]); thunks=json.loads(sys.argv[5]); slow=json.loads(sys.argv[6]) if len(sys.argv)>6 else []
v,sr=sf.read(f"out/{name}.voice.wav"); info=json.load(open(f"out/{name}.beats.json")); B=info["B"]; D=info["dur"]
v=v/max(1e-6,np.max(np.abs(v)))*0.8
n=int(D*sr); v=np.concatenate([v,np.zeros(max(0,n-len(v)))])[:n]
rng=np.random.default_rng(5)
def add(t,s,g):
    i=max(0,int(t*sr)); s=s[:len(v)-i]; v[i:i+len(s)]+=s*g
def whoosh(d=0.22):
    m=int(sr*d); x=rng.standard_normal(m); x=np.convolve(x,np.ones(16)/16,'same'); return x*np.sin(np.pi*np.arange(m)/m)**2*4
def boom(f=60,d=0.7):
    m=int(sr*d); t=np.arange(m)/sr; return np.tanh(2.5*np.sin(2*np.pi*(f*t-9*t*t)))*np.exp(-t*5)
def crack():
    m=int(sr*0.12); t=np.arange(m)/sr; return rng.standard_normal(m)*np.exp(-t*45)
def thunk():
    m=int(sr*0.2); t=np.arange(m)/sr; return (np.sin(2*np.pi*105*t)+0.5*rng.standard_normal(m))*np.exp(-t*28)
def ringf(d):
    m=int(sr*d); t=np.arange(m)/sr; return (np.sin(2*np.pi*2100*t)+0.6*np.sin(2*np.pi*2650*t))*(np.sin(2*np.pi*24*t)>0)*0.6
def ding():
    m=int(sr*0.6); t=np.arange(m)/sr; return (np.sin(2*np.pi*988*t)+0.5*np.sin(2*np.pi*1480*t))*np.exp(-t*7)
st=lambda i: B[i] if i else 0.0
en=lambda i: B[i+1] if i+1<len(B) else D
add(0,boom(62,0.9),0.95); add(0,crack(),0.6)           # impact fort d'entrée
for i,nc in enumerate(cams):
    for j in range(nc):
        t=st(i)+(en(i)-st(i))*j/nc
        if i in slow: add(t-0.1,whoosh(0.4),0.12)
        elif i or j: add(t-0.08,whoosh(),0.3); add(t,crack(),0.12)
for i in booms: add(st(i),boom(55,0.6),0.8)
for i,a,b in rings: add(st(i)+a*(en(i)-st(i)),ringf((b-a)*(en(i)-st(i))),0.45)
for i,a in thunks: add(st(i)+a*(en(i)-st(i)),thunk(),0.8)
add(B[-1],ding(),0.3)
sf.write(f"out/{name}.final.wav",np.stack([np.tanh(v*1.3)]*2,1),sr)
