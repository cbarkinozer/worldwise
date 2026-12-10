# worldwise
An immersive, interactive educational platform for discovering countries and understanding the world.

First journey: **Kıyıdan Kıyıya Amerika** — a Turkish-language visual trip through the USA.


A free, static, Turkish-language visual journey through the USA: Istanbul → New York, then east to west.
Short paragraphs, animated map flights, history mini-animations, Google 3D / Street View spots, quizzes and passport stamps.

Plain HTML + CSS + vanilla JS. No build step, no backend.

## Run locally

```bash
python -m http.server 8765
# open http://localhost:8765
```

## Structure

| Path | What |
|---|---|
| `index.html` | Shell: map, reading panel, pager, modal |
| `js/app.js` | Page engine: hash router, rendering, progress + stamps (localStorage), table of contents |
| `js/mapctl.js` | MapLibre map: camera moves, flight animation, state overlays, animated history scenes |
| `js/scenes.js` | Small SVG/CSS animations in the panel (Liberty Bell, White House fire, Mayflower, …) |
| `js/widgets.js` | Charts (religion/ethnicity donuts, climate), clocks, converter, tip calculator, quiz, flip cards, calendar, passport |
| `js/audio.js` | Scene music (public-domain MP3s in `audio/`, one track per page, never loops, max 90 s) + WebAudio-synthesized sound effects |
| `js/google.js` | Google 3D / Street View modal (keyless fallback if no API key) |
| `js/config.js` | Google Maps API key + map style |
| `data/pages-*.js` | **All content.** One object per page, in reading order |
| `data/states.js` | US state shapes with region / acquisition-year tags (built by `tools/build_states.py`) |
| `data/images.js` | Image credits (built by `tools/fetch_images.py`) |
| `data/routes.js` | Road geometry for train/car/bus legs (built by `tools/build_routes.py` from `tools/routes.json`) |
| `img/ai/` | Optional AI-generated illustrations; prompts in `tools/ai-image-prompts.md` |
| `img/` | Freely licensed photos from Wikimedia Commons |

### Page object fields

`id, part, title, lead, image, body[], facts[[value,label]], cards[{t,d,img}], spots[{n,lat,lng,heading,range,tilt,alt}],
culture{t,d[],img}, tip, quiz[{q,o[],a,ex}], stamp{id,label,e}, camera{center,zoom,pitch,bearing},
flight{from,to,label,mode: plane|train|car|bus,route,time,why}, aiImage, states{mode,region}, mapScene, scene, widgets[{type,...}], pins[{n,ll}]`

## Google Maps key (optional)

Without a key: "3D gör" opens an inline Google satellite map, and links open Google Earth 3D / Street View in a new tab.
With a key in `js/config.js`: photorealistic 3D fly-around + embedded Street View.

1. Google Cloud → new project → enable **Maps JavaScript API** and **Maps Embed API**.
2. Create an API key, restrict it to HTTP referrers (`https://<your-domain>/*`, `http://localhost:8765/*`) and to those two APIs.
3. Set a daily quota and a budget alert (Maps Embed is free; 3D Maps is billed beyond the monthly free tier).

## Images

```bash
python -I tools/fetch_images.py   # re-runnable; skips files already in img/
```
Takes the lead image of each Wikipedia article in `tools/images.txt`, keeps only freely licensed files, writes credits to `data/images.js`.
Wikimedia throttles thumbnail requests; the script then downloads the original and downscales it with Pillow (run without `-I` if Pillow is in your user site-packages).
`python tools/compress_images.py` re-encodes anything over 500 KB.

## Music

`python tools/fetch_audio.py` downloads the tracks listed in `tools/audio.txt` from Wikimedia Commons (public-domain US military band and pre-1926 recordings), trims to 150 s, normalizes loudness, encodes 96 kbps MP3 into `audio/` and writes credits to `data/audio.js`. Needs ffmpeg (path at the top of the script). Re-runnable; skips tracks already present.

Music rules: a page plays `music` if set (`null` = silence), otherwise the section track only on the section's first page. Changing page fades it out; tracks don't loop and fade after 90 s.

## Routes

`python tools/build_routes.py` fetches driving geometry for each ground leg in `tools/routes.json` from the public OSRM demo router (one request per leg) and writes `data/routes.js`.

## Deploy (Vercel)

Import the repo in Vercel → Framework preset "Other" → no build command, output directory `.` → deploy.
Every push to `main` redeploys.
