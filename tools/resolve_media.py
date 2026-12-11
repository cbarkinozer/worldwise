"""Resolve Commons files in media.txt to direct streaming URLs (480p video derivative / MP3 audio derivative)
plus license info; writes data/<country>/media.js from tools/media.txt (us) or tools/<country>/media.txt.
Uses only the API (no file downloads). Re-runnable; keeps resolved keys. Usage: python tools/resolve_media.py [country]
Non-Commons sources (freesound.org, Internet Archive) are listed with credits in tools/<country>/media_extra.json and merged as is.
"""
import json
import sys, pathlib, subprocess, time, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
UA = "worldwise-mediaresolve/0.1 (static educational site; low volume)"


def api(params):
    for i in range(5):
        url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"format": "json", "action": "query", **params})
        out = subprocess.run(["curl", "-sL", "-A", UA, url], capture_output=True).stdout
        try:
            return json.loads(out)
        except json.JSONDecodeError:
            time.sleep(15 * (i + 1))
    return {}


def strip_html(s):
    out, depth = [], 0
    for ch in s or "":
        if ch == "<":
            depth += 1
        elif ch == ">":
            depth = max(0, depth - 1)
        elif depth == 0:
            out.append(ch)
    return " ".join("".join(out).split())


def pick_derivative(kind, url, derivs):
    srcs = [d["src"] for d in derivs or []]
    if kind == "video":
        for pref in (".480p.vp9.webm", ".480p.webm", ".360p.vp9.webm", ".360p.webm", ".720p.vp9.webm"):
            hit = next((s for s in srcs if s.endswith(pref)), None)
            if hit:
                return hit
        return url
    if url.lower().endswith(".mp3"):
        return url
    return next((s for s in srcs if s.endswith(".mp3")), url)


def main():
    code = sys.argv[1] if len(sys.argv) > 1 else "us"
    out_js = ROOT / "data" / code / "media.js"
    meta = {}
    if out_js.exists():
        t = out_js.read_text(encoding="utf-8")
        meta = json.loads(t[t.index("{"): t.rindex("}") + 1])
    for line in (ROOT / "tools" / ("media.txt" if code == "us" else f"{code}/media.txt")).read_text(encoding="utf-8").splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        key, kind, query, must = [x.strip() for x in line.split("|")]
        if key in meta:
            continue
        ft = "filetype:video" if kind == "video" else "filetype:audio"
        r = api({"generator": "search", "gsrsearch": f"{query} {ft}", "gsrnamespace": 6, "gsrlimit": 10,
                 "prop": "videoinfo", "viprop": "url|extmetadata|derivatives"})
        pages = sorted((r.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 0))
        pick = next((p for p in pages if must.lower() in p["title"].lower()), None)
        if not pick or "videoinfo" not in pick:
            print("FAIL", key, "no match", flush=True)
            continue
        vi = pick["videoinfo"][0]
        em = vi.get("extmetadata", {})
        meta[key] = {
            "kind": kind, "src": pick_derivative(kind, vi["url"], vi.get("derivatives")).split("?")[0],
            "title": pick["title"][5:], "license": em.get("LicenseShortName", {}).get("value", ""),
            "artist": strip_html(em.get("Artist", {}).get("value", ""))[:160] or "Bilinmiyor",
            "page": vi.get("descriptionurl", ""),
        }
        print("ok  ", key, meta[key]["license"], meta[key]["src"][-60:], flush=True)
        out_js.write_text("window.MEDIA = " + json.dumps(meta, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
        time.sleep(1.5)
    extra = ROOT / "tools" / code / "media_extra.json"
    if extra.exists():
        for key, m in json.loads(extra.read_text(encoding="utf-8")).items():
            meta.setdefault(key, m)
        out_js.write_text("window.MEDIA = " + json.dumps(meta, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(len(meta), "resolved")


if __name__ == "__main__":
    main()
