"""Search Wikimedia Commons for video / animated GIF / audio files. Prints title, license, size, length.
Usage: python tools/search_media.py video|gif|audio "query" ["query" ...]
"""
import json, subprocess, sys, time, urllib.parse

UA = "worldwise-mediasearch/0.1 (static educational site; low volume)"
kind, queries = sys.argv[1], sys.argv[2:]
ft = {"video": "filetype:video", "gif": "filemime:image/gif", "audio": "filetype:audio"}[kind]


def api(params):
    for i in range(4):
        url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"format": "json", "action": "query", **params})
        out = subprocess.run(["curl", "-sL", "-A", UA, url], capture_output=True).stdout
        try:
            return json.loads(out)
        except json.JSONDecodeError:
            time.sleep(10 * (i + 1))
    return {}


for q in queries:
    r = api({"generator": "search", "gsrsearch": f"{q} {ft}", "gsrnamespace": 6, "gsrlimit": 6,
             "prop": "imageinfo", "iiprop": "size|extmetadata|metadata"})
    print(f"\n=== {q}")
    for p in sorted((r.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 0)):
        ii = p["imageinfo"][0]
        lic = ii.get("extmetadata", {}).get("LicenseShortName", {}).get("value", "?")
        md = {m["name"]: m["value"] for m in ii.get("metadata") or [] if isinstance(m, dict) and "name" in m}
        length = md.get("length") or md.get("playtime_seconds") or "?"
        try:
            length = f"{float(length):.0f}s"
        except (TypeError, ValueError):
            pass
        print(f"  {p['title'][5:][:95]:95} | {lic[:16]:16} | {length:>6} | {ii.get('size', 0) // 1024} KB")
    time.sleep(2)
