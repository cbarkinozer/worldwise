"""England's 9 regions (ONS Regions December 2024 BUC, Open Government Licence) -> data/gb/regions.js (GEO).
Usage: python -X utf8 tools/gb/build_regions.py
"""
import json, pathlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parents[2]
URL = ('https://services1.arcgis.com/ESMARspQHYMw9BZ9/arcgis/rest/services/Regions_December_2024_Boundaries_EN_BUC/'
       'FeatureServer/0/query?where=1%3D1&outFields=RGN24NM&outSR=4326&f=geojson&geometryPrecision=3')
# ONS name -> (key used by CONF.regionColors and page states, Turkish label)
NAMES = {
    'North East': ('ne', 'Kuzeydoğu'), 'North West': ('nw', 'Kuzeybatı'), 'Yorkshire and The Humber': ('yh', 'Yorkshire ve Humber'),
    'East Midlands': ('em', 'Doğu Midlands'), 'West Midlands': ('wm', 'Batı Midlands'), 'East of England': ('ee', 'Doğu İngiltere'),
    'London': ('lon', 'Londra'), 'South East': ('se', 'Güneydoğu'), 'South West': ('sw', 'Güneybatı'),
}
geo = json.loads(subprocess.check_output(['curl', '-fsSL', '--max-time', '60', URL]))
feats = []
for i, f in enumerate(geo['features']):
    key, tr = NAMES[f['properties']['RGN24NM']]
    feats.append({'type': 'Feature', 'id': i + 1, 'properties': {'name': tr, 'region': key}, 'geometry': f['geometry']})
out = ROOT / 'data/gb/regions.js'
out.write_text('// England regions: ONS Regions (December 2024) BUC, Open Government Licence v3.0\nwindow.GEO = '
               + json.dumps({'type': 'FeatureCollection', 'features': feats}, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print(len(feats), 'regions,', out.stat().st_size // 1024, 'KB')
