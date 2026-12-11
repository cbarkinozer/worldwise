# worldwise
An immersive, interactive educational platform for discovering countries and understanding the world.

Each country is a pocket-guide-style visual journey that starts with a flight from Istanbul:

| Country | Guide | Status |
|---|---|---|
| 🇺🇸 USA | **Kıyıdan Kıyıya Amerika**: Istanbul → New York, then east to west | live |
| 🇹🇷 Türkiye | **Boğaz'dan Kaçkarlar'a Türkiye**: Istanbul → Aegean → Mediterranean → Central Anatolia → Southeast → East → Black Sea → Istanbul | in review |
| 🏴󠁧󠁢󠁥󠁮󠁧󠁿 England | **Thames'ten Hadrian Duvarı'na İngiltere**: Istanbul → London → south coast → Cornwall → Oxford and the Midlands → the North → Lake District → Manchester → Istanbul | in review |
| Canada, Northern Cyprus, Egypt, Bosnia, Japan | | planned |

Short paragraphs, animated map flights, history mini-animations, Google 3D / Street View spots, quizzes and passport stamps.
Plain HTML + CSS + vanilla JS. No build step, no backend. Content is in Turkish; the interface is ready for English (`js/i18n.js`).

## Run locally

```bash
python tools/serve.py   # http://localhost:8765
```

## Countries and lazy loading

The country tabs in the top bar switch guides. A country's files load only when its tab is first opened (script tags, parallel download, in-order execution); switching back restores the loaded data without a new download.

- `data/countries.js` lists every country: name, inline SVG flag, languages and the files under `data/<code>/` to load. `soon: true` shows it in the 🌍 menu as coming soon.
- URLs are `#/<country>/<page>`. The old `#/<page>` links open the USA guide.
- Progress and stamps are saved per country (USA: `kka-state`, others: `ww-<code>-state`).
- **Adding a country:** create `data/<code>/` with the files below, add an entry to `data/countries.js`, put photos in `img/<code>/` and tool inputs in `tools/<code>/`.

### Files per country (`data/<code>/`)

| File | What |
|---|---|
| `config.js` | `CONF`: title, cover emoji, storage key, region colors, city-file tab labels, tip label |
| `widgets.js` | `WDATA`: data for widgets (climate, province/state cards, holidays, clocks, sports, flip cards, plate quiz…) |
| `scenes.js` | `SCENES`: animated map scenes built from a kit (`flyTo`, `animateLines`, `battles`, `mover`…), plus optional `STATE_MODES` fills |
| `states.js` / `provinces.js` / `regions.js` | `GEO`: subdivision shapes with region tags (`tools/build_states.py`, `tools/tr/build_provinces.py`, `tools/gb/build_regions.py`) |
| `pages-*.js` | **All content.** One object per page, in reading order |
| `images.js`, `media.js`, `audio.js`, `routes.js` | Credits and URLs built by the tools below |
| `text-<lang>.js` | Optional translation overlay (`PAGE_TEXT`), merged into pages by id |

### Engine (`js/`)

| File | What |
|---|---|
| `app.js` | Country loader, hash router, page rendering, progress + stamps, table of contents, country tabs |
| `mapctl.js` | MapLibre map: camera moves, flight animation (plane, train, car, bus, ferry), subdivision overlays, scenes, spot popups, bird's-eye mode, emoji critters with sounds |
| `widgets.js` | Charts, clocks, converters, quizzes, flip cards, calendar, province game, plate quiz, passport, credits |
| `audio.js` | Page music (one track per page, never loops, max 90 s), animal sounds, synthesized effects |
| `i18n.js` | Interface strings (TR/EN) and `T(key)` |
| `google.js` | Google 3D / Street View modal (keyless fallback if no API key) |
| `config.js` | Google Maps API key + map style |

### Page object fields

`id, part, title, lead, image, body[], facts[[value,label]], cards[{t,d,img}], spots[{n,lat,lng,heading,range,tilt,alt}],
culture{t,d[],img}, tip, quiz[{q,o[],a,ex}], stamp{id,label,e}, camera{center,zoom,pitch,bearing},
flight{from,to,label,mode: plane|train|car|bus|ferry,route,via,time,why}, aiImage, states{mode,region}, mapScene, widgets[{type,...}], pins[{n,ll}],
music (media/audio key, null = silence), video{k,c}, yt{id,t}, safety (scams, crowds), night (after-dark note), critters[{e,i,ll,n,a: walk|bob|sway|fly|field,s,d}],
city{name,pop,metro,state,tz,eth,people,facts,rel,sports[],food}`

- **Spots** become blue pins. Their popup has **🦅 Kuşbakışı gör** (satellite + 3D terrain orbit, or Google 3D with a key), **✨ Işınlan** (Street View) and **🛰 Uydu**.
- **Critters** are emoji markers: hover shows a label, click plays `s` (a media sound key, or `fx:<name>` for a synthesized effect). When no emoji fits (pistachio, cağ kebabı), `i` names a round photo badge made by `tools/make_icons.py`.
- **yt** is a click-to-load YouTube walking tour; IDs are checked with YouTube oEmbed.

## Google Maps key (optional)

Without a key: "Kuşbakışı gör" uses the built-in satellite + terrain orbit, "Işınlan" opens an inline keyless Street View, and "Uydu" opens an inline Google satellite map.
With a key in `js/config.js`: photorealistic 3D fly-around + embedded Street View.

1. Google Cloud → new project → enable **Maps JavaScript API** and **Maps Embed API**.
2. Create an API key, restrict it to HTTP referrers (`https://<your-domain>/*`, `http://localhost:8765/*`) and to those two APIs.
3. Set a daily quota and a budget alert (Maps Embed is free; 3D Maps is billed beyond the monthly free tier).

## Tools

Every tool takes the country code (default `us`); inputs live in `tools/` for the USA and `tools/<code>/` for the others.

```bash
python tools/fetch_images.py tr          # lead image of each Wikipedia article (or a "File:" pick) in images.txt -> img/tr/, credits -> data/tr/images.js
python tools/compress_images.py tr 250   # re-encode anything over 250 KB as a 960px JPEG
python -X utf8 tools/resolve_media.py tr # media.txt -> Commons music/sound/video URLs + licenses -> data/tr/media.js
python tools/localize_media.py --country=tr  # download music + sounds into audio/ (needs ffmpeg), videos stay hotlinked
python tools/fetch_incompetech.py --country=tr  # Kevin MacLeod (CC BY 4.0) tracks -> audio/, data/tr/audio.js
python tools/build_routes.py tr          # road geometry for ground legs (public OSRM demo router) -> data/tr/routes.js
python -X utf8 tools/search_images.py "query"   # find Commons photos to pick by name
python -X utf8 tools/search_audio.py "query"    # find Commons audio
python -X utf8 tools/search_freesound.py "ney"  # find freesound.org instrument recordings (CC0 / CC BY only are usable)
python -X utf8 tools/search_youtube.py "Konya walking tour 4K"  # walking-tour videos, each checked with oEmbed
python tools/make_icons.py tr           # 96 px round photo badges for map critters (tools/tr/icons.txt)
python tools/sv/road_candidates.py tr    # Street View: road points near each spot (tools/tr/sv/spots.json)
python tools/sv/receive.py tr            # ...then run tools/sv/check.js in Playwright, then: python tools/sv/apply.py tr
```

Only freely licensed files are kept; every image, track and sound is credited on the sources page. Music outside Commons (freesound.org, Internet Archive 78rpm transfers) is listed with its credit in `tools/<code>/media_extra.json`.
Music rules: every page sets `music` (`null` = silence), no track repeats within a guide, tracks never loop and fade after 90 s, period pages use period recordings, city pages use instrumental music of their region.

## Deploy (Vercel)

Import the repo in Vercel → Framework preset "Other" → no build command, output directory `.` → deploy.
Every push to `main` redeploys. Bump `WW_V` and the `?v=` strings in `index.html` when JS or data files change.
