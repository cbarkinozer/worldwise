"""Download the lead image of each Wikipedia article in images.txt, keep only freely licensed ones.

Writes img/<key>.<ext> and data/us/images.js (credits used by the site). Re-runnable: skips files already present.
Other countries: tools/<code>/images.txt -> img/<code>/ and data/<code>/images.js. A line may name a Commons file
directly ("key|File:Name.jpg") instead of an article, to pick a specific photo.
Batched API calls (50 titles each) to stay under Wikimedia rate limits.
Usage: python -I tools/fetch_images.py [country]   (default us)
"""
import json
import sys
import pathlib
import subprocess
import time
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
UA = "KiyidanKiyiyaAmerika-imagefetch/0.2 (static educational site; low volume)"
API = "https://en.wikipedia.org/w/api.php?"
WIDTH = 960  # a standard Wikimedia thumbnail step; non-standard sizes get rate-limited
NONFREE_HINTS = ("fair use", "non-free", "nonfree", "copyrighted")


def curl(url, tries=6):
    # curl instead of urllib: this machine's Python CA store is stale (cert-expired errors)
    for i in range(tries):
        r = subprocess.run(["curl", "-sL", "--max-time", "60", "-A", UA, "-w", "\n%{http_code}", url], capture_output=True)
        body, _, code = r.stdout.rpartition(b"\n")
        if code == b"200":
            return body
        wait = 10 * (i + 1)
        print(f"  http {code.decode()} -> retry in {wait}s", flush=True)
        time.sleep(wait)
    raise RuntimeError(f"gave up: {url[:120]}")


def shrink(data, dest):
    import io
    from PIL import Image
    im = Image.open(io.BytesIO(data))
    im = im.convert("RGB")
    im.thumbnail((WIDTH, WIDTH * 2))
    im.save(dest, "JPEG", quality=82, optimize=True)


def api(params):
    return json.loads(curl(API + urllib.parse.urlencode({"format": "json", "action": "query", **params})))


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


def chunks(xs, n=50):
    return [xs[i:i + n] for i in range(0, len(xs), n)]


def main():
    code = sys.argv[1] if len(sys.argv) > 1 else "us"
    tools_dir = ROOT / "tools" if code == "us" else ROOT / "tools" / code
    img_rel = "img" if code == "us" else f"img/{code}"
    (ROOT / img_rel).mkdir(parents=True, exist_ok=True)
    entries = []
    for line in (tools_dir / "images.txt").read_text(encoding="utf-8").splitlines():
        if line.strip() and not line.startswith("#"):
            key, article = line.split("|", 1)
            entries.append((key.strip(), article.strip().replace("_", " ")))

    out_js = ROOT / "data" / code / "images.js"
    meta = {}
    if out_js.exists():
        txt = out_js.read_text(encoding="utf-8")
        meta = json.loads(txt[txt.index("{"): txt.rindex("}") + 1])
    todo = [(k, a) for k, a in entries if not (k in meta and (ROOT / meta[k]["src"]).exists())]

    # 1) article -> lead image file name
    lead = {}
    for _, a in todo:  # direct Commons file picks skip the article lookup
        if a.startswith("File:"):
            lead[a] = a[5:]
    for batch in chunks([a for _, a in todo if not a.startswith("File:")]):
        q = api({"titles": "|".join(batch), "prop": "pageimages", "piprop": "name", "redirects": 1})["query"]
        alias = {}
        for kind in ("normalized", "redirects"):
            for m in q.get(kind, []):
                alias[m["from"]] = m["to"]
        by_title = {p["title"]: p.get("pageimage") for p in q["pages"].values()}
        for a in batch:
            t = a
            while t in alias:
                t = alias[t]
            lead[a] = by_title.get(t)
        time.sleep(2)

    # 2) file name -> thumb url + license metadata
    files = sorted({f for f in lead.values() if f})
    info = {}
    for batch in chunks(files, 40):
        q = api({"titles": "|".join("File:" + f for f in batch), "prop": "imageinfo",
                 "iiprop": "url|extmetadata", "iiurlwidth": WIDTH})["query"]
        alias = {m["to"]: m["from"] for m in q.get("normalized", [])}
        for p in q["pages"].values():
            if "imageinfo" in p:
                name = alias.get(p["title"], p["title"])[5:]
                info[name.replace(" ", "_")] = p["imageinfo"][0]
        time.sleep(2)

    failed = []
    for key, article in todo:
        f = lead.get(article)
        ii = info.get((f or "").replace(" ", "_"))
        if not f or not ii:
            failed.append((key, article, "no lead image" if not f else "no imageinfo"))
            continue
        em = ii.get("extmetadata", {})
        lic = em.get("LicenseShortName", {}).get("value", "")
        if "NonFree" in em or any(h in lic.lower() for h in NONFREE_HINTS) or not lic:
            failed.append((key, article, f"not free: {lic!r}"))
            continue
        url = ii.get("thumburl") or ii["url"]
        ext = url.split("?")[0].rsplit(".", 1)[-1].lower()  # thumb urls carry utm_* query params
        ext = "jpg" if ext == "jpeg" else ext
        existing = sorted((ROOT / img_rel).glob(f"{key}.*"))
        dest = existing[0] if existing else ROOT / img_rel / f"{key}.{ext}"
        if not existing:
            try:
                dest.write_bytes(curl(url, tries=2))
            except RuntimeError:
                # thumbnail rendering is rate-limited; fall back to the original file, downscaled locally
                try:
                    dest = ROOT / img_rel / f"{key}.jpg"
                    shrink(curl(ii["url"], tries=3), dest)
                except Exception as e:
                    failed.append((key, article, f"original fallback failed: {e}"))
                    continue
            time.sleep(2)
        ext = dest.suffix[1:]
        meta[key] = {
            "src": f"{img_rel}/{key}.{ext}", "file": f,
            "artist": strip_html(em.get("Artist", {}).get("value", ""))[:160] or "Bilinmiyor",
            "license": lic, "licenseUrl": em.get("LicenseUrl", {}).get("value", ""),
            "page": ii.get("descriptionurl", ""), "article": article,
        }
        print("ok  ", key, lic, flush=True)
        out_js.write_text("window.IMAGES = " + json.dumps(meta, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")

    out_js.write_text("window.IMAGES = " + json.dumps(meta, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(f"\n{len(meta)} images, {len(failed)} failed")
    for f in failed:
        print("  ", *f)


if __name__ == "__main__":
    main()
