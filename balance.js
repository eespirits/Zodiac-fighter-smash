// Tunes one damage multiplier per fighter until round-robin win rates sit near 50%.
const fs=require('fs'),R=require('./roster.js'),{Game}=require('./engine.js'),I=Object.keys(R);let P={...require('./power.json')},rate,mat,best=[9];
const rounds=9,t0=Date.now();
for(let it=0;it<rounds&&Date.now()-t0<38000;it++){for(const k of I)R[k].pw=P[k];const w={},n={};mat={};
 for(const a of I)for(const b of I)if(a!=b)for(let s=1;s<=(it>5?8:5);s++){const g=new Game(R,a,b,s*97+it*1009);while(!g.over&&g.t<70)g.step();if(!g.win)continue;n[a]=(n[a]||0)+1;n[b]=(n[b]||0)+1;w[g.win.id]=(w[g.win.id]||0)+1;const K=[a,b].sort().join(' v ');(mat[K]??={});mat[K][g.win.id]=(mat[K][g.win.id]||0)+1}
 rate=Object.fromEntries(I.map(k=>[k,(w[k]||0)/n[k]]));const sp=Math.max(...Object.values(rate))-Math.min(...Object.values(rate));if(sp<best[0])best=[sp,{...P},rate,mat];
 if(it==0)console.log('before',I.map(k=>k.slice(0,3)+' '+(rate[k]*100|0)).join('  '));for(const k of I)P[k]=Math.max(.6,Math.min(1.9,P[k]*Math.exp((.5-rate[k])*(it<3?.5:.25))))}
fs.writeFileSync('power.json',JSON.stringify(Object.fromEntries(I.map(k=>[k,+best[1][k].toFixed(3)]))));
console.log('after ',I.map(k=>k.slice(0,3)+' '+(best[2][k]*100|0)).join('  '));console.log(fs.readFileSync('power.json','utf8'),((Date.now()-t0)/1000).toFixed(0)+'s');
