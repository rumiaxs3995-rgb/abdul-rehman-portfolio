from PIL import Image, ImageOps
import cv2, numpy as np, pathlib, sys
root=pathlib.Path(__file__).resolve().parents[1]; out=root/'public/images/portrait/turntable';out.mkdir(exist_ok=True)
source=Image.open(sys.argv[1]).convert('RGB'); sheet=Image.open(sys.argv[2]).convert('RGB'); N=512
# White studio background is removed only if connected to outer edge, preserving the shirt.
def cut(im):
 a=np.asarray(im).copy(); white=(a.min(axis=2)>205)&((a.max(axis=2)-a.min(axis=2))<30)
 _,labels=cv2.connectedComponents(white.astype('uint8'),connectivity=8); ids=np.unique(np.concatenate([labels[0],labels[-1],labels[:,0],labels[:,-1]])); ids=ids[ids!=0]; bg=np.isin(labels,ids); mask=(~bg).astype('uint8')*255
 # Keep head and jacket even when a white collar separates the two components.
 _,l,stats,_=cv2.connectedComponentsWithStats((mask>0).astype('uint8'),8); keep=[i for i in range(1,len(stats)) if stats[i,4]>max(60,a.shape[0]*a.shape[1]*.004)]; mask=np.isin(l,keep).astype('uint8')*255
 # Fill the enclosed shirt/collar across the silhouette, including narrow gaps between head and jacket.
 valid=np.where((mask>0).sum(axis=1)>3)[0]
 left=np.array([np.where(mask[i]>0)[0].min() for i in valid]);right=np.array([np.where(mask[i]>0)[0].max() for i in valid]);
 for i in range(valid.min(),valid.max()+1):
  lo=int(np.interp(i,valid,left));hi=int(np.interp(i,valid,right));mask[i,lo:hi+1]=255
 mask=cv2.GaussianBlur(mask,(3,3),.55); return Image.fromarray(np.dstack((a,mask)))
def norm(im, orig=False):
 rgba=cut(im); a=np.asarray(rgba); ys,xs=np.where(a[:,:,3]>140); top=ys.min();
 # Fit a common bust height; pad rather than crop horizontal edges.
 h=rgba.height-top; scale=(N-N*36/512)/h; new=rgba.resize((round(rgba.width*scale),round(rgba.height*scale)),Image.Resampling.LANCZOS); canvas=Image.new('RGBA',(N,N)); canvas.paste(new,((N-new.width)//2,round(N*24/512-top*scale))); arr=np.asarray(canvas).copy(); fade=np.clip((N-1-np.arange(N))/(N*90/512),0,1);arr[:,:,3]=(arr[:,:,3]*fade[:,None]).astype('uint8'); return arr
# Preserve actual front image pixels; crop only to match the shoulders of the generated views.
w,h=source.size; front=source.crop((round(w*.09),round(h*.075),round(w*.91),round(h*.565)))
frames=[norm(front,True)]; sw,sh=sheet.size
for k in range(1,15):
 r,c=divmod(k,4); x0=round(c*sw/4);x1=round((c+1)*sw/4);y0=round(r*sh/4);y1=round((r+1)*sh/4); frames.append(norm(sheet.crop((x0+2,y0+3,x1-2,y1-3))))
# Estimate intermediate image motion (not 3D geometry). Warp premultiplied alpha, then blend.
y,x=np.mgrid[:N,:N].astype('float32'); dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
def prep(a):
 f=a.astype('float32')/255; f[:,:,:3]*=f[:,:,3:4]; return f
def grey(a):
 f=prep(a); rgb=f[:,:,:3]+.46*(1-f[:,:,3:4]); return cv2.cvtColor((rgb*255).astype('uint8'),cv2.COLOR_RGB2GRAY)
for i,a in enumerate(frames):
 b=frames[(i+1)%len(frames)]; aa,bb=prep(a),prep(b); ga,gb=grey(a),grey(b); ab=dis.calc(ga,gb,None);ba=dis.calc(gb,ga,None)
 for j in range(4):
  t=j/4
  if j==0: result=a
  else:
   wa=cv2.remap(aa,x-ab[:,:,0]*t,y-ab[:,:,1]*t,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT); wb=cv2.remap(bb,x-ba[:,:,0]*(1-t),y-ba[:,:,1]*(1-t),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT); z=wa*(1-t)+wb*t; z[:,:,:3]/=np.maximum(z[:,:,3:4],1e-5);result=np.uint8(np.clip(z*255,0,255))
  Image.fromarray(result).save(out/f'frame-{i*4+j:03}.webp',quality=94,method=4)
N=900
Image.fromarray(norm(front,True)).save(out/'front.png'); print('Generated',len(frames)*4,'frames')
