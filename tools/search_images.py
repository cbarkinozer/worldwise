"""Search Wikimedia Commons for photos (jpg/png) and print title, license and size, to pick a specific file.
Usage: python -X utf8 tools/search_images.py "query one" "query two" ...
"""
import json, subprocess, sys, time, urllib.parse

UA = "worldwise-imagesearch/0.1 (static educational site; low volume)"


def api(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"format": "json", "action": "query", **params})
    for i in range(4):
        out = subprocess.run(["curl", "-sL", "-A", UA, url], capture_output=True).stdout
        try:
            return json.loads(out)
        except json.JSONDecodeError:
            time.sleep(5 * (i + 1))
    return {}


for q in sys.argv[1:]:
    r = api({"generator": "search", "gsrsearch": f"{q} filetype:bitmap", "gsrnamespace": 6, "gsrlimit": 6,
             "prop": "imageinfo", "iiprop": "size|extmetadata"})
    print(f"\n=== {q}")
    for p in sorted((r.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 0)):
        ii = p["imageinfo"][0]
        lic = ii.get("extmetadata", {}).get("LicenseShortName", {}).get("value", "?")
        print(f"  {p['title'][5:][:90]:90} | {lic[:16]:16} | {ii.get('width')}x{ii.get('height')}")
    time.sleep(1)
