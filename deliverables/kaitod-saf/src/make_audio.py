"""Music bed and effects, synthesised from sine and noise only. Narration is laid on top when a folder is given.
usage: make_audio.py scenes.json out.wav [voice-folder]"""
import sys, json, wave, numpy as np
from scipy.signal import butter, sosfilt
J=json.load(open(sys.argv[1])); T=J['total']; at={o['id']:o['s'] for o in J['scenes']}
class P:                                   # a moment on a scene's own clock; float() gives film time
    def __init__(s,o,x=0): s.o,s.x=o,x
    def __add__(s,y): return P(s.o,s.x+y)
    def __float__(s): w=s.o['warp']; return s.o['s']+float(np.interp(s.x,[p[0] for p in w],[p[1] for p in w]))
a={o['id']:P(o) for o in J['scenes']}
sr=48000; N=int(sr*T); rng=np.random.default_rng(7); M=np.zeros((N,2)); F=np.zeros((N,2))
bp=lambda x,a,b: sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
def add(B,x,s,g,pan=0.):
    i=int(float(s)*sr); x=x[:max(0,N-i)]; B[i:i+len(x),0]+=x*g*(1-pan); B[i:i+len(x),1]+=x*g*(1+pan)
U=lambda d: np.arange(int(d*sr))/sr
hz=lambda m: 440*2**((m-69)/12)
def mar(m,d=.5): u=U(d); f=hz(m); return (np.sin(2*np.pi*f*u)+.35*np.sin(2*np.pi*4*f*u)*np.exp(-u*30))*np.exp(-u*9)*np.minimum(u*600,1)
def bass(m,d=.42): u=U(d); f=hz(m); return np.tanh(1.6*np.sin(2*np.pi*f*u)+.4*np.sin(4*np.pi*f*u))*np.exp(-u*5)*np.minimum(u*300,1)
def kick(): u=U(.22); return np.sin(2*np.pi*(52*u+60*(1-np.exp(-u*34))/34))*np.exp(-u*16)
def shk(): u=U(.06); return bp(rng.standard_normal(len(u)),5000,11000)*np.exp(-u*70)
def clap(): u=U(.16); return bp(rng.standard_normal(len(u)),900,3800)*(np.exp(-u*32)+.6*np.exp(-((u-.02)/.006)**2))
# 120 BPM, original 4-chord loop in C (C Am F G) with a syncopated marimba figure
ch=[(48,[60,64,67,72]),(45,[57,60,64,69]),(41,[57,60,65,69]),(43,[59,62,67,71])]; b=.5
fz=float(a['eat']+4.3); quiet=[(at['hero']-.35,at['hero']+.35),(fz,at['loop'])]
def lvl(t):
    if any(a<=t<e for a,e in quiet): return 0
    if t<at['num']: return .8
    if at['ask']<=t<at['hero']: return .55
    if at['pct']<=t<float(a['pct']+.5): return .25
    return 1
drums=lambda t: at['num']<=t<at['ask'] or at['stall']<=t<fz or at['loop']<=t<at['pct'] or t>=at['end']
k=0
while k*b/2<T-1.6:
    t=k*b/2; g=lvl(t); bar=int(t//(4*b)); root,tri=ch[bar%4]; q=k%8
    if g:
        up12=12 if t>=at['loop'] else 0
        for st,ix in ((0,0),(2,2),(3,1),(5,3),(6,2)):
            if q==st: add(M,mar(tri[ix]+up12),t,.20*g,.25*(-1)**k)
        if q in (0,3,6): add(M,bass(root),t,.30*g)
        if drums(t):
            if q in (0,4): add(M,kick(),t,.5*g)
            if q in (2,6): add(M,clap(),t,.16*g)
            add(M,shk(),t,(.12 if k%2 else .06)*g,.3)
    k+=1
for m in (60,64,67,72): add(M,mar(m,1.6)*np.exp(U(1.6)*4),T-1.55,.16)
# effects, one per visible action
def whoosh(s,d=.45,g=.5,lo=300,hi=3000): u=np.linspace(0,1,int(d*sr)); add(F,bp(rng.standard_normal(len(u)),lo,hi)*np.sin(np.pi*u**1.5)**2,s,g)
def thud(s,g=.7,f=70): u=U(.4); add(F,np.sin(2*np.pi*(f*u+50*(1-np.exp(-u*20))/20))*np.exp(-u*10),s,g)
def pop(s,g=.35,f=420): u=U(.12); add(F,np.sin(2*np.pi*(f*u+f*3*u*u))*np.exp(-u*28),s,g)
def coin(s,g=.12): u=U(.5); f=rng.uniform(1900,2500); add(F,(np.sin(2*np.pi*f*u)+.6*np.sin(2*np.pi*f*1.51*u))*np.exp(-u*11),s,g,rng.uniform(-.4,.4))
def noise(s,d,lo,hi,g,fi=.1,fo=.2): u=U(d); add(F,bp(rng.standard_normal(len(u)),lo,hi)*np.minimum(u/fi,1)*np.minimum((d-u)/fo,1),s,g)
def drip(s,g=.4): u=U(.18); add(F,np.sin(2*np.pi*(500*u+2600*u*u))*np.exp(-u*20),s,g)
def sizzle(s,d,g): u=U(d); x=bp(rng.standard_normal(len(u)),2500,9000)*(.5+.5*np.abs(bp(rng.standard_normal(len(u)),4,24))*6); add(F,x*np.minimum(u/.2,1)*np.minimum((d-u)/.3,1),s,g)
noise(0,3.2,120,900,.38,.05,.3); thud(.02,.55)
u=U(1.1); add(F,np.sin(2*np.pi*(300*u+280*u*u))*(np.sin(2*np.pi*16*u)>0)*.5,a['num']+.1,.12); thud(a['num']+1.15,.6)
for i in range(16): noise(a['ask']+.25+i*.13,.1,300,1400,.22,.02,.05)
u=U(.7); add(F,np.sin(2*np.pi*(900*u-500*u*u))*np.minimum((.7-u)/.1,1),a['ask']+2.6,.14)
drip(a['hero']+.3,.55); thud(a['hero']+.32,.5,95); whoosh(a['hero']+2.25)
sizzle(a['stall']+.2,5.2,.13); pop(a['stall']+.9); [whoosh(a['stall']+2.75+i*.07,.3,.2,800,5000) for i in range(3)]
thud(a['sell']+.57,.8,60); [coin(a['sell']+2.1+i*.07) for i in range(7)]; [coin(a['sell']+2.35+i*.07,.06) for i in range(7)]; whoosh(a['sell']+4.3)
u=U(3.4); add(F,bp(np.sign(np.sin(2*np.pi*46*u+2*np.sin(2*np.pi*3*u)))+.3*rng.standard_normal(len(u)),50,500)*np.minimum(u/.3,1)*np.minimum((3.4-u)/.4,1),a['road'],.16)
for s in (.15,1.4,2.7): noise(a['refine']+s,.35,1200,6000,.2,.02,.25)
pop(a['refine']+.35); pop(a['refine']+3.35,.4,620); whoosh(a['refine']+5.3,.5,.6)
pop(a['fuel']+.6); [drip(a['fuel']+1.6+i*.16,.25) for i in range(5)]; noise(a['fuel']+3.7,2.3,150,1800,.6,1.4,.5)
noise(a['fly'],4.4,150,900,.25,.2,.5); pop(a['fly']+1.75,.4,700)
[pop(a['eat']+x,.25,300) for x in (.1,.35)]; pop(a['eat']+2.6,.4); sizzle(a['eat']+.1,4.1,.05)
noise(fz,.05,1500,7000,1.,.002,.03); thud(fz,.6,60)
for i in range(5): pop(a['loop']+.05+i*.4,.35,360*2**(i/6))
whoosh(a['loop']+5.7,.5,.6); thud(a['pct']+.5,.75,58); drip(a['pct']+1.1,.3)
noise(a['end']+.75,2.6,500,2400,.12,.1,.3)
if len(sys.argv)>3:
    import soundfile as sf
    from scipy.signal import resample_poly
    W=np.zeros(N)
    # start of each line on the film clock, seconds into its scene
    ST={'hook':[.05],'num':[.15],'ask':[.25,2.7],'hero':[.3],'stall':[.25,3.1],'sell':[.5,2.35],'road':[.25],'refine':[.25,3.75],'fuel':[.2,3.5],'fly':[.3,2.05],'eat':[.1,3.2,5.45],'loop':[.3,3.75],'pct':[.35,3.65],'end':[.15,2.6]}
    prev=0
    for k,ss in ST.items():
        for i,s0 in enumerate(ss):
            y,r=sf.read(f'{sys.argv[3]}/{k}-{i}.wav'); y=resample_poly(y,sr,r); y=sosfilt(butter(2,90,'high',fs=sr,output='sos'),y); y*=.16/np.sqrt(np.mean(y[np.abs(y)>.02]**2))
            q=int((at[k]+s0)*sr); print(f'{k}-{i} {q/sr:.2f}-{(q+len(y))/sr:.2f} gap {(q-prev)/sr:.2f}'); prev=q+len(y); W[q:q+len(y)]+=y[:N-q]
    e=(np.convolve(np.abs(W)[::480]>.01,np.ones(24),'same')>0).astype(float); e=np.convolve(e,np.ones(12)/12,'same'); duck=np.interp(np.arange(N),np.arange(len(e))*480,e)[:,None]
    n0=np.abs(M*.9+F).max(); x=(M*.9*(1-.62*duck)+F*(1-.55*duck))/n0*.62+W[:,None]*.95
else: x=M*.9+F
x=x/np.abs(x).max()*.8 if len(sys.argv)>3 else np.tanh(x/np.abs(x).max()*1.8)*.8; x[-int(.05*sr):]*=np.linspace(1,0,int(.05*sr))[:,None]
w=wave.open(sys.argv[2],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x*32767).astype('<i2').tobytes())
