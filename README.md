# Small Hours

You are Pip, an ant, and it is the last warm evening of the summer. Magda the cicada has waited seventeen years underground for tonight and nobody has organised anything. Find the band, invite everybody, and get the old lightbulb lit.

Twenty-six guests, from a rhinoceros beetle to a stick insect who would rather not be noticed, live among the bottle caps, an old boot, a broken teacup and a mixtape under a hedge. All of them have something to say.

**Play:** https://picklepantss.github.io/small-hours/

To run it yourself, serve this folder over http and open `index.html` (for example `python3 -m http.server` and then http://localhost:8000). It saves by itself.

- **Phone:** drag on the left to walk, drag on the right to look, tap the button to talk. Tap anywhere to hurry a line along.
- **Computer:** W A S D or arrows, drag to look, E or Space to talk.
- You can climb anything, including the undersides of mushrooms. Choose somebody in the guest book and the lights will lead you to them.

## How it is made

No stock models, textures or samples. The world, the junk, the labels and the whole cast are modelled in Blender from Python, painted and light-baked with Cycles, and played back with three.js.

| Folder | What it holds |
|---|---|
| `blender/bugs.py`, `bugkit.py`, `wings.py` | the cast |
| `blender/world.py`, `layout.py`, `clutter.py`, `labels.py` | the hedge and what people dropped under it |
| `blender/bake.py`, `sky.py`, `soil.py`, `export.py`, `pack.mjs` | painting, light and packing into `assets/` |
| `audio/music.py` | the Hedge End waltz, one stem for each player in the band |
| `src/cast.js` | who everybody is and their habits |
| `src/words.js`, `act.js` | temperaments, every line of dialogue, the noises they make |
| `src/life.js` | butterflies, seeds on the wind, the ant crew |
| `src/main.js` | the story, the errands, the party, and the camera that films a conversation |
| `src/bug.js`, `gfx.js`, `world.js`, `player.js` | faces and walking, shaders, the world, Pip and the camera |

To rebuild the world: Python 3.13 with `pip install bpy numpy opencv-python-headless pillow`, set `SH_CACHE` to an empty folder, and put two fonts from Google Fonts in `blender/fonts/`: Caprasimo as `cap.ttf` and Grandstander as `gra.ttf`. Then run the scripts in `blender/`. The light bake is `python bake.py 0.62 geo,paint,light` (about 17 minutes on two cores), then `python export.py`, then `npm install meshoptimizer` and `node pack.mjs $SH_CACHE/raw`. Add `,blend` to the stages to also get a `.blend` file to open in Blender.

**Keeping it smooth.** Only what the lens can see is drawn: the world is cut into 100 blocks, and plants, pebbles and creatures have plainer versions for the blurred distance. Everything is drawn once behind the loading bar so nothing stutters later. If frames still come late, the picture gets a little softer until they don't (`pace` in `src/main.js`).

`lib/` holds [three.js](https://threejs.org) and [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh), both MIT. The lettering is Caprasimo and Grandstander, both under the SIL Open Font License.
