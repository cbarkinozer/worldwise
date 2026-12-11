"""Write checked Street View panoramas (results.json in tools/sv/ or tools/<country>/sv/) into data/<country>/pages-*.js:
svPano (Google panorama id), svLat/svLng (its position) and svHeading (camera turned toward the landmark).
Usage: python tools/sv/apply.py [country]   (default us)
"""
import json, math, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
CODE = sys.argv[1] if len(sys.argv) > 1 else "us"
HERE = pathlib.Path(__file__).resolve().parent if CODE == "us" else pathlib.Path(__file__).resolve().parents[1] / CODE / "sv"


def bearing(lat1, lng1, lat2, lng2):
    p1, p2, dl = math.radians(lat1), math.radians(lat2), math.radians(lng2 - lng1)
    y = math.sin(dl) * math.cos(p2)
    x = math.cos(p1) * math.sin(p2) - math.sin(p1) * math.cos(p2) * math.cos(dl)
    return round((math.degrees(math.atan2(y, x)) + 360) % 360)


def num(v):
    # the data may write 38.8690 where JSON gives 38.869, so allow trailing zeros
    return re.escape(repr(v)) + r"0*(?![0-9])"


def main():
    results = json.loads((HERE / "results.json").read_text(encoding="utf-8"))
    spots = {f'{s["page"]}#{s["i"]}': s for s in json.loads((HERE / "spots.json").read_text(encoding="utf-8"))}
    files = {f: f.read_text(encoding="utf-8") for f in sorted((ROOT / "data" / CODE).glob("pages-*.js"))}
    applied, missing = 0, []
    for key, r in results.items():
        if "pano" not in r:
            r = {"pano": None}
        s = spots[key]
        if r["pano"] is None:
            r = {"pano": None, "lat": s["lat"], "lng": s["lng"]}
        d = math.hypot((r["lat"] - s["lat"]) * 110540, (r["lng"] - s["lng"]) * 111320 * math.cos(math.radians(s["lat"])))
        hd = r.get("hd", bearing(r["lat"], r["lng"], s["lat"], s["lng"]) if d > 8 else None)  # "hd": hand-picked view
        extra = "" if r["pano"] is None else (f', "svPano": "{r["pano"]}", "svLat": {r["lat"]}, "svLng": {r["lng"]}' + (f', "svHeading": {hd}' if hd is not None else ""))
        pat = re.compile(r'(\{[^{}\n]*?"?lat"?: ' + num(s["lat"]) + r',\s*"?lng"?: ' + num(s["lng"]) + r')([^{}\n]*?)\s*\}')
        for f, t in files.items():
            block_start = t.find(f'id: "{s["page"]}"')
            if block_start < 0:
                continue
            block_end = t.find('\n  },\n', block_start)
            block = t[block_start:block_end]
            m = pat.search(block)
            if not m:
                continue
            rest = re.sub(r',\s*"?sv(Pano|Lat|Lng|Heading|Pitch)"?: [^,}]+', "", m.group(2))
            new = m.group(1) + rest + extra + " }"
            files[f] = t[:block_start] + block[:m.start()] + new + block[m.end():] + t[block_end:]
            applied += 1
            break
        else:
            missing.append(key)
    for f, t in files.items():
        f.write_text(t, encoding="utf-8")
    print("applied", applied, "| not found in data:", missing,
          "| no Google panorama:", [k for k, r in results.items() if "pano" not in r])


if __name__ == "__main__":
    main()
