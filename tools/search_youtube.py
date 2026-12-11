"""Search YouTube (public results page, no API key) for walking-tour videos and check each hit with oEmbed
(200 = public and embeddable). Prints id, length, views, channel, title. Pick by hand; never invent ids.
Usage: python -X utf8 tools/search_youtube.py "Istanbul walking tour 4K" "Kadıköy walk" ...
"""
import json, os, re, subprocess, sys, time, urllib.parse

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"


def get(url):
    return subprocess.run(["curl", "-sL", "-A", UA, "-H", "Accept-Language: en", url], capture_output=True).stdout.decode("utf-8", "replace")


def search(q, n=8):
    t = get("https://www.youtube.com/results?" + urllib.parse.urlencode({"search_query": q}))
    m = re.search(r"var ytInitialData = (\{.*?\});</script>", t)
    if not m:
        return []
    out = []

    def walk(o):
        if isinstance(o, dict):
            v = o.get("videoRenderer")
            if v and len(out) < n:
                txt = lambda k: "".join(r.get("text", "") for r in v.get(k, {}).get("runs", [])) or v.get(k, {}).get("simpleText", "")
                out.append((v["videoId"], txt("lengthText"), txt("viewCountText"), txt("ownerText"), txt("title")))
            for x in o.values():
                walk(x)
        elif isinstance(o, list):
            for x in o:
                walk(x)
    walk(json.loads(m.group(1)))
    return out


def embeddable(vid):
    r = subprocess.run(["curl", "-s", "-o", os.devnull, "-w", "%{http_code}",
                        f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={vid}&format=json"], capture_output=True, text=True)
    return r.stdout.strip() == "200"


if __name__ == "__main__":

    for q in sys.argv[1:]:
        print(f"\n=== {q}")
        for vid, length, views, ch, title in search(q):
            ok = "ok " if embeddable(vid) else "NO "
            print(f"  {ok}{vid} | {length:>8} | {views[:16]:16} | {ch[:22]:22} | {title[:70]}")
        time.sleep(2)
