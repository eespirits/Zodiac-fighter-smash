// Low-poly kit: materials, characters, furniture. Everything is a pure function of time once built.
import * as T from 'three';
export {T};
let sd=7;export const seed=n=>{sd=n};export const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
export const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=t=>{t=cl(t);return t*t*(3-2*t)},back=t=>{t=cl(t);const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2};
export const G=(...c)=>{const g=new T.Group();c.forEach(x=>x&&g.add(x));return g};
const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.85,...o});
export const M=(geo,c,x=0,y=0,z=0,o)=>{const m=new T.Mesh(geo,c&&c.isMaterial?c:mat(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m};
export const box=(w,h,d,c,x,y,z,o)=>M(new T.BoxGeometry(w,h,d),c,x,y,z,o);
export const cyl=(a,b,h,c,x,y,z,n=10,o)=>M(new T.CylinderGeometry(a,b,h,n),c,x,y,z,o);
export const sph=(r,c,x,y,z,o)=>M(new T.SphereGeometry(r,18,14),c,x,y,z,{flatShading:false,roughness:.35,...o});
// faceted blob, each face tinted a little differently
export function blob(r,c,x=0,y=0,z=0,s=[1,1,1],det=1,jit=.07,tint=.07){const g=new T.IcosahedronGeometry(r,det),p=g.attributes.position,col=[],C=new T.Color(c),k={};
 for(let i=0;i<p.count;i++){const id=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(3)).join();const q=k[id]??=1+(rnd()-.5)*2*jit;p.setXYZ(i,p.getX(i)*q*s[0],p.getY(i)*q*s[1],p.getZ(i)*q*s[2])}
 for(let i=0;i<p.count;i+=3){const d=(rnd()-.5)*2*tint,a=C.clone().offsetHSL(0,0,d);for(let j=0;j<3;j++)col.push(a.r,a.g,a.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();return M(g,mat(0xffffff,{vertexColors:true}),x,y,z)}
export function texPlane(w,h,draw,px=256){const c=document.createElement('canvas');c.width=w*px;c.height=h*px;const g=c.getContext('2d');draw(g,c.width,c.height);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.9}));m.castShadow=m.receiveShadow=true;return m}
export const note=(lines,w=2.6,h=2.6,bg='#f6e27a')=>{const n=texPlane(w,h,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle='#2b1a12';g.textAlign='center';g.textBaseline='middle';let s=H/(lines.length+.6);for(const l of lines){g.font=s+'px Lilita';s=Math.min(s,s*W*.88/g.measureText(l).width)}g.font=s+'px Lilita';const st=H/(lines.length+.5);lines.forEach((l,i)=>g.fillText(l,W/2,st*(i+.78)))});return G(n,box(.3,.3,.08,0xff5a3c,0,h/2-.02,.05))};

// ---- eyes shared by the animals
function eye(r,iris,fur){const g=G(),ball=M(new T.SphereGeometry(r,40,32),iris,0,0,0,{flatShading:false,roughness:.35}),pu=G(M(new T.SphereGeometry(r*.66,40,32),0x0a0a10,0,0,0,{flatShading:false,roughness:.3}),sph(r*.2,0xffffff,r*.22,r*.26,r*.5,{emissive:0xffffff,emissiveIntensity:.6}),sph(r*.1,0xffffff,-r*.22,-r*.24,r*.55,{emissive:0xffffff,emissiveIntensity:.6}));
 pu.scale.set(.75,1,.62);pu.position.z=r*.62;const lid=M(new T.SphereGeometry(r*1.07,16,8,0,Math.PI*2,0,Math.PI/2),fur);g.add(ball,pu,lid);g.ball=ball;g.pu=pu;g.lid=lid;return g}
function face(f,h){ // f:{look:[x,y],pupil,lid,brow,browY,mouth,eye}
 const o={look:[0,0],pupil:1,lid:.12,brow:0,browY:0,mouth:0,eye:1,...f};
 h.eyes.forEach((e,i)=>{const s=i?1:-1;e.pu.position.x=o.look[0]*h.er*.38;e.pu.position.y=o.look[1]*h.er*.38;e.pu.scale.set(.75*o.pupil,1*Math.min(1.25,o.pupil),.62);e.scale.setScalar(o.eye);
  e.lid.rotation.x=lerp(-1.75,.35,o.lid);e.lid.rotation.z=s*o.brow*-.35;e.lid.visible=o.lid>.02;e.pu.visible=o.lid<.9});
 h.brows.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=s*o.brow*.6;b.position.y=h.by+o.browY*.22+(o.eye-1)*.25});
 h.mo.scale.y=.12+o.mouth*1.15;h.mo.position.y=h.my-o.mouth*.07}

export function lead({kind='cat',fur=0xf4f1f6,shade=0xd9cfe0,iris=0x6cc9f2,mud=false}={}){
 seed(11);if(mud){fur=0x6b4226;shade=0x57341d}
 const r=G(),body=G(),head=G(),tint=mud?.05:.035;
 body.add(blob(.92,fur,0,0,0,[1,.92,1.12],2,.05,tint),blob(.72,shade,0,-.34,.05,[1.05,.6,1.1],1,.04,tint));
 for(let i=0;i<9;i++){const a=(i/8-.5)*2.7;body.add(blob(.27,fur,Math.sin(a)*.62,.36-Math.cos(a)*.24,.62+Math.cos(a)*.2,[1,1.25,.8],1,.1,tint))}
 body.position.y=1.02;
 const H=blob(.74,fur,0,0,0,[1.12,.94,.94],2,.035,tint);head.add(H,blob(.34,fur,-.62,-.22,.18,[1.15,.95,.9],1,.1,tint),blob(.34,fur,.62,-.22,.18,[1.15,.95,.9],1,.1,tint));
 head.ears=[];
 for(const s of[-1,1]){let e;if(kind==='poodle'){e=G(blob(.27,fur,0,-.05,0,[.8,1,.9],1,.12,tint),blob(.35,fur,s*.05,-.42,.02,[.85,1.1,.9],1,.13,tint),blob(.3,fur,s*.04,-.76,.06,[.95,.9,.95],1,.13,tint));e.position.set(s*.84,.36,.05);e.rotation.z=s*.12}else{e=G(M(new T.ConeGeometry(.3,.58,4),fur,0,.2,0),M(new T.ConeGeometry(.19,.4,4),0xf5a3b8,0,.16,.1));e.position.set(s*.5,.62,.02);e.rotation.z=-s*.3}head.add(e);head.ears.push(e)}
 if(kind==='poodle')head.add(blob(.5,fur,0,.86,-.08,[1.05,.95,1],1,.12,tint),blob(.34,fur,-.36,.68,.04,[1,1,1],1,.13,tint),blob(.34,fur,.36,.68,.04,[1,1,1],1,.13,tint),blob(.3,fur,0,.68,.26,[1.1,.9,.8],1,.13,tint));else head.add(blob(.2,fur,0,.7,.12,[1,.9,.8],1,.2,tint));
 head.er=.27;head.by=.5;head.my=-.4;
 head.eyes=[-1,1].map(s=>{const e=eye(.27,iris,new T.MeshStandardMaterial({color:mud?0x7a4d2e:0xe3d3ea,flatShading:true,side:2}));e.position.set(s*.33,.1,.58);e.rotation.y=s*.12;head.add(e);return e});
 head.brows=[-1,1].map(s=>{const b=box(.36,.085,.09,mud?0x3a2010:0x8d6f9c,s*.34,.5,.84);head.add(b);return b});
 head.add(blob(.27,mud?0x7d5233:0xffffff,-.14,-.25,.7,[1,.72,.8],1,.03,.02),blob(.27,mud?0x7d5233:0xffffff,.14,-.25,.7,[1,.72,.8],1,.03,.02));
 const pd=kind==='poodle';if(pd)head.add(blob(.27,mud?0x7d5233:0xffffff,0,-.23,.9,[.95,.72,1],1,.03,.02));const nose=pd?sph(.115,0x1a1218,0,-.12,1.15):M(new T.ConeGeometry(.1,.12,3),0xf0708f,0,-.1,.93);if(pd)nose.scale.set(1.25,.85,.8);else nose.rotation.set(.3,Math.PI,Math.PI);head.add(nose);
 const mo=G(sph(.17,0x3a0a18,0,0,0),sph(.11,0xff8fa8,0,-.07,.07));mo.children[0].scale.set(1.15,1,.6);mo.children[1].scale.set(1.1,.6,.6);mo.position.set(0,-.4,pd?.92:.8);head.add(mo);head.mo=mo;
 if(kind==='cat')for(const s of[-1,1])for(let i=0;i<3;i++){const w=box(.75,.016,.016,mud?0xc9b39a:0xffffff,s*.72,-.2-i*.07,.72);w.rotation.z=s*(.14-i*.14);w.rotation.y=-s*.3;head.add(w)}
 head.position.set(0,2.02,.5);
 const legs=[[-.42,.55],[.42,.55],[-.46,-.55],[.46,-.55]].map(([x,z])=>{const l=G(cyl(.17,.2,.62,fur,0,-.3,0,7),kind==='poodle'?blob(.27,fur,0,-.5,0,[1,.7,1],1,.1,tint):null,blob(.24,mud?0x4c2d18:0xffffff,0,-.6,.08,[1,.6,1.2],1,.05,.02));l.position.set(x,.72,z);return l});
 const tail=G();let p=tail;const segs=[];for(let i=0;i<7;i++){const q=G();q.position.y=i?.27:0;q.add(blob(kind==='poodle'?(i==5?.4:i==6?.001:.1):.24-Math.abs(i-4)*.012+.03,fur,0,.13,0,[1,1.15,1],1,.1,tint));p.add(q);segs.push(q);p=q}tail.position.set(0,1.25,-.9);
 const bow=G(M(new T.ConeGeometry(.17,.3,4),0xff4f8b,-.17,0,0),M(new T.ConeGeometry(.17,.3,4),0xff4f8b,.17,0,0),sph(.09,0xffc93c,0,0,.05));bow.children[0].rotation.z=-Math.PI/2;bow.children[1].rotation.z=Math.PI/2;
 bow.position.set(kind==='poodle'?.62:.74,kind==='poodle'?.98:.74,kind==='poodle'?.36:.2);bow.rotation.z=-.5;head.add(bow);
 const halo=M(new T.TorusGeometry(.5,.055,6,20),0xffe45c,0,1.35,0,{emissive:0xffd83c,emissiveIntensity:.8});if(kind==='poodle')halo.position.y=1.62;halo.rotation.x=Math.PI/2.25;halo.visible=false;head.add(halo);
 const sh=G(box(.62,.5,.08,0x111118,-.35,.12,1.0),box(.62,.5,.08,0x111118,.35,.12,1.0),box(.3,.08,.06,0x111118,0,.26,1.0),box(.2,.05,.02,0x8890a8,-.48,.26,1.05),box(.2,.05,.02,0x8890a8,.22,.26,1.05));sh.visible=false;head.add(sh);
 r.add(body,head,tail,...legs);Object.assign(r,{body,head,tail,segs,legs,halo,shades:sh,bow});
 r.face=f=>face(f,head);
 r.idle=(t,o={})=>{const b=Math.sin(t*3.2)*.018;body.scale.set(1-b*.4,1+b,1);head.position.y=2.02+b*1.4;head.rotation.set((o.pitch||0)+Math.sin(t*2.1)*.02,(o.yaw||0),(o.roll||0)+Math.sin(t*1.7)*.025);segs.forEach((s,i)=>{s.rotation.z=Math.sin(t*(o.tail||2.4)-i*.55)*.16;s.rotation.x=i<2?-.35:.12});head.ears.forEach((e,i)=>{if(kind==='cat')e.rotation.x=Math.max(0,Math.sin(t*2.3+i*2)-.93)*4;else e.rotation.z=(i?1:-1)*(.12+Math.sin(t*3+i)*.05)-(o.roll||0)*.6})};
 r.walk=(t,s=9,a=.55)=>{legs.forEach((l,i)=>l.rotation.x=Math.sin(t*s+(i==0||i==3?0:Math.PI))*a);body.position.y=1.02+Math.abs(Math.sin(t*s))*.05};
 r.kind=kind;return r}

export function puppy(){seed(5);const r=G(),fur=0xb9793f,lt=0xf0d6ae;const body=blob(.42,fur,0,.42,0,[.95,.85,1.15],1,.05,.05),head=G(blob(.42,fur,0,0,0,[1.05,.95,.95],2,.03,.05));
 head.eyes=[-1,1].map(s=>{const e=eye(.13,0x5a3520,new T.MeshStandardMaterial({color:fur,flatShading:true,side:2}));e.position.set(s*.18,.06,.33);head.add(e);return e});head.er=.13;head.by=.27;head.my=-.23;
 head.brows=[-1,1].map(s=>{const b=box(.16,.045,.05,0x5a3214,s*.18,.27,.42);head.add(b);return b});
 for(const s of[-1,1]){const e=blob(.2,0x7d4a22,s*.42,.02,0,[.55,1.35,.8],1,.05,.04);e.rotation.z=s*.35;head.add(e)}
 head.add(blob(.2,lt,0,-.12,.36,[1.15,.75,.8],1,.03,.03),sph(.06,0x1a1012,0,-.04,.53));
 const mo=G(sph(.09,0x3a0a18),sph(.06,0xff8fa8,0,-.04,.04));mo.position.set(0,-.23,.42);head.add(mo);head.mo=mo;head.position.set(0,.92,.28);
 const legs=[[-.2,.28],[.2,.28],[-.22,-.28],[.22,-.28]].map(([x,z])=>{const l=G(cyl(.09,.1,.26,lt,0,-.1,0,6));l.position.set(x,.22,z);return l});const tail=cyl(.03,.07,.35,fur,0,.62,-.5,6);tail.rotation.x=-.6;
 r.add(body,head,tail,...legs);Object.assign(r,{body,head,tail,legs});r.face=f=>face(f,head);
 r.sleep=t=>{head.position.set(0,.5,.55);head.rotation.set(.12,0,.12);body.scale.set(1,1+Math.sin(t*2.2)*.04,1);body.position.y=.34;legs.forEach(l=>{l.rotation.x=-1.4;l.position.y=.12});r.face({lid:1,brow:.1});};
 r.sit=()=>{head.position.set(0,.92,.28);head.rotation.set(0,0,0);legs.forEach(l=>{l.rotation.x=0;l.position.y=.22});body.position.y=.42};return r}

export function human({skin=0x7a4a2b,top=0xf2b632,bottom=0x157a72,hair='wrap',hc=0xe8562a,shoes=0x3a2418,legsBare=true,coat=null,apron=false}={}){
 const r=G(),head=G(box(.92,.98,.86,skin,0,0,0)),torso=G(box(1.15,1.3,.7,top,0,0,0));
 const hip=box(1.12,.85,.74,bottom,0,1.95,0),mk=s=>{const l=G(box(.36,1.55,.38,legsBare?skin:bottom,0,-.72,0),box(.42,.22,.66,shoes,0,-1.52,.1));l.position.set(s*.28,1.62,0);return l},legs=[mk(-1),mk(1)];
 const arm=s=>{const a=G(box(.3,.62,.32,coat||top,0,-.28,0)),f=G(box(.26,.6,.28,legsBare&&!coat?skin:(coat||skin),0,-.28,0),box(.3,.26,.32,skin,0,-.66,0));f.position.y=-.55;a.add(f);a.f=f;a.position.set(s*.74,3.5,0);return a},arms=[arm(-1),arm(1)];
 torso.position.y=2.98;if(coat)torso.add(box(1.22,1.9,.6,coat,0,-.35,-.08),box(.3,1.5,.05,coat,-.42,-.2,.36),box(.3,1.5,.05,coat,.42,-.2,.36));
 const ey=[-1,1].map(s=>{const g=G(box(.2,.2,.04,0xffffff,0,0,0),box(.1,.14,.05,0x17100c,0,0,.02));g.position.set(s*.22,.1,.44);head.add(g);return g});
 const br=[-1,1].map(s=>{const b=box(.27,.07,.07,0x1c110b,s*.22,.3,.46);head.add(b);return b});const mo=box(.26,.07,.05,0x5a1a1e,0,-.27,.44);head.add(mo,box(.12,.18,.12,skin,0,-.06,.47));
 if(hair==='wrap'){head.add(box(1.02,.36,.96,hc,0,.5,-.01),blob(.4,hc,0,.88,-.08,[1.15,.9,1],1,.12,.06),box(.3,.12,.5,0xffd24a,0,.42,.27));for(const s of[-1,1])head.add(sph(.08,0xffd24a,s*.5,-.2,.05))}
 if(hair==='beard'){head.add(box(1,.34,.94,0x1c110b,0,-.4,-.0),box(.98,.16,.92,0x1c110b,0,.5,0));mo.position.z=.49;mo.position.y=-.34}
 if(hair==='vet'){head.add(box(1,.3,.94,0x2a2a33,0,.5,-.02),box(1,.75,.2,0x2a2a33,0,.2,-.42));for(const s of[-1,1]){const g=M(new T.TorusGeometry(.17,.025,6,14),0xc9a227,s*.22,.1,.5);head.add(g)}}
 head.position.y=4.2;r.add(torso,hip,...legs,...arms,head,box(.34,.3,.34,skin,0,3.68,0));Object.assign(r,{head,torso,arms,legs,hip});
 r.face=o=>{o={brow:0,mouth:0,lid:0,look:[0,0],...o};br.forEach((b,i)=>{b.rotation.z=(i?1:-1)*o.brow*.45;b.position.y=.3-Math.abs(o.brow)*(o.brow<0?-.02:.02)+(o.up||0)*.1});ey.forEach(e=>{e.scale.y=Math.max(.12,1-o.lid);e.children[1].position.x=o.look[0]*.05;e.children[1].position.y=o.look[1]*.04});mo.scale.y=1+o.mouth*3.6;mo.scale.x=o.smile?1.5:1-.2*o.mouth};
 r.pose=(l,rr)=>{[l,rr].forEach((p,i)=>{if(p){arms[i].rotation.set(p[0],0,p[1]||0);arms[i].f.rotation.x=p[2]||0}})};return r}
export const mommy=()=>human({}),daddy=()=>{const d=human({top:0xf3f3ee,bottom:0xf6f0f0,hair:'beard',skin:0x6a3f25,shoes:0x3b7dd8});seed(3);for(let i=0;i<14;i++){const s=i%7,h=M(new T.OctahedronGeometry(.07),0xe8334a,-.42+(s%4)*.28,1.72+(i%3)*.22,.38);h.scale.z=.3;d.add(h)}return d},vet=()=>human({hair:'vet',top:0x6fb7e8,bottom:0x33506b,coat:0xfafafa,skin:0x9a6238,legsBare:false});

// ---- sets
export function room({wall=0xf6d9c4,stripe=0xf0cbb1,floor=0xc98a52,z=-3.2,side=true,trim=0xfff6ea,w=16}={}){const g=G();seed(21);
 g.add(box(w,9,.2,wall,0,4.5,z-.1));for(let i=0;i<w/1;i++)g.add(box(.45,9,.02,stripe,-w/2+.5+i,4.5,z+.012));g.add(box(w,.4,.12,trim,0,.2,z+.06));
 const F=new T.Color(floor);const un=box(w,.08,24,F.clone().offsetHSL(0,0,-.09),0,-.08,z+11);un.castShadow=false;g.add(un);for(let i=0;i<14;i++)for(let j=0;j<4;j++){const c=F.clone().offsetHSL(0,0,(rnd()-.5)*.06);const b=box(1.18,.1,5.95,c,-8+i*1.2+.2,-.05,z+j*6-1+(i%2)*2.5);b.castShadow=false;g.add(b)}
 if(side)g.add(box(.2,9,18,wall,-w/2,4.5,z+9),box(.2,9,18,wall,w/2,4.5,z+9));return g}
export const outdoors=()=>{const g=G();seed(9);const f=box(60,.1,60,0x8ecf62,0,-.05,0);f.castShadow=false;g.add(f);for(let i=0;i<14;i++)g.add(box(.7,1.9,.14,0xfffaf0,-8+i*1.2,.95,-6),i%2?null:box(.01,.01,.01,0xffffff));g.add(box(18,.2,.1,0xfffaf0,0,1.35,-6.08),box(18,.2,.1,0xfffaf0,0,.6,-6.08));
 for(const[x,z,s]of[[-6,-9,1.3],[5.5,-10,1.6],[0.5,-13,1.4]])g.add(cyl(.3*s,.4*s,3*s,0x7a4a2b,x,1.5*s,z,7),blob(1.8*s,0x3fa34d,x,4*s,z,[1,1,1],1,.12,.06));
 for(let i=0;i<50;i++){const b=M(new T.ConeGeometry(.06,.3,3),0x6db548,(rnd()-.5)*16,.12,(rnd()-.5)*12);g.add(b)}return g};
export const cabinets=(c=0x3f8fd0,top=0xfdf3e0)=>{const g=G(box(9,1.9,1.4,c,0,.95,-2.4),box(9.2,.18,1.6,top,0,1.98,-2.35),box(9,1.7,.8,c,0,5.6,-2.7));for(let i=0;i<6;i++)g.add(box(1.3,1.5,.05,new T.Color(c).offsetHSL(0,0,.05),-3.7+i*1.5,.98,-1.69),sph(.07,0xffd24a,-3.2+i*1.5,1.5,-1.6),box(1.3,1.4,.05,new T.Color(c).offsetHSL(0,0,.05),-3.7+i*1.5,5.6,-2.28));return g};
export const sofa=(c=0xe0607e)=>G(box(5,.9,1.7,c,0,.55,0),box(5,1.8,.5,c,0,1.4,-.8),box(.5,1.4,1.8,c,-2.6,.8,0),box(.5,1.4,1.8,c,2.6,.8,0),box(2.2,.35,1.4,new T.Color(c).offsetHSL(0,0,.07),-1.15,1.1,.1),box(2.2,.35,1.4,new T.Color(c).offsetHSL(0,0,.07),1.15,1.1,.1));
export const litter=()=>{const g=G(box(3.2,.12,2.8,0x39b3a6,0,.06,0),box(3.2,.6,.14,0x39b3a6,0,.35,1.4),box(3.2,.9,.14,0x39b3a6,0,.5,-1.4),box(.14,.75,2.8,0x39b3a6,-1.6,.42,0),box(.14,.75,2.8,0x39b3a6,1.6,.42,0),box(3,.2,2.6,0xe9dcc0,0,.22,0));seed(4);for(let i=0;i<60;i++)g.add(M(new T.TetrahedronGeometry(.07),0xd6c39c,(rnd()-.5)*2.8,.34,(rnd()-.5)*2.4));return g};
export const treat=(s=1,c=0xd98b3f)=>{const g=G(box(.34,.14,.12,c),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([x,y])=>sph(.095,c,x*.19,y*.07,0,{roughness:.8})));g.scale.setScalar(s);return g};
export const mudPuddle=(r=1.6,glow=0)=>{seed(8);const p=cyl(r,r,.05,0x5f3a1e,0,.03,0,11,{roughness:.15,metalness:.2,emissive:0xffb347,emissiveIntensity:glow});p.scale.z=.7;return G(p,cyl(r*.7,r*.7,.05,0x7a4c29,.1,.045,0,9,{roughness:.12,metalness:.2,emissive:0xffb347,emissiveIntensity:glow}))};
export function car(c=0xe23b3b){const g=G(box(2.6,.9,5,c,0,.95,0),box(2.3,.85,2.4,0x9fd8ee,0,1.8,-.4,{roughness:.2}),box(2.36,.14,2.5,c,0,2.28,-.4),box(2.7,.25,.2,0xdddddd,0,.65,2.55));for(const s of[-1,1]){g.add(sph(.24,0xfff3b0,s*.9,1.1,2.5,{emissive:0xffe680,emissiveIntensity:.9}));for(const z of[-1.6,1.6]){const w=cyl(.5,.5,.35,0x1d1d22,s*1.25,.5,z,12);w.rotation.z=Math.PI/2;g.add(w)}}return g}
export const shoe=(c=0xd81e5b)=>G(box(.35,.12,1,c,0,.16,0),box(.35,.35,.35,c,0,.36,-.33),box(.1,.36,.1,c,0,.05,-.42),box(.37,.2,.4,c,0,.26,.32));
