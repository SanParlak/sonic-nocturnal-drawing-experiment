# Sonic Nocturnal: Drawing Experiment

A dual-screen 16-bit action platformer for phones, computers and controllers. The top screen is the game; the bottom screen is a sketchpad, and Sonic performs whatever you draw. Unofficial fan experiment, not affiliated with SEGA. Powered by MoonCast Engine (see `LICENSE-MoonCast.txt`).

**Play:** serve this folder (`python3 -m http.server`) and open it in a browser. There is nothing to install or build.

- **Part One** is the dream. All of its art is drawn by code in `js/`.
- **Part One is built in zones**: two acts and a boss, joined without a cut (`js/zones.js`). Lullaby Hills is the finished model: Act 1 runs past a sleeping clock tower, Act 2 is the same hills after it wakes, and the Alarmist is fought by tracing moves Sonic then performs (`js/duel.js`). Every open-air act has a ground route, a middle route and a sky route, and its emerald is hidden on the highest one. In third person nobody runs, jumps or survives a hole for you.
- Part Two is locked while Part One is finished (`P2LOCK` in `js/awake.js`), except its last fight. All emeralds are handed out once for testing (`Rec.load` in `js/super.js`).
- **Part Two** is awake, in real places. The seven emeralds have scattered, one to each city: San Francisco, New York, Rio de Janeiro, Vice Coast and Tokyo. The last two are the eyes of the Last Train, which only stops for somebody who has the other five. Tokyo and the train are drawn in code, like the dream. Trace a trail of rings on the sketchpad and he light-speed dashes along it. From Vice Coast on, a city is half platforming and half drawing: the way out is a sign on the street, the emerald is somewhere high above it, and nobody jumps the gaps in the third-person road for you.

## How the cities are made

Each street is a 3D scene built along the exact path you run on, rendered in Blender, then reduced to 15-bit colour. The finished pictures are in `assets/city/` (San Francisco and shared props) `assets/ny/`, `assets/rio/` and `assets/vice/`; the scripts below are only needed to make them again (`pip install bpy==5.3.1 pillow numpy scikit-image`).

| Script | Makes |
| --- | --- |
| `tools/city.py` | the street, from the level's own geometry |
| `tools/newyork.py` | New York's buildings, signs, crane and spire (loaded by `city.py`) |
| `tools/statue.py` | the Statue of Liberty, sculpted from distance fields (its output goes to `newyork.py` through the `STATUE` variable) |
| `tools/rio.py` | Rio's promenade, hillside houses, arches, forest and rock (loaded by `city.py`) |
| `tools/vice.py` | Vice Coast's hotels, beach, islands, jungle, loops and tower (loaded by `city.py`) |
| `tools/viceview.py` | the skyline over the bay, the islands, the reef, the yachts, cars, turtles, dolphins and the whale |
| `tools/wave.py` | the wave he surfs: its face, foam, lip and falling walls |
| `tools/rioview.py` | the mountains and the hillside behind Rio, the tram and the carnival |
| `tools/manhattan.py` | the skyline behind them, all invented towers |
| `tools/bay.py` | San Francisco's bay, bridge and hillside, from real elevation tiles |
| `tools/props.py` | everything that moves |
| `tools/room.py` | the bedroom and the shelf |
| `tools/pixel.py`, `tools/sky.py` | the 16-bit versions, the sky and the fog |

Map outline: Natural Earth (public domain). Elevation: Terrain Tiles on AWS, from USGS and other public sources.
