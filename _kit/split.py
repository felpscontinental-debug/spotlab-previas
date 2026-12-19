# uso: python3 _kit/split.py <slug> <screenshot.jpg> nomeEsq nomeDir   ("-" pula a metade)
import sys,os
from PIL import Image
sys.path.insert(0,os.path.dirname(__file__))
slug,src,l,r=sys.argv[1:5]
d=os.path.join(os.path.dirname(__file__),'src',slug,'a');os.makedirs(d,exist_ok=True)
im=Image.open(src).convert('RGB');w,h=im.size
from PIL import ImageChops
def trim(x,name):
    bg=Image.new('RGB',x.size,(0,0,0));bb=ImageChops.difference(x,bg).convert('L').point(lambda p:255 if p>18 else 0).getbbox()
    if bb: x=x.crop((bb[0]+2,bb[1]+2,bb[2]-2,bb[3]-2))
    x.save(f'{d}/{name}.jpg',quality=92);print(name,x.size)
if l!='-':trim(im.crop((0,0,w//2,h)),l)
if r!='-':trim(im.crop((w//2,0,w,h)),r)
