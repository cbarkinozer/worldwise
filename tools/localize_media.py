"""Download the music + sound entries of data/<country>/media.js into audio/ (slowly, with backoff), loudness-normalize
them with ffmpeg and point media.js at the local copy. Videos stay hotlinked. Re-runnable: skips local entries.
Usage: python tools/localize_media.py [--country=us] [--redo=key1,key2] [priority keys...]
"""
import json, pathlib, subprocess, sys, time

ROOT = pathlib.Path(__file__).resolve().parent.parent
FFMPEG = r"C:\ffmpeg\ffmpeg-2024-09-12-git-504c1ffcd8-full_build\bin\ffmpeg.exe"
UA = "worldwise-medialocal/0.1 (static educational site; low volume)"
COUNTRY = next((a.split("=", 1)[1] for a in sys.argv[1:] if a.startswith("--country=")), "us")
MEDIA_JS = ROOT / "data" / COUNTRY / "media.js"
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
    first = [a for a in sys.argv[1:] if not a.startswith("--")]  # optional keys to fetch first
    redo = set(next((a.split("=", 1)[1].split(",") for a in sys.argv[1:] if a.startswith("--redo=")), []))
    order = [k for k in first if k in media] + [k for k in media if k not in first]
    for key in order:
        m = media[key]
        if m["kind"] == "video" or (m["src"].startswith("audio/") and key not in redo):
            continue
        if key in redo:  # re-encode from the original (e.g. after adding "start"/"clean")
            m["src"] = m["remote"]
        print("get ", key, flush=True)
        if not download(m["src"]):
            print("FAIL", key, flush=True)
            continue
        out = ROOT / "audio" / f"{key}.mp3"
        sec = "95" if m["kind"] == "music" else "12"
        # optional per-entry "start" (seconds to skip, e.g. a noisy lead-in) and "clean" (de-click/de-hiss old 78s)
        af = ("afade=t=in:d=0.3," if m.get("start") else "") +              ("highpass=f=60,adeclick=w=55:o=75,afftdn=nr=18:nf=-38:tn=1,lowpass=f=7000," if m.get("clean") else "") + "loudnorm=I=-16:TP=-1.5"
        r = subprocess.run([FFMPEG, "-y", "-v", "error", "-ss", str(m.get("start", 0)), "-i", str(TMP), "-t", sec, "-vn", "-af", af,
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
