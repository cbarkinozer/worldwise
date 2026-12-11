"""Re-encode any image in img/ larger than 500 KB as a 960px-wide JPEG and update data/<country>/images.js paths.
Usage: python tools/compress_images.py [country] [max_kb]   (default us, 500)
"""
import json, pathlib, sys
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
CODE = sys.argv[1] if len(sys.argv) > 1 else "us"
MAX = int(sys.argv[2]) * 1000 if len(sys.argv) > 2 else 500_000
js = ROOT / "data" / CODE / "images.js"
txt = js.read_text(encoding="utf-8")
meta = json.loads(txt[txt.index("{"): txt.rindex("}") + 1])
saved = 0
for key, m in meta.items():
    src = ROOT / m["src"]
    if not src.exists() or src.stat().st_size < MAX:
        continue
    before = src.stat().st_size
    im = Image.open(src).convert("RGB")
    im.thumbnail((960, 1920))
    dest = src.with_suffix(".jpg")
    im.save(dest, "JPEG", quality=80, optimize=True)
    if dest != src:
        src.unlink()
    m["src"] = str(dest.relative_to(ROOT)).replace("\\", "/")
    saved += before - dest.stat().st_size
    print(f"{key}: {before // 1024} KB -> {dest.stat().st_size // 1024} KB")
js.write_text("window.IMAGES = " + json.dumps(meta, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print(f"saved {saved // 1024 // 1024} MB")
