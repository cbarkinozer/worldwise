"""Download modern instrumental tracks by Kevin MacLeod (incompetech.com, CC BY 4.0) into audio/,
encode 64 kbps mono, max 95 s (pages fade music out at 90 s), and add credits to data/<country>/audio.js (--country=us default).
Usage: python tools/fetch_incompetech.py [--country=tr] "Title One" "Title Two" ...   (default country: us)
"""
import json, pathlib, re, subprocess, sys, urllib.parse
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent.parent
FFMPEG = r"C:\ffmpeg\ffmpeg-2024-09-12-git-504c1ffcd8-full_build\bin\ffmpeg.exe"
COUNTRY = next((a.split("=", 1)[1] for a in sys.argv[1:] if a.startswith("--country=")), "us")
AUDIO_JS = ROOT / "data" / COUNTRY / "audio.js"


def key_for(title):
    return "km_" + re.sub(r"[^a-z0-9]+", "_", title.lower()).strip("_")


def fetch(title):
    """Download one track to a temp file (incompetech throttles each connection, so callers run several at once)."""
    tmp = ROOT / "audio" / f"_{key_for(title)}.tmp"
    url = "https://incompetech.com/music/royalty-free/mp3-royaltyfree/" + urllib.parse.quote(title) + ".mp3"
    code = subprocess.run(["curl", "-sL", "-A", "Mozilla/5.0", "-o", str(tmp), "-w", "%{http_code}", url],
                          capture_output=True, text=True).stdout.strip()
    return title, tmp, code


def main():
    t = AUDIO_JS.read_text(encoding="utf-8") if AUDIO_JS.exists() else "window.AUDIO = {}"
    audio = json.loads(t[t.index("{"): t.rindex("}") + 1])
    todo = [x for x in sys.argv[1:] if not x.startswith("--") and not (key_for(x) in audio and (ROOT / "audio" / f"{key_for(x)}.mp3").exists())]
    with ThreadPoolExecutor(6) as pool:
        for title, tmp, code in pool.map(fetch, todo):
            key = key_for(title)
            out = ROOT / "audio" / f"{key}.mp3"
            if code != "200":
                print("FAIL", title, code, flush=True)
                tmp.unlink(missing_ok=True)
                continue
            r = subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(tmp), "-t", "95", "-af", "loudnorm=I=-16:TP=-1.5",
                                "-ac", "1", "-b:a", "64k", str(out)], capture_output=True, text=True)
            tmp.unlink(missing_ok=True)
            if r.returncode:
                print("FAIL", title, r.stderr[:200], flush=True)
                continue
            audio[key] = {"src": f"audio/{key}.mp3", "title": f"{title} (Kevin MacLeod)", "license": "CC BY 4.0",
                          "artist": "Kevin MacLeod (incompetech.com)", "page": "https://incompetech.com/music/royalty-free/music.html"}
            AUDIO_JS.write_text("window.AUDIO = " + json.dumps(audio, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
            print("ok  ", key, f"{out.stat().st_size // 1024} KB", flush=True)


if __name__ == "__main__":
    main()
