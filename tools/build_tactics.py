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
ECH_F = {'rühm': 'ech_f_14.svg', 'rood': 'ech_f_15.svg', 'polk_tf': 'ech_f_17tf.svg'}   # sinise ristküliku kohal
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
  'hq':     ('Juhtimispunkt', [H, 'icon_10121102_3.svg', 'ovr_hq_h.svg']),   # motolaskurbrigaadi staap (2525D HQ staff)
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
}

def make_units(U):
    units = []
    for i, d in enumerate(U):
        name, layers = TYPES[d['t']]
        friend = d['t'].startswith('f_')
        ech = (ECH_F if friend else ECH).get(d['e']) if d['e'] else None
        layers = [SYM + l for l in layers] + ([SYM + ech] if ech else [])
        o = {'id': f"u{i+1}", 'name': NAMES.get((d['t'], d['e']), NAMES.get((d['t'], None))), 'k': 'f' if friend else ('air' if d['t'] == 'uas' else 'h'),
             'layers': layers, 'x': d['x'], 'y': d['y']}
        for kk in ('ph', 'lbl', 'cat', 'mod', 'grp'):
            if d.get(kk): o[kk] = d[kk]
        o.update(LINKS.get(o['name'], {}))
        for kk in ('eq', 'cats'):              # skeemi enda seosed (kirjutavad LINKS-i üle)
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
    """ATP 7-100.1 (2024) 6. peatükk, kasutaja saadetud joonis 18.12: „Motolaskurbrigaad kaitses“. Faase pole,
    nende asemel kihid (ešelonid, suurtükigrupp, reservid jne). Kasutaja muudatused 18.12: täpp + ^^ rühmad
    eemaldatud, tankireserv = üks tankipataljon, tankitõrjereserv = üks tankitõrjepataljon, juhtimispunkt NATO
    staabimärgiga, miiniväljad positsioonide ees, luurepataljon kõige ees (allikas neid ei näita).
    Kaardiosa 1314×601 = allika pilt miinus raam (3, 3)."""
    U = []; FORT = []
    def u(t, e, x, y, grp, **kw): U.append(dict(t=t, e=e, x=x, y=y, ph=None, grp=grp, **kw))
    def f(t, e, x, y, grp): u(t, e, x, y, grp); FORT.append((x, y, grp))
    # 1. ešelon: kaks motolaskurpataljoni (kumbki 2 roodu ees, 1 taga)
    for x, y in [(358, 97), (358, 200), (524, 162), (358, 390), (359, 515), (522, 426)]: f('mech', 'rood', x, y, ['e1'])
    # Varustus (kasutaja 18.12): õhutõrjeraketirühmad → Strela-10, õhutõrjeraketipatareid → Tor (mitte MANPADS)
    STRELA = dict(eq=[], cats=['STRELA-10/SA-13 Gopher']); TOR = dict(eq=[], cats=['Tor'])
    for x, y in [(436, 112), (436, 305), (436, 498)]: u('sam', 'rühm', x, y, ['ot'], **STRELA)
    u('sam', 'rood', 567, 72, ['ot'], **TOR); u('sam', 'rood', 576, 483, ['ot'], **TOR); u('sam', 'rood', 1020, 309, ['ot'], **TOR)
    # Juhtimine, suurtükigrupp, EV, pioneerid
    u('hq', 'brigaad', 723, 82, ['jp']); u('ewc', 'rood', 872, 212, [])
    u('spa', 'pataljon', 643, 132, ['sg']); u('spa', 'pataljon', 643, 378, ['sg']); u('mrl', 'pataljon', 791, 245, ['sg'])
    u('engp', 'rood', 786, 363, ['pi'])
    u('atp', 'pataljon', 745, 490, ['tt'], cats=['9P149 Shturm-S', '9P157-2 Krizantema-S'])  # + Kornet-T (LINKS); kasutaja 18.12                              # tankitõrjereserv (allikas 3 roodu)
    # 2. ešelon: motolaskurpataljon ja tankipataljon (allikas 4 roodu)
    for x, y in [(1106, 96), (1106, 200), (1262, 151)]: f('mech', 'rood', x, y, ['e2'])
    f('tank', 'pataljon', 1178, 455, ['e2'])
    # Luurepataljon kaitsepositsioonide ees
    u('recon', 'pataljon', 205, 205, ['lu'])
    # Vastane (sinine): kolm polgu ülesandegruppi ründavad läänest
    for y in (121, 289, 455): u('f_mech', 'polk_tf', 63, y, [])
    units = make_units(U)
    G = [{'t': 'fort', 'side': 'h', 'cx': x + 6, 'cy': y, 'r': 56, 'a0': 122, 'a1': 238, 'tk': 2.2, 'grp': g} for x, y, g in FORT]
    # Miiniväljad esimese ešeloni positsioonide ees (2525D Minefield, completed; tankitõrjemiinid)
    for y in (97, 200, 390, 515): G.append({'t': 'minefield', 'x': 268, 'y': y, 'w': 22, 'h': 86, 'grp': ['e1', 'pi']})
    for y in (121, 289, 455): G.append({'t': 'route', 'side': 'f', 'pts': [[96, y], [170, y], [243, y]], 'grp': []})
    E1 = 'Esimeses ešelonis on tavaliselt kaks või kolm pataljoni. Pataljoni kaitseala koosneb roodude tugipunktidest ja on kuni 3 km sügav. Esimest kaevikut kaitsevad esimese ešeloni rühmad, selle ees on miinid.'
    LAYERS = [
      {'id': 'e1', 'label': '1. ešelon', 'text': E1},
      {'id': 'e2', 'label': '2. ešelon', 'text': 'Teises ešelonis (või üldväelises reservis) on üks või kaks pataljoni, sageli ka tankipataljon. Vähemalt üks rood eraldatakse reservi.'},
      {'id': 'sg', 'label': 'Suurtükigrupp', 'text': 'Brigaadi suurtükigrupp: kaks liikursuurtükipataljoni ja mitmikraketiheitjapataljon.'},
      {'id': 'tt', 'label': 'Tankitõrjereserv', 'text': 'Tankitõrjereserv hävitab tankid ja soomusmasinad, mis murravad kaitse sügavusse.'},
      {'id': 'ot', 'label': 'Õhutõrje', 'text': 'Brigaadi kaitset toetavad tema enda õhutõrjekahuri- ja raketisüsteemid.'},
      {'id': 'pi', 'label': 'Pioneerid', 'text': 'Pioneerid rajavad tõkked. Miinid on tavaliselt esimese kaeviku ees.'},
      {'id': 'lu', 'label': 'Luure', 'text': 'Luurepataljon tegutseb kaitsepositsioonide ees.'},
      {'id': 'jp', 'label': 'Juhtimispunkt', 'text': 'Brigaadi juhtimispunkt on kaitse eesliinist nii kaugel, et vastase otsesihtimine seda ei ohusta.'},
    ]
    return {
      'id': 'brigaadikaitse', 'name': 'Motolaskurbrigaad kaitses',
      'map': 'images/tactics/brigaadikaitse.svg', 'w': 1314, 'h': 601, 'sym': 0.173, 'k': 1.6,
      'source': 'ATP 7-100.1 Russian Tactics (2024), 6. peatükk',
      'desc': 'Kaks motolaskurpataljoni esimeses ešelonis, üks teises. Pataljonides on kaks roodu ees ja üks taga. Teine kaevik on 400–600 m esimesest, kolmas 600–1000 m teisest ja neljas 600–1000 m kolmandast. Brigaadi kaitsepositsioonide laius on üldiselt 15–20 km. Vali kiht, et näha selgitust.',
      'phases': [], 'layers': LAYERS, 'letters': [], 'units': units, 'graphics': G,
    }

data = {'schemes': [scheme_joeuletus(), scheme_kohtumislahing(), scheme_brigaadikaitse()]}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'tactics.js')
with open(out, 'w', encoding='utf-8') as f:
    f.write('// Taktika skeemid. GENEREERITUD: python3 tools/build_tactics.py – ära muuda käsitsi.\n')
    f.write('window.TACTICS_DATA = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
for sc in data['schemes']: print(sc['id'], 'üksusi', len(sc['units']), 'graafikat', len(sc['graphics']))
