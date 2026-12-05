"""Regenerate V3 intermediate still frames without changing the 15 original views.
No video input. Forward splat, occlusion-aware selection, solid silhouette.
"""
from pathlib import Path
import cv2, numpy as np, shutil
from PIL import Image, ImageDraw
root=Path(__file__).resolve().parents[1]; old=root/'public/images/portrait/turntable'; out=root/'public/images/portrait/scroll-turntable'; out.mkdir(exist_ok=True)
N=512; STEPS=12; cv2.setNumThreads(2)
anchors=[np.asarray(Image.open(old/f'frame-{i:03d}.webp').convert('RGBA')) for i in range(0,60,4)]
anchors[0]=np.asarray(Image.open(old/'front.png').convert('RGBA').resize((N,N),Image.Resampling.LANCZOS))
y,x=np.mgrid[:N,:N].astype(np.float32); dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); dis.setFinestScale(0)
def gray(a):
 f=a.astype(np.float32)/255; return cv2.cvtColor(np.uint8((f[:,:,:3]*f[:,:,3:4]+.48*(1-f[:,:,3:4]))*255),cv2.COLOR_RGB2GRAY)
def remap(a,X,Y):return cv2.remap(a,X.astype(np.float32),Y.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
def bounds(A):
 mask=A[:,:,3]>10; rows=np.flatnonzero(mask.sum(axis=1)>2); L=np.array([np.flatnonzero(mask[i])[0] for i in rows]); R=np.array([np.flatnonzero(mask[i])[-1] for i in rows]); return np.interp(np.arange(N),rows,L),np.interp(np.arange(N),rows,R),rows[0],rows[-1]
def splat(A,flow,t,confidence):
 # Scatter source pixels forward: no unstable inverse-flow iteration or transparent overlap.
 rgb=A[:,:,:3].astype(np.float32)/255; alpha=A[:,:,3].astype(np.float32)/255
 xx=x+t*flow[:,:,0]; yy=y+t*flow[:,:,1]; ix=np.floor(xx).astype(np.int32);iy=np.floor(yy).astype(np.int32); fx=xx-ix;fy=yy-iy
 w0=alpha*(.3+.7*confidence); acc=np.zeros((N*N,4),np.float32)
 for dx,dy,w in [(0,0,(1-fx)*(1-fy)),(1,0,fx*(1-fy)),(0,1,(1-fx)*fy),(1,1,fx*fy)]:
  X=ix+dx;Y=iy+dy;valid=(X>=0)&(X<N)&(Y>=0)&(Y<N)&(w0>.002); ids=(Y[valid]*N+X[valid]); wt=(w*w0)[valid]
  acc[:,3]+=np.bincount(ids,weights=wt,minlength=N*N).astype(np.float32)
  for c in range(3):acc[:,c]+=np.bincount(ids,weights=wt*rgb[:,:,c][valid],minlength=N*N).astype(np.float32)
 acc=acc.reshape(N,N,4); w=acc[:,:,3]; return acc[:,:,:3]/np.maximum(w[:,:,None],1e-7),w

def nearest_fill(rgb,valid):
 # Fill only missing interior pixels from the nearest actual warped foreground sample.
 if valid.all():return rgb
 _,labels=cv2.distanceTransformWithLabels((~valid).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
 lut=np.zeros((int(labels.max())+1,3),np.float32);lut[labels[valid]]=rgb[valid];return np.where(valid[:,:,None],rgb,lut[labels])
frames=[]
for i,A in enumerate(anchors):
 B=anchors[(i+1)%len(anchors)]; ga,gb=gray(A),gray(B); ab=dis.calc(ga,gb,None); ba=dis.calc(gb,ga,None)
 # Reduce local flow spikes and estimate consistency on both ends.
 for f in (ab,ba):
  for c in range(2): f[:,:,c]=cv2.GaussianBlur(cv2.medianBlur(f[:,:,c],3),(0,0),.8)
 ca=np.exp(-np.linalg.norm(ab+remap(ba,x+ab[:,:,0],y+ab[:,:,1]),axis=2)/10);cb=np.exp(-np.linalg.norm(ba+remap(ab,x+ba[:,:,0],y+ba[:,:,1]),axis=2)/10)
 la,ra,ta,ea=bounds(A);lb,rb,tb,eb=bounds(B)
 for j in range(STEPS):
  t=j/STEPS
  if j==0: frames.append(Image.fromarray(A));continue
  a,wa=splat(A,ab,t,ca);b,wb=splat(B,ba,1-t,cb)
  w1=(1-t)*np.minimum(wa,1); w2=t*np.minimum(wb,1)
  mix=w2/np.maximum(w1+w2,1e-7)
  # Avoid simultaneous high-contrast facial features: choose the more reliable surface where mismatched.
  mismatch=np.max(np.abs(a-b),axis=2); sharp=1+3*np.clip((mismatch-.12)/.28,0,1)
  z1=(1-mix)**sharp;z2=mix**sharp;mix=z2/np.maximum(z1+z2,1e-7)
  rgb=a*(1-mix[:,:,None])+b*mix[:,:,None]
  valid=(wa+wb)>.055; rgb=nearest_fill(rgb,valid)
  # Stable silhouette: original bust boundaries plus local warped support. The face/collar interior is opaque.
  L=la*(1-t)+lb*t; R=ra*(1-t)+rb*t; top=ta*(1-t)+tb*t; end=ea*(1-t)+eb*t
  # The original front and generated almost-front anchors have different collar geometry.
  # For this seam, use a continuous row-aligned torso transition instead of deforming the tie.
  if i==14:
   # Explicit tie/collar alignment for the final return to the original photo.
   ya0=np.array([0,250,300,365,400,500,511],np.float32);yb0=np.array([0,250,280,340,375,500,511],np.float32)
   yt=ya0*(1-t)+yb0*t; ys=np.arange(N,dtype=np.float32); ya=np.interp(ys,yt,ya0);yb=np.interp(ys,yt,yb0)
   cla=np.interp(ya,[0,250,300,365,400,500,511],[250,253,250,242,232,216,216]);clb=np.interp(yb,[0,250,280,340,375,500,511],[256,265,276,279,282,286,286]);cl=cla*(1-t)+clb*t
   lla=np.interp(ya,ys,la);rra=np.interp(ya,ys,ra);llb=np.interp(yb,ys,lb);rrb=np.interp(yb,ys,rb)
   ll=lla*(1-t)+llb*t;rr=rra*(1-t)+rrb*t
   ul=np.clip((x-ll[:,None])/np.maximum((cl-ll)[:,None],1),0,1);ur=np.clip((x-cl[:,None])/np.maximum((rr-cl)[:,None],1),0,1)
   xa=np.where(x<cl[:,None],lla[:,None]+ul*(cla-lla)[:,None],cla[:,None]+ur*(rra-cla)[:,None]);xb=np.where(x<cl[:,None],llb[:,None]+ul*(clb-llb)[:,None],clb[:,None]+ur*(rrb-clb)[:,None]);
   ma=remap(A[:,:,:3].astype(np.float32)/255,xa,np.broadcast_to(ya[:,None],x.shape));mb=remap(B[:,:,:3].astype(np.float32)/255,xb,np.broadcast_to(yb[:,None],x.shape))
   mt=t*t*(3-2*t); body=ma*(1-mt)+mb*mt
   blend=np.clip((y-273)/35,0,1); blend=blend*blend*(3-2*blend)
   rgb=rgb*(1-blend[:,:,None])+body*blend[:,:,None]
  # Preserve narrow details at the silhouette using the nearest actual flow-supported foreground.
  edge=np.minimum(x-L[:,None],R[:,None]-x); vert=np.minimum(y-top,end-y); alpha=np.clip(np.minimum(edge,vert)+.65,0,1)
  # Same bottom fade as V3 anchor images; no opacity attenuation of the face.
  fade=(A[:,:,3].max(axis=1).astype(np.float32)*(1-t)+B[:,:,3].max(axis=1).astype(np.float32)*t)/255; alpha*=fade[:,None]
  # Restore hair top shape from warped foreground where available; only outer few pixels can be translucent.
  upper=y<top+5; alpha=np.where(upper,alpha*np.clip((wa+wb)*1.6,0,1),alpha)
  rgba=np.dstack((np.uint8(np.clip(rgb*255+.5,0,255)),np.uint8(np.clip(alpha*255+.5,0,255))))
  rgba[rgba[:,:,3]==0,:3]=0
  frames.append(Image.fromarray(rgba))
 print('segment',i+1,'/15',flush=True)
# Keep fixed-size 4x3 atlases; lossless alpha, high RGB quality.
for p in out.glob('atlas-*.webp'):p.unlink()
for i in range(len(frames)//12):
 sheet=Image.new('RGBA',(N*4,N*3))
 for j,im in enumerate(frames[i*12:(i+1)*12]):sheet.paste(im,((j%4)*N,(j//4)*N))
 sheet.save(out/f'atlas-{i:02d}.webp',quality=96,method=3,alpha_quality=100)
shutil.copytree(out,root/'dist/images/portrait/scroll-turntable',dirs_exist_ok=True)
preview=Image.new('RGB',(1500,900),(70,70,76));d=ImageDraw.Draw(preview)
for j in range(60):
 i=j*3;im=frames[i].resize((150,150));xx=j%10*150;yy=j//10*150;preview.paste(im,(xx,yy),im);d.text((xx+3,yy+3),str(i),fill='white')
preview.save('/tmp/v3-repair-preview.jpg',quality=93)
print('done',len(frames),flush=True)
