"""Download period music from Wikimedia Commons (see audio.txt), trim to 150 s with fades, loudness-normalize,
encode as 96 kbps mono MP3 into audio/, and write credits to data/us/audio.js. Re-runnable: skips existing tracks.
Usage: python tools/fetch_audio.py
"""
import json, pathlib, subprocess, time, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
FFMPEG = r"C:\ffmpeg\ffmpeg-2024-09-12-git-504c1ffcd8-full_build\bin\ffmpeg.exe"
UA = "worldwise-audiofetch/0.1 (static educational site; low volume)"
MAX_S = 150
OK_EXT = (".ogg", ".oga", ".mp3", ".opus", ".flac")


def curl(url, tries=5):
    for i in range(tries):
        r = subprocess.run(["curl", "-sL", "--max-time", "600", "-A", UA, "-w", "\n%{http_code}", url], capture_output=True)
        body, _, code = r.stdout.rpartition(b"\n")
        if code == b"200":
            return body
        print(f"  http {code.decode()} -> retry in {15 * (i + 1)}s", flush=True)
        time.sleep(15 * (i + 1))
    raise RuntimeError("gave up")


def api(params):
    return json.loads(curl("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"format": "json", "action": "query", **params})))


def strip_html(s):
    out, depth = [], 0
    for ch in s or "":
        depth += ch == "<"
        if ch == ">":
            depth = max(0, depth - 1)
        elif depth == 0 and ch != "<":
            out.append(ch)
    return " ".join("".join(out).split())


def main():
    (ROOT / "audio").mkdir(exist_ok=True)
    out_js = ROOT / "data" / "us" / "audio.js"
    meta = {}
    if out_js.exists():
        t = out_js.read_text(encoding="utf-8")
        meta = json.loads(t[t.index("{"): t.rindex("}") + 1])
    for line in (ROOT / "tools" / "audio.txt").read_text(encoding="utf-8").splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        key, query, must = [x.strip() for x in line.split("|")]
        dest = ROOT / "audio" / f"{key}.mp3"
        if dest.exists() and key in meta:
            continue
        r = api({"generator": "search", "gsrsearch": f"{query} filetype:audio", "gsrnamespace": 6, "gsrlimit": 10,
                 "prop": "imageinfo", "iiprop": "url|extmetadata"})
        pages = sorted((r.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 0))
        pick = next((p for p in pages if must.lower() in p["title"].lower() and p["title"].lower().endswith(OK_EXT)), None)
        if not pick:
            print("FAIL", key, "no match for", must)
            continue
        ii = pick["imageinfo"][0]
        em = ii.get("extmetadata", {})
        lic = em.get("LicenseShortName", {}).get("value", "")
        tmp = ROOT / "audio" / f"_{key}{pathlib.Path(ii['url']).suffix}"
        try:
            tmp.write_bytes(curl(ii["url"]))
        except RuntimeError as e:
            print("FAIL", key, e, flush=True)
            time.sleep(60)
            continue
        fade_out = MAX_S - 4
        subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", str(tmp), "-t", str(MAX_S), "-ac", "1", "-ar", "44100",
                        "-af", f"afade=t=in:d=1.5,afade=t=out:st={fade_out}:d=4,loudnorm=I=-18:TP=-2",
                        "-b:a", "96k", str(dest)], check=True)
        tmp.unlink()
        meta[key] = {"src": f"audio/{key}.mp3", "title": pick["title"][5:], "license": lic,
                     "artist": strip_html(em.get("Artist", {}).get("value", ""))[:160] or "Bilinmiyor",
                     "page": ii.get("descriptionurl", "")}
        out_js.write_text("window.AUDIO = " + json.dumps(meta, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
        print("ok  ", key, lic, pick["title"][5:70], flush=True)
        time.sleep(8)
    print(len(meta), "tracks")


if __name__ == "__main__":
    main()
