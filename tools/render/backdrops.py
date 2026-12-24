"""Edge colours of every hero image, so the page background continues the studio backdrop.
Reads the AVIF file that most browsers show, so the colours are the same to the last step.
Without it, uses the final render or the test render. Writes src/data/backdrops.json."""
import os
_H = os.path.dirname(os.path.abspath(__file__)); _W = os.path.join(os.environ.get('RENDER_OUT', os.path.join(_H, 'work')), ''); _R = os.path.join(_H, '..', '..', '')
import json, os
import numpy as np
from PIL import Image
F=_W + 'final/'; O=_W + 'out/'
R=_R + 'src/data/backdrops.json'
W=os.path.join(os.path.dirname(os.path.abspath(R)),'..','..','public','img','')
P=['compressors','coils-heat-exchangers','fans-motors','controls-instrumentation','refrigeration-components','dampers-airflow','filters-air-quality','heaters-electrical','tx-valves','damper-actuators','conveyor-parts','crusher-screen-earthmoving-parts','bearings-drives','hydraulics-pneumatics','pumps','valves-flanges-gaskets','electrical-ex-equipment','process-instruments','data-centre-equipment']
S=['nameplate','exbox']
def hx(c): return '#%02x%02x%02x'%tuple(int(round(float(v))) for v in c)
out={}
def add(key,fin,test):
    web=W+key+('-1800.avif' if key.startswith('parts/') else '-2000.avif')
    src=next((f for f in (web,fin,test) if os.path.exists(f)),test)
    if not os.path.exists(src): print('missing',key); return
    a=np.asarray(Image.open(src).convert('RGB').resize((320,240),Image.BOX),dtype=float)
    left=a[:,:5].mean(1); n=8
    k=[left[max(0,int(i*239/n)-6):int(i*239/n)+7].mean(0) for i in range(n+1)]
    out[key]={'left':[hx(c) for c in k],'top':hx(a[:8,:36].mean((0,1)))}
for p in P: add('parts/'+p,F+f'part-{p}.png',O+f'p_{p}.png')
for s in S: add('scenes/'+s,F+f'macro-{s}.png',O+f'p_{s}.png')
u=F+'scene-unit.png'; add('scenes/unit',u,u)
json.dump(out,open(R,'w'),indent=1)
for k,v in out.items(): print(k,v['top'],v['left'][0],v['left'][-1])
