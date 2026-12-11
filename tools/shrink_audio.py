"""Keep audio/ small: re-encode every local MP3 to 64 kbps mono, max 95 s (pages fade music out at 90 s),
delete tracks no page of any country uses, and drop unused credits from each data/<country>/audio.js and media.js.
Usage: python tools/shrink_audio.py
"""
import json, pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
FFMPEG = r"C:\ffmpeg\ffmpeg-2024-09-12-git-504c1ffcd8-full_build\bin\ffmpeg.exe"
FFPROBE = FFMPEG.replace("ffmpeg.exe", "ffprobe.exe")


def load(path):
    if not path.exists():
        return "window.X = ", {}
    t = path.read_text(encoding="utf-8")
    return t[:t.index("{")], json.loads(t[t.index("{"): t.rindex("}") + 1])


def save(path, prefix, obj):
    if not obj and not path.exists():
        return
    path.write_text(prefix + json.dumps(obj, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")


def used_keys(d):
    keys = set()
    for f in d.glob("pages-*.js"):
        t = f.read_text(encoding="utf-8")
        keys |= set(re.findall(r'music: "([^"]+)"', t))
        keys |= set(re.findall(r'"s": "([^"]+)"', t))
        keys |= set(re.findall(r'\bs: "([^"]+)"', t))
    return keys


def probe(path):
    out = subprocess.run([FFPROBE, "-v", "error", "-show_entries", "format=duration,bit_rate", "-of", "json", str(path)],
                         capture_output=True, text=True).stdout
    fmt = json.loads(out or "{}").get("format", {})
    return float(fmt.get("duration", 0)), int(fmt.get("bit_rate", 0))


def main():
    countries = [d for d in sorted((ROOT / "data").iterdir()) if d.is_dir() and list(d.glob("pages-*.js"))]
    assert countries, "no data/<country>/pages-*.js found; refusing to delete audio"
    keep, saves = set(), []
    for d in countries:
        used = used_keys(d)
        pa, audio = load(d / "audio.js")
        pm, media = load(d / "media.js")
        for k in [k for k in audio if k not in used]:
            del audio[k]
        for k in [k for k, m in media.items() if m["kind"] != "video" and k not in used]:
            del media[k]
        keep |= {m["src"] for m in list(audio.values()) + list(media.values()) if m["src"].startswith("audio/")}
        saves += [(d / "audio.js", pa, audio), (d / "media.js", pm, media)]
    before = sum(f.stat().st_size for f in (ROOT / "audio").glob("*.mp3"))
    for f in sorted((ROOT / "audio").glob("*.mp3")):
        rel = f"audio/{f.name}"
        if rel not in keep:
            f.unlink(); print("del ", f.name); continue
        dur, br = probe(f)
        if dur <= 96 and br <= 70000:
            continue
        tmp = f.with_suffix(".shrink.mp3")
        subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(f), "-t", "95", "-ac", "1", "-b:a", "64k", str(tmp)], check=True)
        tmp.replace(f)
        print("smaller", f.name, f"{f.stat().st_size // 1024} KB")
    for args in saves:
        save(*args)
    after = sum(f.stat().st_size for f in (ROOT / "audio").glob("*.mp3"))
    print(f"audio/: {before / 1e6:.1f} MB -> {after / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
