from pathlib import Path
import cv2, numpy as np
from PIL import Image
import shutil
root=Path(__file__).resolve().parents[1]; old=root/'public/images/portrait/turntable'; out=root/'public/images/portrait/scroll-turntable';out.mkdir(exist_ok=True)
N=512; count=120; anchors=[np.asarray(Image.open(old/f'frame-{i:03d}.webp').convert('RGBA')) for i in range(0,60,4)]
# Use exactly the same high-quality front cutout as the idle portrait.
anchors[0]=np.asarray(Image.open(old/'front.png').convert('RGBA').resize((N,N),Image.Resampling.LANCZOS))
y,x=np.mgrid[:N,:N].astype('float32'); dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
cv2.setNumThreads(2)
def pre(a):
 f=a.astype('float32')/255;f[:,:,:3]*=f[:,:,3:4];return f
def gray(f):return cv2.cvtColor(np.uint8(np.clip((f[:,:,:3]+.5*(1-f[:,:,3:4]))*255,0,255)),cv2.COLOR_RGB2GRAY)
def remap(a,X,Y):return cv2.remap(a,X,Y,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
def inverse(flow,t):
 X=x.copy();Y=y.copy()
 for _ in range(4):
  f=remap(flow,X,Y); X=x-t*f[:,:,0];Y=y-t*f[:,:,1]
 return X,Y
frames=[]
for i,A in enumerate(anchors):
 B=anchors[(i+1)%len(anchors)]; a,b=pre(A),pre(B); ab=dis.calc(gray(a),gray(b),None);ba=dis.calc(gray(b),gray(a),None)
 # Bidirectional correspondence confidence: use the nearer surface at uncertain/occluded pixels.
 cb=np.exp(-np.linalg.norm(ab+remap(ba,x+ab[:,:,0],y+ab[:,:,1]),axis=2)/8);ca=np.exp(-np.linalg.norm(ba+remap(ab,x+ba[:,:,0],y+ba[:,:,1]),axis=2)/8)
 for j in range(8):
  t=j/8
  if j==0: result=A
  else:
   X,Y=inverse(ab,t); U,V=inverse(ba,1-t); wa=remap(a,X,Y);wb=remap(b,U,V); qa=remap(cb,X,Y);qb=remap(ca,U,V)
   w1=(1-t)*(.18+.82*qa);w2=t*(.18+.82*qb); mix=w2/np.maximum(w1+w2,1e-6)
   # Suppress double silhouettes at disocclusions while keeping continuous transitions.
   mismatch=np.linalg.norm(wa[:,:,:3]-wb[:,:,:3],axis=2); sharp=1+2*np.clip((mismatch-.08)/.32,0,1); m1=mix**sharp;m0=(1-mix)**sharp; mix=m1/np.maximum(m1+m0,1e-6)
   z=wa*(1-mix[:,:,None])+wb*mix[:,:,None];z[:,:,:3]/=np.maximum(z[:,:,3:4],1e-5);result=np.uint8(np.clip(z*255,0,255))
  frames.append(Image.fromarray(result))
 print(i,flush=True)
# 10 atlases, 12 frames per atlas. Each individual frame remains 512px square.
for i in range(10):
 sheet=Image.new('RGBA',(N*4,N*3))
 for j,im in enumerate(frames[i*12:(i+1)*12]):sheet.paste(im,((j%4)*N,(j//4)*N))
 sheet.save(out/f'atlas-{i:02d}.webp',quality=91,method=3)
# visual contact sheet
preview=Image.new('RGB',(1200,800),(65,65,70))
for j in range(24):
 im=frames[j*5].resize((200,200));preview.paste(im,((j%6)*200,(j//6)*200),im)
preview.save(root/'scripts/turntable-preview.jpg',quality=90)
shutil.copytree(out,root/'dist/images/portrait/scroll-turntable',dirs_exist_ok=True)
