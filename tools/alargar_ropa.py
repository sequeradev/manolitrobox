from PIL import Image
import numpy as np, glob
for f in sorted(glob.glob('img_original/*.webp')):
    a=np.array(Image.open(f).convert('RGBA'));s=a.shape[1]//220;H=a.shape[0]
    # keep rows down to the first one that is not solid clothing across the torso
    def ok(y):
        r=a[y,55*s:165*s].astype(int)
        return (r[:,3]<200).mean()<.03
    y=215*s
    while y<H and ok(y):y+=1
    cut=min(y-s,229*s)
    need=264*s-cut
    body=a[:cut]
    ref=body[-need:][::-1]
    b=np.concatenate([body,ref])
    Image.fromarray(b).save(f.replace('img_original','img'),'WEBP',quality=88,method=4)
    print(f.split('/')[-1],cut//s,end='; ')
