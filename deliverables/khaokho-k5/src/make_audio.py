"""Synthesised sound only (noise and sine): wind, footsteps, whooshes, one low hit. usage: make_audio.py out.wav"""
import sys, wave, numpy as np
from scipy.signal import butter, sosfilt
sr=48000; N=sr*32; t=np.arange(N)/sr; rng=np.random.default_rng(5)
bp=lambda x,a,b,o=2: sosfilt(butter(o,[a,b],'band',fs=sr,output='sos'),x)
env=lambda pts: np.interp(t,*zip(*pts))
L=np.zeros(N); Rr=np.zeros(N)
def add(x,s,g,pan=0.):
    i=int(s*sr); x=x[:max(0,N-i)]; L[i:i+len(x)]+=x*g*(1-pan); Rr[i:i+len(x)]+=x*g*(1+pan)
lvl=env([(0,.35),(2.6,.5),(3,.8),(8,.5),(14,.6),(19.8,1.15),(20.4,1.4),(22.6,1.1),(23.2,.35),(27,.25),(30.8,.2),(32,0)])
for ch in (L,Rr):                                  # wind: two noise bands that swell slowly
    a=rng.uniform(0,6.28,4); gust=1+.35*np.sin(.9*t+a[0])+.25*np.sin(2.1*t+a[1])
    ch+=lvl*(.30*gust*bp(rng.standard_normal(N),180,700)+.10*(1+.6*np.sin(1.3*t+a[2]))*bp(rng.standard_normal(N),900,2600))
def step(v):                                        # heel then toe on gravel
    n=int(.13*sr); u=np.arange(n)/sr; x=rng.standard_normal(n)
    return v*(1.1*bp(x,140,420)*np.exp(-u*55)+.8*bp(x,1500,5200)*(np.exp(-u*60)+.6*np.exp(-((u-.05)/.012)**2)))
s,i=8.05,0
while s<19.95:
    cad=2.5 if s<14 else 2.5+.7*min((s-14)/4,1)    # quicker, heavier on the last kilometre
    add(step((.85 if s<14 else 1.1)*rng.uniform(.8,1.1)),s,.62,.16*(-1)**i); s+=1/cad*rng.uniform(.98,1.02); i+=1
def whoosh(d,g,at):
    n=int(d*sr); u=np.linspace(0,1,n); add(bp(rng.standard_normal(n),350,3200)*np.sin(np.pi*u**1.6)**2,at,g)
whoosh(.7,.75,2.55); whoosh(.5,.45,26.5)
n=int(.6*sr); u=np.arange(n)/sr; add(bp(rng.standard_normal(n),110,900)*np.exp(-u*9),.2,1.0)   # wall lands
n=int(2.4*sr); u=np.arange(n)/sr                                                                # summit
add((np.sin(2*np.pi*(72*u+30*(1-np.exp(-u*9))/9))*.8+.35*np.sin(2*np.pi*144*u))*np.exp(-u*2.2)*np.minimum(u*200,1),20.03,.75)
x=np.stack([L,Rr],1); x=np.tanh(x/np.abs(x).max()*1.5)*.8
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x*32767).astype('<i2').tobytes())
