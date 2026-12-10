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
| `js/mapctl.js` | MapLibre map: camera moves, flight animation, state overlays, animated history scenes, spot popups (Kuşbakışı / Işınlan), bird's-eye mode (satellite + terrain orbit), emoji critters with sounds |
| `js/scenes.js` | Legacy SVG panel animations (no page uses them now; replaced by Commons videos and photos) |
| `js/widgets.js` | Charts (religion/ethnicity donuts, climate), clocks, converter, tip calculator, quiz, flip cards, calendar, passport |
| `js/audio.js` | Page music (local `audio/` MP3s or Commons streams from `data/media.js`; one track per page, never loops, max 90 s), short animal sounds, WebAudio-synthesized effects |
| `js/google.js` | Google 3D / Street View modal (keyless fallback if no API key) |
| `js/config.js` | Google Maps API key + map style |
| `data/pages-*.js` | **All content.** One object per page, in reading order |
| `data/states.js` | US state shapes with region / acquisition-year tags (built by `tools/build_states.py`) |
| `data/images.js` | Image credits (built by `tools/fetch_images.py`) |
| `data/media.js` | Hotlinked Wikimedia Commons videos, music and animal sounds with credits (built by `tools/resolve_media.py` from `tools/media.txt`) |
| `data/routes.js` | Road geometry for train/car/bus legs (built by `tools/build_routes.py` from `tools/routes.json`) |
| `img/ai/` | Optional AI-generated illustrations; prompts in `tools/ai-image-prompts.md` |
| `img/` | Freely licensed photos from Wikimedia Commons |

### Page object fields

`id, part, title, lead, image, body[], facts[[value,label]], cards[{t,d,img}], spots[{n,lat,lng,heading,range,tilt,alt}],
culture{t,d[],img}, tip, quiz[{q,o[],a,ex}], stamp{id,label,e}, camera{center,zoom,pitch,bearing},
flight{from,to,label,mode: plane|train|car|bus,route,time,why}, aiImage, states{mode,region}, mapScene, scene, widgets[{type,...}], pins[{n,ll}],
music (media/audio key, null = silence), video{k,c}, yt{id,t}, night (safety note), critters[{e,ll,n,a: walk|bob|sway|fly|field,s,d}],
city{name,pop,metro,state,tz,eth[white,hispanic,black,asian],ethNote,rel,sports[],food}`

- **Spots** become blue pins on the map. Their popup has **🦅 Kuşbakışı gör** (flies the main map into satellite imagery + 3D terrain and orbits; with a Google key it opens Google's photorealistic 3D instead), **✨ Işınlan** (inline Street View) and **🛰 Uydu**.
- **Critters** are emoji markers: hover shows a label, click plays `s` (a `data/media.js` sound key, or `fx:<name>` for a synthesized effect). `a: "field"` draws a 3×3 patch that bends under the cursor.
- **yt** is a YouTube walking-tour embed at the bottom of the panel (click-to-load; starting it silences the page music). IDs were checked with YouTube oEmbed.

## Google Maps key (optional)

Without a key: "Kuşbakışı gör" uses the built-in satellite + terrain orbit, "Işınlan" opens an inline keyless Street View, and "Uydu" opens an inline Google satellite map.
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

Most tracks, all panel videos and the animal sounds are **not downloaded**: `python tools/resolve_media.py` looks up each file in `tools/media.txt` through the Commons API and stores the direct streaming URL (480p video / MP3 transcode) plus license in `data/media.js`. Readers' browsers stream them from upload.wikimedia.org.

Music rules: every page sets `music` (`null` = silence); the departure flight plays a Sousa march. Changing page fades the track out; tracks never loop and fade after 90 s.

## Routes

`python tools/build_routes.py` fetches driving geometry for each ground leg in `tools/routes.json` from the public OSRM demo router (one request per leg) and writes `data/routes.js`.

## Deploy (Vercel)

Import the repo in Vercel → Framework preset "Other" → no build command, output directory `.` → deploy.
Every push to `main` redeploys.
