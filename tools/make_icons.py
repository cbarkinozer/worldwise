"""Make small round-badge photos for map critters that have no fitting emoji (pistachio, cağ kebabı...).
tools/<country>/icons.txt lines: key|source|crop  with source "img:<images.js key>" (reuse a local photo and its credit)
or "File:<Commons file>" (only a 330px thumbnail is fetched); crop = "cx,cy,size" as fractions (default .5,.5,1).
Writes img/<country>/icons/<key>.jpg (96x96) and adds "ic_<key>" credits to data/<country>/images.js. Re-runnable.
Usage: python tools/make_icons.py <country>
"""
import io, json, pathlib, sys, time, urllib.parse
from PIL import Image
from fetch_images import curl, strip_html, NONFREE_HINTS

ROOT = pathlib.Path(__file__).resolve().parent.parent
COMMONS = "https://commons.wikimedia.org/w/api.php?"
SIZE = 96


def commons(name):
    q = json.loads(curl(COMMONS + urllib.parse.urlencode({"format": "json", "action": "query", "titles": "File:" + name,
                                                           "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 330})))
    ii = next(iter(q["query"]["pages"].values()))["imageinfo"][0]
    em = ii.get("extmetadata", {})
    lic = em.get("LicenseShortName", {}).get("value", "")
    assert lic and not any(h in lic.lower() for h in NONFREE_HINTS), f"{name}: not free ({lic!r})"
    credit = {"file": name, "artist": strip_html(em.get("Artist", {}).get("value", ""))[:160] or "Bilinmiyor", "license": lic,
              "licenseUrl": em.get("LicenseUrl", {}).get("value", ""), "page": ii.get("descriptionurl", "")}
    return Image.open(io.BytesIO(curl(ii.get("thumburl") or ii["url"]))), credit


def main():
    code = sys.argv[1]
    js = ROOT / "data" / code / "images.js"
    txt = js.read_text(encoding="utf-8")
    meta = json.loads(txt[txt.index("{"): txt.rindex("}") + 1])
    out_dir = ROOT / "img" / code / "icons"
    out_dir.mkdir(parents=True, exist_ok=True)
    for line in (ROOT / "tools" / code / "icons.txt").read_text(encoding="utf-8").splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        key, src, *crop = [x.strip() for x in line.split("|")]
        dest = out_dir / f"{key}.jpg"
        if f"ic_{key}" in meta and dest.exists():
            continue
        if src.startswith("img:"):
            base = meta[src[4:]]
            im, credit = Image.open(ROOT / base["src"]), {k: v for k, v in base.items() if k != "src"}
        else:
            im, credit = commons(src[5:])
            time.sleep(2)
        cx, cy, size = map(float, (crop[0] if crop and crop[0] else ".5,.5,1").split(","))
        w, h = im.size
        s = min(w, h) * size
        left = min(max(cx * w - s / 2, 0), w - s)
        top = min(max(cy * h - s / 2, 0), h - s)
        im.convert("RGB").crop((left, top, left + s, top + s)).resize((SIZE, SIZE), Image.Resampling.LANCZOS).save(dest, "JPEG", quality=84, optimize=True)
        meta[f"ic_{key}"] = {"src": f"img/{code}/icons/{key}.jpg", **credit}
        print("ok  ", key, credit["license"], dest.stat().st_size // 1024, "KB", flush=True)
    js.write_text("window.IMAGES = " + json.dumps(meta, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")


if __name__ == "__main__":
    main()
