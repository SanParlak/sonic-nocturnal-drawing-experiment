# Sonic Nocturnal: Drawing Experiment

A dual-screen 16-bit action platformer for phones, computers and controllers. The top screen is the game; the bottom screen is a sketchpad, and Sonic performs whatever you draw. Unofficial fan experiment, not affiliated with SEGA. Powered by MoonCast Engine (see `LICENSE-MoonCast.txt`).

**Play:** serve this folder (`python3 -m http.server`) and open it in a browser. There is nothing to install or build.

- **Part One** is the dream. All of its art is drawn by code in `js/`.
- **Part Two** is awake, in real places. San Francisco is open.

## How San Francisco is made

The street is a 3D scene built along the exact path you run on, rendered in Blender, then reduced to 15-bit colour. The finished pictures are in `assets/city/`; the scripts below are only needed to make them again (`pip install bpy==5.3.1 pillow numpy`).

| Script | Makes |
| --- | --- |
| `tools/city.py` | the street, from the level's own geometry |
| `tools/bay.py` | the bay, bridge and hillside, from real elevation tiles |
| `tools/props.py` | everything that moves |
| `tools/room.py` | the bedroom and the shelf |
| `tools/pixel.py`, `tools/sky.py` | the 16-bit versions, the sky and the fog |

Map outline: Natural Earth (public domain). Elevation: Terrain Tiles on AWS, from USGS and other public sources.
