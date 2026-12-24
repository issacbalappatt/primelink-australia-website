# Image and film tools

The machines, the parts and the films on the website are 3D models written in Python and rendered with Blender Cycles (path tracing). No maker's product is copied, and all plates and tag numbers are invented.

| File | Does |
| --- | --- |
| `kit.py` | Shapes and materials |
| `unit.py` | Every part of the HVAC unit |
| `machines.py` | The nine other machines: conveyor, wear parts, bearing, cylinder, pump, valve, junction box, instrument, server rack |
| `scene.py`, `lineup.py` | Studio, lights, camera and movement, for the HVAC unit and for the line-up on the home page |
| `labels.html`, `labels.cjs` | Nameplates, warning labels and screens |
| `final.py` | HVAC unit: closed, open and close-ups |
| `product.py`, `machine_shot.py`, `closeups.py` | One image for each part family, the nameplate, the Ex box, the TX valve and the actuator |
| `points.py`, `lineup_points.py`, `path_fit.py` | Positions of the labels and the outline of the picture during the film, for `src/data/*-points.json` |
| `film_make.py` | Film of the line-up |
| `flow_*.py`, `guard_in.py` | Film of the HVAC unit, with the same method |
| `feather.py`, `film.sh` | Soft edges, then AV1, HEVC and H.264 files in two sizes and two directions |
| `stills.sh` | The closed and the open picture as AVIF, with the same colours as the film |
| `images.py`, `backdrops.py` | Sizes for `public/img`, and the edge colours for `src/data/backdrops.json` |
| `og.cjs` | Share images in `public/og` |
| `capability.cjs` | Capability statement PDF. Run it again when the ABN, phone or address changes |

## How a film is made

A film has 169 pictures at 60 a second. Rendering each one would take three hours, so only 19 key pictures are rendered. For every other picture, Blender gives the exact place of each dot in the model without light. `warp.c` then fetches the colour of the same dot from the nearest key pictures. The first and the last pictures are blended into the still images, so nobody sees the change from image to film.

When whole machines move over the floor, the shade under them moves too. `film_make.py` therefore takes the floor near a machine from the place where that machine stood in the key picture. Without this, a light edge runs around every machine.

At its edges the film ends in the plain backdrop, and `src/scripts/stage.ts` carries those colours outwards to the edges of the window. `feather.py` first gives each picture the brightness of that backdrop over a wide part, then a narrow soft edge. After a change, look at the edges with a strong contrast: a difference of 2 levels of 255 already shows as a frame around the film.

Thin wires are the weak point of this method. Use a louvred or solid guard in a scene that moves, or render that area for real, as `flow_guard.py` does.

## Run

```bash
python3 -m venv venv && ./venv/bin/pip install bpy pillow numpy opencv-python-headless OpenEXR
gcc -O3 -march=native -ffast-math -shared -fPIC -o warp.so warp.c
npm i -D playwright            # only for the .cjs files
node labels.cjs 2.5 tex && node labels.cjs 6 texhi

./venv/bin/python machine_shot.py test pumps       # quick look, 10 seconds
./venv/bin/python machine_shot.py final all
./venv/bin/python product.py final compressors,coils-heat-exchangers,fans-motors,controls-instrumentation,refrigeration-components,dampers-airflow,filters-air-quality,heaters-electrical,nameplate,exbox
./venv/bin/python closeups.py final

./venv/bin/python lineup.py test 0,0.5,1           # quick look at the line-up
./venv/bin/python lineup.py closed && ./venv/bin/python lineup.py open && ./venv/bin/python lineup.py crops
./venv/bin/python film_make.py lineup keys; ./venv/bin/python film_make.py lineup frames 168; ./venv/bin/python film_make.py lineup ends 168
./venv/bin/python feather.py work/flow-lineup/final work/flow-lineup/soft .015 && bash film.sh work/flow-lineup/soft work/film-lineup
bash stills.sh work/final/lineup ../../public/img/range && bash stills.sh work/final ../../public/img/unit

./venv/bin/python images.py && ./venv/bin/python backdrops.py
node og.cjs ../.. && node capability.cjs ../..
```

A script skips images that exist, so delete the old image to make it again. Blender can crash when it closes, after all pictures are saved. That is why the film commands are joined with `;`. The line-up with its film takes about two hours on two processor cores. Work files go to `work/`, which git ignores.
