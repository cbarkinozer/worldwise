"""Keep audio/ small: re-encode every local MP3 to 64 kbps mono, max 95 s (pages fade music out at 90 s),
delete tracks no page uses, and drop their credits from data/audio.js and data/media.js.
Usage: python tools/shrink_audio.py
"""
import json, pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
FFMPEG = r"C:\ffmpeg\ffmpeg-2024-09-12-git-504c1ffcd8-full_build\bin\ffmpeg.exe"
FFPROBE = FFMPEG.replace("ffmpeg.exe", "ffprobe.exe")


def load(name):
    t = (ROOT / "data" / name).read_text(encoding="utf-8")
    return t[:t.index("{")], json.loads(t[t.index("{"): t.rindex("}") + 1])


def save(name, prefix, obj):
    (ROOT / "data" / name).write_text(prefix + json.dumps(obj, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")


def used_keys():
    keys = set()
    for f in (ROOT / "data").glob("pages-*.js"):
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
    used = used_keys()
    pa, audio = load("audio.js")
    pm, media = load("media.js")
    for k in [k for k in audio if k not in used]:
        del audio[k]
    for k in [k for k, m in media.items() if m["kind"] != "video" and k not in used]:
        del media[k]
    keep = {m["src"] for m in list(audio.values()) + list(media.values()) if m["src"].startswith("audio/")}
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
    save("audio.js", pa, audio)
    save("media.js", pm, media)
    after = sum(f.stat().st_size for f in (ROOT / "audio").glob("*.mp3"))
    print(f"audio/: {before / 1e6:.1f} MB -> {after / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
