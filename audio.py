import json,subprocess,sys,wave,numpy as np
S=json.load(open('out/ev.json'));sr=44100;D=S['dur'];N=int(D*sr);L=N+sr*4;rs=np.random.RandomState(4)
mus=np.zeros(L);sfx=np.zeros(L);voc=np.zeros(L)
def add(b,t,s,g=1):
    i=int(t*sr)
    if i<0 or i>=L:return
    s=s[:L-i];b[i:i+len(s)]+=s*g
T=lambda d:np.arange(int(d*sr))/sr
f=lambda m:440*2**((m-69)/12)
def lp(s,k):return np.convolve(s,np.ones(k)/k,'same')
noise=lambda d:rs.randn(int(d*sr))
def saw(q,t):return 2*((q*t)%1)-1
# --- instruments
def lead(m,d,g=1):
    t=T(d);q=f(m)*(1+.004*np.sin(2*np.pi*5.5*t));p=np.cumsum(q)/sr;s=np.sign(np.sin(2*np.pi*p))*.5+(2*(p*1.005%1)-1)*.5;return lp(s,5)*np.minimum(1,t*200)*np.exp(-2.4*t)*np.minimum(1,(d-t)*60)*g
def bassn(m,d):
    t=T(d);return np.tanh(2.2*(lp(saw(f(m),t),9)+.8*np.sin(2*np.pi*f(m)*t)))*np.exp(-5*t)*np.minimum(1,t*400)
def chord(ms,d):
    t=T(d);return lp(sum(saw(f(m)*(1+x),t) for m in ms for x in(-.004,.004)),7)/len(ms)*np.exp(-3*t)*np.minimum(1,t*300)
def kick():
    t=T(.28);return np.sin(2*np.pi*(46*t+13*(1-np.exp(-30*t))))*np.exp(-12*t)
def snare():
    t=T(.2);return (np.diff(noise(.2),append=0)*.6+.5*np.sin(2*np.pi*190*t))*np.exp(-20*t)
def hat(d=.05):
    t=T(d);return np.diff(noise(d),append=0)*np.exp(-60*t)
def crash():
    t=T(1.6);return np.diff(noise(1.6),append=0)*np.exp(-3*t)
def boom(g=1):
    t=T(1.0);return (np.sin(2*np.pi*(36*t+20*(1-np.exp(-10*t))))*np.exp(-4.5*t)+.35*lp(noise(1.0),6)*np.exp(-12*t))*g
def hb():
    t=T(.2);return np.sin(2*np.pi*(52*t+2.5*(1-np.exp(-30*t))))*np.exp(-16*t)*np.minimum(1,t*300)
def hit(v):
    t=T(.22);return np.tanh(3*(lp(noise(.22),4)*np.exp(-35*t)+np.sin(2*np.pi*((130-50*v)*t+7*(1-np.exp(-40*t))))*np.exp(-16*t)))*(.45+.4*v)
def sweep(a,b,d,nz=0):
    t=T(d);p=np.cumsum(a*(b/a)**(t/d))/sr;return ((1-nz)*np.sin(2*np.pi*p)+nz*lp(noise(d),5))*np.sin(np.pi*t/d)
def roar():
    t=T(.7);p=np.cumsum(95+25*np.sin(2*np.pi*27*t)-50*t)/sr;return np.tanh(3*(2*(p%1)-1)+1.2*lp(noise(.7),10))*np.sin(np.pi*t/.7)**.5
def beam():
    t=T(1.5);return np.tanh(2.5*(saw(110,t)+saw(111.3,t)+saw(220*(1+.02*np.sin(50*t)),t))+lp(noise(1.5),4))*np.minimum(1,t*20)*np.minimum(1,(1.5-t)*6)*.5
# --- announcer (single take, 20 words)
W='aries taurus gemini cancer leo virgo libra scorpio sagittarius capricorn aquarius pisces versus three two one fight ultimate knockout wins'.split()
C=[(.10,.86),(1.11,1.85),(2.04,2.88),(3.15,3.86),(4.13,4.86),(5.1,5.89),(6.11,6.9),(7.08,8.03),(8.2,9.36),(9.49,10.39),(10.58,11.55),(11.7,12.58),(12.72,13.55),(13.77,14.32),(14.57,15.09),(15.33,15.92),(16.12,16.74),(16.92,17.69),(17.82,18.68),(18.83,19.7)]
raw=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','sfx/announcer.mp3','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout,'<f4')
def say(w,t,g=1):
    a,b=C[W.index(w)];s=raw[int(a*sr):int(b*sr)].copy();s/=abs(s).max();n=300;s[:n]*=np.linspace(0,1,n);s[-n:]*=np.linspace(1,0,n);s=np.tanh(s*1.7)
    add(voc,t,s,g)
    for k,(d,a2) in enumerate([(.07,.22),(.13,.15),(.21,.1),(.31,.06)]):add(voc,t+d,lp(s,6),a2*g)
over=S['over'];go=5.86;b=60/152;ev=S['ev']
# opening
t=T(.45);add(sfx,0,sweep(90,500,.45,.5),.5)
for tt in(.45,1.6):add(sfx,tt,boom(),.9);add(mus,tt,chord([40,47,52,59],1.1),.55);add(mus,tt,crash(),.12)
add(sfx,2.65,boom(),1.1);add(mus,2.65,chord([40,47,52,55,59,64],1.5),.7);add(mus,2.65,crash(),.2);add(sfx,3.75,sweep(200,1500,.5,.7),.5)
for i in range(6):add(mus,.45+i*b*.94,kick(),.5)
for tt in(4.45,4.92,5.39):add(sfx,tt,lead(64,.25),.35)
add(sfx,go,lead(76,.6),.4);add(mus,go,crash(),.3)
say(S['a'],.5);say(S['b'],1.65);say('versus',2.68)
for w,tt in zip(('three','two','one','fight'),(4.42,4.89,5.36,5.83)):say(w,tt)
# battle theme (original), E minor, 8-bar loop
R=[40,40,36,38,40,40,43,35];CH=[[52,55,59],[52,55,59],[48,52,55],[50,54,57],[52,55,59],[52,55,59],[55,59,62],[47,51,54]]
M=[(0,76,1),(1,79,.5),(1.5,78,.5),(2,76,.5),(2.5,71,1.5),(4,74,1),(5,76,.5),(5.5,79,1),(6.5,81,.5),(7,83,1),(8,84,1.5),(9.5,83,.5),(10,79,1),(11,76,1),(12,78,1),(13,81,1),(14,78,.5),(14.5,74,1.5),
(16,76,.5),(16.5,76,.5),(17,83,1),(18,81,.5),(18.5,79,.5),(19,78,.5),(19.5,79,.5),(20,76,2),(22,71,.5),(22.5,74,.5),(23,76,1),(24,79,1),(25,83,1),(26,86,1),(27,83,1),(28,87,1.5),(29.5,83,.5),(30,78,1),(31,75,1)]
bars=int((over-go)/(4*b))+1
for bar in range(bars):
    t0=go+bar*4*b;r=R[bar%8]
    for s in range(8):
        tt=t0+s*b/2
        if tt>over:break
        add(mus,tt,bassn(r+(12 if s in(3,6) else 0),.24),.34)
        add(mus,tt+b/4,hat(),.12)
        if s%2==0:add(mus,tt,kick(),.75)
        if s in(2,6):add(mus,tt,snare(),.38)
        if s in(0,3,6):add(mus,tt,chord(CH[bar%8],.35),.2)
for k in range(bars//8+1):
    for bt,m,d in M:
        tt=go+(k*32+bt)*b
        if tt<over:add(mus,tt,lead(m,d*b*.95),.17);add(mus,tt+b*.75,lead(m,d*b*.8),.04)
# music dips for ultimates, stops dead at the final KO
g=np.ones(L)
for e in ev:
    if e['k'] in('cut',):i=int(e['t']*sr);g[i:i+int(1.45*sr)]*=.3
    if e['k'] in('smash','ko'):i=int(e['t']*sr);n=int(.6*sr);g[i:i+n]*=np.linspace(.2,1,n)
fin=next((e['t'] for e in ev if e['k']=='fin'),over);i=int(fin*sr);j=int((over+1.35)*sr);g[i:j]=0;mus*=g
last={}
for e in ev:
    k,t=e['k'],e['t']
    if t<go-.2 and k!='boom' or t-last.get(k,-1)<.05:continue
    last[k]=t
    if k=='hit':add(sfx,t,hit(e['v']),.75)
    elif k=='smash':add(sfx,t,hit(1),1.2);add(sfx,t,boom(),1.1);add(sfx,t+.03,crash(),.3);add(sfx,t+.4,sweep(1400,250,.6),.25)
    elif k=='ko':add(sfx,t,boom(),1.4);add(sfx,t,crash(),.45);add(sfx,t,sweep(900,60,.9,.4),.5)
    elif k=='boom':add(sfx,t,boom(),.5*e.get('v',1))
    elif k=='roar':add(sfx,t,roar(),.55)
    elif k=='shoot':add(sfx,t,sweep(900,300,.16),.3);add(sfx,t,sweep(500,200,.16,.8),.4)
    elif k=='charge':add(sfx,t,sweep(260,1100,.4),.16)
    elif k=='jump':add(sfx,t,sweep(280,620,.13),.13)
    elif k=='land':add(sfx,t,hit(0),.13)
    elif k=='tele':add(sfx,t,sweep(1800,300,.22),.22)
    elif k=='dodge':add(sfx,t,sweep(400,900,.2,1),.5)
    elif k=='counter':add(sfx,t,lead(88,.5),.3);add(sfx,t,lead(95,.5),.2)
    elif k=='move'and e.get('k2')in('dash','upper','slam'):add(sfx,t+.12,sweep(250,1200,.25,.9),.5)
    elif k=='cut':add(sfx,t,boom(),.9);add(sfx,t,sweep(150,2000,1.35,.35),.3);add(mus,t,chord([40,47,52,58],1.4),.5);say('ultimate',t+.12)
    elif k=='fin':
        add(sfx,t,sweep(1200,120,.45,.5),.5);imp=next(e['t'] for e in ev if e['k']=='clash')
        for d in(1.72,1.2,.76,.38,.1):add(sfx,imp-d,hb(),1.25);add(sfx,imp-d+.15,hb(),.8)
        add(sfx,t+.5,np.linspace(.1,1,int(1.7*sr))*sweep(180,900,1.7,.3)[:int(1.7*sr)],.4)
    elif k=='beam':add(sfx,t,beam(),.55);add(sfx,t,boom(),.8)
    elif k=='spawn':add(sfx,t,sweep(300,1200,.3),.15)
say('knockout',over+.06)
v=over+1.35;add(sfx,v,boom(),.8);add(mus,v,crash(),.25)
for i,(bt,ms) in enumerate([(0,[52,59,64,68]),(.75,[52,59,64,68]),(1.5,[54,59,66,71]),(2,[57,61,64,69]),(3,[59,63,66,71]),(4,[52,59,64,68,76])]):
    d=1.6 if bt==4 else .4;add(mus,v+bt*b,chord(ms,d),.5);add(mus,v+bt*b,lead(ms[-1]+12,d),.18);add(mus,v+bt*b,kick(),.6)
for i in range(9):
    tt=v+(4+i)*b
    if tt<D-.3:
        add(mus,tt,kick(),.5);add(mus,tt+b/2,bassn(40,.2),.25)
        if i%2:add(mus,tt,snare(),.25)
for i,m in enumerate([76,80,83,88,83,80]*2):
    if v+(5+i*.5)*b<D-.3:add(mus,v+(5+i*.5)*b,lead(m,.2),.12)
say(S['win'],v+.12);say('wins',v+.12+(C[W.index(S['win'])][1]-C[W.index(S['win'])][0])+.02)
# title opening, placed in front of everything above
I=S.get('intro',0);n0=int(I*sr);body=(mus,sfx,voc);mus,sfx,voc=(np.zeros(L) for _ in range(3))
if I:
    s1,s2,s3=.72,1.4,2.1
    add(sfx,0,boom(),.7);add(sfx,0,sweep(200,1500,.7,.6),.45)
    for i in range(11):add(sfx,.05+i*.034,sweep(500+i*60,1100+i*90,.09),.16)
    add(sfx,.46,lead(76,.4),.25);add(mus,0,chord([40,47,52],.7),.35)
    for i in range(16):add(mus,.1+i*.037,snare(),.05+.02*i)
    for tt,ms,gg in((s1,[40,47,52,55],.6),(s2,[36,48,52,55,60],.65),(s3,[38,50,54,57,62,66],.9)):
        add(sfx,tt-.12,sweep(1600,200,.14,.7),.45);add(sfx,tt,boom(),1.1);add(sfx,tt,hit(1),.7);add(mus,tt,chord(ms,1.1 if tt==s3 else .65),gg);add(mus,tt,lead(ms[-1]+12,.6),.16);add(mus,tt,crash(),.25);add(mus,tt,kick(),.8)
    t=T(.8);add(sfx,s3+.03,lp(noise(.8),5)*np.exp(-3.5*t)*np.minimum(1,t*30),.6);add(sfx,2.7,sweep(300,2500,.32,.5),.35)
    tr=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','sfx/title.mp3','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout,'<f4')
    for a,z,tt in((0,.95,s1-.05),(1.04,1.93,s2-.03),(2.0,3.15,s3-.03)):
        s=tr[int(a*sr):int(z*sr)].copy();s/=abs(s).max();s[:300]*=np.linspace(0,1,300);s[-2000:]*=np.linspace(1,0,2000);s=np.tanh(s*1.7);add(voc,tt,s)
        for d,g2 in((.07,.22),(.13,.15),(.21,.1)):add(voc,tt+d,lp(s,6),g2)
def join(h,b):
    r=np.concatenate([np.zeros(n0),b]);r[:len(h)]+=h;return r
mus,sfx,voc=(join(h,b) for h,b in zip((mus,sfx,voc),body));N+=n0
env=np.convolve(np.abs(voc),np.ones(4000)/4000,'same');mix=(mus*.8+sfx*.8)*(1-.55*np.minimum(1,env*5))+voc*.95
mix=np.tanh(mix[:N]*1.05);n=int(.15*sr);mix[-n:]*=np.linspace(1,0,n);mix*=.92/abs(mix).max()
w=wave.open('out/audio.wav','wb');w.setparams((1,2,sr,N,'NONE',''));w.writeframes((mix*32767).astype('<i2').tobytes());print('audio',D,'finite',np.isfinite(mix).all())
