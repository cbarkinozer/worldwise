"""Search Wikimedia Commons for audio files and print license / length / size, to pick period music.
Usage: python tools/search_audio.py "query one" "query two" ...
"""
import json, subprocess, sys, time, urllib.parse

UA = "worldwise-audiosearch/0.1 (static educational site; low volume)"


def api(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"format": "json", "action": "query", **params})
    for i in range(4):  # Commons answers HTML when it throttles; back off and retry
        out = subprocess.run(["curl", "-sL", "-A", UA, url], capture_output=True).stdout
        try:
            return json.loads(out)
        except json.JSONDecodeError:
            time.sleep(5 * (i + 1))
    return {}


for q in sys.argv[1:]:
    r = api({"generator": "search", "gsrsearch": f"{q} filetype:audio", "gsrnamespace": 6, "gsrlimit": 8,
             "prop": "imageinfo", "iiprop": "size|extmetadata|url|metadata"})
    print(f"\n=== {q}")
    for p in sorted((r.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 0)):
        ii = p["imageinfo"][0]
        em = ii.get("extmetadata", {})
        lic = em.get("LicenseShortName", {}).get("value", "?")
        length = next((m["value"] for m in ii.get("metadata") or [] if m["name"] == "length"), "?")
        try:
            length = f"{float(length):.0f}s"
        except (TypeError, ValueError):
            pass
        print(f"  {p['title'][5:][:80]:80} | {lic[:22]:22} | {length:>6} | {ii.get('size', 0) // 1024} KB")
    time.sleep(1)
