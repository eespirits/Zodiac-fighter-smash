# python3 timeline.py <skit> -> out/<skit>.voice.wav + out/<skit>.json (line times, mouth envelope)
import json,subprocess,sys,numpy as np,wave
n=sys.argv[1];S=json.load(open('skits.json'))[n];sr=44100;L=S['lines']
def load(f,af='anull'):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af',af,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
draft=S.get('draft');a=np.zeros(sr*60) if draft else load(f'audio/{n}.mp3')
deep=None if draft else load(f'audio/{n}.mp3','asetrate=44100*0.66,aresample=44100,atempo=1.42,bass=g=6')
if deep is not None:deep=np.interp(np.arange(len(a))*len(deep)/len(a),np.arange(len(deep)),deep)
t=.12;out=np.zeros(sr*60);lines=[];GAP=.16
for li,l in enumerate(L):
    t0=t;t+=S.get('hold',{}).get(str(li),0) # hold = silent beat on screen before the line
    s0,e0=l[0][0],l[-1][1];ch=[]
    for c in l:
        i,j=int(c[0]*sr),int(c[1]*sr);who=c[3] if len(c)>3 else None
        src=deep if who=='puppy' and deep is not None else a
        if len(c)>4: # 5th item = another take: audio/<name>.mp3, matched to this skit's voice level
            src=load(f'audio/{c[4]}.mp3');src=src*np.percentile(np.abs(a),99.5)/np.percentile(np.abs(src),99.5)
        seg=src[i:j].copy();k=min(300,len(seg)//2)
        if k:seg[:k]*=np.linspace(0,1,k);seg[-k:]*=np.linspace(1,0,k)
        o=int((t+c[0]-s0)*sr);out[o:o+len(seg)]+=seg;ch.append(dict(s=t+c[0]-s0,text=c[2],who=who))
    lines.append(dict(start=t0,end=t+e0-s0,chunks=ch));t+=e0-s0+GAP
dur=round((t-GAP+.22)*30)/30;out=out[:int(dur*sr)]
if draft:
    x=np.arange(len(out))/sr;out=sum(((x>=l['start'])&(x<l['end'])) for l in lines)*np.abs(np.sin(x*17))*.3
p=max(1e-6,np.percentile(np.abs(out),99.5));out*=.8/p if not draft else 1
h=sr//30;env=[float(np.sqrt(np.mean(out[i*h:(i+1)*h]**2))) if len(out[i*h:(i+1)*h]) else 0 for i in range(int(dur*30)+1)];m=np.percentile(env,92);env=[min(1,max(0,(e/m-.08))) for e in env]
json.dump(dict(name=n,dur=dur,lines=lines,env=env,draft=bool(draft)),open(f'out/{n}.json','w'))
w=wave.open(f'out/{n}.voice.wav','wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((np.clip(out,-1,1)*32000).astype('<i2').tobytes());w.close();print(n,'length',dur)
