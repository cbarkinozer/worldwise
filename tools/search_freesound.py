"""Search freesound.org (no API key; parses the public search page) and print id, license, length, user and title,
to pick instrument recordings. Usage: python -X utf8 tools/search_freesound.py "query one" "query two" ...
"""
import html, re, subprocess, sys, time, urllib.parse

UA = "Mozilla/5.0 (worldwise-audiosearch/0.1; static educational site; low volume)"
LIC = {"Creative Commons 0": "CC0", "Attribution": "CC BY", "Attribution NonCommercial": "CC BY-NC", "Sampling+": "Sampling+"}


def search(q, min_s=25, max_s=600, user=None):
    f = f"duration:[{min_s} TO {max_s}]" + (f' username:"{user}"' if user else "")
    url = "https://freesound.org/search/?" + urllib.parse.urlencode({"q": q, "f": f, "s": "Rating highest first"})
    t = subprocess.run(["curl", "-sL", "-A", UA, url], capture_output=True).stdout.decode("utf-8", "replace")
    out = []
    for block in t.split('class="bw-player"')[1:]:
        def g(k, default=""):
            m = re.search(rf'data-{k}="([^"]*)"', block)
            return m.group(1) if m else default
        m = re.search(r'title="License: ([^"]+)"', block)
        lic = m.group(1) if m else "?"
        out.append((g("sound-id"), LIC.get(lic, lic), round(float(g("duration") or 0)), g("username"), html.unescape(g("title"))))
    return out


if __name__ == "__main__":
    for q in sys.argv[1:]:
        print(f"\n=== {q}")
        for sid, lic, d, user, title in search(q):
            print(f"  {sid:>7} | {lic:9} | {d:>4}s | {user[:18]:18} | {title[:70]}")
        time.sleep(2)
