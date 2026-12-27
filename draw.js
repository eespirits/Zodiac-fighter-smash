// Vector art: fighters, projectiles, effects. All drawn in local units (body radius 46).
const INK='#120a1f',TAU=Math.PI*2;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,eo=t=>1-Math.pow(1-cl(t),3),back=t=>{t=cl(t);return 1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2)};
const hr=n=>{const s=Math.sin(n*127.1+3.3)*43758.5453;return s-Math.floor(s)};
const FN=(w,s)=>`${w} ${s}px Inter, "DejaVu Sans"`;
function circ(x,a,b,r,f,lw=5){x.beginPath();x.arc(a,b,r,0,TAU);x.fillStyle=f;x.fill();if(lw){x.lineWidth=lw;x.strokeStyle=INK;x.stroke()}}
function ell(x,a,b,r,s,rot,f,lw=5){x.beginPath();x.ellipse(a,b,r,s,rot,0,TAU);x.fillStyle=f;x.fill();if(lw){x.lineWidth=lw;x.strokeStyle=INK;x.stroke()}}
function poly(x,p,f,lw=5){x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.fillStyle=f;x.fill();if(lw){x.lineWidth=lw;x.lineJoin='round';x.strokeStyle=INK;x.stroke()}}
function curve(x,w,col,fn){x.lineCap='round';x.lineJoin='round';x.lineWidth=w+9;x.strokeStyle=INK;x.beginPath();fn(x);x.stroke();x.lineWidth=w;x.strokeStyle=col;x.beginPath();fn(x);x.stroke()}
function glyph(x,s,a,b,sz,col){x.fillStyle=col;x.font=`bold ${sz}px "DejaVu Sans"`;x.textAlign='center';x.textBaseline='middle';x.fillText(s+'\uFE0E',a,b)}
function TX(x,s,a,b,size,col,o={}){const w=o.w||900,mx=o.max||960,st=o.st??size*.2;x.font=FN(w,size);const m=x.measureText(s).width;if(m>mx){size*=mx/m;x.font=FN(w,size)}x.textAlign=o.al||'center';x.textBaseline='middle';x.lineJoin='round';if(st){x.lineWidth=st;x.strokeStyle=INK;x.strokeText(s,a,b)}x.fillStyle=col;x.fillText(s,a,b)}

const BACK={
leo(x,f,t){for(let k=0;k<15;k++){const a=k/15*TAU+.1,l=78+8*Math.sin(t*7+k*2);poly(x,[[Math.cos(a-.26)*40,Math.sin(a-.26)*40],[Math.cos(a)*l,Math.sin(a)*l],[Math.cos(a+.26)*40,Math.sin(a+.26)*40]],k%2?'#c9480e':'#e8641a')}
 curve(x,9,f.c,c=>{c.moveTo(-40,28);c.quadraticCurveTo(-95,30,-92,-18+8*Math.sin(t*5))});circ(x,-92,-24+8*Math.sin(t*5),13,'#c9480e')},
scorpio(x,f,t,s){const w=Math.sin(t*4)*5,st=s.tail||0;const P=[[-38,20],[-72,8],[-92,-24],[-88,-62],[-62,-88+w]].map((p,i)=>[lerp(p[0],[-38,-30,-5,30,78][i],st),lerp(p[1],[20,-50,-78,-66,-30][i],st)]);
 P.forEach((p,i)=>circ(x,p[0],p[1],19-i*1.8,i%2?f.c2:'#7a1c86'));const e=P[4];x.save();x.translate(e[0],e[1]);x.rotate(lerp(.5,1.1,st));poly(x,[[-10,-12],[36,2],[-8,14]],'#7dff6a');x.restore()},
aries(x,f,t){},
taurus(x,f,t){curve(x,8,f.c2,c=>{c.moveTo(-42,20);c.quadraticCurveTo(-78,10,-80,40+6*Math.sin(t*4))})},
gemini(x,f,t){x.globalAlpha*=.55;circ(x,-26+6*Math.sin(t*3),-6,42,f.c2);x.globalAlpha/=.55},
cancer(x,f,t){ell(x,-14,-6,56,52,0,'#ff8f7a');for(let k=0;k<4;k++)circ(x,-56+k*4,-30+k*18,5,'#ffd0c4',0)},
virgo(x,f,t){circ(x,-30,-46,20,'#6b4226');ell(x,-6,-14,54,48,0,'#6b4226')},
libra(x,f,t){for(const s of[-1,1])ell(x,-34,-10+s*20,34,15,s*.5+.12*Math.sin(t*6),'#ffd6ef')},
sagittarius(x,f,t){poly(x,[[-20,-30],[-84,8+8*Math.sin(t*5)],[-70,46],[-20,40]],f.c2);x.save();x.translate(-30,-34);x.rotate(-.5);for(let k=0;k<3;k++)poly(x,[[-10+k*9,-26],[-4+k*9,-40],[2+k*9,-26]],'#ffd84a',3);x.fillStyle='#5a3418';x.fillRect(-12,-26,28,40);x.restore()},
capricorn(x,f,t){curve(x,13,'#4fa89a',c=>{c.moveTo(-38,24);c.quadraticCurveTo(-78,40,-84,4)});poly(x,[[-84,8],[-108,-22],[-84,-14],[-66,-28]],'#4fa89a')},
aquarius(x,f,t){for(let k=0;k<4;k++)curve(x,10,k%2?'#bff3ff':f.c2,c=>{c.moveTo(-20,-30+k*12);c.quadraticCurveTo(-60,-50+k*18+8*Math.sin(t*5+k),-84,-26+k*17+10*Math.sin(t*5+k+1))})},
pisces(x,f,t){const w=8*Math.sin(t*5);poly(x,[[-36,6],[-88,-26+w],[-74,6],[-88,40+w]],'#8fb4ff');poly(x,[[-20,-40],[-34,-78],[14,-46]],'#8fb4ff')}};
const FRONT={
leo(x,f,t){poly(x,[[-24,-42],[-30,-78],[-12,-60],[0,-84],[12,-60],[30,-78],[24,-42]],'#ffd84a');circ(x,0,-54,5,'#ff3b5c',2)},
aries(x,f){for(const s of[-1,1])curve(x,15,'#f3dfb8',c=>{const o=s>0?8:0;c.moveTo(s*20+o,-40);c.bezierCurveTo(s*48+o,-72,s*78+o,-40,s*60+o,-14);c.bezierCurveTo(s*50+o,-2,s*38+o,-14,s*47+o,-24)})},
taurus(x,f){for(const s of[-1,1])poly(x,[[s*22,-40],[s*58,-46],[s*66,-78],[s*78,-40],[s*48,-22]],'#fff3d6');x.lineWidth=5;x.strokeStyle='#ffd84a';x.beginPath();x.arc(20,20,9,0,TAU);x.stroke()},
gemini(x,f){x.save();x.beginPath();x.arc(0,0,44,0,TAU);x.clip();x.fillStyle=f.c2;x.globalAlpha*=.85;x.fillRect(-60,-60,64,120);x.restore();for(const s of[-1,1])curve(x,6,s<0?f.c2:f.c,c=>{c.moveTo(s*4,-44);c.quadraticCurveTo(s*10,-74,s*30,-72)})},
cancer(x,f){for(const s of[-1,1]){curve(x,5,f.c,c=>{c.moveTo(s*14+6,-40);c.lineTo(s*18+6,-60)});circ(x,s*18+6,-64,7,'#fff',4)}},
virgo(x,f){x.lineWidth=5;x.strokeStyle=INK;for(const a of[8,34]){x.beginPath();x.arc(a,-6,15,0,TAU);x.stroke()}for(let k=0;k<5;k++)ell(x,-28+k*14,-44-6*Math.sin(k/4*3.14),9,5,-.6+k*.3,'#e8ffb0',3)},
libra(x,f,t){curve(x,6,'#ffd84a',c=>{c.moveTo(0,-44);c.lineTo(0,-72)});const w=.18*Math.sin(t*3);x.save();x.translate(0,-72);x.rotate(w);curve(x,5,'#ffd84a',c=>{c.moveTo(-36,0);c.lineTo(36,0)});for(const s of[-1,1]){x.beginPath();x.arc(s*36,8,13,0,Math.PI);x.fillStyle='#ffd84a';x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke()}x.restore()},
scorpio(x,f){poly(x,[[-34,-34],[-20,-66],[-2,-44],[14,-68],[34,-32]],'#2a0a38');},
sagittarius(x,f){poly(x,[[-44,-22],[-30,-58],[10,-62],[46,-30],[20,-38]],f.c2);poly(x,[[-26,-52],[-60,-84],[-14,-62]],'#ff6b6b')},
capricorn(x,f){for(const s of[-1,1])poly(x,[[s*10,-42],[s*14-14,-88],[s*30-30,-104],[s*30-4,-74],[s*30,-34]],'#e8dcc8');poly(x,[[16,32],[28,32],[31,60],[22,70],[13,60]],'#d8303f',4)},
aquarius(x,f,t){curve(x,5,'#bff3ff',c=>{c.moveTo(0,-44);c.lineTo(4,-70)});circ(x,4,-76,9+Math.sin(t*8)*2,'#fff36b',4);x.globalAlpha*=.55;ell(x,20,-7,32,14,0,'#bff3ff',4);x.globalAlpha/=.55},
pisces(x,f,t){for(let k=0;k<3;k++)ell(x,-22+k*2,4+k*11,10,6,0,'#8fb4ff',3);x.save();x.translate(30,-50);circ(x,0,0,8+3*Math.sin(t*2),'rgba(200,230,255,.6)',3);x.restore()}};

function face(x,s){const m=s.mood;const E=[[8,-6],[34,-6]];
 if(m=='ko'){x.lineWidth=6;x.strokeStyle=INK;x.lineCap='round';for(const[a,b]of E){x.beginPath();x.moveTo(a-7,b-7);x.lineTo(a+7,b+7);x.moveTo(a+7,b-7);x.lineTo(a-7,b+7);x.stroke()}circ(x,22,18,8,INK,0);return}
 if(m=='win'||m=='heal'){x.lineWidth=6;x.strokeStyle=INK;x.lineCap='round';for(const[a,b]of E){x.beginPath();x.arc(a,b+4,8,3.5,5.93);x.stroke()}x.beginPath();x.arc(21,10,13,0,Math.PI);x.fillStyle='#7a1030';x.fill();x.lineWidth=4;x.stroke();return}
 for(const[a,b]of E){ell(x,a,b,10,s.blink?2:14,0,'#fff',4);if(!s.blink){ell(x,a+4,b+1,5,8,0,INK,0);circ(x,a+6,b-3,2.4,'#fff',0)}}
 x.lineCap='round';x.lineWidth=7;x.strokeStyle=INK;x.beginPath();x.moveTo(-3,-26);x.lineTo(17,-17);x.moveTo(46,-26);x.lineTo(28,-17);x.stroke();
 if(m=='atk'){x.beginPath();x.ellipse(22,20,12,9,0,0,TAU);x.fillStyle='#7a1030';x.fill();x.lineWidth=4;x.stroke();x.fillStyle='#fff';x.fillRect(13,12,18,5)}
 else{x.lineWidth=5;x.beginPath();x.moveTo(13,19);x.quadraticCurveTo(23,23,33,15);x.stroke()}}
// s:{t,mood,pose,p(0..1),run,air,flash,sil,blink}
function fighter(x,id,s){const f=ROSTER[id],t=s.t;x.save();
 const h1=[-34,16],h2=[46,14],f1=[-18,46],f2=[18,46];let sq=1+.03*Math.sin(t*6),lean=0;
 if(s.pose=='run'){const a=t*20;f1[0]=-4+Math.cos(a)*26;f1[1]=44+Math.min(0,Math.sin(a)*16);f2[0]=-4-Math.cos(a)*26;f2[1]=44+Math.min(0,-Math.sin(a)*16);h1[0]=-20-Math.cos(a)*20;h2[0]=30+Math.cos(a)*20;lean=.16}
 if(s.pose=='air'){f1[1]=40;f2[1]=52;h1[1]=-14;h2[1]=-10;lean=-.08}
 if(s.pose=='wind'){h2[0]=-46;h2[1]=-4;h1[0]=-40;lean=-.28;sq=.88}
 if(s.pose=='punch'){h2[0]=lerp(20,92,eo(s.p*3));h2[1]=2;lean=.22}
 if(s.pose=='dash'){h2[0]=74;h2[1]=-6;h1[0]=66;h1[1]=20;f1[0]=-50;f2[0]=-40;f1[1]=30;f2[1]=16;lean=.42;sq=.9}
 if(s.pose=='up'){h2[0]=30;h2[1]=-78;h1[1]=30;f1[1]=56;lean=-.15;sq=1.12}
 if(s.pose=='cast'){h2[0]=66;h2[1]=-8;h1[0]=54;h1[1]=16;lean=.1}
 if(s.pose=='spread'){h1[0]=-72;h1[1]=-26;h2[0]=76;h2[1]=-26;sq=1.1}
 if(s.pose=='guard'){h1[0]=42;h1[1]=-6;h2[0]=48;h2[1]=16;sq=.93}
 if(s.pose=='hurt'){h1[1]=-24;h2[1]=-30;f1[0]=-34;f2[0]=34;lean=-.3}
 if(s.pose=='cheer'){const b=Math.abs(Math.sin(t*7));h1[0]=-50;h2[0]=54;h1[1]=-50-b*16;h2[1]=-50-b*16;x.translate(0,-b*18)}
 if(s.pose=='clap'){const b=Math.abs(Math.sin(t*9))*16;h1[0]=14-b;h2[0]=34+b;h1[1]=h2[1]=26}
 if(s.sil){x.filter='brightness(0)'}else if(s.flash)x.filter='brightness(2.6) saturate(.4)';
 const glove=id=='cancer'?'#ff8f7a':'#fff';
 ell(x,f1[0],f1[1],18,11,0,f.c2);
 x.save();x.rotate(lean);x.scale(2-sq,sq);BACK[id](x,f,t,s);x.restore();
 const hand=h=>{if(id=='cancer'){x.save();x.translate(h[0],h[1]);poly(x,[[-14,10],[-16,-10],[2,-24],[2,-6],[22,-20],[20,4],[4,16]],glove);x.restore()}else circ(x,h[0],h[1],14,glove)};
 hand(h1);
 x.save();x.rotate(lean);x.scale(2-sq,sq);
 const g=x.createRadialGradient(-14,-18,4,0,0,50);g.addColorStop(0,'#fff');g.addColorStop(.28,f.c);g.addColorStop(.75,f.c);g.addColorStop(1,f.c2);circ(x,0,0,46,g,6);
 FRONT[id](x,f,t,s);face(x,s);glyph(x,f.g,-24,18,25,'rgba(18,10,31,.75)');x.restore();
 ell(x,f2[0],f2[1],18,11,0,f.c2);hand(h2);
 if(id=='sagittarius'){x.save();x.translate(h2[0],h2[1]);curve(x,6,'#d9a35c',c=>c.arc(-12,0,34,-1.1,1.1));x.restore()}
 x.restore()}

const COL={fire:['#ff7a1a','#ffe14d'],rock:['#9b7b56','#5fdc8a'],twin:['#ffe14d','#9b4dff'],chat:['#ffe14d','#9b4dff'],water:['#3fa0ff','#c4ecff'],shell:['#ff8f7a','#fff'],tear:['#7fb4ff','#fff'],sun:['#ffb52e','#fff3b0'],light:['#fff3b0','#ffd84a'],leaf:['#a4e05a','#fff'],pen:['#ff3b4f','#fff'],mail:['#fff','#a4e05a'],check:['#a4e05a','#fff'],heart:['#ff5ab4','#fff'],venom:['#b03bff','#7dff6a'],arrow:['#ffd84a','#a86bff'],star:['#ffd84a','#fff'],case:['#7a4d28','#ffd84a'],clock:['#fff','#d8303f'],bolt:['#35d6ff','#fff36b'],ufo:['#35d6ff','#7dff6a'],bubble:['#9fd0ff','#fff'],snack:['#ffb052','#fff'],bull:['#3ddc84','#fff'],scale:['#ffd84a','#ff8ad1'],tower:['#8a97ad','#ffd84a']};
function heart(x,r,f){x.beginPath();x.moveTo(0,r*.9);x.bezierCurveTo(-r*1.6,-r*.2,-r*.7,-r*1.3,0,-r*.45);x.bezierCurveTo(r*.7,-r*1.3,r*1.6,-r*.2,0,r*.9);x.fillStyle=f;x.fill();x.lineWidth=5;x.strokeStyle=INK;x.stroke()}
function starp(x,r,f,n=5){const p=[];for(let i=0;i<n*2;i++){const a=i/n/2*TAU-1.57,q=i%2?r*.48:r;p.push([Math.cos(a)*q,Math.sin(a)*q])}poly(x,p,f)}
function item(x,art,r,t){const[c,d]=COL[art]||COL.star;x.save();switch(art){
 case'rock':x.rotate(t*6);poly(x,[[-r,-r*.3],[-r*.4,-r],[r*.6,-r*.8],[r,r*.1],[r*.4,r],[-r*.7,r*.7]],'#9b7b56');poly(x,[[-r*.5,-r*.2],[0,-r*.6],[r*.4,-r*.1]],'#b99870',0);break;
 case'chat':x.beginPath();x.roundRect(-r*1.2,-r*.8,r*2.4,r*1.5,r*.5);x.fillStyle=Math.sin(t*20)>0?c:d;x.fill();x.lineWidth=5;x.strokeStyle=INK;x.stroke();for(let k=-1;k<2;k++)circ(x,k*r*.6,0,r*.16,INK,0);break;
 case'tear':case'water':poly(x,[[r*1.4,0],[0,-r*.7],[-r*.8,0],[0,r*.7]],c);circ(x,-r*.2,0,r*.72,c);circ(x,-r*.4,-r*.2,r*.2,'#fff',0);break;
 case'pen':x.fillStyle=INK;poly(x,[[-r*1.6,-9],[r,-9],[r*1.7,0],[r,9],[-r*1.6,9]],c);poly(x,[[r,-9],[r*1.7,0],[r,9]],'#ffe3c0',3);break;
 case'mail':x.rotate(Math.sin(t*9)*.15);poly(x,[[-r*1.2,-r*.8],[r*1.2,-r*.8],[r*1.2,r*.8],[-r*1.2,r*.8]],'#fff');x.beginPath();x.moveTo(-r*1.2,-r*.8);x.lineTo(0,r*.15);x.lineTo(r*1.2,-r*.8);x.stroke();circ(x,r*1.1,-r*.8,r*.35,'#ff3b4f',4);break;
 case'check':curve(x,r*.42,c,q=>{q.moveTo(-r*.8,0);q.lineTo(-r*.2,r*.6);q.lineTo(r*.9,-r*.7)});break;
 case'heart':x.scale(1+.12*Math.sin(t*18),1+.12*Math.sin(t*18));heart(x,r,c);break;
 case'venom':circ(x,0,0,r,c);circ(x,r*.2,-r*.1,r*.5,d,0);for(let k=1;k<4;k++)circ(x,-r*k*.9,Math.sin(t*16+k)*8,r*(.6-k*.13),d,3);break;
 case'arrow':curve(x,7,'#e0b070',q=>{q.moveTo(-r*2,0);q.lineTo(r*1.2,0)});poly(x,[[r*1,-r*.55],[r*2,0],[r*1,r*.55]],c);poly(x,[[-r*2.2,-r*.5],[-r*1.4,0],[-r*2.2,r*.5]],d);break;
 case'case':x.rotate(t*9);x.lineWidth=7;x.strokeStyle=INK;x.strokeRect(-r*.4,-r*1.05,r*.8,r*.5);poly(x,[[-r*1.2,-r*.75],[r*1.2,-r*.75],[r*1.2,r*.8],[-r*1.2,r*.8]],c);poly(x,[[-r*.2,-r*.15],[r*.2,-r*.15],[r*.2,r*.2],[-r*.2,r*.2]],d,3);break;
 case'clock':circ(x,0,0,r*1.2,'#fff',8);x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(0,-r*.8);x.moveTo(0,0);x.lineTo(Math.cos(t*14)*r*.6,Math.sin(t*14)*r*.6);x.stroke();break;
 case'bolt':poly(x,[[-r*.3,-r*1.3],[r*.7,-r*1.3],[r*.1,-r*.3],[r*.8,-r*.3],[-r*.6,r*1.4],[-r*.1,r*.1],[-r*.8,r*.1]],d);break;
 case'ufo':ell(x,0,-r*.3,r*.7,r*.7,0,'#bff3ff');ell(x,0,0,r*1.6,r*.5,0,'#8a97ad');for(let k=-1;k<2;k++)circ(x,k*r*.9,r*.05,r*.14,d,0);break;
 case'bubble':x.globalAlpha*=.75;circ(x,0,0,r*1.2,'rgba(160,210,255,.55)',4);circ(x,-r*.4,-r*.5,r*.25,'#fff',0);break;
 case'light':break;
 default:x.rotate(t*8);starp(x,r*1.2,c)}x.restore()}
function bigdrop(x,art,r,f){if(art=='bull'){ell(x,0,0,r*1.1,r*.85,0,f.c,12);for(const s of[-1,1])poly(x,[[s*r*.5,-r*.6],[s*r*1.1,-r*.7],[s*r*1.2,-r*1.3],[s*r*1.45,-r*.6],[s*r*.95,-r*.3]],'#fff3d6',12);ell(x,0,r*.3,r*.55,r*.35,0,'#c9ffe0',10);circ(x,-r*.2,r*.3,r*.09,INK,0);circ(x,r*.2,r*.3,r*.09,INK,0);x.lineWidth=14;x.strokeStyle=INK;for(const s of[-1,1]){x.beginPath();x.arc(s*r*.4,-r*.2,r*.16,.2,2.9);x.stroke()}TX(x,'Zzz',r*1.05,-r*1.5,r*.5,'#fff')}
 else if(art=='scale'){poly(x,[[-r*.8,-r],[r*.8,-r],[r*1.1,r*.9],[-r*1.1,r*.9]],'#ffd84a',14);TX(x,'GUILTY',0,0,r*.45,'#fff');x.lineWidth=20;x.beginPath();x.arc(0,-r*1.15,r*.28,2.8,6.6);x.stroke()}
 else{poly(x,[[-r*.75,-r*1.9],[r*.75,-r*1.9],[r*.75,r],[-r*.75,r]],'#6d7a92',14);for(let i=0;i<5;i++)for(let j=0;j<3;j++){x.fillStyle=hr(i*7+j)>.3?'#ffe58a':'#39435a';x.fillRect(-r*.52+j*r*.4,-r*1.65+i*r*.5,r*.25,r*.3)}}}
