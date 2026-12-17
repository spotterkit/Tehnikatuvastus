"""Taktika skeemide andmed → data/tactics.js.
Kasutus: python3 tools/build_tactics.py
Koordinaadid on aluskaardi koordinaadid (joonis 7-8 kaardiosa 820×557, sama mis images/tactics/joeuletus.svg).
Üksuste asukohad on võetud allika jooniselt (ATP 7-100.1 joonis 7-8); positsioonikaared on paigutatud
üksuse lääneküljele nagu allikas, kavandatud (katkendlikud) ja sinised kaared on mõõdetud allikast.
Otsused: projekti dokument Taktika-otsused.md.
"""
import json, os

SYM = 'images/symbols/'
H, F, AIR, EQ = 'frame_hostile.svg', 'frame_friend.svg', 'frame_air_hostile.svg', 'frame_equip_hostile.svg'
ECH = {'rühm': 'ech_14.svg', 'rood': 'ech_15.svg', 'pataljon': 'ech_16.svg', 'polk': 'ech_17.svg'}

# Tingmärgid: nimi (ET), kihid. Nimi tõlgitakse i18n-en.js „ui“ kaudu.
TYPES = {
  'mech':   ('Motolaskur', [H, 'icon_10121102_3.svg']),
  'spa':    ('Liikursuurtükk', [H, 'icon_10130301.svg']),
  'tank':   ('Tank', [H, 'icon_10120500.svg']),
  'mrl':    ('Mitmikraketiheitja', [H, 'icon_10130300.svg', 'mod1_10411.svg']),
  'at':     ('Tankitõrje', [H, 'icon_10120401_3.svg']),
  'ad':     ('Õhutõrje', [H, 'icon_10130100_3.svg']),
  'eng':    ('Pioneer', [H, 'icon_10140701.svg']),
  'ew':     ('EV', [H, 'icon_10150504_3.svg']),
  'atgm':   ('Tankitõrjeraketikompleks', [EQ, 'icon_15111200.svg']),
  'uas':    ('Luure-UAS', [AIR, 'icon_01110300.svg', 'mod1_01181.svg']),
  'f_mech': ('Mehhaniseeritud jalaväeüksus', [F, 'icon_10121102_1.svg']),
  'f_tank': ('Tankiüksus', [F, 'icon_10120500.svg']),
  'f_recon':('Soomusluureüksus', [F, 'icon_10120501_1.svg']),
}
NAMES = {  # (tüüp, suurus) → täisnimi
  ('mech', 'rühm'): 'Motolaskurrühm', ('mech', 'rood'): 'Motolaskurrood', ('mech', 'pataljon'): 'Motolaskurpataljon',
  ('mech', 'polk'): 'Motolaskurpolk', ('spa', 'rood'): 'Liikursuurtükipatarei', ('spa', 'pataljon'): 'Liikursuurtükipataljon',
  ('tank', 'rood'): 'Tankirood', ('tank', 'pataljon'): 'Tankipataljon', ('mrl', 'rood'): 'Mitmikraketiheitjapatarei',
  ('mrl', 'pataljon'): 'Mitmikraketiheitjapataljon', ('at', 'rood'): 'Tankitõrjerood', ('ad', 'rood'): 'Õhutõrjepatarei',
  ('eng', 'rood'): 'Pioneerirood', ('ew', 'rühm'): 'Elektroonilise võitluse rühm',
  ('atgm', None): 'Tankitõrjeraketikompleks', ('uas', None): 'Luure-UAS',
  ('f_mech', None): 'Mehhaniseeritud jalaväeüksus', ('f_tank', None): 'Tankiüksus', ('f_recon', None): 'Soomusluureüksus',
}

# Seos Struktuuridega (data/structures.js id) ja varustusega: st = ava struktuuris, eq = varustus nendest üksustest.
LINKS = {
  'Motolaskurrühm': {'st': 'mlpat-mlrood-mlruhm'}, 'Motolaskurrood': {'st': 'mlpat-mlrood'},
  'Motolaskurpataljon': {'st': 'mlpat'}, 'Motolaskurpolk': {'st': 'polk'},
  'Liikursuurtükipatarei': {'st': 'suurtukipat-patarei'}, 'Liikursuurtükipataljon': {'st': 'suurtukipat'},
  'Tankirood': {'st': 'tankipat-rood'}, 'Tankipataljon': {'st': 'tankipat'},
  'Mitmikraketiheitjapatarei': {'st': 'reaktiiv'}, 'Mitmikraketiheitjapataljon': {'eq': ['reaktiiv']},
  'Õhutõrjepatarei': {'st': 'otpatarei'}, 'Tankitõrjerood': {'st': 'ttpatarei'}, 'Pioneerirood': {'st': 'pioneerirood'},
  'Tankitõrjeraketikompleks': {'eq': ['ttpatarei', 'mlpat-tt']}, 'Luure-UAS': {'eq': ['luurerood-uav']},
}

U = []  # üksused: (tüüp, suurus, x, y, faas, kaar, lisa)
def u(t, e, x, y, ph=None, arc=False, **kw): U.append(dict(t=t, e=e, x=x, y=y, ph=ph, arc=arc, **kw))

# Faas A: reke ja EV
u('mech', 'rühm', 52, 85, 'A'); u('mech', 'rühm', 181, 349, 'A')
u('uas', None, 195, 161, 'A'); u('uas', None, 237, 392, 'A')
u('ew', 'rühm', 500, 137, 'A', lbl='R-330Zh', cat='R-330Zh Žitel')
# Motolaskurid
for x, y in [(346, 58), (354, 197), (420, 112), (360, 275), (408, 293), (353, 342), (353, 395), (353, 449), (412, 373)]:
    u('mech', 'rood', x, y, None, True)
u('mech', 'pataljon', 463, 155); u('mech', 'pataljon', 438, 353)
# Liikursuurtükid
u('spa', 'rood', 409, 65)
for x, y in [(534, 299), (552, 330), (566, 376), (536, 414), (537, 468)]:
    u('spa', 'rood', x, y, None, True)
u('spa', 'pataljon', 577, 296); u('spa', 'pataljon', 576, 431)
# Tankid
for x, y in [(658, 328), (650, 392), (639, 453)]: u('tank', 'rood', x, y, None, True)
u('tank', 'pataljon', 684, 374)
# Tankitõrjeraketikompleksid
for x, y in [(322, 110), (350, 128), (333, 155), (437, 138), (417, 160), (443, 183)]: u('atgm', None, x, y, None, True)
# Mitmikraketiheitjad
for x, y in [(664, 77), (658, 132), (696, 159)]: u('mrl', 'rood', x, y, None, True)
u('mrl', 'pataljon', 689, 105)
# Põhivägi (D-ring)
u('ad', 'rood', 754, 286, 'D'); u('at', 'rood', 797, 307, 'D'); u('eng', 'rood', 773, 326, 'D')
u('mech', 'polk', 745, 342, 'D'); u('spa', 'rood', 791, 362, 'D')
# Kaitsja (sinine)
for x, y in [(172, 72), (252, 88), (220, 125), (254, 160), (256, 252), (262, 322), (44, 360), (43, 411), (282, 374)]:
    u('f_mech', None, x, y)
u('f_tank', None, 154, 113); u('f_recon', None, 51, 510)

units = []
for i, d in enumerate(U):
    name, layers = TYPES[d['t']]
    layers = [SYM + l for l in layers] + ([SYM + ECH[d['e']]] if d['e'] else [])
    o = {'id': f"u{i+1}", 'name': NAMES[(d['t'], d['e'])], 'k': 'f' if d['t'].startswith('f_') else ('air' if d['t'] == 'uas' else 'h'),
         'layers': layers, 'x': d['x'], 'y': d['y']}
    for kk in ('ph', 'lbl', 'cat'):
        if d.get(kk): o[kk] = d[kk]
    o.update(LINKS.get(o['name'], {}))
    units.append(o)

G = []  # graafika
# Kindlustatud positsioonid: punased üksuse lääneküljel (kaar r=21, keskpunkt 9 px üksusest läänes)
for d in U:
    if d['arc']:
        G.append({'t': 'fort', 'side': 'h', 'cx': d['x'] - 9, 'cy': d['y'], 'r': 21, 'a0': 95, 'a1': 265})
for cx, cy in [(743.8, 135.4), (738.4, 207.4), (732.8, 279.0), (768.5, 436.0)]:   # kavandatud (allikas katkendlik)
    G.append({'t': 'fort', 'side': 'h', 'cx': cx, 'cy': cy, 'r': 21, 'a0': 95, 'a1': 265, 'planned': True})
for cx, cy, r, a0, a1 in [(256.7, 87.8, 23, -66, 69), (225.0, 126.8, 23, -61, 85), (291.2, 379.3, 21, -82, 82), (262, 160, 22, -70, 70)]:
    G.append({'t': 'fort', 'side': 'f', 'cx': cx, 'cy': cy, 'r': r, 'a0': a0, 'a1': a1})
# Sild, koolmekoht
G.append({'t': 'bridge', 'x': 287, 'y': 125, 'ang': 0})
G.append({'t': 'bridge', 'x': 300, 'y': 372, 'ang': 0})
G.append({'t': 'ford', 'x': 243, 'y': 432, 'ang': 25, 'ph': 'C'})
# Faas A: luure-UAS-ide lennutrajektoorid
G.append({'t': 'route', 'ph': 'A', 'pts': [[183, 50], [198, 42], [212, 52], [216, 70]]})
G.append({'t': 'route', 'ph': 'A', 'pts': [[172, 82], [186, 122], [200, 170], [211, 208], [212, 232], [202, 247], [188, 250], [176, 243]]})
G.append({'t': 'route', 'ph': 'A', 'pts': [[166, 334], [200, 361], [229, 384]]})
G.append({'t': 'route', 'ph': 'A', 'pts': [[248, 400], [266, 412], [280, 438]]})
G.append({'t': 'route', 'ph': 'A', 'arc': [272, 457, 19, -60, 200]})
G.append({'t': 'route', 'ph': 'A', 'arc': [192.6, 314.2, 17, -204, -48]})
# Suurtükiväeluure vaatlusposid
for x, y in [(251, 56), (205, 302), (266, 412)]:
    G.append({'t': 'fo', 'x': x, 'y': y, 'ph': 'A', 'name': 'Suurtükiväeluure vaatluspost'})
# Faas B: tule mõju
for x, y in [(277, 248), (261, 276), (290, 287)]: G.append({'t': 'destroy', 'x': x, 'y': y, 'ph': 'B'})
for x, y in [(234, 189), (278, 190), (288, 324), (275, 352)]: G.append({'t': 'suppress', 'x': x, 'y': y, 'ph': 'B'})
for end in [[236, 212], [180, 262], [244, 290]]:
    G.append({'t': 'axis', 'kind': 'support', 'w': 12, 'ph': 'B', 'pts': [[242, 256], end]})
# Faas C: juhtallüksused
G.append({'t': 'axis', 'kind': 'support', 'w': 22, 'ph': 'C',
          'pts': [[345, 548], [300, 505], [250, 458], [190, 422], [142, 396], [119, 362], [117, 330], [124, 296]]})
G.append({'t': 'axis', 'kind': 'main', 'w': 28, 'ph': 'C', 'hl': ['C', 'D'],
          'pts': [[718, 312], [640, 300], [570, 272], [500, 251], [430, 239], [360, 241]]})
# Faas D: põhivägi koondumisalas
G.append({'t': 'aa', 'cx': 752, 'cy': 316, 'rx': 56, 'ry': 80, 'ph': 'D'})

PHASES = [
  {'id': 'A', 'text': 'Reke ja elektrooniline võitlus (EV) selgitavad välja vastase kaitse nõrgad kohad.'},
  {'id': 'B', 'text': 'Otsene ja kaudne tuli hävitab ületuskohas kaitsva üksuse.'},
  {'id': 'C', 'text': 'Juhtallüksused hõivavad ületuskoha koolmekohalt või vallutavad vastaskaldal sillapea kopteridessandiga.'},
  {'id': 'D', 'text': 'Põhivägi järgneb ületuskohast pioneeride, TBK-kaitse ja aerosoolkatte toel ning jätkab rünnakut kaitse sügavusse või tiibadele.'},
]
LETTERS = [('A', 88, 95), ('A', 162, 163), ('A', 240, 363), ('A', 543, 119), ('B', 237, 280),
           ('C', 123, 288), ('C', 325, 244), ('D', 441, 246), ('D', 785, 253)]

data = {'schemes': [{
  'id': 'joeuletus', 'name': 'Veekogu ettevalmistatud forsseerimine',
  'map': 'images/tactics/joeuletus.svg', 'w': 820, 'h': 557,
  'source': 'ATP 7-100.1 Russian Tactics (2024), joonis 7-8',
  'phases': PHASES, 'letters': [{'l': l, 'x': x, 'y': y} for l, x, y in LETTERS],
  'units': units, 'graphics': G,
}]}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'tactics.js')
with open(out, 'w', encoding='utf-8') as f:
    f.write('// Taktika skeemid. GENEREERITUD: python3 tools/build_tactics.py – ära muuda käsitsi.\n')
    f.write('window.TACTICS_DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('üksusi', len(units), 'graafikat', len(G))
