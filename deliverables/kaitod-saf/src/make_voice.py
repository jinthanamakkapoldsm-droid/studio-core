"""Synthetic Thai narration (pythaitts, MakHamTTS Paradee, offline). usage: make_voice.py voice.json outdir"""
import sys, json, os, numpy as np, soundfile as sf
from pythaitts import TTS
V=json.load(open(sys.argv[1])); out=sys.argv[2]; os.makedirs(out,exist_ok=True); t=TTS(pretrained='makham_paradee'); D={}
for k,ls in V.items():
    for i,x in enumerate(ls):
        f=f'{out}/{k}-{i}.wav'; t.tts(x,filename=f); y,sr=sf.read(f)
        on=np.where(np.abs(y)>.012)[0]; y=y[max(0,on[0]-int(.03*sr)):on[-1]+int(.08*sr)]; sf.write(f,y,sr); D[f'{k}-{i}']=round(len(y)/sr,3)
json.dump(D,open(f'{out}/dur.json','w'),indent=1); print(D,sum(D.values()))
