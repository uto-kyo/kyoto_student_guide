"""Build overlapping ODbL vector cells from a Geofabrik Kansai .osm.pbf.
Python 3 + osmium. Only named feature classes are included. No OSM tiles.
"""
from collections import defaultdict
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
SCALE = 10000000

def read_osm(path):
    if path.endswith('.jsonl'):
        with open(path, encoding='utf8') as stream:
            for line in stream:
                kind, ident, tags, geometry = json.loads(line)
                if kind == 'w':
                    yield ident, tags, geometry
        return
    import osmium as osm
    data = osm.FileProcessor(path, osm.osm.NODE | osm.osm.WAY).with_locations('flex_mem')
    for way in data.with_filter(osm.filter.EntityFilter(osm.osm.WAY)):
        if not way.nodes or not way.nodes[0].location.valid():
            continue
        p = way.nodes[0]
        if 34.974 <= p.lat < 35.063 and 135.72 <= p.lon < 135.798:
            yield way.id, dict(way.tags), [(n.lat, n.lon) for n in way.nodes if n.location.valid()]

def classify(t, closed):
    if closed and t.get('building') not in (None, 'no'):
        return 'building'
    if closed and t.get('leisure') in ('park', 'garden', 'playground'):
        return 'park'
    if closed and t.get('natural') == 'water':
        return 'water'
    if t.get('waterway') in ('river', 'stream', 'canal'):
        return 'river' if t.get('waterway') == 'river' else 'stream'
    if t.get('tunnel') == 'yes' or t.get('indoor') == 'yes' or '-' in t.get('level',''):
        return
    if t.get('railway') == 'rail':
        return 'rail'
    h = t.get('highway')
    if h in ('trunk', 'primary', 'secondary'):
        return 'main'
    if h in ('tertiary','residential','unclassified','living_street','tertiary_link','secondary_link','primary_link'):
        return 'street'
    if h in ('service','footway','pedestrian','path','cycleway','steps') and t.get('area') != 'yes':
        return 'path'

def build(path):
    dest = ROOT / 'data' / 'geo'
    dest.mkdir(exist_ok=True)
    cells = defaultdict(list)
    for ident, tags, geometry in read_osm(path):
        if len(geometry) < 2:
            continue
        kind = classify(tags, geometry[0][:2] == geometry[-1][:2])
        if not kind:
            continue
        name = tags.get('name:ja', tags.get('name','')) if kind in ('main','street','river','stream') else ''
        y, x = zip(*[(round(p[0]*SCALE), round(p[1]*SCALE)) for p in geometry])
        for a in range(max(min(y)//100000,3497), min(max(y)//100000,3506)+1):
            for b in range(max(min(x)//100000,13572), min(max(x)//100000,13579)+1):
                cells[f'{a}-{b}'].append([ident, kind, name, [i for p,q in zip(y,x)
                    for i in (p-a*100000,q-b*100000)]])
    for key, rows in cells.items():
        (dest / (key+'.json')).write_text(json.dumps(rows, ensure_ascii=False, separators=(',',':'))+'\n',encoding='utf8')
    print('Vector cells',len(cells),'features incl. edges',sum(map(len,cells.values())))

if __name__ == '__main__':
    build(sys.argv[1])
