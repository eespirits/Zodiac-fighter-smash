# Cuts the title lettering out of the owner's artwork into 3 transparent layers -> logo.js
import sys,io,base64,numpy as np
from PIL import Image,ImageDraw,ImageFilter
im=Image.open(sys.argv[1]).convert('RGB').crop((130,905,705,1165));K=4
im=im.resize((im.width*K,im.height*K),Image.LANCZOS);A=np.asarray(im).astype(float);H,W=A.shape[:2];sx=W/1400
yy,xx=np.mgrid[0:H,0:W]/sx;mx=A.max(2);mn=A.min(2);sat=(mx-mn)/np.maximum(mx,1)
tm=(xx>1308)&(yy>440)&(yy<485);top=yy<22
dark=(mx<float(sys.argv[2]) if len(sys.argv)>2 else mx<95)&~tm&~top
m=Image.fromarray(np.where(dark,0,255).astype('uint8')).copy();ImageDraw.floodfill(m,(2,H-3),128)
for p in((W-3,H-3),(2,int(60*sx)),(W-3,int(40*sx))):
    if m.getpixel(p)==255:ImageDraw.floodfill(m,p,128)
print('outside px',(np.asarray(m)==128).mean(),'seed',m.getpixel((2,H-3)));plate=(np.asarray(m)!=128)
pl=Image.fromarray((plate*255).astype('uint8')).filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(2));P=np.asarray(pl)/255
P=np.clip((P-.5)*2.2,0,1)  # pull the edge in so no white fringe is left
fl=np.clip((sat-.32)/.25,0,1)*(xx>870)*~top*~tm*(1-(np.asarray(pl.filter(ImageFilter.MaxFilter(5)))>250))*((yy>90)|(xx>990))
out={}
for n,a in(('sup',P*(yy<243)),('zod',P*(yy>=243)),('fire',fl)):
    q=Image.fromarray(np.dstack([A,a*255]).clip(0,255).astype('uint8'),'RGBA').resize((1400,int(H/sx)),Image.LANCZOS);b=io.BytesIO();q.save(b,'PNG');out[n]=b.getvalue()
open('logo.js','w').write('const LOGO={'+','.join(f"{k}:'data:image/png;base64,{base64.b64encode(v).decode()}'" for k,v in out.items())+'};')
c=Image.new('RGB',(1400,1900),(60,140,90))
for i,k in enumerate(out):q=Image.open(io.BytesIO(out[k]));c.paste(q,(0,i*633),q)
c.resize((700,950)).save(sys.argv[3] if len(sys.argv)>3 else 'out/logo-check.png')
