"""Taktika skeemide andmed → data/tactics.js.
Kasutus: python3 tools/build_tactics.py
Iga skeem on oma funktsioon (scheme_<id>). Koordinaadid on aluskaardi koordinaadid (sama mis images/tactics/<id>.svg).
Joonis 7-8 (joeuletus): kaardiosa 820×557; positsioonikaared üksuse lääneküljel nagu allikas.
Joonis 7-11 (kohtumislahing): kaardiosa 1314×961 = allika pilt miinus raam (13, 11); punktid kirjutatud allika
pildi pikslites ja nihutatud funktsiooniga o().
Otsused: projekti dokument Taktika-otsused.md.
"""
import json, os

SYM = 'images/symbols/'
H, F, AIR, EQ = 'frame_hostile.svg', 'frame_friend.svg', 'frame_air_hostile.svg', 'frame_equip_hostile.svg'
ECH = {'meeskond': 'ech_11.svg', 'poolrühm': 'ech_13.svg', 'rühm': 'ech_14.svg', 'rood': 'ech_15.svg', 'pataljon': 'ech_16.svg',
       'polk': 'ech_17.svg', 'brigaad': 'ech_18.svg'}
ECH_F = {'rühm': 'ech_f_14.svg', 'rood': 'ech_f_15.svg', 'pataljon': 'ech_f_16.svg', 'polk_tf': 'ech_f_17tf.svg'}   # sinise ristküliku kohal
AIR_F = 'frame_air_friend.svg'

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
  'atgm':   ('Juhitava tankitõrjeraketi relvasüsteem', [EQ, 'icon_15111200.svg']),
  'recon':  ('Luure', [H, 'icon_10121300_3.svg']),
  'sam':    ('Õhutõrjerakett', [H, 'icon_10130102_3.svg']),
  'sup':    ('Tagala', [H, 'icon_10163400_3.svg']),
  'uas':    ('Luure-UAS', [AIR, 'icon_01110300.svg', 'mod1_01181.svg']),
  'atp':    ('Tankitõrje', [H, 'ovr_10120400_3.svg']),          # soomustuseta (allika „lehvik“, joonis „Motolaskurbrigaad kaitses“)
  'engp':   ('Pioneer', [H, 'icon_10140700.svg']),
  'ewc':    ('EV', [H, 'icon_10150500.svg']),                    # allikas „EW“
  'hq':     ('Juhtimispunkt', [H, 'icon_10121102_3.svg', 'ovr_hq_h.svg']),   # motolaskurüksuse staap (2525D HQ staff)
  'mortar': ('Miinipilduja', [H, 'icon_10130800.svg']),
  'inf':    ('Jalavägi', [H, 'icon_10121100_3.svg']),
  'ags':    ('Automaatgranaadiheitja', [H, 'icon_ags.svg']),     # äpi oma märk (kasutaja 21.12), ka Struktuurides
  'med':    ('Meditsiin', [H, 'icon_10161300_3.svg']),
  'f_mech': ('Mehhaniseeritud jalaväeüksus', [F, 'icon_10121102_1.svg']),
  'f_tank': ('Tankiüksus', [F, 'icon_10120500.svg']),
  'f_recon':('Soomusluureüksus', [F, 'icon_10120501_1.svg']),
  'f_spa':  ('Liikursuurtükiüksus', [F, 'icon_10130301.svg']),
  'f_eng':  ('Pioneeriüksus', [F, 'icon_10140701.svg']),
  'f_uas':  ('', [AIR_F, 'icon_01110300.svg']),
}
NAMES = {  # (tüüp, suurus) → täisnimi
  ('mech', 'rühm'): 'Motolaskurrühm', ('mech', 'rood'): 'Motolaskurrood', ('mech', 'pataljon'): 'Motolaskurpataljon',
  ('mech', 'polk'): 'Motolaskurpolk', ('spa', 'rood'): 'Liikursuurtükipatarei', ('spa', 'pataljon'): 'Liikursuurtükipataljon',
  ('tank', 'rood'): 'Tankirood', ('tank', 'pataljon'): 'Tankipataljon', ('mrl', 'rood'): 'Mitmikraketiheitjapatarei',
  ('mrl', 'pataljon'): 'Mitmikraketiheitjapataljon', ('at', 'rood'): 'Tankitõrjerood', ('ad', 'rood'): 'Õhutõrjepatarei',
  ('eng', 'rood'): 'Pioneerirood', ('ew', 'rühm'): 'Elektroonilise võitluse rühm',
  ('atgm', None): 'Juhitava tankitõrjeraketi relvasüsteem', ('uas', None): 'Luure-UAS',
  ('f_mech', None): 'Mehhaniseeritud jalaväeüksus', ('f_tank', None): 'Tankiüksus', ('f_recon', None): 'Soomusluureüksus',
  # joonis 7-11
  ('recon', 'rühm'): 'Rekkepatrull', ('mech', 'brigaad'): 'Motolaskurbrigaad', ('tank', 'rühm'): 'Tankirühm',
  ('at', 'poolrühm'): 'Tankitõrjepoolrühm', ('at', 'pataljon'): 'Tankitõrjepataljon',
  ('ad', 'meeskond'): 'Õhutõrjemeeskond', ('ad', 'rühm'): 'Õhutõrjerühm', ('ad', 'pataljon'): 'Õhutõrjepataljon',
  ('sam', 'rühm'): 'Õhutõrjeraketirühm', ('recon', 'rood'): 'Luurerood', ('recon', 'pataljon'): 'Luurepataljon',
  ('atp', 'rood'): 'Tankitõrjepatarei', ('sam', 'rood'): 'Õhutõrjeraketipatarei', ('engp', 'rood'): 'Pioneerirood', ('ewc', 'rood'): 'Elektroonilise võitluse rood',
  ('hq', 'brigaad'): 'Brigaadi juhtimispunkt', ('mech', 'rood'): 'Motolaskurrood', ('atp', 'pataljon'): 'Tankitõrjepataljon',
  ('hq', 'pataljon'): 'Pataljoni juhtimispunkt', ('mortar', 'rood'): 'Miinipildujapatarei',
  ('ags', 'rühm'): 'Automaatgranaadiheitjate rühm', ('med', 'rühm'): 'Meditsiinirühm', ('sup', 'rühm'): 'Tagalarühm', ('atp', 'rühm'): 'Tankitõrjerühm', ('engp', 'rühm'): 'Pioneerirühm',
  ('sup', None): 'Tagalaüksus', ('f_spa', None): 'Liikursuurtükiüksus', ('f_eng', None): 'Pioneeriüksus', ('f_uas', None): '',
}

# Seos Struktuuridega (data/structures.js id) ja varustusega: st = ava struktuuris, eq = varustus nendest üksustest.
LINKS = {
  'Motolaskurrühm': {'st': 'mlpat-mlrood-mlruhm'}, 'Motolaskurrood': {'st': 'mlpat-mlrood'},
  'Motolaskurpataljon': {'st': 'mlpat'}, 'Motolaskurpolk': {'st': 'polk'},
  'Liikursuurtükipatarei': {'st': 'suurtukipat-patarei'}, 'Liikursuurtükipataljon': {'st': 'suurtukipat'},
  'Tankirood': {'st': 'tankipat-rood'}, 'Tankipataljon': {'st': 'tankipat'},
  'Mitmikraketiheitjapatarei': {'st': 'reaktiiv'}, 'Mitmikraketiheitjapataljon': {'eq': ['reaktiiv']},
  'Õhutõrjepatarei': {'st': 'otpatarei'}, 'Tankitõrjerood': {'st': 'ttpatarei'}, 'Pioneerirood': {'st': 'pioneerirood'},
  'Juhitava tankitõrjeraketi relvasüsteem': {'eq': ['ttpatarei', 'mlpat-tt']}, 'Luure-UAS': {'eq': ['luurerood-uav']},
  'Rekkepatrull': {'st': 'luurerood-ruhm'}, 'Tankirühm': {'st': 'tankipat-rood-ruhm'},
  'Tankitõrjepoolrühm': {'eq': ['ttpatarei-ruhm']}, 'Tankitõrjepataljon': {'eq': ['ttpatarei']},
  'Õhutõrjemeeskond': {'eq': ['otpatarei-ruhm']}, 'Õhutõrjerühm': {'st': 'otpatarei-ruhm'}, 'Õhutõrjepataljon': {'eq': ['otpatarei']},
  'Luurerood': {'st': 'luurerood'}, 'Õhutõrjeraketipatarei': {'eq': ['otpatarei']},
  'Elektroonilise võitluse rood': {'eq': []}, 'Luurepataljon': {'eq': ['luurerood']},
  # „Motolaskurpataljon kaitses“ (motolaskurpataljoni alluvad Struktuurides)
  'Miinipildujapatarei': {'st': 'mlpat-miinipatarei'}, 'Automaatgranaadiheitjate rühm': {'st': 'mlpat-ags'},
  'Tankitõrjerühm': {'st': 'mlpat-tt'}, 'Pioneerirühm': {'st': 'pioneerirood-pioneer'}, 'Luurerühm': {'st': 'luurerood-ruhm'},
  'Meditsiinirühm': {'st': 'mlpat-med'}, 'Tagalarühm': {'st': 'mlpat-tagala'},
}

def make_units(U):
    units = []
    for i, d in enumerate(U):
        name, layers = TYPES[d['t']]
        friend = d['t'].startswith('f_')
        ech = (ECH_F if friend else ECH).get(d['e']) if d['e'] else None
        layers = [SYM + l for l in layers] + ([SYM + ech] if ech else [])
        o = {'id': f"u{i+1}", 'name': d.get('nm') or NAMES.get((d['t'], d['e']), NAMES.get((d['t'], None))), 'k': 'f' if friend else ('air' if d['t'] == 'uas' else 'h'),
             'layers': layers, 'x': d['x'], 'y': d['y']}
        for kk in ('ph', 'lbl', 'cat', 'mod', 'grp', 'txt'):
            if d.get(kk): o[kk] = d[kk]
        o.update(LINKS.get(o['name'], {}))
        for kk in ('st', 'eq', 'cats'):        # skeemi enda seosed (kirjutavad LINKS-i üle)
            if kk in d: o[kk] = d[kk]
        units.append(o)
    return units

def scheme_joeuletus():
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

    units = make_units(U)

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

    return {
      'id': 'joeuletus', 'name': 'Veekogu ettevalmistatud forsseerimine',
      'map': 'images/tactics/joeuletus.svg', 'w': 820, 'h': 557,
      'source': 'ATP 7-100.1 Russian Tactics (2024), joonis 7-8',
      'phases': PHASES, 'letters': [{'l': l, 'x': x, 'y': y} for l, x, y in LETTERS],
      'units': units, 'graphics': G,
    }

def scheme_kohtumislahing():
    """ATP 7-100.1 joonis 7-11 „Battalion meeting battle“. Kasutaja otsused 17.12: Taktika-otsused.md."""
    o = lambda x, y: (x - 13, y - 11)          # allika piksel → kaardi koordinaat
    U = []
    def u(t, e, x, y, ph=None, **kw):
        X, Y = o(x, y); U.append(dict(t=t, e=e, x=X, y=Y, ph=ph, **kw))
    # A: rekkepatrull avastab ja seob
    u('recon', 'rühm', 512, 342, 'A'); u('mech', 'rühm', 571, 394, 'A'); u('uas', None, 200, 347, 'A')
    # B: eeljulgestus möödub (liikumisel)
    u('recon', 'rood', 658, 516, 'B'); u('tank', 'rühm', 714, 530, 'B'); u('spa', 'rood', 682, 600, 'B')
    u('ad', 'meeskond', 740, 607, 'B'); u('at', 'poolrühm', 708, 662, 'B')
    # C: eeljulgestus ründab
    u('at', 'poolrühm', 399, 492, 'C'); u('mech', 'rühm', 354, 515, 'C'); u('mech', 'rühm', 301, 531, 'C')
    u('tank', 'rühm', 386, 566, 'C'); u('ad', 'meeskond', 332, 575, 'C'); u('spa', 'rood', 301, 612, 'C')
    # D: brigaadi põhivägi maanteel
    u('eng', 'rood', 883, 661, 'D'); u('mech', 'brigaad', 930, 687, 'D'); u('ad', 'rühm', 968, 653, 'D')
    u('sam', 'rühm', 1052, 650, 'D', lbl='SA-11', cat='Buk-M1/SA-11 Gadfly'); u('spa', 'rood', 1003, 700, 'D', mod='(−)')
    u('ad', 'rühm', 903, 740, 'D'); u('at', 'pataljon', 958, 737, 'D', mod='(−)'); u('recon', 'pataljon', 1040, 727, 'D', mod='(−)')
    u('spa', 'pataljon', 1073, 770, 'D'); u('ad', 'pataljon', 1105, 810, 'D', mod='(−)')
    u('sam', 'rühm', 1000, 793, 'D', lbl='SA-11', cat='Buk-M1/SA-11 Gadfly'); u('tank', 'pataljon', 1137, 850, 'D')
    u('mrl', 'pataljon', 1198, 900, 'D'); u('sup', None, 1247, 915, 'D'); u('mech', 'rühm', 1300, 919, 'D')
    # Vastane (sinine)
    u('f_spa', 'rood', 51, 290); u('f_mech', None, 162, 305); u('f_eng', 'rood', 280, 305); u('f_tank', 'rood', 67, 369)
    u('f_mech', 'rühm', 332, 355); u('f_recon', 'rühm', 439, 402, mod='(+)'); u('f_uas', None, 657, 312)
    units = make_units(U)

    P = lambda pts: [list(o(*p)) for p in pts]
    G = []
    # Sillad (maantee ja põhjapoolne tee üle jõe)
    for x, y in [(855, 703), (808, 318)]:
        X, Y = o(x, y); G.append({'t': 'bridge', 'x': X, 'y': Y, 'ang': 90})
    # A: luure-UAS-i lennutrajektoorid ümber vastase, sidumine (F)
    G.append({'t': 'route', 'ph': 'A', 'pts': P([(190, 355), (140, 370), (97, 383), (70, 370), (60, 345), (65, 322), (88, 310)])})
    G.append({'t': 'route', 'ph': 'A', 'pts': P([(212, 338), (260, 325), (305, 316), (335, 322), (352, 345), (345, 372), (312, 388)])})
    # vastase (sinise) UAS-i lennutrajektoorid (kasutaja 17.12: G7)
    G.append({'t': 'route', 'side': 'f', 'ph': 'A', 'pts': P([(637, 316), (600, 314), (560, 316), (520, 322), (480, 335), (447, 352)])})
    G.append({'t': 'route', 'side': 'f', 'ph': 'A', 'pts': P([(680, 318), (740, 325), (800, 340), (850, 365), (893, 397)])})
    X0, Y0 = o(532, 415); X1, Y1 = o(466, 410)
    G.append({'t': 'fix', 'ph': 'A', 'x0': X0, 'y0': Y0, 'x1': X1, 'y1': Y1})
    # B ja C: eeljulgestuse nooled (ühine saba x = 910 nagu allikas)
    G.append({'t': 'axis', 'kind': 'support', 'w': 100, 'ph': 'B',
              'pts': P([(910, 615), (820, 600), (730, 578), (660, 543), (600, 492), (540, 446), (478, 410)])})
    G.append({'t': 'axis', 'kind': 'support', 'w': 112, 'ph': 'C',
              'pts': P([(910, 722), (800, 730), (690, 716), (580, 680), (480, 620), (400, 550), (330, 480), (270, 420), (213, 360)])})
    # C: neutraliseerima (allikas: kollased plahvatused „N“), rünnak tulepositsioonilt
    for x, y in [(118, 322), (180, 265), (232, 282)]:
        X, Y = o(x, y); G.append({'t': 'neutralize', 'x': X, 'y': Y, 'ph': 'C'})
    X, Y = o(246, 455); TX, TY = o(197, 400)
    G.append({'t': 'abf', 'ph': 'C', 'x': X, 'y': Y, 'tx': TX, 'ty': TY})

    PHASES = [
      {'id': 'A', 'text': 'Rekkepatrull avastab edasi liikuvad vastase üksused ja seob need.'},
      {'id': 'B', 'text': 'Eeljulgestus möödub vastasest ja ründab tema järgnevaid üksusi.'},
      {'id': 'C', 'text': 'Eeljulgestus ründab vastase järgnevaid üksusi kaudse ja otsese tulega.'},
      {'id': 'D', 'text': 'Brigaadi põhivägi jätkab liikumist peamisel liikumissuunal.'},
    ]
    LETTERS = [('A', 580, 314), ('B', 764, 505), ('C', 424, 606), ('D', 940, 587)]
    return {
      'id': 'kohtumislahing', 'name': 'Pataljoni kohtumislahing',
      'map': 'images/tactics/kohtumislahing.svg', 'w': 1314, 'h': 961, 'sym': 0.135, 'k': 1.6,
      'source': 'ATP 7-100.1 Russian Tactics (2024), joonis 7-11',
      'phases': PHASES, 'letters': [{'l': l, 'x': o(x, y)[0], 'y': o(x, y)[1]} for l, x, y in LETTERS],
      'units': units, 'graphics': G,
    }

def scheme_brigaadikaitse():
    """„Motolaskurpataljon kaitses“ (kasutaja 21.12: brigaadi skeem viidi pataljoni tasemele, sest Venemaa läheb
    brigaadidelt diviisidele; kaart jäi samaks). Id ja aluskaart jäid „brigaadikaitse“.
    Allikad: Grau, Bartles. The Russian Way of War (FMSO 2016), lk 35 (pataljoni koosseis) ja 84–91 (pataljon
    kaitses); ATP 7-100.1 (2024) 6. peatükk (kaevikud, lahingujulgestus). Kaardi mõõtkava on ligikaudne
    (sügavus ~300 px/km; laius illustratiivne). Kasutaja otsused: luurerühm, lahingujulgestus, soomusgrupp,
    miinipildujapatarei, automaatgranaadiheitjate rühm, õhutõrje = kinnitatud rühm + brigaadi/diviisi õhutõrje
    kaetus (SHORADEZ, klõps: Tor, Strela-10, 2S6), EV rood = kõrgema tasandi toetus, Pataljoni juhtimispunkt.
    Kasutaja 21.12 (2): lahingujulgestus = üks rühm teise ešeloni roodust; AGS-i rühmale silt „AGS“; suurtükivägi =
    üks liikursuurtükipatarei ja tankid = üks rühm 2. ešeloni juures, mõlemal märge „võib olla allutatud“.
    Kasutaja 21.12 (3): AGS-i oma märk (icon_ags.svg), õhutõrjerühm = õhutõrjeraketi märk + Igla/Verba, kiht Tagala
    (meditsiini- ja tagalarühm 2. ešeloni taga), kiht Kaevikud (4 joont, 4. katkendjoonega). Lisaallikad: FM 100-2-1
    (1984) lk 6-7 (tagala pataljoni alal varjatult), ATP 7-100.1 lisa H (MTO- ja meditsiinirühm liiguvad pataljoniga),
    FM 71-123 (kolm kaevikujoont), Grau 1990 „Defending Forward“ lk 10 (pataljoni lahingujulgestus = tugevdatud rühm
    2–3 km ees; pataljoniülem saadab ette lahingujulgestuse ja luure)."""
    U = []; FORT = []
    def u(t, e, x, y, grp, **kw): U.append(dict(t=t, e=e, x=x, y=y, ph=None, grp=grp, **kw))
    def f(t, e, x, y, grp, **kw): u(t, e, x, y, grp, **kw); FORT.append((x, y, grp))
    HIGHER = 'Kõrgema tasandi toetus.'
    MAYBE = 'Võib olla allutatud, aga ei pruugi.'
    # Lahingujulgestus ja luure kaitse eesliini ees
    u('mech', 'rühm', 222, 300, ['lj'])
    u('recon', 'rühm', 190, 210, ['lu'], nm='Luurerühm')
    # 1. ešelon: kaks motolaskurroodu tugipunktides, vahe keskel
    for x, y in [(372, 150), (372, 450)]: f('mech', 'rood', x, y, ['e1'])
    # Tuletoetus: pataljoniülema alluvuses miinipildujapatarei ja automaatgranaadiheitjate rühm; kinnitatud suurtükivägi
    u('ags', 'rühm', 430, 300, ['tl'], cats=['AGS-17'])
    u('mortar', 'rood', 585, 130, ['tl'])
    u('spa', 'rood', 1150, 470, ['tl'], txt=MAYBE)
    # Tankitõrjereserv, soomusgrupp, õhutõrje, pioneerid
    u('atp', 'rühm', 600, 420, ['tt'])
    u('mech', 'rühm', 590, 270, ['sg'], nm='Soomusgrupp', eq=['mlpat-mlrood'])
    u('sam', None, 690, 190, ['ot'], nm='Õhutõrjeüksus', txt=MAYBE, eq=[], cats=['Igla (9K38)', 'Verba (9K333)'])   # MANPADS, suurus lahtine (kasutaja 21.12)
    u('engp', 'rühm', 730, 500, ['pi'])
    # 2. ešelon: motolaskurrood (tema rühm on lahingujulgestuses) ja võimalik tankirühm
    f('mech', 'rood', 820, 300, ['e2'])
    u('tank', 'rühm', 880, 400, ['e2'], txt=MAYBE)
    # Juhtimine; kõrgema tasandi EV
    u('hq', 'pataljon', 872, 232, ['jp'])   # 2. ešeloni roodu kõrval, veidi põhja pool (kasutaja 21.12)
    # Tagala teise ešeloni taga (kaugus allikates puudub; kasutaja 21.12: kaugused pole olulised)
    u('med', 'rühm', 1010, 270, ['ta']); u('sup', 'rühm', 1030, 390, ['ta'])
    u('ewc', 'rood', 1160, 130, [], txt=HIGHER)
    # Vastane (sinine): kolm pataljoni ründavad läänest
    for y in (120, 300, 480): u('f_mech', 'pataljon', 55, y, [])   # kolm pataljoni (kasutaja 21.12)
    units = make_units(U)
    G = [{'t': 'fort', 'side': 'h', 'cx': x + 6, 'cy': y, 'r': 56, 'a0': 122, 'a1': 238, 'tk': 2.2, 'grp': g} for x, y, g in FORT]
    # Miiniväljad: eesliini ees ja tugipunktide vahel (2525D Minefield, completed; tankitõrjemiinid)
    for y in (150, 300, 450): G.append({'t': 'minefield', 'x': 286, 'y': y, 'w': 22, 'h': 86, 'grp': ['e1', 'pi']})
    # Kaevikud (Grau lk 85: 3–4; 1. eesliinil, 2. +400–600 m, 3. +600–1000 m, 4. +400–600 m; ~300 px/km).
    # 4. kaevik katkendjoonega (ei pruugi olla).
    for i, (x, g) in enumerate([(345, ['kv', 'e1']), (500, ['kv', 'e1']), (765, ['kv', 'e2']), (915, ['kv', 'e2'])]):
        G.append({'t': 'trench', 'pts': [[x, 70], [x + 8, 300], [x, 530]], 'lbl': f'{i + 1}.', 'planned': i == 3, 'grp': g})
    for y in (120, 300, 480): G.append({'t': 'route', 'side': 'f', 'pts': [[90, y], [118, y], [146, y]], 'grp': []})
    # Brigaadi/diviisi õhutõrje kaetus (2525D SHORADEZ)
    G.append({'t': 'adzone', 'pts': [[262, 18], [1296, 18], [1296, 583], [262, 583]], 'lx': 1222, 'ly': 48,
              'name': 'Brigaadi või diviisi õhutõrje kaetus',
              'txt': 'Lühimaa-õhutõrje tegevusala (SHORADEZ). Pataljoni katavad brigaadi või diviisi õhutõrjesüsteemid.',
              'cats': ['Tor', 'STRELA-10/SA-13 Gopher', '2S6 Tunguska'], 'grp': ['ot']})
    LAYERS = [
      {'id': 'lu', 'label': 'Luure', 'text': 'Pataljoni luurerühm tegutseb kaitsepositsioonide ja lahingujulgestuse ees.'},
      {'id': 'lj', 'label': 'Lahingujulgestus', 'text': 'Lahingujulgestuseks eraldatakse üks rühm teise ešeloni roodust. See on tavaliselt kuni 2 km kaitse eesliinist ees, kaitseb ootamatu rünnaku eest ja takistab vastase luuret.'},
      {'id': 'e1', 'label': '1. ešelon', 'text': 'Esimeses ešelonis on kaks või kolm motolaskurroodu. Roodude tugipunktide vahel on kuni 1000 m.'},
      {'id': 'e2', 'label': '2. ešelon', 'text': 'Teises ešelonis on üks motolaskurrood või reservrühm. See valmistab tugipunktid kolmanda ja neljanda kaeviku juurde. Pataljonile võib olla allutatud tankiüksus, aga ei pruugi.'},
      {'id': 'kv', 'label': 'Kaevikud', 'text': 'Pataljoni kaitsealal on kolm või neli kaevikut. Esimene on kaitse eesliinil, teine 400–600 m selle taga, kolmas 600–1000 m teise taga ja neljas 400–600 m kolmanda taga. Esimest ja teist kaevikut kaitseb esimene ešelon.'},
      {'id': 'tl', 'label': 'Tuletoetus', 'text': 'Miinipildujapatarei ja automaatgranaadiheitjate rühm alluvad otse pataljoniülemale. Pataljonile võib olla allutatud suurtükiväeüksus, aga ei pruugi.'},
      {'id': 'tt', 'label': 'Tankitõrjereserv', 'text': 'Pataljoni tankitõrjereserv on tankitõrjerühm. See hävitab tankid ja soomusmasinad, mis murravad kaitse sügavusse.'},
      {'id': 'sg', 'label': 'Soomusgrupp', 'text': 'Soomusgrupp moodustatakse lahingumasinatest, kui jalavägi on neist maha tulnud. Seda juhib tavaliselt esimese ešeloni rühmaülem. Soomusgrupp on liikuv reserv.'},
      {'id': 'ot', 'label': 'Õhutõrje', 'text': 'Pataljonis endas õhutõrjeüksust tavaliselt ei ole. Talle võib olla allutatud õhutõrjeüksus, aga ei pruugi. Pataljoni katab brigaadi või diviisi õhutõrje.'},
      {'id': 'pi', 'label': 'Pioneerid', 'text': 'Pioneerirühm rajab tõkked: miiniväljad kaitse eesliini ees, tugipunktide vahel ja tiibadel.'},
      {'id': 'ta', 'label': 'Tagala', 'text': 'Tagalarühm ja meditsiinirühm on teise ešeloni taga varjatud kohas. Need liiguvad pataljoniga kaasa.'},
      {'id': 'jp', 'label': 'Juhtimispunkt', 'text': 'Pataljoni juhtimispunkt on kaitse eesliinist umbes 2 km kaugusel, esimese ešeloni roodude või teise ešeloni roodu lähedal.'},
    ]
    return {
      'id': 'brigaadikaitse', 'name': 'Motolaskurpataljon kaitses',
      'map': 'images/tactics/brigaadikaitse.svg', 'w': 1314, 'h': 601, 'sym': 0.173, 'k': 1.6,
      'source': 'Grau, Bartles. The Russian Way of War (2016); ATP 7-100.1 Russian Tactics (2024); Grau. Defending Forward (1990); FM 100-2-1 (1984); FM 71-123 (1992); ICDS (2025)',
      'desc': 'Pataljoni kaitseala on kuni 5 km lai ja kuni 3 km sügav. Esimeses ešelonis on kaks või kolm roodu, teises üks. Kaevikuid on kolm või neli. Pataljonile võivad olla allutatud tankiüksus, suurtükiväeüksus, õhutõrjeüksus ja elektroonilise võitluse üksus, aga ei pruugi. Skeem näitab doktriini. Ukraina sõjas on positsioonid droonide tõttu rohkem hajutatud ja väiksemad.',
      'phases': [], 'layers': LAYERS, 'letters': [], 'units': units, 'graphics': G,
    }

data = {'schemes': [scheme_joeuletus(), scheme_kohtumislahing(), scheme_brigaadikaitse()]}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'tactics.js')
with open(out, 'w', encoding='utf-8') as f:
    f.write('// Taktika skeemid. GENEREERITUD: python3 tools/build_tactics.py – ära muuda käsitsi.\n')
    f.write('window.TACTICS_DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
for sc in data['schemes']: print(sc['id'], 'üksusi', len(sc['units']), 'graafikat', len(sc['graphics']))
