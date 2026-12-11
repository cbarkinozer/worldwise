"""For every Işınlan spot, find candidate street-level points: the closest point on each nearby OSM road/path,
nearest first. tools/sv/check (Playwright) then tries them until Google's own Street View imagery (not a user
photo sphere) is found. Writes candidates.json next to spots.json (tools/sv/ for us, tools/<country>/sv/ otherwise).
Re-runnable (keeps finished spots). Usage: python tools/sv/road_candidates.py [country]
"""
import json, math, pathlib, random, subprocess, sys, threading, time
from concurrent.futures import ThreadPoolExecutor

CODE = sys.argv[1] if len(sys.argv) > 1 else "us"
HERE = pathlib.Path(__file__).resolve().parent if CODE == "us" else pathlib.Path(__file__).resolve().parents[1] / CODE / "sv"
UA = "worldwise-streetview-fix/0.1 (static educational site; low volume)"
CAR = "motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|service|motorway_link|primary_link|secondary_link|tertiary_link"
FOOT = "pedestrian|footway|path|steps|track|cycleway"


ENDPOINTS = ["https://maps.mail.ru/osm/tools/overpass/api/interpreter", "https://overpass-api.de/api/interpreter",
             "https://overpass.kumi.systems/api/interpreter", "https://overpass.private.coffee/api/interpreter"]


def overpass(lat, lng, radius, kinds):
    q = f'[out:json][timeout:40];way(around:{radius},{lat},{lng})[highway~"^({kinds})$"];out geom;'
    first = random.randrange(len(ENDPOINTS))  # spread parallel workers over the mirrors
    for attempt in range(6):
        url = ENDPOINTS[(first + attempt) % len(ENDPOINTS)]
        out = subprocess.run(["curl", "-s", "-m", "60", "-A", UA, "--data-urlencode", f"data={q}", url],
                             capture_output=True, text=True).stdout
        try:
            return json.loads(out).get("elements", [])
        except json.JSONDecodeError:
            time.sleep(5 * (attempt + 1))
    return []


def closest_on_way(lat, lng, geom):
    # equirectangular projection around the spot is plenty accurate at these distances
    kx = 111320 * math.cos(math.radians(lat)); ky = 110540
    best = None
    for a, b in zip(geom, geom[1:]):
        ax, ay = (a["lon"] - lng) * kx, (a["lat"] - lat) * ky
        bx, by = (b["lon"] - lng) * kx, (b["lat"] - lat) * ky
        dx, dy = bx - ax, by - ay
        t = max(0, min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy or 1)))
        px, py = ax + t * dx, ay + t * dy
        d = math.hypot(px, py)
        if best is None or d < best[0]:
            best = (d, lat + py / ky, lng + px / kx)
    return best


def main():
    spots = json.loads((HERE / "spots.json").read_text(encoding="utf-8"))
    out_path = HERE / "candidates.json"
    done = json.loads(out_path.read_text(encoding="utf-8")) if out_path.exists() else {}
    todo = [s for s in spots if f'{s["page"]}#{s["i"]}' not in done]
    lock = threading.Lock()

    def one(s):
        key = f'{s["page"]}#{s["i"]}'
        cands = []
        for radius, kinds in ((300, CAR), (900, CAR + "|" + FOOT), (3000, CAR)):
            for w in overpass(s["lat"], s["lng"], radius, kinds):
                if len(w.get("geometry", [])) < 2:
                    continue
                d, la, lo = closest_on_way(s["lat"], s["lng"], w["geometry"])
                hw = w.get("tags", {}).get("highway", "")
                # Google's car imagery is on roads; footpaths only count if nothing drivable is close
                cands.append({"d": round(d), "rank": d + (60 if hw in FOOT.split("|") else 0), "lat": round(la, 6), "lng": round(lo, 6), "hw": hw})
            if len(cands) >= 3:
                break
        cands.sort(key=lambda c: c["rank"])
        uniq = []
        for c in cands:  # drop near-duplicates (same street junction etc.)
            if all(abs(c["lat"] - u["lat"]) + abs(c["lng"] - u["lng"]) > 0.00012 for u in uniq):
                uniq.append(c)
        with lock:
            done[key] = {**s, "cands": uniq[:8]}
            out_path.write_text(json.dumps(done, ensure_ascii=False, indent=1), encoding="utf-8")
            print(key, s["n"], len(uniq), uniq[0]["d"] if uniq else "-", flush=True)

    with ThreadPoolExecutor(4) as pool:  # one query at a time per mirror, roughly
        list(pool.map(one, todo))


if __name__ == "__main__":
    main()
