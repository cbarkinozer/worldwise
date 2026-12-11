"""Build England's journey geometry: rail legs on Network Rail's NetworkLinks track graph (EPSG:27700, Open
Government Licence), road legs from the public OSRM router, Thames boat legs from hand-placed river points.
Writes data/gb/routes.js: window.ROUTES (geometry) and window.LEGS (per-page segments, from, to, main mode).
Usage: python -X utf8 tools/gb/build_network.py path/to/NetworkLinks.shp   (needs scipy, pyproj, pyshp)
"""
import heapq, json, math, subprocess, sys, time
from collections import defaultdict
from pathlib import Path
from scipy.spatial import cKDTree
import shapefile
from pyproj import Transformer
from itinerary import ARRIVAL, ISTANBUL, RIVER, ROAD, STAGES, STATIONS

ROOT = Path(__file__).resolve().parents[2]
KM = lambda a, b: math.hypot((a[0] - b[0]) * 68, (a[1] - b[1]) * 111)  # flat-earth km, fine at England's latitude


def compact(points, tol=.002, step=.3):
    """Douglas-Peucker to ~2 m, then interpolate so the moving icon glides evenly."""
    keep, stack = {0, len(points) - 1}, [(0, len(points) - 1)]
    while stack:
        a, b = stack.pop()
        best, split = tol, None
        for i in range(a + 1, b):
            ax, ay, bx, by = *points[a], *points[b]
            px, py = points[i]
            dx, dy = (bx - ax) * 68, (by - ay) * 111
            L = dx * dx + dy * dy
            t = max(0, min(1, (((px - ax) * 68) * dx + ((py - ay) * 111) * dy) / L)) if L else 0
            d = math.hypot((px - ax) * 68 - t * dx, (py - ay) * 111 - t * dy)
            if d > best:
                best, split = d, i
        if split is not None:
            keep.add(split); stack += [(a, split), (split, b)]
    sel = [points[i] for i in sorted(keep)]
    out = [sel[0]]
    for a, b in zip(sel, sel[1:]):
        n = max(1, math.ceil(KM(a, b) / step))
        out += [tuple(round(a[k] + (b[k] - a[k]) * i / n, 5) for k in (0, 1)) for i in range(1, n + 1)]
    return out


def rail_graph(shp):
    graph = defaultdict(dict)
    tf = Transformer.from_crs(27700, 4326, always_xy=True)
    for shape in shapefile.Reader(shp=shp).iterShapes():
        parts = [*shape.parts, len(shape.points)]
        for s, e in zip(parts, parts[1:]):
            if e - s < 2:
                continue
            xs, ys = tf.transform(*zip(*shape.points[s:e]))
            pts = [(round(x, 6), round(y, 6)) for x, y in zip(xs, ys)]
            for a, b in zip(pts, pts[1:]):
                graph[a][b] = graph[b][a] = KM(a, b)
    # bridge tiny gaps between link endpoints
    verts = list(graph)
    tree = cKDTree([(p[0] * 68, p[1] * 111) for p in verts])
    for a in [p for p, nb in graph.items() if len(nb) == 1]:
        for j in tree.query_ball_point((a[0] * 68, a[1] * 111), .035):
            b = verts[j]
            if b != a and b not in graph[a]:
                graph[a][b] = graph[b][a] = KM(a, b) + .15
    # keep the largest connected component (drops sidings and isolated heritage lines)
    unseen, main = set(graph), set()
    while unseen:
        comp, todo = set(), [unseen.pop()]
        while todo:
            n = todo.pop(); comp.add(n)
            for m in graph[n]:
                if m in unseen:
                    unseen.remove(m); todo.append(m)
        if len(comp) > len(main):
            main = comp
    return graph, sorted(main)


def shortest(graph, a, b):
    q, cost, parent = [(0, a)], {a: 0}, {}
    while q:
        c, n = heapq.heappop(q)
        if n == b:
            out = [n]
            while out[-1] in parent:
                out.append(parent[out[-1]])
            return out[::-1]
        if c != cost[n]:
            continue
        for m, w in graph[n].items():
            if c + w < cost.get(m, math.inf):
                cost[m], parent[m] = c + w, n
                heapq.heappush(q, (c + w, m))
    raise ValueError('disconnected track')


def osrm(points):
    coords = ';'.join(f'{x},{y}' for x, y in points)
    url = f'https://router.project-osrm.org/route/v1/driving/{coords}?overview=full&geometries=geojson'
    raw = subprocess.check_output(['curl', '-fsSL', '--retry', '3', '--max-time', '40', '-A', 'worldwise-routes/0.3', url])
    time.sleep(1.2)
    return [tuple(p) for p in json.loads(raw)['routes'][0]['geometry']['coordinates']]


def main():
    graph, main_nodes = rail_graph(sys.argv[1])
    tree = cKDTree([(p[0] * 68, p[1] * 111) for p in main_nodes])
    snap = {}
    for k, (x, y) in STATIONS.items():
        d, i = tree.query((x * 68, y * 111))
        if d > .35:
            raise ValueError(f'station {k} is {d:.2f} km from track')
        snap[k] = main_nodes[i]
    routes, legs = {}, {}
    here = ARRIVAL
    for page, sections in STAGES:
        segs, start, pending_walk = [], here, None
        for idx, (mode, stops) in enumerate(sections):
            key = f'{page}-{idx}'
            names = stops.split()
            if mode == 'walk':
                pending_walk = key
                if names:  # explicit walk to a named station
                    target = snap[names[0]]
                    routes[key] = [here, target]; segs.append(dict(mode='walk', route=key)); here, pending_walk = target, None
                continue
            if mode == 'train':
                pts = []
                for a, b in zip(names, names[1:]):
                    sec = shortest(graph, snap[a], snap[b])
                    pts += sec[1:] if pts else sec
            elif mode in ('car', 'bus'):
                pts = osrm([ROAD[n] for n in names])
            elif mode == 'ferry':
                pts = RIVER[names[0]]
            else:  # plane: the site draws the great circle from from/to
                segs.append(dict(mode='plane', **{'from': list(here), 'to': list(ISTANBUL)}))
                here = ISTANBUL
                continue
            gap = KM(here, pts[0])
            if gap > .02:
                if gap > 1.0:
                    raise ValueError(f'{page}: {gap:.2f} km gap before {mode} leg')
                wk = pending_walk or key + '-walk'
                routes[wk] = [list(here), list(pts[0])]
                segs.append(dict(mode='walk', route=wk))
            pending_walk = None
            geom = compact(pts)
            routes[key] = [list(p) for p in geom]
            segs.append(dict(mode=mode, route=key))
            here = geom[-1]
            km = sum(KM(a, b) for a, b in zip(geom, geom[1:]))
            print(f'{page:14} {mode:6} {km:6.0f} km  {len(geom)} pts', flush=True)
        main_mode = max((s for s in segs if s['mode'] != 'walk'),
                        key=lambda s: 99999 if s['mode'] == 'plane' else len(routes[s['route']]))['mode']
        legs[page] = {'segments': segs, 'from': list(start), 'to': list(here), 'mode': main_mode}
    out = ('// Generated by tools/gb/build_network.py: rail = Network Rail NetworkLinks (OGL), roads = OSRM / OpenStreetMap.\n'
           'window.ROUTES = ' + json.dumps(routes, separators=(',', ':')) + ';\n'
           'window.LEGS = ' + json.dumps(legs, separators=(',', ':')) + ';\n')
    (ROOT / 'data/gb/routes.js').write_text(out, encoding='utf-8')
    print('routes.js', len(out) // 1024, 'KB')


if __name__ == '__main__':
    main()
