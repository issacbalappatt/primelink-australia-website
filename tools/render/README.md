# Image tools

The unit, the parts and the close-ups on the website are a 3D model written in Python and rendered with Blender Cycles (path tracing). No maker's product is copied, and all plates and tag numbers are invented.

| File | Does |
| --- | --- |
| `kit.py` | Shapes and materials |
| `unit.py` | Every part of the unit |
| `scene.py` | Studio, lights, cameras, the opening movement |
| `labels.html`, `labels.cjs` | Nameplates and warning labels |
| `final.py` | Closed unit, open unit, close-ups and the opening sequence |
| `product.py`, `closeups.py` | One image for each part family, the nameplate, the Ex box, the TX valve and the actuator |
| `points.py` | Positions of the labels on the open unit, for `src/data/unit-points.json` |
| `images.py` | Converts the renders to the sizes in `public/img` |
| `backdrops.py` | Edge colours for `src/data/backdrops.json` |
| `og.cjs` | Share images in `public/og` |
| `capability.cjs` | Capability statement PDF. Run it again when the ABN, phone or address changes |

## Run

```bash
python3 -m venv venv && ./venv/bin/pip install bpy pillow numpy
npm i -D playwright            # only for the .cjs files
node labels.cjs 2.5 tex && node labels.cjs 6 texhi
./venv/bin/python product.py test compressors      # quick look, 10 seconds
./venv/bin/python final.py closed,open,crops
./venv/bin/python final.py seq 0 1                 # the opening: 56 frames, the site uses 0 to 16, then every second one
./venv/bin/python product.py final compressors,coils-heat-exchangers,fans-motors,controls-instrumentation,refrigeration-components,dampers-airflow,filters-air-quality,heaters-electrical,nameplate,exbox
./venv/bin/python closeups.py final
./venv/bin/python images.py && ./venv/bin/python backdrops.py
node og.cjs ../.. && node capability.cjs ../..
```

A script skips images that exist, so delete the old image to make it again. The full set takes about one hour on two processor cores. Work files go to `work/`, which git ignores.
