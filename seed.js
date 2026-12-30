// Finds the first well-paced fight. Scores pacing only; it reports, never picks, the winner.
const R=require('./roster.js'),{Game,T0}=require('./engine.js');
function play(a,b,s){const g=new Game(R,a,b,s);while(g.t<75&&!(g.over&&g.t>g.over+6.2))g.step();return g}
function find(a,b,from=1,max=2500){let best=null;for(let s=from;s<from+max;s++){const g=play(a,b,s);if(!g.over)continue;const d=g.over-T0,k=g.kos;
 const T=[T0,...g.ev.filter(e=>['hit','smash','cut','ko','fin','hl'].includes(e.k)&&e.t<=g.over).map(e=>e.t)],gap=Math.max(...T.slice(1).map((q,i)=>q-T[i]));const sm=g.ev.filter(e=>e.k=='smash').map(e=>e.t),fair=k.every(q=>sm.some(z=>q-z>0&&q-z<1.9));const hl=g.hls.length,h1=hl?g.hls[0].t-T0:99;const ok=fair&&hl==4&&h1<5&&!g.finU&&g.finP>=35&&gap<3.3&&d>22&&d<38&&g.win.st==1&&g.A[0].ults+g.A[1].ults>=1&&k[0]-T0>6&&k[1]-k[0]>4.5&&k[2]-k[1]>5&&g.used.size>=6;if(ok)return{s,g};const sc=(fair?0:20)+(4-hl)*9+(h1<5?0:3)+(g.finU?6:0)+(g.finP>=35?0:3)+(d>20&&d<38?0:50)+gap+(g.A[0].ults+g.A[1].ults?0:3)+(g.win.st==1?0:4);if(!best||sc<best.sc)best={s,g,sc}}return best}
module.exports={play,find};
if(require.main===module){const[a,b]=process.argv.slice(2);console.time('search');let st=[];for(let s=1;s<=150;s++){const g=play(a,b,s);st.push([g.over?g.over-T0:99,g.win?.i,g.kos.length,g.used.size,g.A[0].ults,g.A[1].ults])}
 const D=st.map(q=>q[0]).sort((x,y)=>x-y);console.log('dur p10/50/90',D[15].toFixed(1),D[75].toFixed(1),D[135].toFixed(1),'wins',st.filter(q=>q[1]===0).length,st.filter(q=>q[1]===1).length,'moves',(st.reduce((q,w)=>q+w[3],0)/150).toFixed(1),'ults',st.reduce((q,w)=>q+w[4]+w[5],0)/150);
 const r=find(a,b);console.log(r?`seed ${r.s} winner ${r.g.win.id} dur ${(r.g.over-T0).toFixed(1)} kos ${r.g.kos} total ${r.g.t.toFixed(1)}`:'none');console.timeEnd('search')}
