const cv=document.getElementById('c'),x=cv.getContext('2d');let G,IDS,BGC;
const SCX=540,SCY=850,START=1.6; // the video opens at sim time START, on the finished VS screen
function init(a,b,seed){IDS=[a,b];G=new Game(ROSTER,a,b,seed);BGC=document.createElement('canvas');BGC.width=1080;BGC.height=1920;const q=BGC.getContext('2d');
 const g=q.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#150a3a');g.addColorStop(.45,'#4a1f7d');g.addColorStop(.68,'#b5478f');g.addColorStop(.82,'#ff9a6b');g.addColorStop(1,'#3a1450');q.fillStyle=g;q.fillRect(0,0,1080,1920);
 for(let k=0;k<160;k++){q.globalAlpha=.3+hr(k)*.7;q.fillStyle='#fff';const s=1+hr(k+9)*3.4;q.fillRect(hr(k+50)*1080,hr(k+200)*1100,s,s)}q.globalAlpha=1;
 const m=q.createRadialGradient(760,420,20,760,420,190);m.addColorStop(0,'#fff8dc');m.addColorStop(.8,'#ffe3a0');m.addColorStop(1,'#ffd07a');q.fillStyle=m;q.beginPath();q.arc(760,420,150,0,TAU);q.fill();q.fillStyle='rgba(220,160,90,.35)';for(const[a,b,r]of[[710,380,28],[800,460,38],[790,350,16]]){q.beginPath();q.arc(a,b,r,0,TAU);q.fill()}
 for(const[y,c,h,s]of[[1330,'#7a2f80',190,3],[1450,'#4f1d63',170,8],[1580,'#2a0f42',150,14]]){q.fillStyle=c;q.beginPath();q.moveTo(0,1920);q.lineTo(0,y);for(let i=0;i<=12;i++)q.lineTo(i*90,y-hr(i+s)*h);q.lineTo(1080,1920);q.fill()}}
function adv(n){while(G.fr<n)G.step()}
function bg(t){x.drawImage(BGC,0,0);x.save();x.translate(540,760);x.rotate(t*.05);x.globalAlpha=.16;x.strokeStyle='#ffe9b0';x.lineWidth=4;for(const r of[400,500]){x.beginPath();x.arc(0,0,r,0,TAU);x.stroke()}Object.values(ROSTER).forEach((f,i)=>{x.save();x.rotate(i/12*TAU);glyph(x,f.g,0,-450,66,'#ffe9b0');x.restore()});x.restore()}
function stage(){// main island
 const g=x.createLinearGradient(0,0,0,260);g.addColorStop(0,'#6a3fa8');g.addColorStop(1,'#241038');x.beginPath();x.moveTo(-450,0);x.lineTo(450,0);x.lineTo(400,70);x.lineTo(250,130);x.lineTo(140,230);x.lineTo(0,275);x.lineTo(-160,215);x.lineTo(-270,125);x.lineTo(-410,70);x.closePath();x.fillStyle=g;x.fill();x.lineWidth=8;x.strokeStyle=INK;x.stroke();
 x.fillStyle='#ffd98a';x.beginPath();x.roundRect(-452,-4,904,30,12);x.fill();x.stroke();x.fillStyle='#fff3cf';x.fillRect(-440,2,880,7);
 Object.values(ROSTER).forEach((f,i)=>glyph(x,f.g,-385+i*70,56,34,'rgba(255,225,150,.55)'));
 for(const p of PLAT.slice(1)){x.fillStyle='#8a5bd0';x.beginPath();x.roundRect(p.x0,p.y-2,p.x1-p.x0,24,12);x.fill();x.lineWidth=7;x.stroke();x.fillStyle='#d9bcff';x.fillRect(p.x0+12,p.y+3,p.x1-p.x0-24,5)}}
function fxd(p){const a=1-p.t/p.l;x.save();x.globalAlpha*=cl(a*1.6);x.translate(p.x,p.y);switch(p.ty){
 case'dot':x.fillStyle=p.c;x.beginPath();x.arc(0,0,p.r*(.4+.6*a),0,TAU);x.fill();break;
 case'line':x.strokeStyle=p.c;x.lineWidth=5*a+1;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(-p.vx*.05,-p.vy*.05);x.stroke();break;
 case'smoke':x.globalAlpha*=.55;x.fillStyle=p.c;x.beginPath();x.arc(0,0,p.r*(1.5-a*.7),0,TAU);x.fill();break;
 case'ring':x.strokeStyle=p.c;x.lineWidth=22*a+2;x.beginPath();x.arc(0,0,p.r*eo(1-a),0,TAU);x.stroke();x.strokeStyle='#fff';x.lineWidth=7*a;x.stroke();break;
 case'arc':x.scale(p.f,1);x.strokeStyle=p.c;x.lineWidth=36*a;x.lineCap='round';x.beginPath();x.arc(-30,30,p.r,-1.7+1.2*(1-a),.4);x.stroke();x.strokeStyle='#fff';x.lineWidth=12*a;x.stroke();break;
 case'wave':x.scale(p.f,1);x.strokeStyle=p.c;x.lineWidth=17*a+4;x.lineCap='round';{const r=p.r+(1-a)*95;x.beginPath();x.arc(-r*.6,0,r,-.85,.85);x.stroke();x.strokeStyle='#fff';x.lineWidth=5;x.stroke()}break;
 case'hit':x.rotate(p.a);{const r=p.r*(1.25-.5*a);starp(x,r,p.c,8);starp(x,r*.6,'#fff',8)}break;
 case'item':x.scale(a,a);item(x,p.art,p.r,p.x*.01+p.t);break;
 case'num':TX(x,p.s,0,0,46,p.c,{st:11});break;
 case'pop':{const k=back(p.t*7),A=G.A[p.who];x.setTransform(1,0,0,1,0,0);x.globalAlpha=cl(a*4);const c=G.cam,sx=cl(SCX+(p.x-c.x)*c.z,300,780),sy=cl(SCY+(p.y-c.y)*c.z-p.t*25,430+p.who*85,1180);x.translate(sx,sy);x.scale(k,k);x.rotate(-.05);TX(x,p.s,0,0,58,p.c,{max:560,st:15})}break;
 case'col':x.rotate(p.a);{const w=150*a;const g=x.createLinearGradient(0,0,1500,0);g.addColorStop(0,p.c);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.moveTo(-60,-w*.5);x.lineTo(1500,-w*1.5);x.lineTo(1500,w*1.5);x.lineTo(-60,w*.5);x.fill();x.fillStyle='rgba(255,255,255,.8)';x.fillRect(-60,-w*.22,1250,w*.44)}}
 x.restore()}
function fgt(f){if(f.s=='dead'||f.hide)return;if(f.inv>0&&!G.hl&&f.s!='script'&&f.s!='dodge'&&G.fr%8<3)return;const o=G.A[1-f.i];
 if(f.y<=2&&Math.abs(f.x)<440){x.fillStyle='rgba(20,8,40,.35)';x.beginPath();x.ellipse(f.x,3,52*Math.max(.1,1+f.y/900),9,0,0,TAU);x.fill()}
 if(f.s=='atk'&&f.mv?.k=='dash'||f.kill&&f.s=='hurt'||G.ult?.who==f.i&&f.f.ult.k=='rush')f.tr.forEach((p,i)=>{x.globalAlpha=.09*i/2;x.fillStyle=f.f.c;x.beginPath();x.arc(p[0],p[1]-46,20+i*3,0,TAU);x.fill()});x.globalAlpha=1;
 let pose='idle',mood=f.mood;if(f.s=='hurt'||f.s=='trap'){pose='hurt';mood='ko'}else if(f.s=='atk'){pose=f.pose||'idle';mood=mood||'atk'}else if(f.s=='script'){const u=G.ult;pose=G.fin||u&&u.who==f.i?f.pose:'hurt';mood=pose=='hurt'?'ko':'atk'}else if(f.s=='counter')pose='guard';else if(!f.ground)pose='air';else if(Math.abs(f.vx)>90)pose='run';if(G.over&&G.win==f)mood='win',pose='cheer';
 x.save();x.translate(f.x,f.y-72);if(f.s=='hurt'&&f.stun>.35)x.rotate(f.tm*13*Math.sign(f.vx));if(f.s=='dodge')x.rotate(f.tm/.34*TAU*Math.sign(f.vx));x.scale(f.face*1.32,1.32);
 fighter(x,f.id,{t:G.t+f.i,pose,p:f.pp||0,mood,tail:f.tail,sil:!!G.fin?.c,flash:f.flash>.05,blink:(G.t+f.i*1.3)%2.7<.1});x.restore();
 if(f.s=='trap'){x.save();x.translate(f.x,f.y-50);x.globalAlpha=.7;circ(x,0,0,82+4*Math.sin(G.t*9),f.i?ROSTER[IDS[0]].c+'66':ROSTER[IDS[1]].c+'66',5);circ(x,-30,-38,12,'#fff',0);x.restore()}
 // name tag
 x.globalAlpha=.95;const y=f.y-206;x.fillStyle=f.f.c;poly(x,[[f.x-11,y+20],[f.x+11,y+20],[f.x,y+36]],f.f.c,3);TX(x,f.f.n,f.x,y,26,f.f.c,{st:8});x.globalAlpha=1}
function ultd(){const u=G.ult;if(!u)return;const a=G.A[u.who],d=G.A[1-u.who],t=u.t,k=a.f.ult.k,art=a.f.ult.art,s=u.side,[c,c2]=COL[art]||COL.sun;
 if(k=='beam'&&t>.3){const w=(95+14*Math.sin(t*60))*cl((t-.3)*8)*cl((1.78-t)*8),x0=a.x+s*70;x.save();x.translate(x0,a.y-60);x.scale(s,1);for(const[q,cc]of[[1.35,c],[1,c2],[.55,'#fff']]){x.globalAlpha=q>1.2?.55:1;x.fillStyle=cc;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(30,-w*q,110,-w*q);x.lineTo(1500,-w*q);x.lineTo(1500,w*q);x.lineTo(110,w*q);x.quadraticCurveTo(30,w*q,0,0);x.fill()}x.globalAlpha=1;for(let i=0;i<9;i++){x.save();x.translate((t*2200+i*170)%1300+60,Math.sin(i*7+t*20)*w*.8);item(x,art,24,t+i);x.restore()}starp(x,70+15*Math.sin(t*50),'#fff',8);x.restore()}
 if(k=='wave'){const p=cl((t-.2)/1.5),wx=s*(-760+p*1500);x.save();x.translate(wx,0);x.scale(s,1);for(const[o,cc,h]of[[-70,'#2a62d8',520],[-20,'#4f9bff',450],[30,'#a8dcff',330]]){x.beginPath();x.moveTo(-1900,40);x.lineTo(-1900,-h*.7);for(let i=0;i<9;i++)x.lineTo(-900+i*100,-h*(.72+.05*Math.sin(i*2+t*12)));x.bezierCurveTo(60+o,-h*1.15,250+o,-h*.9,190+o,-h*.45);x.bezierCurveTo(150+o,-h*.62,70+o,-h*.5,120+o,40);x.closePath();x.fillStyle=cc;x.globalAlpha=.88;x.fill();x.lineWidth=7;x.strokeStyle='#fff';x.stroke()}x.restore()}
 if(k=='drop'){const p=cl((t-.3)/.65),y=lerp(-1500,-190,p*p*p);x.fillStyle='rgba(10,0,30,.45)';x.beginPath();x.ellipse(d.x,4,250*p+20,26,0,0,TAU);x.fill();x.save();x.translate(d.x,y);bigdrop(x,art,190,a.f);x.restore()}
 }
function skyd(s){const p=cl(s.t/s.d),c=COLS(s.m.art);x.save();x.globalAlpha=.35+.3*Math.sin(s.t*50);x.fillStyle=c;x.beginPath();x.ellipse(s.x,s.y+2,95*p+10,14,0,0,TAU);x.fill();x.globalAlpha=1;
 if(['light','bolt','ufo'].includes(s.m.art)){if(s.m.art=='ufo'){x.save();x.translate(s.x,s.y-520);item(x,'ufo',44,s.t);x.restore()}if(s.t>s.d-.07){const w=80*cl((s.d+.2-s.t)*5);x.globalAlpha=.85;x.fillStyle=c;x.beginPath();x.moveTo(s.x-w*.5,s.y-1300);x.lineTo(s.x+w*.5,s.y-1300);x.lineTo(s.x+w*1.3,s.y);x.lineTo(s.x-w*1.3,s.y);x.fill();x.fillStyle='#fff';x.fillRect(s.x-w*.35,s.y-1300,w*.7,1300)}else{x.globalAlpha=.25;x.fillStyle=c;x.beginPath();x.moveTo(s.x-20,s.y-1300);x.lineTo(s.x+20,s.y-1300);x.lineTo(s.x+90,s.y);x.lineTo(s.x-90,s.y);x.fill()}}
 else if(!s.h){x.translate(s.x,s.y-50-(1-p)*900);if(s.m.art=='arrow')x.rotate(1.57);item(x,s.m.art,42,s.t)}x.restore()}
function hud(){const t=G.t,k=back((t-4.6)*3);if(k<=0)return;x.save();x.translate(0,(1-k)*500);
 G.A.forEach((f,i)=>{const px=70+i*460,py=1370,sh=f.hud>0?Math.sin(t*90)*10*f.hud/.35:0,p=Math.round(f.pct);x.save();x.translate(px+sh,py);
  poly(x,[[18,0],[430,0],[412,150],[0,150]],'rgba(18,10,31,.88)',0);poly(x,[[18,0],[34,0],[16,150],[0,150]],f.f.c,0);
  x.save();x.beginPath();x.rect(20,-60,160,208);x.clip();x.translate(98,84);x.scale(1.15,1.15);fighter(x,f.id,{t:t+i,pose:'idle',mood:f.s=='hurt'||f.s=='dead'?'ko':'',sil:0});x.restore();
  TX(x,f.f.n,290,30,34,f.f.c,{max:215,st:0});const h=cl(p/140);TX(x,f.s=='dead'?'KO':p+'%',290,86,72,f.s=='dead'?'#ff4d4d':`hsl(${50-50*h},100%,${100-45*h}%)`,{st:12,max:215});
  for(let j=0;j<1;j++)circ(x,205+j*30,132,10,j<f.st?f.f.c:'#443a55',3);
  x.fillStyle='#352a48';x.fillRect(270,124,140,16);x.fillStyle=f.meter>=100?(G.fr%10<5?'#fff':'#ffd84a'):'#ffd84a';x.fillRect(270,124,1.4*Math.min(100,f.meter),16);
  x.restore()});x.restore();
 if(G.hl)return;x.save();x.translate(0,(k-1)*300);const[a,b]=G.A;TX(x,a.f.n,460,205,70,a.f.c,{al:'right',max:380});TX(x,b.f.n,620,205,70,b.f.c,{al:'left',max:380});TX(x,'VS',540,207,44,'#fff');TX(x,'WHO YOU GOT?',540,275,38,'#ffe9b0',{st:10});x.restore()}
function speed(cx,cy,c,al){x.save();x.translate(cx,cy);x.globalAlpha=al;x.fillStyle=c;for(let i=0;i<34;i++){const a=hr(i+Math.floor(G.fr/3)*31)*TAU,r=430+hr(i*3)*260;x.beginPath();x.moveTo(Math.cos(a)*r,Math.sin(a)*r);x.lineTo(Math.cos(a-.022)*1700,Math.sin(a-.022)*1700);x.lineTo(Math.cos(a+.022)*1700,Math.sin(a+.022)*1700);x.fill()}x.restore()}
function cutin(){const u=G.cut,f=G.A[u.who],t=u.t,s=u.who?-1:1,p=eo(t*5),out=cl((t-1.25)*6);x.fillStyle=`rgba(8,2,22,${.8*p*(1-out)})`;x.fillRect(0,0,1080,1920);x.save();x.translate(540,800);x.rotate(-.13*s);const h=300*p*(1-out);x.beginPath();x.rect(-900,-h,1800,h*2);x.clip();const g=x.createLinearGradient(-600,0,600,0);g.addColorStop(0,s>0?f.f.c2:f.f.c);g.addColorStop(1,s>0?f.f.c:f.f.c2);x.fillStyle=g;x.fillRect(-900,-300,1800,600);x.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<16;i++){const y=-300+hr(i)*600,w=300+hr(i+5)*500,q=((hr(i+8)*2200+t*3600)%2600)-1300;x.fillRect(s>0?-q:q,y,w,5+hr(i)*8)}
  x.save();x.translate(s*(-210)+s*(1-p)*-700+s*t*26,70);x.scale(5.4*s,5.4);fighter(x,f.id,{t:G.t+t,pose:'cast',mood:'atk',tail:1});x.restore();x.fillStyle='#fff';x.fillRect(-900,-h,1800,12);x.fillRect(-900,h-12,1800,12);x.restore();
 const k=back((t-.18)*4)*(1-out);if(t>.18){x.save();x.translate(540,1180);x.scale(k,k);TX(x,f.f.ult.n,0,0,92,'#fff',{max:940,st:24});TX(x,f.f.ult.q,0,86,48,f.f.c,{max:860,st:14});x.restore();x.save();x.translate(540,430);x.scale(k,k);TX(x,'ULTIMATE!',0,0,84,'#ffd84a',{st:22});x.restore()}}
function splash(){const t=G.t,part=eo((t-3.85)*2.4),fA=ROSTER[IDS[0]],fB=ROSTER[IDS[1]];
 const V=START-.25,bump=q=>q>0?Math.exp(-9*q)*Math.min(1,q*40):0,hitA=bump(t-START),hitB=bump(t-START-1.6),hitV=bump(t-START-.88);
 const half=(top,f,id,tr)=>{const hb=top?hitA:hitB;const on=t>tr,a=t-tr;x.save();x.translate(0,top?-part*1300:part*1300);x.beginPath();if(top){x.moveTo(0,0);x.lineTo(1080,0);x.lineTo(1080,890);x.lineTo(0,1030)}else{x.moveTo(0,1030);x.lineTo(1080,890);x.lineTo(1080,1920);x.lineTo(0,1920)}x.closePath();x.clip();
  const cx=top?380:740,cy=top?640:1235;const g=x.createRadialGradient(cx,cy,60,cx,cy,1000);g.addColorStop(0,on?f.c:(top?'#8f6bff':'#ff6ba9'));g.addColorStop(1,on?f.c2:(top?'#2c1470':'#5a1247'));x.fillStyle=g;x.fillRect(0,0,1080,1920);
  x.save();x.translate(cx,cy);x.rotate(t*.3*(top?1:-1));x.fillStyle=`rgba(255,255,255,${on?.13:.04})`;for(let i=0;i<12;i++){x.rotate(TAU/12);x.beginPath();x.moveTo(0,0);x.lineTo(-120,-1500);x.lineTo(120,-1500);x.fill()}x.restore();
  x.globalAlpha=on?.2:.07;glyph(x,f.g,top?850:230,top?500:1230,440,'#fff');x.globalAlpha=1;
  const z=(on?3.75+1.6*Math.pow(1-cl(a*4),2):3.6+.08*Math.sin(t*9)),sh=on&&a<.3?Math.sin(a*120)*22*(1-a/.3):0;x.save();x.translate(cx+sh+Math.sin(t*110)*26*hb,cy);x.scale((top?z:-z)*(1+.22*hb),z*(1+.22*hb));fighter(x,id,{t:t+(top?0:1),pose:on?(a<1?'spread':'cast'):'idle',mood:'atk',sil:!on,tail:on&&!top&&a<.6?.5:0});x.restore();
  if(on){const k=back(a*4.5),ny=top?235:1530;x.save();x.translate(540+(1-k)*(top?-900:900),ny);x.scale(1+.3*hb,1+.3*hb);TX(x,f.n,0,0,168,'#fff',{max:900,st:36});x.restore();if(a>.3){x.globalAlpha=cl((a-.3)*6);TX(x,f.tag,540,ny+(top?108:108),44,'#ffe9b0',{max:900,st:14});x.globalAlpha=1}if(a<.14){x.fillStyle=`rgba(255,255,255,${1-a/.14})`;x.fillRect(0,0,1080,1920)}}
  x.restore()};
 half(1,fA,IDS[0],.45);half(0,fB,IDS[1],.45);
 x.save();x.translate(0,0);if(part<1){x.globalAlpha=1-part;x.strokeStyle=INK;x.lineWidth=34;x.beginPath();x.moveTo(-20,1032);x.lineTo(1100,888);x.stroke();x.strokeStyle='#fff';x.lineWidth=14;x.stroke()}
 if(t<.45){x.globalAlpha=1;const p=1+.03*Math.sin(t*24);x.translate(540,958);x.rotate(-.13);x.scale(p,p);TX(x,'WHO WINS THIS FIGHT?',0,0,98,'#fff',{max:1000,st:28})}
 else if(t>V){const a=t-V,k=1+3.2*Math.pow(1-cl(a*5),2)+.45*hitV;x.globalAlpha=(1-part)*cl(a*9);x.translate(540,958);x.rotate(-.1+(a<.35?Math.sin(a*90)*.05:0));x.scale(k,k);for(let i=0;i<7;i++){const s=i%2?1:-1;x.save();x.rotate(i*.9);x.globalAlpha*=.8;poly(x,[[0,0],[170+30*Math.sin(t*40+i),-30*s],[150,8*s],[300,-6*s]],i%2?fA.c:fB.c,5);x.restore()}TX(x,'VS',0,0,250,'#ffd84a',{st:46})}
 x.restore();}
function hlbg(){const h=G.hl,f=G.A[h.who],k=cl(h.t*6);x.fillStyle=`rgba(8,2,26,${.66*k})`;x.fillRect(-2500,-2800,5000,5000);const g=x.createRadialGradient(f.x,f.y-60,30,f.x,f.y-60,420);g.addColorStop(0,f.f.c);g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=.5*k;x.fillStyle=g;x.fillRect(f.x-430,f.y-490,860,860);x.globalAlpha=1}
function hltx(){const h=G.hl,f=G.A[h.who].f,o=h.hit?cl((.6-(h.t-h.ht))*7):1,k=back(h.t*5);if(k<=0)return;speed(540,900,f.c,.16);x.save();x.globalAlpha=o;
 x.save();x.translate(540,215);x.scale(k,k);TX(x,'TYPICAL '+f.n,0,0,50,'#fff',{st:14});x.restore();
 x.save();x.translate(540,325);x.scale(k*(1+.02*Math.sin(h.t*9)),k*(1+.02*Math.sin(h.t*9)));x.rotate(-.03);TX(x,h.m.n,0,0,132,f.c,{max:980,st:32});x.restore();
 const q=cl((h.t-.22)*7);x.globalAlpha=o*q;TX(x,h.m.say,540,440+(1-q)*30,60,'#ffe9b0',{max:940,st:17});x.restore()}
function finbg(){const u=G.fin,m=u.mid,k=cl(u.t*4),L=G.A[u.s>0?u.a:u.d],R=G.A[u.s>0?u.d:u.a];if(u.c){x.fillStyle='#fff';x.fillRect(-2500,-2800,5000,5000);return}
 x.fillStyle=`rgba(6,0,18,${.86*k})`;x.fillRect(-2500,-2800,5000,5000);for(const[f,s]of[[L,-1],[R,1]]){const g=x.createLinearGradient(m+s*420,0,m,0);g.addColorStop(0,f.f.c);g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=.6*k;x.fillStyle=g;x.fillRect(s<0?m-900:m,-1500,900,3000)}x.globalAlpha=1}
function fintx(){const u=G.fin,k=cl(u.t*4);if(u.c)return;speed(540,850,'#fff',.16*k);x.fillStyle='#08020f';x.fillRect(0,0,1080,190*k);x.fillRect(0,1920-430*k,1080,430*k);
 const a=back((u.t-.45)*3);if(a>0){x.save();x.translate(540,330);const p=a*(1+.03*Math.sin(u.t*14));x.scale(p,p);TX(x,"WHO'S GOING DOWN?",0,0,100,'#fff',{max:960,st:28});x.restore()}}
function result(){const t=G.t-G.over-1.35;if(t<0)return;const w=G.win,l=G.A[1-w.i],f=w.f;const g=x.createRadialGradient(540,700,80,540,700,1300);g.addColorStop(0,f.c);g.addColorStop(1,f.c2);x.fillStyle=g;x.fillRect(0,0,1080,1920);x.save();x.translate(540,700);x.rotate(t*.3);x.fillStyle='rgba(255,255,255,.13)';for(let i=0;i<14;i++){x.rotate(TAU/14);x.beginPath();x.moveTo(0,0);x.lineTo(-110,-1500);x.lineTo(110,-1500);x.fill()}x.restore();
 for(let i=0;i<70;i++){const y=((hr(i)*2000+t*(260+hr(i+4)*340))%2100)-90;x.save();x.translate(hr(i+30)*1080+Math.sin(t*3+i)*30,y);x.rotate(t*5+i);x.fillStyle=`hsl(${hr(i+77)*360},95%,65%)`;x.fillRect(-9,-6,18,12);x.restore()}
 x.fillStyle='rgba(10,2,30,.3)';x.beginPath();x.ellipse(540,965,300,34,0,0,TAU);x.fill();
 x.save();x.translate(900,900);x.scale(-1.5,1.5);fighter(x,l.id,{t,pose:'clap',mood:'',blink:t%2<.12});x.restore();
 const k=back(t*2.6);x.save();x.translate(500,735+(1-k)*900);x.scale(3.6,3.6);fighter(x,w.id,{t,pose:'cheer',mood:'win'});x.restore();
 x.save();x.translate(540,225);const q=1+2.5*Math.pow(1-cl(t*4),2);x.scale(q,q);TX(x,f.n+' WINS!',0,0,140,'#fff',{max:960,st:34});x.restore();if(t>.4){x.globalAlpha=cl((t-.4)*5);TX(x,f.win,540,335,48,'#ffe9b0',{max:880,st:14});x.globalAlpha=1}
 if(t>1.1){const a=back((t-1.1)*3);x.save();x.translate(540,1095);x.scale(a,a);TX(x,'TAG '+(/^[AEIOU]/.test(f.n)?'AN ':'A ')+f.n+'!',0,0,92,'#ffd84a',{max:900,st:24});TX(x,'or comment the next 2 signs',0,72,46,'#fff',{max:900,st:14});x.restore();Object.keys(ROSTER).forEach((id,i)=>{const a=back((t-1.3-i*.05)*4);if(a<=0)return;const X=130+(i%6)*150,Y=1290+(i/6|0)*160;x.save();x.translate(X,Y);x.scale(a,a);x.beginPath();x.arc(0,0,66,0,TAU);x.fillStyle='rgba(15,5,35,.55)';x.fill();x.save();x.scale(.8,.8);fighter(x,id,{t:t+i,pose:'idle',mood:id==w.id?'win':''});x.restore();TX(x,ROSTER[id].n,0,70,23,ROSTER[id].c,{max:140,st:8});x.restore()})}
 if(t<.2){x.fillStyle=`rgba(255,255,255,${1-t*5})`;x.fillRect(0,0,1080,1920)}}
function draw(){const t=G.t,c=G.cam;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';
 if(G.over&&t-G.over>1.35)return result();
 if(t>3.8){bg(t);x.save();const sx=Math.sin(G.fr*2.1)*G.shake,sy=Math.cos(G.fr*2.7)*G.shake;x.translate(SCX+sx,SCY+sy);x.scale(c.z,c.z);x.translate(-c.x,-c.y);
  if(G.ult){x.fillStyle='rgba(10,2,30,.5)';x.fillRect(-2000,-2500,4000,4500)}
  stage();if(G.dark>0){x.fillStyle=G.fr%6<3?'rgba(120,0,30,.82)':'rgba(8,0,20,.9)';x.fillRect(-2500,-2800,5000,5000)}
  if(G.fin)finbg();else if(G.hl)hlbg();
  for(const s of G.sky)skyd(s);if(G.ult)ultd();for(const p of G.fx)if(p.ty!='pop'&&p.ty!='num'&&p.ty!='hit')fxd(p);
  const o=G.A[0].s=='atk'||G.ult?.who===0?[1,0]:[0,1];for(const i of o)fgt(G.A[i]);
  for(const p of G.pr){x.save();x.translate(p.x,p.y);x.rotate(Math.atan2(p.vy,p.vx));if(p.m.art=='case'||p.m.art=='rock')x.rotate(0);item(x,p.m.art,p.r,p.t);x.restore()}
  for(const p of G.fx)if(p.ty=='hit'||p.ty=='num')fxd(p);x.restore();
  if(G.dark>0)speed(540,850,'#fff',.8);else if(G.ult)speed(540,850,'#fff',.22);
  if(G.fin)fintx();else hud();if(G.hl)hltx();if(!G.fin)for(const p of G.fx)if(p.ty=='pop')fxd(p);
  // off-screen marker
  for(const f of G.A){if(f.s=='dead')continue;const X=SCX+(f.x-c.x)*c.z,Y=SCY+(f.y-46-c.y)*c.z;if(X<-20||X>1100||Y<-20){const mx=cl(X,85,995),my=cl(Y,370,1250);circ(x,mx,my,62,'rgba(15,5,35,.8)',5);x.save();x.translate(mx,my);x.scale(.75,.75);fighter(x,f.id,{t,pose:'hurt',mood:'ko'});x.restore()}}
  const cd=[['FIGHT!',4.42]];for(const[s,a]of cd){const q=t-a,L=s.length>1?.75:.45;if(q>0&&q<L){const k=1+1.6*Math.pow(1-cl(q*7),2);x.save();x.globalAlpha=cl((L-q)*7);x.translate(540,680);x.scale(k,k);TX(x,s,0,0,s.length>1?230:320,s.length>1?'#ffd84a':'#fff',{st:50});x.restore()}}
  if(G.cut)cutin();
  if(G.flash>0){x.fillStyle=`rgba(255,255,255,${G.flash*2})`;x.fillRect(0,0,1080,1920)}
  if(G.over){const q=t-G.over,k=1+2*Math.pow(1-cl(q*5),2);x.save();x.translate(540,700);x.rotate(-.06);x.scale(k,k);TX(x,'KNOCKOUT!',0,0,185,'#ffd84a',{max:880,st:44});x.restore()}}
 if(t<4.3)splash()}
