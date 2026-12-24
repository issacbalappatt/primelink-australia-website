"""Convert the final renders to the sizes that the website uses, and copy the films.
Run it again at any time: only new or changed files are written. `force` writes everything."""
import os, sys, json, glob, shutil
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.join(os.environ.get('RENDER_OUT', os.path.join(HERE, 'work')), '')
SITE = os.path.join(HERE, '..', '..', '')
SRC, OUT = WORK + 'final/', SITE + 'public/img/'
FORCE = 'force' in sys.argv


def out(src, base, sizes, webp, avif=None):
    if not os.path.exists(src):
        return
    im = None
    for w, tail in sizes:
        for ext, q in (('webp', webp), ('avif', avif)):
            d = f'{OUT}{base}{tail}.{ext}'
            if q is None or (not FORCE and os.path.exists(d) and os.path.getmtime(d) > os.path.getmtime(src)):
                continue
            im = im or Image.open(src).convert('RGB')
            r = im if w == im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            os.makedirs(os.path.dirname(d), exist_ok=True)
            r.save(d, quality=q, **({'speed': 4} if ext == 'avif' else {'method': 6}))
            print('wrote', d[len(OUT):], os.path.getsize(d) // 1024, 'kB')


name = lambda p, n: os.path.basename(p)[n:-4]
for folder, src in (('unit', SRC), ('range', SRC + 'lineup/')):
    for n in ('closed', 'open'):
        out(f'{src}{n}.png', f'{folder}/{n}', ((1600, '-1600'), (2880, '-2880')), 88)  # stills.sh makes the AVIF files
    for p in glob.glob(src + 'crop-*.png'):
        out(p, f'{folder}/close/{name(p, 5)}', ((1800, ''), (1200, '-1200')), 84)
for p in glob.glob(SRC + 'part-*.png'):
    out(p, 'parts/' + name(p, 5), ((480, '-480'), (960, '-960'), (1800, '-1800')), 84, 68)
for p in glob.glob(SRC + 'macro-*.png') + glob.glob(SRC + 'scene-*.png'):
    out(p, 'scenes/' + name(p, 6), ((1000, '-1000'), (2000, '-2000')), 84, 68)
for folder, films in (('unit', WORK + 'film-unit/'), ('range', WORK + 'film-lineup/')):
    for f in glob.glob(films + '*.mp4'):
        os.makedirs(f'{OUT}{folder}/film', exist_ok=True)
        shutil.copy2(f, f'{OUT}{folder}/film/')
# positions of the numbered details on the pictures of the part families
new = SRC + 'product-points.json'
if os.path.exists(new):
    dst = SITE + 'src/data/product-points.json'
    d = {**json.load(open(dst)), **json.load(open(new))}
    json.dump(d, open(dst, 'w'), indent=1)
print('total', round(sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(OUT) for f in fs) / 1e6, 1), 'MB')
