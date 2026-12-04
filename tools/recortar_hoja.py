import sys,json
from PIL import Image, ImageFilter
import numpy as np
from collections import deque
src,cols,rows,ids=sys.argv[1],json.loads(sys.argv[2]),json.loads(sys.argv[3]),sys.argv[4].split(',')
src_im=Image.open(src)
if src_im.mode=='RGBA' and (np.array(src_im)[...,3]<10).mean()>.1:
  rgba=src_im.convert('RGBA')
else:
  im=Image.open(src).convert('RGB');a=np.array(im);H,W,_=a.shape
  WHITE=a[2,2].min()>200
  bg=((a.min(2)>200)&((a.max(2)-a.min(2))<14)) if WHITE else (a.max(2)<7);out=np.zeros((H,W),bool);q=deque()
  for x in range(W):
    for y in (0,H-1):
      if bg[y,x]:out[y,x]=1;q.append((y,x))
  for y in range(H):
    for x in (0,W-1):
      if bg[y,x]:out[y,x]=1;q.append((y,x))
  while q:
    y,x=q.popleft()
    for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
      v,u=y+dy,x+dx
      if 0<=v<H and 0<=u<W and bg[v,u] and not out[v,u]:out[v,u]=1;q.append((v,u))
  m=Image.fromarray(((~out)*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3 if WHITE else 13)).filter(ImageFilter.MinFilter(1 if WHITE else 11))
  mm=np.array(m)>128;o2=np.zeros((H,W),bool);q=deque()
  for x in range(W):
    for y in (0,H-1):
      if not mm[y,x]:o2[y,x]=1;q.append((y,x))
  for y in range(H):
    for x in (0,W-1):
      if not mm[y,x] and not o2[y,x]:o2[y,x]=1;q.append((y,x))
  while q:
    y,x=q.popleft()
    for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
      v,u=y+dy,x+dx
      if 0<=v<H and 0<=u<W and not mm[v,u] and not o2[v,u]:o2[v,u]=1;q.append((v,u))
  m=Image.fromarray(((~o2)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8))
  rgba=im.convert('RGBA');rgba.putalpha(m)
FIX=float(sys.argv[5]) if len(sys.argv)>5 else None
FN=['serio','sonrisa','abierta'];S=2;CW,CH=220*S,236*S
for k,(x0,x1) in enumerate(cols):
  span=None
  for r,(y0,y1) in enumerate(rows):
    cell=rgba.crop((x0-20,y0,x1+20,y1));ca=np.array(cell);al=ca[...,3]
    # keep only the biggest blob (drops stray lines between rows)
    on=al>40;lab=np.zeros(on.shape,int);best=(0,0);n=0
    for sy,sx in zip(*np.nonzero(on)):
      if lab[sy,sx]:continue
      n+=1;lab[sy,sx]=n;q=deque([(sy,sx)]);cnt=0
      while q:
        y,x=q.popleft();cnt+=1
        for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
          v,u=y+dy,x+dx
          if 0<=v<on.shape[0] and 0<=u<on.shape[1] and on[v,u] and not lab[v,u]:lab[v,u]=n;q.append((v,u))
      if cnt>best[0]:best=(cnt,n)
    keep=Image.fromarray(((lab==best[1])*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))
    ca[...,3]=np.minimum(al,np.array(keep));cell=Image.fromarray(ca);al=ca[...,3]
    bot=np.where(al.max(1)>100)[0].max();xs=np.where(al[bot-4]>128)[0]
    if span is None: span=xs.max()-xs.min()
    cx=(xs.min()+xs.max())/2;sc=176*S/(FIX or span)
    c2=cell.crop((0,0,cell.size[0],bot+1));c2=c2.resize((round(c2.size[0]*sc),round(c2.size[1]*sc)),Image.LANCZOS)
    can=Image.new('RGBA',(CW,CH));px=round(CW/2-cx*sc);py=CH-c2.size[1]
    can.alpha_composite(c2,(max(px,0),max(py,0)),(max(-px,0),max(-py,0)))
    can.save(f'img/c{ids[k]}_{FN[r]}.webp',quality=88,method=6)
  print(ids[k],'span',span,'scale',round(sc,3),'top',py)
