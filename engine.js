// Deterministic platform-fighter sim. Same (a,b,seed) always gives the same fight.
const T0=4.5,FIN=1.9,PACE=(typeof process!='undefined'&&+process.env?.PACE)||2.4,PLAT=[{x0:-440,x1:440,y:0,solid:1},{x0:-345,x1:-125,y:-215},{x0:125,x1:345,y:-215}],BX=900,BT=-1180,BB=540;
function mkRng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
class Game{
constructor(R,a,b,seed){this.R=R;this.r=mkRng(seed);this.t=0;this.fr=0;this.ev=[];this.fx=[];this.pr=[];this.sky=[];this.freeze=0;this.slowT=0;this.shake=0;this.flash=0;this.cam={x:0,y:-150,z:1.1};this.used=new Set();this.over=0;this.cut=null;this.ult=null;this.dark=0;this.kos=[];this.hl=null;this.hls=[];this.hd=new Set();
 this.A=[a,b].map((id,i)=>({id,i,f:R[id],x:i?250:-250,y:-900,vx:0,vy:0,face:i?-1:1,pct:0,st:1,s:'free',tm:0,cd:.1+i*.2,meter:0,inv:0,stun:0,ground:0,mv:null,last:-1,jumps:2,poison:0,flash:0,mood:'',hud:0,trap:0,tr:[],plan:1,ults:0}))}
E(k,o={}){this.ev.push({t:+this.t.toFixed(3),k,...o})}
F(o){this.fx.push({t:0,l:.5,vx:0,vy:0,g:0,r:8,...o})}
sparks(x,y,cols,n,sp){for(let i=0;i<n;i++){const a=this.r()*6.283,v=sp*(.3+this.r());this.F({ty:i%3?'dot':'line',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.3+this.r()*.4,r:4+this.r()*9,c:cols[i%2],g:500})}}
pop(f,s,c){this.fx=this.fx.filter(q=>q.ty!='pop'||q.who!=f.i);this.F({ty:'pop',who:f.i,s,c,x:f.x,y:f.y-135,l:1.05})}
hit(a,d,dm,b,o={}){if(this.fin&&!o.fin)return 0;if(d.inv>0||d.s=='dead'||this.over&&!o.force)return 0;
 if(d.s=='counter'&&!o.ult){d.s='atk';d.tm=0;d.mv={k:'jab',rec:1};d.did=1;d.cd=.3;this.pop(d,d.cn.n+'!',d.f.c);this.E('counter');this.freeze=.22;this.shake=16;this.F({ty:'ring',x:d.x,y:d.y-46,r:200,c:d.f.c,l:.5});d.inv=.5;a.inv=0;a.s='free';d.face=Math.sign(a.x-d.x)||1;this.used.add(d.i+d.cn.n);return this.hit(d,a,d.cn.d,d.cn.b,{art:d.cn.art})}
 const rd=dm,rb=b;dm*=(a.f.pw||1)*PACE;b*=.5+.5*(a.f.pw||1);
 // the blow that would end the match becomes the slow-motion finisher, resolved in finStep
 if(d.st==1&&this.ready()&&!o.fin&&!o.flat&&d.pct+dm>80&&b+(d.pct+dm)*13>1680){const s=Math.sign(d.x-a.x)||a.face;this.fin={a:a.i,d:d.i,dm:rd,b:rb,o,t:0,s,mid:cl((a.x+d.x)/2,-60,60),p:this.A.map(f=>[f.x,Math.max(-700,f.y)])};this.finU=!!o.ult;this.finP=a.pct;this.fx=this.fx.filter(q=>q.ty!='pop');this.pr=[];this.sky=[];this.E('fin');return 1}
 if(this.hl&&a.i==this.hl.who&&!this.hl.hit){this.hl.hit=1;this.hl.ht=this.hl.t;this.hls.push({who:a.i,n:this.hl.m.n,t:this.hl.t0});this.E('hlhit')}
 d.pct+=dm;a.meter=Math.min(100,a.meter+dm*1.15);d.meter=Math.min(100,d.meter+dm*.75);d.hud=.35;d.flash=.1;d.trap=0;
 const dir=o.dir??(Math.sign(d.x-a.x)||a.face),ang=o.ang??(.55+this.r()*.35);let sp=o.flat?b:b+d.pct*13;
 const kill=!!o.fin;if(!kill)sp=Math.min(sp,1650);if(kill)sp=Math.max(sp,2300);
 d.vx=Math.cos(ang)*sp*dir;d.vy=-Math.sin(ang)*sp;d.s='hurt';d.stun=Math.min(1.1,sp/1500);d.tm=0;d.ground=0;d.kill=kill;d.face=-dir;d.mv=null;
 const C=a.f,cx=(d.x*2+a.x)/3,cy=d.y-46;this.F({ty:'hit',x:o.fin?(a.x+d.x)/2:d.x-dir*20,y:cy,r:o.fin?72:60+sp*.045,c:C.c,l:.26,a:this.r()*6});this.sparks(cx,cy,[C.c,'#fff'],kill?34:14,kill?1000:560);
 this.F({ty:'num',x:d.x+(o.fin?dir*40:0),y:d.y-(o.fin?185:90),vx:dir*60,vy:-240,g:500,s:'+'+Math.round(dm)+'%',c:'#fff',l:.7});
 if(o.poison)d.poison=2.4;
 if(o.stun&&!kill){d.trap=1.05;d.s='trap';d.vx=0;d.vy=-60;d.tm=0}
 this.freeze=Math.max(this.freeze,kill?.42:o.ult?.03:.05+Math.min(.09,sp/16000));this.shake=Math.max(this.shake,kill?34:Math.min(22,sp/75));
 if(kill){this.dark=.42;this.E('smash')}else this.E('hit',{v:Math.min(1,sp/1500)});return 1}
// signature moves: each fighter's two trait moves play once in slow motion, on a target that can actually be hit
// one life each: the finisher unlocks once all four signature moves have played (or after 20s)
ready(){return this.hd.size>=4&&!this.hl||this.t>T0+20}
hlOK(f,o,m){return m.say&&!this.hl&&!this.hd.has(f.i+m.n)&&this.t>T0+.3&&this.t-(this.hle??-9)>.9&&['free','atk','dodge'].includes(o.s)&&o.inv<=0&&Math.abs(o.x)<430&&(['proj','tele','sky'].includes(m.k)?f.y>-420&&o.y>-420&&Math.abs(o.y-f.y)<280&&(f.ground||m.k!='sky'):f.ground&&o.ground&&Math.abs(o.y-f.y)<60)}
hlGo(f,o,m){const D=Math.abs(o.x-f.x),T={proj:.18+Math.max(0,D-138)/950,sky:.68,tele:.33,dash:.2+Math.max(0,D-105)/1350,upper:.15,slam:.64,burst:.27,cone:.27}[m.k]||.3;
 this.hd.add(f.i+m.n);this.hl={who:f.i,m,t:0,t0:this.t,sc:cl(T/1.5,.12,.5)};this.pr=[];this.sky=[];this.fx=this.fx.filter(q=>q.ty!='pop');o.s='free';o.mv=null;o.b=o.j=0;o.vx=0;o.poison=0;this.E('hl',{who:f.i,n:m.n})}
// the director: takes turns where it can and fires the next signature move as soon as both are in position for it
hlTry(f,o){if(this.hl||this.fin||this.cut||this.ult||this.over)return;const n=this.hd.size,mine=[...this.hd].filter(k=>k[0]==f.i).length;if(mine>=2||mine>n-mine&&this.t-(this.hle??0)<1.9)return;const D=Math.abs(o.x-f.x);
 for(const m of f.f.moves)if(this.hlOK(f,o,m)){const[a,b]={proj:[80,800],sky:[0,900],tele:[0,900],dash:[40,640],slam:[0,600],burst:[0,480],cone:[0,560],upper:[0,420]}[m.k];if(D>=a&&D<=b){this.start(f,m,o,1);return 1}}}
start(f,m,o,hl){if(hl)this.hlGo(f,o,m);f.mv=m;f.s='atk';f.tm=0;f.did=0;f.cd=0;f.face=Math.sign(o.x-f.x)||f.face;if(m.n){if(!this.hl)this.pop(f,m.n,f.f.c);this.used.add(f.i+m.n);f.last=m.n;this.E('move',{k2:m.k,art:m.art})}}
think(f,o){if(this.hl||this.fin||this.cut||this.ult||this.over||o.s=='dead')return;const dx=o.x-f.x,D=Math.abs(dx),dy=o.y-f.y,G=f.ground;
 if(f.meter>=100&&this.hd.size>=2&&!f.ults&&!o.ults&&G&&o.inv<=0&&['free','atk'].includes(o.s)&&f.pct+o.pct>50){f.meter=0;f.ults++;this.cut={who:f.i,t:0};this.E('cut',{who:f.i});this.pr=[];this.sky=[];return}
 if(o.s=='atk'&&o.tm<.1&&D<230&&this.r()<.10){f.s='dodge';f.tm=0;f.inv=.34;f.vx=-Math.sign(dx)*620;this.E('dodge');return}
 const W=[];if(D<125&&Math.abs(dy)<90)W.push([{k:'jab',d:5,b:300},2.4]);
 for(const m of f.f.moves){let w=0;switch(m.k){case'dash':w=G&&D>140&&D<620&&Math.abs(dy)<80?2:0;break;case'upper':w=D<130&&Math.abs(dy)<170?2.2:0;break;case'slam':w=D<480&&G?1.5:0;break;case'burst':w=D<190&&Math.abs(dy)<150?2.4:0;break;case'cone':w=D<320&&Math.abs(dy)<110?2.2:0;break;
  case'proj':w=D>220&&Math.abs(dy)<130?2:0;break;case'sky':w=G&&o.s!='hurt'&&D>120?1.4:0;break;case'tele':w=D>210?1.4:0;break;case'counter':w=G&&D<330&&this.t-(f.lc||-9)>4?(o.s=='atk'?3:.7):0;break;case'heal':w=G&&f.pct>45&&D>280&&this.t-(f.lc||-9)>5?1.6:0}
  if(m.n==f.last)w*=.2;if(!this.used.has(f.i+m.n))w*=2.2;if(w)W.push([m,w])}
 const S=W.reduce((q,w)=>q+w[1],0);if(S&&this.r()<.86){let k=this.r()*S;for(const[m,w]of W)if((k-=w)<=0)return this.start(f,m,o)}
 f.cd=.12+this.r()*.2;f.plan=this.r()<.82?1:-1;if(G&&(dy<-120&&this.r()<.8||this.r()<.14)){f.vy=-1010;f.ground=0;this.E('jump')}}
atk(f,o,dt){const m=f.mv,t=f.tm,p=f.f,hitR=(r,ox=0,oy=0)=>Math.hypot(o.x-(f.x+ox*f.face),(o.y-f.y)-oy)<r,end=T=>{if(t>T){f.s='free';f.mv=null;f.cd=.1+this.r()*.24}};
 const H=(e={})=>{if(!f.did&&this.hit(f,o,m.d,m.b,{poison:m.poison,stun:m.stun,...e}))f.did=1};
 const tr=()=>{if(this.fr%2==0)this.F({ty:'item',art:m.art,x:f.x-f.face*20+(this.r()-.5)*50,y:f.y-46+(this.r()-.5)*60,vx:-f.vx*.1,vy:-60,l:.4,r:16+this.r()*10})};
 switch(m.k){
 case'jab':f.vx*=.8;f.pose=t<.07?'wind':'punch';f.pp=(t-.07)/.15;if(t>.07&&t<.2&&hitR(125,40))H();end(.26);break;
 case'dash':if(t<.2){f.pose='wind';f.vx*=.7}else if(t<(this.hl?.75:.5)){f.pose='dash';f.vx=f.face*1350;f.tail=1;tr();if(hitR(105,20))H()}else{f.vx*=.8;f.pose='idle'}if(f.did&&t<.5)f.vx*=.35;end(.62);break;
 case'upper':if(t<.13)f.pose='wind';else{f.pose='up';if(!f.j){f.j=1;f.vy=-880;f.ground=0;f.vx=f.face*170;this.F({ty:'arc',x:f.x+f.face*40,y:f.y-90,r:130,f:f.face,c:p.c,l:.3})}tr();if(t<.42&&hitR(135,30,-40))H({ang:1.25})}if(t>.5){f.j=0;end(.55)}break;
 case'slam':if(t<.12)f.pose='wind';else if(!f.j){f.j=1;f.vy=-1080;f.ground=0;f.vx=(o.x-f.x)*1.7;this.E('jump')}else if(t>.5&&f.j==1){f.j=2;f.vx=0;f.vy=1900}
  if(f.j==2)tr();f.pose=f.j==2?'dash':f.pose=='wind'?'wind':'air';if(f.j&&t>.2&&f.ground){f.j=0;this.shake=20;this.E('boom');this.F({ty:'ring',x:f.x,y:f.y-10,r:230,c:p.c,l:.4});for(let k=0;k<9;k++)this.F({ty:'item',art:m.art,x:f.x,y:f.y-20,vx:(k-4)*130,vy:-420-this.r()*300,g:1500,l:.8,r:16+this.r()*14});if(Math.abs(o.x-f.x)<225&&Math.abs(o.y-f.y)<120)H({ang:1});f.mv={k:'rec'};f.tm=0}if(t>1.6){f.j=0;end(0)}break;
 case'rec':f.pose='idle';f.vx*=.8;end(.2);break;
 case'burst':f.vx*=.7;f.pose=t<.26?'guard':'spread';if(t>.26&&!f.b){f.b=1;this.E('boom');this.shake=15;this.F({ty:'ring',x:f.x,y:f.y-46,r:270,c:p.c,l:.4});for(let k=0;k<14;k++){const a=k/14*6.283;this.F({ty:'item',art:m.art,x:f.x,y:f.y-46,vx:Math.cos(a)*620,vy:Math.sin(a)*620,l:.42,r:22})}}if(t>.26&&t<.42&&hitR(235))H();if(t>.55){f.b=0;end(.6)}break;
 case'cone':f.vx*=.7;f.pose=t<.24?'wind':'spread';if(t>.24&&t<.62&&this.fr%4==0)this.F({ty:'wave',x:f.x+f.face*50,y:f.y-50,f:f.face,vx:f.face*820,c:p.c,l:.42,r:50});if(t>.26&&!f.b){f.b=1;this.E('roar');this.shake=16}if(t>.27&&t<.6&&(o.x-f.x)*f.face>-20&&Math.abs(o.x-f.x)<360&&Math.abs(o.y-f.y)<150)H({ang:.5});if(t>.74){f.b=0;end(.75)}break;
 case'proj':f.vx*=.75;f.pose=t<.16?'wind':'cast';{const n=m.cnt||1,i=f.b||0;if(i<n&&t>.18+i*.13){f.b=i+1;const d=Math.abs(o.x-f.x),h=!!this.hl,L=h?Math.max(40,d-60):d,T=h?Math.max(.14,L/950):Math.max(.35,d/950);this.pr.push({o:f.i,m,x:f.x+f.face*60,y:f.y-50,vx:f.face*(h?L/T:950),vy:m.arc?(o.y-f.y)/T-.5*1500*T:h?(o.y-f.y)/T:(o.y-f.y)*.9,g:m.arc?1500:0,t:0,r:m.arc?30:24});this.E('shoot',{art:m.art})}if(t>.4+n*.13){f.b=0;end(0)}}break;
 case'sky':f.vx*=.7;f.pose='up';if(!f.b&&t>.18){f.b=1;this.sky.push({o:f.i,m,x:o.x+o.vx*.25,y:o.y>-60?0:o.y,t:0,d:.5,x_:this.hl?(o.vx=0):0});this.E('charge')}if(t>.6){f.b=0;end(.62)}break;
 case'tele':if(!f.b){f.b=1;this.F({ty:'ring',x:f.x,y:f.y-46,r:110,c:p.c,l:.3});this.sparks(f.x,f.y-46,[p.c,p.c2],14,400);this.E('tele')}f.hide=t>.05&&t<.24;f.inv=t<.24?.05:0;f.pose='wind';if(t>.24){if(f.b==1){f.b=2;const s=Math.sign(o.x-f.x)||1;f.x=cl(o.x+s*85,-425,425);f.y=Math.min(0,o.y);f.vy=0;f.face=Math.sign(o.x-f.x)||1;this.F({ty:'ring',x:f.x,y:f.y-46,r:110,c:p.c,l:.3})}f.pose='punch';f.pp=(t-.3)/.15;if(t>.3&&t<.46&&hitR(140,40))H()}if(t>.52){f.b=0;end(.54)}break;
 case'counter':f.s='counter';f.lc=this.t;f.cn=m;f.tm=0;this.E('charge');break;
 case'heal':f.vx=0;f.lc=this.t;f.pose='cast';f.mood='heal';if(this.fr%9==0)this.F({ty:'num',x:f.x+(this.r()-.5)*90,y:f.y-70,vy:-110,s:'+',c:'#7dff9a',l:.7});f.pct=Math.max(0,f.pct-26*dt);if(t>.95)end(.96)}}
upd(f,o,dt){f.tm+=dt;f.inv=Math.max(0,f.inv-dt);f.flash=Math.max(0,f.flash-dt);f.hud=Math.max(0,f.hud-dt);f.tail=0;f.hide=0;f.mood='';
 if(f.s=='dead'){if(f.tm>1&&f.st>0){f.s='free';f.x=f.i?140:-140;f.y=-620;f.vx=f.vy=0;f.pct=0;f.inv=1.7;f.cd=.5;f.kill=0;this.E('spawn');this.F({ty:'ring',x:f.x,y:f.y-46,r:180,c:f.f.c,l:.5})}return}
 if(f.poison>0){f.poison-=dt;f.pct+=2.2*dt;if(this.fr%6==0)this.F({ty:'dot',x:f.x+(this.r()-.5)*70,y:f.y-50+(this.r()-.5)*60,vy:-90,c:'#7dff6a',r:7,l:.5})}
 let g=this.hl&&!this.hl.hit&&(f.i!=this.hl.who||f.s=='free'||['proj','tele'].includes(this.hl.m.k))&&f.s!='hurt'?0:2600;if(!g)f.vy=0;
 if(f.s=='hurt'){g=f.kill?100:1250;const k=f.kill?1:Math.exp(-1.3*dt);f.vx*=k;f.vy*=k;f.stun-=dt;if(this.fr%2==0)this.F({ty:'smoke',x:f.x,y:f.y-46,r:f.kill?34:22,c:f.kill?f.f.c:'#fff',l:.45});if(f.stun<=0&&!f.kill){f.s='free';f.cd=.05+this.r()*.12}}
 else if(f.s=='trap'){g=0;f.vy=-40;f.vx=0;f.trap-=dt;if(f.trap<=0){f.s='free';f.cd=.1;this.sparks(f.x,f.y-46,['#fff','#9fd0ff'],10,300)}}
 else if(f.s=='dodge'){f.vx*=.95;if(f.tm>.34){f.s='free';f.cd=.04}}
 else if(f.s=='counter'){f.vx=0;f.face=Math.sign(o.x-f.x)||f.face;if(this.fr%5==0)this.F({ty:'ring',x:f.x,y:f.y-46,r:90,c:f.f.c,l:.3});if(f.tm>.8){f.s='free';f.mv=null;f.cd=.15}}
 else if(f.s=='atk')this.atk(f,o,dt);
 else if(f.s=='free'){f.cd-=dt;const dx=o.x-f.x;if(!this.over)f.face=Math.sign(dx)||f.face;
  if(f.ground&&!this.over){const w=Math.abs(dx)>95?f.plan:0,e=Math.abs(f.x)>380&&Math.sign(f.x)==Math.sign(dx*w)?0:1;f.vx=lerp(f.vx,Math.sign(dx)*w*470*e,.2)}else f.vx=Math.abs(f.x)>430?f.vx:lerp(f.vx,this.over?0:Math.sign(dx)*300,.05);
  if(Math.abs(f.x)<440&&!this.hlTry(f,o)&&f.cd<=0)this.think(f,o);if(this.hl)f.vx=f.vy=0}
 if(this.hl&&f.i==this.hl.who&&f.s=='atk'&&!f.did){const R={burst:150,cone:270,upper:95}[this.hl.m.k],D=Math.abs(o.x-f.x);if(!R&&['proj','dash'].includes(this.hl.m.k)&&D<300&&f.tm<.16){if(Math.abs(f.x-f.face*30)<415)f.vx=-f.face*(330-D)*9;else if(Math.abs(o.x+f.face*30)<415)o.x+=f.face*(330-D)*9*dt}if(R&&D>R&&f.tm<.26)f.vx=f.face*(D-R)*(this.hl.m.k=='upper'?16:9)}
 // only a finishing smash can KO: anyone else always makes it back to the stage
 if(f.s!='dead'&&!f.kill){if(f.y<-950){f.y=-950;f.vy=Math.max(0,f.vy)}if(Math.abs(f.x)>720){f.x=Math.sign(f.x)*720;f.vx*=-.2}if(f.y>40&&Math.abs(f.x)<=440)f.x=(Math.sign(f.x)||1)*445;if(Math.abs(f.x)>440&&f.y>-60&&f.vy>0){f.s='free';f.mv=null;f.trap=0;f.stun=0;f.cd=.35;f.vy=-1240;f.vx=-Math.sign(f.x)*(Math.abs(f.x)-250)*1.6;this.E('jump');this.sparks(f.x,f.y,[f.f.c,'#fff'],12,320);this.F({ty:'ring',x:f.x,y:f.y,r:90,c:f.f.c,l:.3})}}
 if(!['up','tele'].includes(f.mv?.k)||f.s!='atk'){}f.vy+=g*dt;const oy=f.y;f.x+=f.vx*dt;f.y+=f.vy*dt;const was=f.ground;f.ground=0;
 if(f.vy>=0)for(const p of PLAT)if(f.x>p.x0&&f.x<p.x1&&oy<=p.y+14&&f.y>=p.y){if(!p.solid&&f.s=='atk'&&f.j==2)continue;
  if(f.s=='hurt'&&f.vy>500){f.y=p.y;f.vy*=-.55;this.E('land')}else{f.y=p.y;f.vy=0;f.ground=1;f.jumps=2;if(!was&&f.s!='atk'){this.E('land');for(const s of[-1,1])this.F({ty:'smoke',x:f.x+s*20,y:f.y,vx:s*120,r:14,c:'#cfc6ff',l:.35})}}break}
 if(f.s=='atk'&&f.mv&&['dash','cone','burst','slam','upper'].includes(f.mv.k)&&Math.abs(oy)<700)f.x=cl(f.x,-432,432);
 f.tr.push([f.x,f.y]);if(f.tr.length>9)f.tr.shift();
 if(Math.abs(f.x)>BX||f.y<BT||f.y>BB)this.ko(f,o)}
ko(f,o){const x=cl(f.x,-BX,BX),y=cl(f.y,BT,BB);f.st--;f.s='dead';f.tm=0;f.poison=0;this.kos.push(+this.t.toFixed(2));this.E('ko',{last:f.st==0});this.shake=40;this.flash=.3;
 this.F({ty:'col',x,y,a:Math.atan2(-150-y,-x),c:f.f.c,l:.9});this.sparks(x*.8,y*.8,[f.f.c,'#fff'],50,1400);if(!f.st){this.over=this.t;this.win=o;this.pr=[];this.sky=[];o.s='free';o.mv=null}}
finStep(D){const u=this.fin,a=this.A[u.a],d=this.A[u.d],t=u.t+=D,q=cl((t-.35)/FIN);
 for(const f of this.A){const s=f==a?-u.s:u.s,e=1-Math.pow(1-cl(t/.35),3),X=u.mid+s*lerp(185,62,Math.pow(q,1.5)),Y=-60-34*Math.sin(Math.PI*q),p=u.p[f.i];
  f.s='script';f.mv=null;f.inv=0;f.kill=0;f.trap=0;f.poison=0;f.b=f.j=0;f.vx=f.vy=0;f.ground=0;f.face=-s;f.x=lerp(p[0],X,e);f.y=lerp(p[1],Y,e);f.pose=q<.7?'wind':'punch';f.pp=cl((q-.7)/.3);
  if(q>0&&q<1&&this.fr%4==0)this.F({ty:'item',art:f.f.moves[0].art,x:f.x+s*30,y:f.y-50+(this.r()-.5)*80,vx:s*260,vy:-60,l:.5,r:12+this.r()*8})}
 if(q>=1&&!u.c){u.c=1;this.E('clash')}
 if(t>.35+FIN+.2){this.fin=null;a.s='atk';a.mv={k:'jab',d:0,b:0};a.did=1;a.tm=.1;a.pose='punch';a.pp=1;d.s='free';this.flash=.12;this.hit(a,d,u.dm,u.b,{fin:1,dir:u.s,ang:.6});this.finK=1}}
ultStep(dt){const u=this.ult,a=this.A[u.who],d=this.A[1-u.who],k=a.f.ult.k,art=a.f.ult.art;u.t+=dt;const t=u.t,side=u.side;
 a.s=d.s='script';a.inv=9;d.vx=d.vy=a.vx=a.vy=0;const e=cl(t/.25);if(k!='rush'){a.x=lerp(u.ax,-side*300,e);a.y=lerp(u.ay,0,e);a.pose='cast'}d.x=lerp(u.dx,side*(k=='beam'||k=='wave'?240:0),e)+(u.n&&t<1.7?Math.sin(t*90)*9:0);d.y=lerp(u.dy,k=='drop'?0:-40,e);a.face=side;d.face=-side;a.ground=d.ground=1;a.tm+=dt;a.mood='atk';
 const small=(n,t0,gap)=>{if(u.n<n&&t>t0+u.n*gap){u.n++;d.pct+=3;d.hud=.3;d.flash=.07;this.shake=14;this.sparks(d.x,d.y-46,[a.f.c,'#fff'],10,650);this.F({ty:'hit',x:d.x+(this.r()-.5)*60,y:d.y-46+(this.r()-.5)*60,r:80,c:a.f.c,l:.2,a:this.r()*6});this.E('hit',{v:.55});return 1}};
 let end=1.75;
 if(k=='beam'){a.pose='cast';if(t>.3&&!u.b){u.b=1;this.E('beam')}small(8,.4,.15)}
 if(k=='rain'){a.pose='up';if(u.n2==null)u.n2=0;if(u.n2<13&&t>.15+u.n2*.11){u.n2++;this.sky.push({o:a.i,m:{art},x:(this.r()-.5)*(u.n2%2?140:620),y:0,t:.22,d:.45,fake:1})}small(8,.5,.15)}
 if(k=='wave'){if(!u.b){u.b=1;this.E('beam')}small(7,.65,.13)}
 if(k=='rush'){const q=(t-.2)/.17,i=Math.floor(q);if(q>=0&&i<9){const s=i%2?-1:1,pp=q-i;a.x=lerp(-520,520,pp)*s*side;a.y=-Math.abs(((i*37)%5)-2)*30;a.face=s*side;a.pose='dash';if(this.fr%1==0)this.F({ty:'item',art,x:a.x,y:a.y-46,l:.35,r:26})}else{a.pose='punch';a.pp=1;a.x=d.x-side*90;a.y=0;a.face=side}small(9,.28,.17);end=1.9}
 if(k=='drop'){a.pose='up';if(!u.b){u.b=1;this.E('charge')}end=1.25;if(t>.95&&!u.c){u.c=1;this.E('boom');this.shake=36;d.pct+=16;d.sq=1}}
 if(t>end){d.inv=0;d.s='free';this.ult=null;this.sky=[];this.hit(a,d,13,900,{ult:1,dir:side,ang:.7});this.F({ty:'ring',x:d.x,y:d.y-46,r:420,c:a.f.c,l:.5});a.s='free';a.cd=.5;a.inv=.4;a.mv=null;a.y=Math.min(a.y,0)}}
step(){const D=1/60;this.fr++;this.t+=D;
 this.shake*=.88;this.flash=Math.max(0,this.flash-D);
 const[a,b]=this.A;
 if(this.t<T0){if(this.t>3.95)for(const f of this.A){if(!f.ground){f.vy=2300;f.y=Math.min(0,f.y+f.vy*D);if(f.y==0){f.ground=1;f.vy=0;this.shake=16;this.E('boom');this.F({ty:'ring',x:f.x,y:0,r:170,c:f.f.c,l:.4});for(let k=0;k<8;k++)this.F({ty:'smoke',x:f.x,y:0,vx:(k-3.5)*110,vy:-40,r:22,c:'#cfc6ff',l:.5})}}f.tm+=D}this.ufx(D);this.camS(D);return}
 if(this.fin){this.finStep(D);this.ufx(D*.3);this.camS();return}
 if(this.cut){this.cut.t+=D;if(this.cut.t>1.45){const w=this.cut.who,q=this.A[w],d=this.A[1-w];this.ult={who:w,t:0,n:0,side:Math.sign(d.x-q.x)||1,ax:q.x,ay:q.y,dx:d.x,dy:d.y};this.cut=null;q.mv=d.mv=null;for(const f of this.A)f.b=f.j=0}return}
 if(this.freeze>0){this.freeze-=D;this.dark=Math.max(0,this.dark-D);return}
 if(this.hl){const h=this.hl,f=this.A[h.who];h.t+=D;if(h.hit?h.t-h.ht>.6:h.t>3.4||h.t>.5&&f.s!='atk'&&!this.pr.length&&!this.sky.length){this.hl=null;this.hle=this.t;this.E('hlend')}}
 const sc=this.over&&this.t-this.over<.9?.3:this.hl?(this.hl.hit?.22:this.hl.sc):1,dt=D*sc;
 if(this.ult)this.ultStep(dt);else{this.upd(a,b,dt);if(!this.fin)this.upd(b,a,dt);if(this.fin)return;if(a.s!='dead'&&b.s!='dead'&&a.ground&&b.ground&&Math.abs(a.x-b.x)<74){const s=Math.sign(a.x-b.x)||1;a.x+=s*3;b.x-=s*3}}
 for(const f of this.A)if(f.s!='atk'){f.b=0;f.j=0}
 for(const p of this.pr){p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const f=this.A[p.o],o=this.A[1-p.o];if(this.fr%3==0)this.F({ty:'dot',x:p.x,y:p.y,c:COLS(p.m.art),r:8,l:.3});if(!p.x_&&o.s!='dead'&&Math.hypot(o.x-p.x,o.y-46-p.y)<78){if(o.s=='counter'){p.x_=1;this.hit(f,o,1,1)}else if(o.inv<=0){p.x_=1;this.hit(f,o,p.m.d,p.m.b,{dir:Math.sign(p.vx),poison:p.m.poison,stun:p.m.stun})}}if(p.y>0&&Math.abs(p.x)<440){p.x_=1;this.sparks(p.x,0,[COLS(p.m.art),'#fff'],8,300)}}
 this.pr=this.pr.filter(p=>!p.x_&&p.t<1.6);
 for(const s of this.sky){s.t+=dt;if(s.t>=s.d&&!s.h){s.h=1;this.E('boom',{v:s.fake?.5:1});this.shake=Math.max(this.shake,14);this.F({ty:'ring',x:s.x,y:s.y-10,r:150,c:COLS(s.m.art),l:.35});this.sparks(s.x,s.y-20,[COLS(s.m.art),'#fff'],12,600);const o=this.A[1-s.o];if(!s.fake&&Math.abs(o.x-s.x)<105&&o.y>s.y-190&&o.y<s.y+60)this.hit(this.A[s.o],o,s.m.d,s.m.b,{ang:1.05})}}
 this.sky=this.sky.filter(s=>s.t<s.d+.2);this.ufx(dt);this.camS(D)}
ufx(dt){for(const p of this.fx){p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}this.fx=this.fx.filter(p=>p.t<p.l)}
camS(){const L=this.A.filter(f=>f.s!='dead'),q=L.length?L:[{x:0,y:0}];let xs=q.map(f=>cl(f.x,-760,760)),ys=q.map(f=>cl(f.y-46,-900,200));if(L.length<2||this.t<T0){xs.push(0);ys.push(-80)}
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);let z=Math.min(1.32,880/(x1-x0+330),900/(y1-y0+430));z=Math.max(.6,z);let cx=(x0+x1)/2,cy=(y0+y1)/2-40;if(this.ult){z=1.12;cx=0;cy=-190}const c=this.cam;if(this.fin){const q=cl((this.fin.t-.2)/(FIN+.1));c.x=lerp(c.x,this.fin.mid,.16);c.y=lerp(c.y,-150,.16);c.z=lerp(c.z,1.5+1.05*q,.12);return}if(this.hl){const[a,b]=this.A,z=cl(Math.min(780/(Math.abs(a.x-b.x)+230),660/(Math.abs(a.y-b.y)+190)),.95,1.9);c.x=lerp(c.x,(a.x+b.x)/2,.12);c.y=lerp(c.y,cl((a.y+b.y)/2,-420,60)-95,.12);c.z=lerp(c.z,z,.1);return}if(this.finK){z=Math.min(z,.95);c.z=lerp(c.z,z,.2)}c.x=lerp(c.x,cx*.85,.085);c.y=lerp(c.y,cy,.085);c.z=lerp(c.z,z,.07)}
}
const COLS=a=>({fire:'#ff7a1a',rock:'#b99870',twin:'#ffe14d',chat:'#ffe14d',water:'#5fb4ff',shell:'#ff8f7a',tear:'#7fb4ff',sun:'#ffb52e',light:'#fff3b0',leaf:'#a4e05a',pen:'#ff3b4f',mail:'#fff',check:'#a4e05a',heart:'#ff5ab4',venom:'#b03bff',arrow:'#ffd84a',star:'#ffd84a',case:'#c98a4a',clock:'#fff',bolt:'#35d6ff',ufo:'#7dff6a',bubble:'#9fd0ff'}[a]||'#fff');
if(typeof module!='undefined'){global.cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));global.lerp=(a,b,t)=>a+(b-a)*t;module.exports={Game,T0}}
