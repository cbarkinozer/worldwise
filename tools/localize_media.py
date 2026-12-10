"""Download the music + sound entries of data/media.js into audio/ (slowly, with backoff), loudness-normalize them
with ffmpeg and point data/media.js at the local copy. Videos stay hotlinked. Re-runnable: skips local entries.
Usage: python tools/localize_media.py [priority keys...]
"""
import json, pathlib, subprocess, sys, time

ROOT = pathlib.Path(__file__).resolve().parent.parent
FFMPEG = r"C:\ffmpeg\ffmpeg-2024-09-12-git-504c1ffcd8-full_build\bin\ffmpeg.exe"
UA = "worldwise-medialocal/0.1 (static educational site; low volume)"
MEDIA_JS = ROOT / "data" / "media.js"
TMP = ROOT / "audio" / "_dl.tmp"


def load():
    t = MEDIA_JS.read_text(encoding="utf-8")
    return json.loads(t[t.index("{"): t.rindex("}") + 1])


def save(m):
    MEDIA_JS.write_text("window.MEDIA = " + json.dumps(m, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")


def download(url):
    for attempt in range(6):
        code = subprocess.run(["curl", "-sL", "-A", UA, "-o", str(TMP), "-w", "%{http_code}", url],
                              capture_output=True, text=True).stdout.strip()
        if code == "200" and TMP.stat().st_size > 10_000:
            return True
        wait = 60 * (attempt + 1)
        print(f"    http {code}, waiting {wait}s", flush=True)
        time.sleep(wait)
    return False


def main():
    media = load()
    first = sys.argv[1:]  # optional keys to fetch first
    order = [k for k in first if k in media] + [k for k in media if k not in first]
    for key in order:
        m = media[key]
        if m["kind"] == "video" or m["src"].startswith("audio/"):
            continue
        print("get ", key, flush=True)
        if not download(m["src"]):
            print("FAIL", key, flush=True)
            continue
        out = ROOT / "audio" / f"{key}.mp3"
        sec = "95" if m["kind"] == "music" else "12"
        r = subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(TMP), "-t", sec, "-af", "loudnorm=I=-16:TP=-1.5",
                            "-ac", "1", "-b:a", "64k", str(out)], capture_output=True, text=True)
        if r.returncode:
            print("FAIL", key, "ffmpeg", r.stderr[:200], flush=True)
            continue
        m["remote"] = m["src"]
        m["src"] = f"audio/{key}.mp3"
        save(media)
        print("ok  ", key, f"{out.stat().st_size // 1024} KB", flush=True)
        time.sleep(8)
    TMP.unlink(missing_ok=True)
    left = [k for k, m in media.items() if m["kind"] != "video" and not m["src"].startswith("audio/")]
    print("done; still remote:", left)


if __name__ == "__main__":
    main()
