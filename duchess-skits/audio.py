# python3 audio.py <skit>  -> out/<skit>.wav : voice + original synth music + sound effects
import json,sys,wave,numpy as np
n=sys.argv[1];J=json.load(open(f'out/{n}.json'));sr=44100;D=J['dur'];N=int(D*sr);rs=np.random.RandomState(3);LN=J['lines']
T=lambda d:np.arange(int(d*sr))/sr
f=lambda m:440*2**((m-69)/12)
lp=lambda s,k:np.convolve(s,np.ones(k)/k,'same')
nz=lambda d:rs.randn(int(d*sr))
sweep=lambda a,b,d:np.sin(2*np.pi*np.cumsum(a*(b/a)**(T(d)/d))/sr)
def add(b,t,s,g=1):
    i=int(t*sr)
    if i<0:s=s[-i:];i=0
    if i<len(b):s=s[:len(b)-i];b[i:i+len(s)]+=s*g
def pluck(m,d=.35):t=T(d);return (np.sin(2*np.pi*f(m)*t)+.35*np.sin(2*np.pi*f(m)*4*t)*np.exp(-28*t))*np.exp(-9*t)*np.minimum(1,t*600)
def skank(ms):t=T(.12);return lp(sum(np.sign(np.sin(2*np.pi*f(m)*t)) for m in ms)/len(ms),9)*np.exp(-22*t)
def bass(m,d):t=T(d);return np.tanh(1.8*np.sin(2*np.pi*f(m)*t))*np.exp(-3.5*t)*np.minimum(1,t*200)*np.minimum(1,(d-t)*60)
def kick():t=T(.22);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-32*t))))*np.exp(-14*t)
def rim():t=T(.06);return (np.sin(2*np.pi*1700*t)+.6*rs.randn(len(t)))*np.exp(-75*t)
def shk():t=T(.05);return np.diff(rs.randn(len(t)),append=0)*np.exp(-70*t)
def env(s,a=.01,r=.05):t=np.arange(len(s))/sr;return s*np.minimum(1,t/a)*np.minimum(1,(len(s)/sr-t)/r)
def bone(m,d):
    t=T(d);w=f(m)*(1+.012*np.sin(2*np.pi*6*t));p=np.cumsum(w)/sr;return env(lp(2*(p%1)-1,14),.03,.08)
FX={
'pop':lambda:sweep(380,900,.08)*np.exp(-25*T(.08)),
'boing':lambda:np.sin(2*np.pi*np.cumsum(190+110*np.sin(2*np.pi*13*T(.5))*np.exp(-5*T(.5)))/sr)*np.exp(-6*T(.5)),
'whoosh':lambda:lp(nz(.35),7)*np.sin(np.pi*T(.35)/.35)**2*2.2,
'ding':lambda:(np.sin(2*np.pi*1318*T(.8))+.5*np.sin(2*np.pi*2637*T(.8)))*np.exp(-6*T(.8)),
'choir':lambda:env(sum(np.sin(2*np.pi*f(m)*T(1.6)+.6*np.sin(2*np.pi*5*T(1.6))) for m in(72,76,79,84))/4,.25,.5),
'cash':lambda:np.concatenate([np.diff(nz(.07),append=0)*np.exp(-30*T(.07)),(np.sin(2*np.pi*2093*T(.5))+np.sin(2*np.pi*2637*T(.5)))*.5*np.exp(-8*T(.5))]),
'cheer':lambda:env(lp(nz(1.2),3)*(.6+.4*np.sin(2*np.pi*9*T(1.2))),.1,.4)*.7,
'clap':lambda:np.concatenate([lp(nz(.09),3)*np.exp(-45*T(.09))*2,np.zeros(int(.196*sr))]),
'chew':lambda:np.concatenate([lp(nz(.08),5)*np.exp(-30*T(.08))*2.2,np.zeros(int(.09*sr))]),
'splash':lambda:lp(nz(.8),4)*np.exp(-5*T(.8))*2.4+sweep(300,90,.8)*np.exp(-9*T(.8))*.5,
'crash':lambda:np.tanh(3*(lp(nz(1.3),8)*np.exp(-4*T(1.3))*2.5+np.sin(2*np.pi*(45*T(1.3)+8*(1-np.exp(-18*T(1.3)))))*np.exp(-5*T(1.3)))+np.diff(nz(1.3),append=0)*np.exp(-7*T(1.3))),
'whistle':lambda:np.concatenate([env(np.sin(2*np.pi*(f(m)*T(.17)+.3*np.sin(2*np.pi*7*T(.17)))),.02,.04) for m in(88,91,95,91,93,88)]),
'dun':lambda:env(bone(38,.9)+bone(32,.9),.01,.4)*1.1+sweep(90,40,.9)*np.exp(-5*T(.9)),
'beep':lambda:env(np.sin(2*np.pi*1000*T(.14)),.005,.01),
'thunder':lambda:lp(nz(1.9),45)*np.exp(-1.9*T(1.9))*9,
'rain':lambda:env(np.diff(nz(1.9),append=0),.2,.2)*.35,
'gasp':lambda:sweep(260,1500,.22)*np.sin(np.pi*T(.22)/.22),
'scratch':lambda:lp(np.sign(sweep(900,140,.16)),4)*.6+lp(nz(.16),3)*.5,
'womp':lambda:np.concatenate([bone(m,d) for m,d in((58,.26),(57,.26),(56,.26),(55,.7))]),
'spark':lambda:sum(np.pad(pluck(m,.4),(int(i*.07*sr),int((6-i)*.07*sr))) for i,m in enumerate((84,88,91,96,100,103))),
'click':lambda:np.concatenate([lp(nz(.03),2)*2*np.exp(-90*T(.03)),np.zeros(1800),lp(nz(.04),3)*2*np.exp(-60*T(.04))]),
'poof':lambda:lp(nz(.6),14)*np.exp(-6*T(.6))*4,
'rocket':lambda:lp(nz(.45),3)*np.linspace(.2,1,len(T(.45)))*1.2+sweep(700,3200,.45)*.35,
'bang':lambda:lp(nz(1.1),20)*np.exp(-5*T(1.1))*5+np.diff(nz(1.1),append=0)*np.exp(-9*T(1.1))*.25,
'cricket':lambda:np.concatenate([np.sin(2*np.pi*4300*T(.3))*(np.sin(2*np.pi*28*T(.3))>0)*np.sin(np.pi*T(.3)/.3),np.zeros(int(.2*sr))]),
'purr':lambda:env(lp(nz(1.1),20)*(np.sin(2*np.pi*24*T(1.1))>0),.1,.2)*4}
# (line, seconds after the line's shot begins, effect, gain)
C={'pee':[(0,0,'boing',.5),(1,.0,'whoosh',.5),(2,0,'scratch',.7),(2,.55,'pop',.7),(3,1.25,'spark',.5),(4,.1,'pop',.6),(4,1.45,'pop',.6),(7,0,'rain',.45),(7,1.4,'rain',.45),(5,.1,'cheer',.4),(5,.3,'ding',.4),(5,.9,'ding',.4),(5,1.4,'ding',.4),(6,.1,'pop',.6),(6,1.9,'gasp',.35),(7,0.57,'clap',.7),(7,1.14,'clap',.7),(7,1.71,'clap',.7),(7,2.28,'clap',.7),(7,2.86,'clap',.7),(8,.1,'cash',.8),(9,0,'whoosh',.5),(10,.1,'choir',.4),(11,0,'dun',.5),(11,.9,'beep',.4),(11,1.15,'beep',.4),(12,.0,'gasp',.6)],
'puppy':[(0,0,'whoosh',.4),(1,.3,'pop',.6),(2,0,'poof',.5),(3,1.0,'womp',.22),(4,.05,'chew',.7),(4,.3,'chew',.7),(4,.56,'chew',.7),(4,.82,'chew',.7),(4,1.1,'chew',.7),(4,1.36,'chew',.7),(4,2.65,'pop',.8),(5,.35,'whistle',.3),(5,1.9,'pop',.8),(6,.3,'crash',.9),(6,1.75,'pop',.8),(7,.75,'pop',.4),(8,.1,'choir',.4),(9,.72,'dun',.7),(11,0,'beep',.5),(12,0,'gasp',.6)],
'groom':[(0,0,'boing',.5),(1,0,'whoosh',.4),(2,.05,'pop',.8),(3,0,'spark',.6),(3,1,'cash',.6),(4,0,'whoosh',.4),(5,0,'purr',.2),(6,.2,'choir',.6),(7,.75,'pop',.5),(8,.73,'splash',1),(9,.35,'poof',.7),(9,.9,'poof',.6),(9,1.7,'spark',.4),(10,.1,'choir',.35),(11,.1,'thunder',.9),(11,0,'rain',.6),(12,0,'click',.9),(12,.1,'gasp',.5)],
'newyear':[(0,.3,'bang',.35),(0,1.0,'bang',.35),(0,1.65,'bang',.3),(1,0,'scratch',.6),(1,.45,'pop',.6),(2,0,'whoosh',.4),(3,.05,'spark',.45),(4,1.8,'bang',.8),(4,1.84,'pop',1),(4,1.95,'whoosh',.9),(5,0,'click',.7),(5,.6,'pop',.5),(6,1.85,'pop',1.2),(6,1.88,'gasp',.6),(6,1.95,'splash',.4),(7,0,'boing',.5),(7,.7,'pop',.6),(8,1.58,'dun',.35),(8,2.33,'dun',.35),(8,2.98,'dun',.35),(9,.1,'cricket',.3),(9,.6,'cricket',.3),(10,.1,'cheer',.5),(10,.1,'ding',.5),(11,0,'purr',.35),(11,.5,'purr',.35),(11,1.0,'purr',.35),(12,0,'rocket',.8),(12,.42,'crash',1.1),(12,.95,'bang',.6),(12,1.2,'bang',.5),(12,1.5,'bang',.5),(12,1.75,'bang',.5)]}[n]
STOP={'pee':11,'puppy':9,'groom':11,'newyear':9}[n];KEY={'pee':0,'puppy':-2,'groom':2,'newyear':0}[n];BPM={'pee':104,'puppy':98,'groom':108,'newyear':112}[n]
shot=[0]+[l['start']-.1 for l in LN[1:]]
mus=np.zeros(N);fx=np.zeros(N);b=60/BPM
prog=[(45,(69,72,76)),(50,(69,74,77)),(52,(68,71,76)),(45,(69,72,76))]
mel=[[0,None,3,None,7,None,3,5],[5,None,8,None,5,None,3,None],[2,None,7,None,8,7,4,None],[0,None,None,3,0,None,None,None]]
end=shot[STOP];bar=0;t=0
while t<end:
    r,ch=prog[bar%4]
    for q in range(4):
        add(mus,t+q*b+b/2,skank([m+KEY for m in ch]),.3);add(mus,t+q*b,shk(),.12);add(mus,t+q*b+b/2,shk(),.2)
    for q in(0,1.5,3):add(mus,t+q*b,bass(r+KEY-12+(0 if q<3 else 7),b*.9),.55)
    add(mus,t,kick(),.8);add(mus,t+1.5*b,kick(),.45);add(mus,t+2*b,kick(),.8);add(mus,t+b,rim(),.3);add(mus,t+3*b,rim(),.3);add(mus,t+2.5*b,rim(),.18)
    for i,m in enumerate(mel[bar%4]):
        if m is not None:add(mus,t+i*b/2,pluck(69+KEY+m),.34)
    bar+=1;t+=4*b
k=int(end*sr);mus[k:]=0;r=int(.03*sr);mus[max(0,k-r):k]*=np.linspace(1,0,min(r,k))
dr=T(max(.1,shot[-1]-end));add(mus,end,env((np.sin(2*np.pi*55*dr)+.6*np.sin(2*np.pi*58.3*dr))*(.5+.5*np.sin(2*np.pi*7*dr)),.2,.05),.35)
for l,o,name,g in C:add(fx,shot[l]+o,FX[name](),g*.5)
w=wave.open(f'out/{n}.voice.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;v=np.pad(v,(0,max(0,N-len(v))))[:N]
if J['draft']:v=v*0
e=lp(np.abs(v),4001);duck=1-.55*np.clip(e/.08,0,1)
mix=v*1.0+mus*.30*duck+fx*.62;mix=np.tanh(mix*1.05)
w=wave.open(f'out/{n}.wav','wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((mix*31000).astype('<i2').tobytes());w.close()
db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);print(n,'dB voice %.1f music %.1f fx %.1f'%(db(v),db(mus*.3*duck),db(fx*.62)))
