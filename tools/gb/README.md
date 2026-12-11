# England guide (`gb`)

Content covers England only; Scotland, Wales and Northern Ireland are explained on the basics page. Pages are written by hand in `data/gb/pages-*.js` like the other countries.

```bash
python -X utf8 tools/gb/build_network.py path/to/NetworkLinks.shp  # journey geometry -> data/gb/routes.js (ROUTES + LEGS)
python -X utf8 tools/gb/build_regions.py                          # 9 ONS regions -> data/gb/regions.js
python -I tools/fetch_images.py gb                                # images.txt -> img/gb/
python -X utf8 tools/resolve_media.py gb && python -X utf8 tools/localize_media.py --country=gb   # media.txt + media_extra.json
python tools/make_icons.py gb                                     # icons.txt -> img/gb/icons/
```

- `itinerary.py` lists every leg per page (train / car / bus / Thames boat / plane). Rail legs follow Network Rail's
  [NetworkLinks](https://github.com/openraildata/network-rail-gis) track graph (Open Government Licence, needs scipy, pyproj, pyshp);
  road legs come from the public OSRM router. Pages use `flight: { ...LEGS[id], label, time, why }`.
- Music outside Commons (Internet Archive 78rpm transfers, 1913-1948) is credited in `media_extra.json`.
- Street View: `python tools/sv/road_candidates.py gb`, `python tools/sv/receive.py gb`, run `tools/sv/check.js`, then `python tools/sv/apply.py gb`.
