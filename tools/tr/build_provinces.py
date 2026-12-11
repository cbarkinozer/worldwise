"""Build data/tr/provinces.js (window.GEO) from tools/tr/tr-cities.geojson: 81 provinces with plate code + region.
Source: github.com/cihadturhan/tr-geojson (OpenStreetMap derived, ODbL). Simplified with Douglas-Peucker.
Usage: python tools/tr/build_provinces.py
"""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
TOL = 0.008  # degrees (~0.8 km): plenty for country / region zoom levels

PLATES = """01 Adana|02 Adıyaman|03 Afyonkarahisar|04 Ağrı|05 Amasya|06 Ankara|07 Antalya|08 Artvin|09 Aydın|10 Balıkesir|11 Bilecik|12 Bingöl|13 Bitlis|14 Bolu|15 Burdur|16 Bursa|17 Çanakkale|18 Çankırı|19 Çorum|20 Denizli|21 Diyarbakır|22 Edirne|23 Elazığ|24 Erzincan|25 Erzurum|26 Eskişehir|27 Gaziantep|28 Giresun|29 Gümüşhane|30 Hakkari|31 Hatay|32 Isparta|33 Mersin|34 İstanbul|35 İzmir|36 Kars|37 Kastamonu|38 Kayseri|39 Kırklareli|40 Kırşehir|41 Kocaeli|42 Konya|43 Kütahya|44 Malatya|45 Manisa|46 Kahramanmaraş|47 Mardin|48 Muğla|49 Muş|50 Nevşehir|51 Niğde|52 Ordu|53 Rize|54 Sakarya|55 Samsun|56 Siirt|57 Sinop|58 Sivas|59 Tekirdağ|60 Tokat|61 Trabzon|62 Tunceli|63 Şanlıurfa|64 Uşak|65 Van|66 Yozgat|67 Zonguldak|68 Aksaray|69 Bayburt|70 Karaman|71 Kırıkkale|72 Batman|73 Şırnak|74 Bartın|75 Ardahan|76 Iğdır|77 Yalova|78 Karabük|79 Kilis|80 Osmaniye|81 Düzce"""
PLATE = {n: int(c) for c, n in (x.split(' ', 1) for x in PLATES.split('|'))}
ALIAS = {'Afyon': 'Afyonkarahisar'}

# the seven geographical regions (1941 First Geography Congress), province-level convention
REGIONS = {
    'marmara': 'Edirne Kırklareli Tekirdağ İstanbul Kocaeli Yalova Sakarya Bilecik Bursa Balıkesir Çanakkale',
    'ege': 'İzmir Manisa Aydın Denizli Muğla Afyonkarahisar Kütahya Uşak',
    'akdeniz': 'Antalya Isparta Burdur Mersin Adana Hatay Osmaniye Kahramanmaraş',
    'icanadolu': 'Ankara Konya Kayseri Eskişehir Sivas Kırıkkale Aksaray Karaman Kırşehir Niğde Nevşehir Yozgat Çankırı',
    'karadeniz': 'Artvin Rize Trabzon Giresun Ordu Samsun Sinop Kastamonu Bartın Zonguldak Karabük Düzce Bolu Amasya Tokat Çorum Gümüşhane Bayburt',
    'dogu': 'Erzurum Erzincan Kars Ağrı Iğdır Ardahan Van Muş Bitlis Bingöl Tunceli Elazığ Malatya Hakkari',
    'guneydogu': 'Gaziantep Şanlıurfa Diyarbakır Mardin Batman Siirt Şırnak Adıyaman Kilis',
}
REGION = {n: r for r, names in REGIONS.items() for n in names.split()}
assert len(REGION) == 81 and set(REGION) == set(PLATE), set(PLATE) ^ set(REGION)


def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = (dx * dx + dy * dy) ** .5 or 1e-12
    dmax, idx = 0, 0
    for i in range(1, len(pts) - 1):
        x0, y0 = pts[i]
        d = abs(dy * x0 - dx * y0 + x2 * y1 - y2 * x1) / norm if norm > 1e-12 else ((x0 - x1) ** 2 + (y0 - y1) ** 2) ** .5
        if d > dmax:
            dmax, idx = d, i
    if dmax > eps:
        return rdp(pts[:idx + 1], eps)[:-1] + rdp(pts[idx:], eps)
    return [pts[0], pts[-1]]


def area(r):
    return abs(sum(r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1] for i in range(len(r) - 1))) / 2


def ring(r):
    s = rdp(r, TOL)
    if len(s) < 4 or area(s) < 2e-4:  # drop islets smaller than ~2 km²
        return None
    return [[round(x, 3), round(y, 3)] for x, y in s]


src = json.loads((ROOT / 'tools/tr/tr-cities.geojson').read_text(encoding='utf-8'))
feats = []
for f in src['features']:
    name = ALIAS.get(f['properties']['name'], f['properties']['name'])
    g = f['geometry']
    polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    out = []
    for poly in polys:
        rings = [ring(r) for r in poly]
        if rings[0]:
            out.append([r for r in rings if r])
    out.sort(key=lambda p: -area(p[0]))
    feats.append({'type': 'Feature', 'id': PLATE[name],
                  'properties': {'name': name, 'plate': PLATE[name], 'region': REGION[name]},
                  'geometry': {'type': 'MultiPolygon', 'coordinates': out}})
feats.sort(key=lambda f: f['id'])
assert len(feats) == 81
js = 'window.GEO = ' + json.dumps({'type': 'FeatureCollection', 'features': feats}, ensure_ascii=False, separators=(',', ':')) + ';\n'
(ROOT / 'data/tr').mkdir(exist_ok=True)
(ROOT / 'data/tr/provinces.js').write_text(js, encoding='utf-8')
print(f'{len(feats)} provinces, {len(js) // 1024} KB')
