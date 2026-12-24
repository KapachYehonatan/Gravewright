# Gravewright

A medieval, turn-based RPG for Android. You explore painted scenes, take contracts, and fight battles built on dodging, parrying and counterattacking.

- `game/` TypeScript and WebGL2 game. `npm ci && npm run build` writes `game/dist`, which any static web server can serve.
- `art/` Blender (`pip install bpy numpy scipy pillow opencv-python-headless OpenEXR`, Python 3.13) and image scripts that make every picture. Run the `amber_*.py`, `sky.py` and `anim.py` scripts, which write to `art/out`, then `pack.py`, which writes `game/public/a`.
- `android/` Full-screen Android shell. `build.sh` makes a test APK for sideloading.
- `tests/` Scripted playthroughs in a headless browser. Screenshots go to `/tmp/s`.

`GW` on the page is a debug handle used by the tests.

Fonts: Grenze Gotisch, Alegreya and Alegreya Sans, all under the SIL Open Font License.
