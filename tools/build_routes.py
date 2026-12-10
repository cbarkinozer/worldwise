"""Fetch road geometry for ground legs from the public OSRM demo router; writes data/routes.js.

Low volume (one request per leg, 1.5 s apart). Falls back to straight waypoint segments if a request fails.
Usage: python tools/build_routes.py
"""
import json, pathlib, subprocess, time
ROOT = pathlib.Path(__file__).resolve().parent.parent
legs = json.loads((ROOT / "tools" / "routes.json").read_text(encoding="utf-8"))
out = {}
for key, pts in legs.items():
    coords = ";".join(f"{x},{y}" for x, y in pts)
    url = f"https://router.project-osrm.org/route/v1/driving/{coords}?overview=simplified&geometries=geojson"
    r = subprocess.run(["curl", "-sf", "--max-time", "40", "-A", "KiyidanKiyiyaAmerika-routes/0.1", url], capture_output=True)
    try:
        geo = json.loads(r.stdout)["routes"][0]["geometry"]["coordinates"]
        out[key] = [[round(x, 4), round(y, 4)] for x, y in geo]
        print(f"ok   {key}: {len(out[key])} pts")
    except Exception as e:  # keep the site working with straight segments
        out[key] = pts
        print(f"FAIL {key}: {e} -> using waypoints")
    time.sleep(1.5)
(ROOT / "data" / "routes.js").write_text("window.ROUTES = " + json.dumps(out, separators=(",", ":")) + ";\n", encoding="utf-8")
