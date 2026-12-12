"""Licence check before any commercial (ad-supported) release: python tools/audit_licenses.py
Reads every data/<country>/{images,media,audio}.js entry, flags what blocks or needs a look, and lists unused entries."""
import collections, glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OK = re.compile(r'^(CC0|PD|Public domain|No restrictions|OGL v\d(\.\d)?|FAL|CC BY(-SA)? \d\.\d( [a-z]{2})?)$', re.I)


def load(path):
    s = open(path, encoding='utf-8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


def verdict(v):
    lic = (v.get('license') or '').strip()
    src = v.get('page', '') + v.get('remote', '')
    if re.search(r'\bNC\b|\bND\b|NonCommercial|NoDeriv', lic, re.I):
        return 'BLOCK', 'non-commercial / no-derivatives'
    # 78rpm transfers: public domain in the EU/UK/Turkey for old enough discs, but US protects 1923-1946 recordings for 100 years
    if v.get('kind') != 'sound' and ('archive.org' in src and ('78' in lic or re.search(r'Public domain|Kamu', lic, re.I))):
        return 'REVIEW', 'old disc transfer: public-domain status differs by country (US 1923-46 rule)'
    if not lic or not OK.match(lic) and 'GFDL' not in lic:
        return 'REVIEW', ('Commons {{Attribution}}: any use with credit, but non-standard; keep the credit visible'
                          if lic == 'Attribution' else f'unclear licence "{lic}"')
    if 'GFDL' in lic:
        return 'REVIEW', 'GFDL needs the full licence text shipped; prefer a CC alternative'
    return 'OK', ''


def main():
    used_text = ''.join(open(f, encoding='utf-8').read() for f in glob.glob(f'{ROOT}/data/*/*.js') + glob.glob(f'{ROOT}/js/*.js')
                        if not re.search(r'(images|media|audio)\.js$', f))
    counts, rows, unused, missing = collections.Counter(), [], [], []
    for f in sorted(glob.glob(f'{ROOT}/data/*/*.js')):
        if not re.search(r'(images|media|audio)\.js$', f):
            continue
        cc = os.path.basename(os.path.dirname(f))
        for k, v in load(f).items():
            used = re.search(r"""['"]%s['"]""" % re.escape(k), used_text) is not None
            if not used:
                unused.append(f'{cc}/{os.path.basename(f)}:{k}')
                continue
            src = v.get('src', '')
            if src and not src.startswith('http') and not os.path.exists(os.path.join(ROOT, src)):
                missing.append(f'{cc}:{k} -> {src}')
            level, why = verdict(v)
            counts[level] += 1
            if level != 'OK':
                rows.append((level, cc, k, v.get('license', ''), (v.get('title') or v.get('file') or '')[:70], why))
    print(f"used entries: {sum(counts.values())}  OK {counts['OK']}  REVIEW {counts['REVIEW']}  BLOCK {counts['BLOCK']}")
    for r in sorted(rows):
        print(' | '.join(r))
    print(f'\nunused entries (not shipped once removed): {len(unused)}')
    for u in unused:
        print('  ' + u)
    if missing:
        print(f'\nmissing local files: {len(missing)}')
        for m in missing:
            print('  ' + m)
    return 1 if counts['BLOCK'] or missing else 0


if __name__ == '__main__':
    sys.exit(main())
