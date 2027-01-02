# Sonic Nocturnal: Drawing Experiment

A dual-screen 16-bit action platformer for phones, computers and controllers. The top screen is the game; the bottom screen is a sketchpad, and Sonic performs whatever you draw. Unofficial fan experiment, not affiliated with SEGA. Powered by MoonCast Engine (see `LICENSE-MoonCast.txt`).

**Play:** serve this folder (`python3 -m http.server`) and open it in a browser. There is nothing to install or build.

- **Part One** is the dream. All of its art is drawn by code in `js/`.
- **Part One is built in zones** (`js/zones.js`), twelve places in all: Lullaby Hills, Inkwell, Tidepaper Coast and the Sky, then a bonus drawing. It is all side-scrolling. Every open-air act has a ground route, a middle route and a sky route, and its emerald is hidden on the highest one.
- **Ink**: every line launches him, wherever it starts (blue). To lay a platform (yellow), hold the pen still until the ring fills, then draw. On a keyboard hold Shift, on a controller hold R1/RB or L1/LB.
- **Ink is found, not given** (`js/ink.js`): it never refills by itself. It is in jars, in the nibs (flying pens that take aim and dive at him) and in big bottles at the end of high climbs, which fill a second jar on top of the first. Wells stand in front of every gap that needs a line, and a drop falls for anybody who has run dry, so nobody gets stuck. A hit costs every ring he holds, half in a boss fight. The gauge is under the ring count, and over his head when it runs low. Boss fights give ink for free, except Inkubus, where it has to be caught. As Super Sonic his line is gold and free.
- **The story** (`js/story.js`): something happened to him that he does not remember, and now he is dreaming. He knows it, so what he draws comes true. The villains are his own memories. He is trying to reach the Moon, the only one who saw. At the end the door opens by itself, and flying through it is up to the player.
- **Not ready** (`js/fall.js`): without all seven emeralds the Moon cannot be hurt. One blast, and he falls unconscious through every world he climbed, into the bed the game opens on. Try again, collect all the emeralds, then face him. What he has found is never lost.
- **Handwriting** (`js/words.js`): six ring trails are words in somebody's handwriting, one to a level, each a single line to trace. Read in order they are a sentence.
- **The sea is not a floor** (`js/papersea.js`): at speed he skips twice, then he draws or he sinks.
- **Sky rooms** (`js/skies.js`): every trail of foes climbs to a real place with something in it, and the emeralds are at the top of the longest climbs. The foes you climb are different in each level, and a ladder puts itself back if you fall. The same file holds the ring trail shapes: one clean line each, in a different order per level.
- Hold up or down while standing to look above or below.
- **The result of an act is a height** (`js/height.js`): the camera climbs to the highest point he reached, reads it off in metres, grades it by layer of sleep, then falls back down to him and the next act starts. Bosses keep a short score list.
- **Between places** there is that result, then something happens that carries him into the next place, then its title (`js/passage.js`).
- **Bosses are fist fights** (`js/fight.js`): once a boss is open, the shape you draw on it picks the blow, and mixing blows builds a combo. The Sleepless Dragon (`js/dragon.js`) is a running fight where yellow lines steer it into pincushions. Inkubus (`js/inkubus.js`) is a giant squid made of the ink from Act 2: keep running, catch the blue ink it squirts, spend it on cutting its arms, then draw a line down its throat. The Moon (`js/luna.js`) can only be hurt in the eye (`js/eye.js`): fly him to the first ring, trace the trail, and he goes straight into the pupil. Each trail is a move, harder than the one before, and moves chain into combos of up to five. In between there are chains to cut and comets to steer (`js/trials.js`), and then it knocks the emeralds out of you and you have seconds to draw them back. It ends out cold.
- **The Way Through** (`js/gate.js`): the door opens straight into a level played entirely in 3D, from cloth to paper to a real street. One line through a chain of foes carries him from one to the next, and each branch of a chain draws a new road into being. The dark closes in behind. Four lights for the way out are on the high roads.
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
