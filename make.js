// node make.js leo scorpio [seed] [--still t1,t2,...]
const{chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),{find,play}=require('./seed.js');
(async()=>{const v=process.argv.slice(2),si=v.indexOf('--still'),[a,b,sd]=si<0?v:v.slice(0,si),r=sd?{s:+sd,g:play(a,b,+sd)}:find(a,b);const OFF=96,total=Math.floor(r.g.t*60)-OFF; // OFF = scene.js START in frames
 console.log(a,'vs',b,'seed',r.s,'winner',r.g.win.id,'length',r.g.t.toFixed(1));fs.writeFileSync('out/ev.json',JSON.stringify({a,b,seed:r.s,win:r.g.win.id,over:r.g.over,dur:(total+OFF)/60,start:OFF/60,hl:r.g.hls,ev:r.g.ev}));
 const br=await chromium.launch(),mk=async()=>{const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.log('PAGE ERROR',e.message);process.exit(1)});await p.goto('file://'+__dirname+'/page.html');await p.evaluate(([a,b,s])=>{init(a,b,s)},[a,b,r.s]);return p},
 get=async(p,f)=>Buffer.from((await p.evaluate(f=>{adv(f+96);draw();return cv.toDataURL('image/jpeg',.93)},f)).slice(23),'base64');
 if(si>=0){const p=await mk();let i=0;for(const s of v[si+1].split(',').map(Number).sort((a,b)=>a-b))fs.writeFileSync(`out/still_${String(i++).padStart(2,'0')}.jpg`,await get(p,Math.floor(s*60)));return br.close()}
 const W=4,n=Math.ceil(total/W);await Promise.all([0,1,2,3].map(async w=>{const p=await mk(),ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','60','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-maxrate','15M','-bufsize','20M','-pix_fmt','yuv420p',`out/part${w}.mp4`],{stdio:['pipe',1,2]});
 for(let f=w*n;f<Math.min(total,(w+1)*n);f++)if(!ff.stdin.write(await get(p,f)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await new Promise(r=>ff.on('close',r))}));await br.close()})()
