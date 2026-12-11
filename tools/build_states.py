"""Build data/us/states.js from data/us/us-states.geojson with region + acquisition-year properties (approximate)."""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
REGION = {
 "ny": ["New York"],
 "newengland": ["Maine","New Hampshire","Vermont","Massachusetts","Rhode Island","Connecticut"],
 "midatlantic": ["New Jersey","Pennsylvania","Delaware","Maryland","District of Columbia","Virginia","West Virginia"],
 "south": ["North Carolina","South Carolina","Georgia","Florida","Alabama","Mississippi","Louisiana","Tennessee","Kentucky","Arkansas"],
 "texas": ["Texas","Oklahoma"],
 "midwest": ["Ohio","Michigan","Indiana","Illinois","Wisconsin","Minnesota","Iowa","Missouri","North Dakota","South Dakota","Nebraska","Kansas"],
 "rockies": ["Montana","Idaho","Wyoming","Colorado","Utah"],
 "southwest": ["Arizona","New Mexico","Nevada"],
 "west": ["California","Oregon","Washington","Alaska","Hawaii"],
}
ACQ = {
 1776: ["New Hampshire","Massachusetts","Rhode Island","Connecticut","New York","New Jersey","Pennsylvania","Delaware","Maryland","Virginia","North Carolina","South Carolina","Georgia","Maine","Vermont","District of Columbia","West Virginia"],
 1783: ["Kentucky","Tennessee","Ohio","Indiana","Illinois","Michigan","Wisconsin","Alabama","Mississippi"],
 1803: ["Louisiana","Arkansas","Missouri","Iowa","Minnesota","North Dakota","South Dakota","Nebraska","Kansas","Oklahoma","Montana","Wyoming","Colorado"],
 1819: ["Florida"], 1845: ["Texas"], 1846: ["Washington","Oregon","Idaho"],
 1848: ["California","Nevada","Utah","Arizona","New Mexico"], 1867: ["Alaska"], 1898: ["Hawaii"],
}
COLONIES = ACQ[1776][:13]
r_of = {s: r for r, ss in REGION.items() for s in ss}
a_of = {s: y for y, ss in ACQ.items() for s in ss}
src = json.loads((ROOT/"data/us/us-states.geojson").read_text(encoding="utf-8"))
feats = []
for f in src["features"]:
    n = f["properties"]["name"]
    if n not in r_of: continue
    def rnd(c):
        return [rnd(x) for x in c] if isinstance(c[0], list) else [round(c[0],3), round(c[1],3)]
    f["geometry"]["coordinates"] = rnd(f["geometry"]["coordinates"])
    f["properties"] = {"name": n, "region": r_of[n], "acq": a_of[n], "colony": n in COLONIES}
    feats.append(f)
assert len(feats) == 51, len(feats)
(ROOT/"data/us/states.js").write_text("window.GEO = " + json.dumps({"type":"FeatureCollection","features":feats}, separators=(",",":")) + ";\n", encoding="utf-8")
print(len(feats), "states written")
