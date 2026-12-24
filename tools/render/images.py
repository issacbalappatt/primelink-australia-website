"""Convert final renders to the sizes the website uses. Run again any time: only new or changed files are written."""
import os, glob
from PIL import Image
SRC=os.path.join(os.environ.get('RENDER_OUT', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'work')), 'final', ''); OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'img', '')
def stale(src,dst): return not os.path.exists(dst) or os.path.getmtime(dst)<os.path.getmtime(src)
def save(im,path,q):
    os.makedirs(os.path.dirname(path),exist_ok=True)
    if path.endswith('.avif'): im.save(path,quality=q,speed=4)
    else: im.save(path,quality=q,method=6)
def widths(src,base,ws,qw=80,qa=62,avif=True):
    if not os.path.exists(src): return
    im=None
    for w in ws:
        for ext,q in (('webp',qw),('avif',qa)):
            if ext=='avif' and not avif: continue
            dst=f'{OUT}{base}-{w}.{ext}'
            if stale(src,dst):
                im=im or Image.open(src).convert('RGB')
                r=im if w==im.width else im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
                save(r,dst,q)
widths(SRC+'closed.png','unit/closed',(1600,2880),88,74)
widths(SRC+'open.png','unit/open',(1600,2880),88,74)
for p in glob.glob(SRC+'part-*.png'): widths(p,'parts/'+os.path.basename(p)[5:-4],(480,960,1800),84,68)
for p in glob.glob(SRC+'macro-*.png'): widths(p,'scenes/'+os.path.basename(p)[6:-4],(1000,2000),84,68)
for p in glob.glob(SRC+'scene-*.png'): widths(p,'scenes/'+os.path.basename(p)[6:-4],(1000,2000),84,68)
for p in glob.glob(SRC+'crop-*.png'):
    k=os.path.basename(p)[5:-4]; im=None
    for w,name in ((1800,k),(1200,k+'-1200')):
        d=f'{OUT}unit/close/{name}.webp'
        if stale(p,d):
            im=im or Image.open(p).convert('RGB'); save(im if w==im.width else im.resize((w,round(im.height*w/im.width)),Image.LANCZOS),d,84)
for p in sorted(glob.glob(SRC+'seq/*.png')):
    n=os.path.basename(p)[:-4]; im=None
    for w in (1600,1120):
        if int(n)%2 and int(n)>16 and n!='055': continue
        d=f'{OUT}unit/seq/{w}/{n}.webp'
        if stale(p,d):
            im=im or Image.open(p).convert('RGB'); save(im if w==1600 else im.resize((w,630),Image.LANCZOS),d,80)
t=0
for r,_,f in os.walk(OUT):
    for x in f: t+=os.path.getsize(os.path.join(r,x))
print('total',round(t/1e6,2),'MB')
