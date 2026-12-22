#!/usr/bin/env python3
"""Genereerib data/structures.js (motolaskurpolgu võimalik struktuur 2024 + 76. ründedessantdiviis).

Kasutus: python3 tools/gen_structures.py data/structures.js
Allikas: projekti fail 20241230_A_RUS_DIVIIS_POLK_STRUKTUUR_V1.pdf, lk 10–25 (AVALIK).
Masinad: PDF-is nimetatud (src 'pdf') + avalikest allikatest, kui vähemalt 2 sõltumatut allikat
(kasutaja otsus 02.12.2026); alates 03.12.2026 piisab ühest usaldusväärsest allikast (kasutaja). Kataloogis puuduvaid
masinaid ei lisata (kasutaja 03.12.2026: hallid kirjed eemaldati). Allikad on ainult andmefailis, äpp neid ei näita.
"""
import json, re, sys

RANKS = {'plk', 'a-plk', 'plk/a-plk', 'mjr', 'kpt', 'v-ltn', 'praportšik', 'v-praportšik', 'srs', 'n-srs', 'v-srs',
         'kpr', 'rms', 'spetsialist', 'meditsiiniteenistuse v-ltn', 'meditsiiniteenistuse kapten'}


def S(s):
    """'2x Operaator (rms)' -> [2, 'Operaator', 'rms']"""
    s = s.strip()
    cnt = 1
    m = re.match(r'^(\d+)x\s+(.*)$', s)
    if m:
        cnt, s = int(m.group(1)), m.group(2)
    rank = ''
    m = re.match(r'^(.*?)\s*\(([^()]*)\)$', s)
    if m and m.group(2) in RANKS:
        s, rank = m.group(1), m.group(2)
    return [cnt, s, rank] if rank else ([cnt, s] if cnt != 1 else [s])


def SL(lst):
    return [S(x) for x in lst]


def J(name, n, staff, k=1, note=None):
    d = {'name': name, 'n': n, 'staff': SL(staff)}
    if k != 1: d['k'] = k
    if note: d['note'] = note
    return d


def L(title, n, staff):
    return {'title': title, 'n': n, 'staff': SL(staff)}


def U(id, name, sym, ech, n, **kw):
    d = {'id': id, 'name': name, 'sym': sym}
    if ech: d['ech'] = ech
    if n is not None: d['n'] = n
    for k in ('k', 'nText', 'ru', 'vo', 'lead', 'staff', 'jaod', 'kids', 'eq', 'note'):
        if k in kw and kw[k] not in (None, [], ''):
            d[k] = kw[k]
    return d


def E(name, cat=None, q=None, src=('pdf',), kind=None, alt=None):
    """Varustuse kirje. alt = alternatiivide grupi nimi: sama alt-iga järjestikused kirjed on variandid
    (üksuses võib olla üks neist või mitu segamini); kogus q kehtib siis kogu grupi kohta."""
    d = {'name': name}
    if cat: d['cat'] = cat
    if q: d['q'] = q
    if kind: d['kind'] = kind
    if alt: d['alt'] = alt
    d['src'] = list(src)
    return d


# ---------------------------------------------------------------------------
# Allikad (äpp neid ei näita; hoolduseks)
SOURCES = {
    'pdf': {'name': 'Motolaskurpolgu võimalik struktuur 2024 (AVALIK), lk 10–25', 'url': ''},
    'grau': {'name': 'L. Grau, C. Bartles. The Russian Way of War (FMSO, 2016), lk 165–167, 209–238',
             'url': 'https://ia800705.us.archive.org/0/items/The_Russian_Way_of_War_Force_Structure_Tactics_and_Moderniza/The_Russian_Way_of_War__Force_Structure_Tactics_and_Modernization_of_the_Russian_Ground_Forces_Dr._Lester_W._Grau_and_Charles_K._Bartles.pdf'},
    'tradoc_ref': {'name': 'TRADOC G-2, Russia reference guide (Typical TO&E)', 'url': 'https://irp.fas.org/world/russia/tradoc-refguide.pdf'},
    'battleorder_bmp': {'name': 'BattleOrder: Russian Motorized Rifle Platoon (BMP)', 'url': 'https://www.battleorder.org/rus-bmp-platoon'},
    'battleorder_btr': {'name': 'BattleOrder: Russian Motorized Rifle Company (BTR) (RallyPoint)', 'url': 'https://rallypoint.com/shared-links/motostrelki-20-russian-motor-rifle-company-organization-tactics'},
    'cmbs': {'name': 'Modern Russian infantry battalion structure (Battlefront forum)', 'url': 'https://community.battlefront.com/topic/121355-modern-russian-infantry-battalion-structure/'},
    'oocities': {'name': 'Russian tank and motor rifle battalion organizations, 1990s–2000s', 'url': 'https://www.oocities.org/area51/rampart/1966/rusbn.htm'},
    'fmso_restr': {'name': 'L. Grau. Restructuring the tactical Russian army for unconventional warfare (FMSO)', 'url': 'https://webarchive.library.unt.edu/web/20161024060805/http:/fmso.leavenworth.army.mil/documents/restructuring-for-unconventional-warfare.pdf'},
    'janes_tank': {'name': 'Janes: Russia regenerates its tank force (16.10.2025)', 'url': 'https://www.janes.com/defence-intelligence-insights/defence-and-national-security-analysis/russia-regenerates-tank-force'},
    'janes_parade': {'name': 'Janes: Russian armoured vehicles at Victory Day Parade (16.05.2025)', 'url': 'https://www.janes.com/osint-insights/defence-and-national-security-analysis/russian-armoured-vehicles-at-victory-day-parade'},
    'natint_t72': {'name': "National Interest: Russia's T-72B3M (15.05.2024)", 'url': 'https://nationalinterest.org/blog/buzz/russias-t-72b3m-tank-nightmare-just-getting-started-211018'},
    'armymil_losses': {'name': 'army.mil: Historical Armor Losses', 'url': 'https://www.army.mil/article/289399'},
    'ghq_tank': {'name': 'GHQ forum: Brigade Tactical Group (31 tanks)', 'url': 'https://forum.ghqmodels.com/viewtopic.php?p=88360'},
    'gs_49': {'name': 'GlobalSecurity: 49th Combined Arms Army ORBAT', 'url': 'https://www.globalsecurity.org/military/world/russia/49-army-orbat.htm'},
    'gs_58': {'name': 'GlobalSecurity: 58th Army ORBAT', 'url': 'https://www.globalsecurity.org/military/world/russia/58-army-orbat.htm'},
    'gs_20': {'name': 'GlobalSecurity: 20th Army ORBAT', 'url': 'https://www.globalsecurity.org/military/world/russia/20-army-orbat.htm'},
    'armyrec_art': {'name': 'Army Recognition: Russian and Ukrainian artillery in Ukraine conflict', 'url': 'https://armyrecognition.com/ukraine_-_russia_conflict_war_2022/analysis_russian_and_ukrainian_artillery_vehicles_and_weapons_in_ukraine_conflict.html'},
    'twz_art': {'name': 'The War Zone: Russia’s artillery arsenal', 'url': 'https://www.twz.com/44579/this-is-russias-much-feared-artillery-arsenal-that-could-wreak-havoc-on-ukraine'},
    'defence24_art': {'name': 'Defence24: Rosyjska artyleria w armii', 'url': 'https://defence24.pl/analizy/zmasowany-ogien-na-wielu-poziomach-rosyjska-artyleria-w-armii-analiza'},
    'wiki_2s12': {'name': 'Wikipedia: 2S12 Sani', 'url': 'https://en.wikipedia.org/wiki/2S12_Sani'},
    'euromaidan_assault': {'name': 'Euromaidan Press: Russia revamps assault tactics (14.03.2023)', 'url': 'https://euromaidanpress.com/2023/03/14/russia-revamps-assault-tactics-in-eastern-ukraine/'},
    'isw_assault': {'name': 'ISW (Odessa Journal): Russian assault detachments', 'url': 'https://odessa-journal.com/public/index.php/isw-russian-forces-are-implementing-new-assault-tactics'},
    'armyrec_ad': {'name': 'Army Recognition: Russian Ground Forces build up air defense, part 1', 'url': 'https://www.armyrecognition.com/focus-analysis-conflicts/army/analysis-defense-and-security-industry/analysis-russian-ground-forces-build-up-air-defense-part-1'},
    'shephard_verba': {'name': 'Shephard: Russia’s Central MD receives Verba MANPADS', 'url': 'https://www.shephardmedia.com/news/landwarfareintl/russias-central-md-receives-verba-manpadss/'},
    'armyrec_brm': {'name': 'Army Recognition: BRM-1K', 'url': 'https://www.armyrecognition.com/russia_russian_army_light_armoured_vehicle_uk/brm-1k_model_2021_brm-1km_reconnaissance_tracked_armored_vehicle_data.html'},
    'gs_brm': {'name': 'GlobalSecurity: BRM-1', 'url': 'https://www.globalsecurity.org/military/world/russia/brm-1.htm'},
    'defence24_recon': {'name': 'Defence24: Nowe oblicze razwiedki', 'url': 'https://defence24.pl/sily-zbrojne/nowe-oblicze-razwiedki-rosyjskie-bataliony-rozpoznawcze'},
    'gs_recon2015': {'name': 'GlobalSecurity (Sputnik 2015): Military reconnaissance adopts Orlan, Eleron drones', 'url': 'https://www.globalsecurity.org/intell/library/news/2015/intell-151105-sputnik02.htm'},
    'jamestown_uav': {'name': 'Jamestown Foundation: Russian army drones', 'url': 'https://jamestown.org/?p=92519'},
    'jamestown_sniper': {'name': 'Jamestown Foundation: Russia Expands the Role of Army Snipers', 'url': 'https://jamestown.org/?p=21944'},
    'ie_sniper': {'name': 'Interesting Engineering: Inside Russia’s elite marksman training', 'url': 'https://interestingengineering.com/videos/inside-russias-elite-marksman-training'},
    'armyrec_svdm': {'name': 'Army Recognition: SVDM and ASVK-M Kord-M', 'url': 'https://www.armyrecognition.com/wa3f'},
    'defenceblog_sv98': {'name': 'Defence Blog: Russia sends new sniper rifles to frontline troops', 'url': 'https://defence-blog.com/?p=86783'},
    'athlon_sniper': {'name': 'Athlon Outdoors: Russian sniper rifles', 'url': 'https://athlonoutdoors.com/article/6-russian-sniper-rifles-wwii/'},
    'fm2032': {'name': 'US Army FM 20-32, appendix C (GlobalSecurity)', 'url': 'https://www.globalsecurity.org/military/library/policy/army/fm/20-32/appc.html'},
    'coldwargamer': {'name': 'Cold War Gamer: Soviet regimental engineer company (viitab Grau „Instant Russian Obstacles“)', 'url': 'https://coldwargamer.blogspot.com/2017/?m=0'},
    'grau_mto': {'name': 'L. Grau, C. Bartles. The Russian Way of War (FMSO, 2016), lk 334–335, 350 (motolaskurpataljoni tagalarühma masinad)',
                 'url': 'https://ia800705.us.archive.org/0/items/The_Russian_Way_of_War_Force_Structure_Tactics_and_Moderniza/The_Russian_Way_of_War__Force_Structure_Tactics_and_Modernization_of_the_Russian_Ground_Forces_Dr._Lester_W._Grau_and_Charles_K._Bartles.pdf'},
    'grau_eng': {'name': 'L. Grau, C. Bartles. The Russian Way of War (FMSO, 2016), lk 303 (pioneeripataljoni BAT-2 ja TMM-3/TMM-6)',
                 'url': 'https://ia800705.us.archive.org/0/items/The_Russian_Way_of_War_Force_Structure_Tactics_and_Moderniza/The_Russian_Way_of_War__Force_Structure_Tactics_and_Modernization_of_the_Russian_Ground_Forces_Dr._Lester_W._Grau_and_Charles_K._Bartles.pdf'},
    'grau_recon': {'name': 'L. Grau, C. Bartles. The Russian Way of War (FMSO, 2016), lk 277–278 (luure: BRDM-2, Tigr)',
                   'url': 'https://ia800705.us.archive.org/0/items/The_Russian_Way_of_War_Force_Structure_Tactics_and_Moderniza/The_Russian_Way_of_War__Force_Structure_Tactics_and_Modernization_of_the_Russian_Ground_Forces_Dr._Lester_W._Grau_and_Charles_K._Bartles.pdf'},
    'natint_uav': {'name': 'National Interest: Russian Drones Are Playing a Major Role in the War Against Ukraine', 'url': 'https://nationalinterest.org/blog/techland-when-great-power-competition-meets-digital-world/russian-drones-are-playing-major-role'},
    'eurasiantimes_assault': {'name': 'EurAsian Times: Russia’s STORM assault unit (ründeüksuse 2S9, 82/120 mm miinipildujad)', 'url': 'https://www.eurasiantimes.com/?p=140635'},
    'armsnet_bmm': {'name': 'ARMSNET (ODIN/WEG andmed): BMM-3 (Bde Aid Stn)', 'url': 'https://armsnet.duckdns.org/equipment/32e88f11-73cd-474e-eacb-08de6e3c1543'},
    'armyguide_bmm': {'name': 'Army Guide: BMM', 'url': 'https://www.army-guide.com/eng/product1994.html'},
    'ebmil_eng': {'name': 'Doutrina Militar Terrestre (eb.mil.br): Russian engineer units', 'url': 'https://ebrevistas.eb.mil.br/DMT/article/download/10925/8807'},
    'lbua_uav': {'name': 'LB.ua: Russia’s unmanned systems battalions (03.03.2026), 76. diviisi mehitamata süsteemide pataljon',
                 'url': 'https://en.lb.ua/news/2026/03/03/37574_heat_small_sky.html'},
    'cna_west': {'name': 'CNA (K. Muzyka): Russian Forces in the Western Military District (2021), tabel 1: 104. ja 234. polgule kaks BMD-4/BTR-MDM pataljonikomplekti',
                 'url': 'https://apps.dtic.mil/sti/trecms/pdf/AD1145629.pdf'},
    'rdp_bmd4': {'name': 'Russian Defense Policy: New Airborne Armor Deliveries (25.06.2020), 234. polk 31 BMD-4M + 8 BTR-MDM',
                 'url': 'https://russiandefpolicy.com/2020/06/25/new-airborne-armor-deliveries'},
    'd24_bmd4': {'name': 'Defence24: Rosja – kolejny batalion desantu przezbrojony (234. polgu pataljon, 31 BMD-4M + 8 BTR-MDM)',
                 'url': 'https://defence24.pl/sily-zbrojne/rosja-kolejny-batalion-desantu-przezbrojony'},
    'shephard_bmd4': {'name': 'Shephard: Russian airborne troops continue recapitalisation (2018), 76. diviisi pataljon BMD-4M/BTR-MDM',
                      'url': 'https://www.shephardmedia.com/news/landwarfareintl/russian-airborne-troops-continue-recapitalisation/'},
    # rc172 (22.12.2026): seosed allüksustega
    'tta': {'name': 'Äpi TTA kirje (data/tta.js): masina otstarve või tüüpiline üksus vastab üksuse ülesandele ja ametikohtadele', 'url': ''},
    'grau_ad': {'name': 'L. Grau, C. Bartles. The Russian Way of War (FMSO, 2016), lk 268–270 (patareis kuus Strela-10)', 'url': 'https://ia800705.us.archive.org/0/items/The_Russian_Way_of_War_Force_Structure_Tactics_and_Moderniza/The_Russian_Way_of_War__Force_Structure_Tactics_and_Modernization_of_the_Russian_Ground_Forces_Dr._Lester_W._Grau_and_Charles_K._Bartles.pdf'},
    'grau_fc': {'name': 'L. Grau, C. Bartles. The Russian Way of War (FMSO, 2016), lk 251–252 (1V13 patarei, 1V15 pataljoni juures)', 'url': 'https://ia800705.us.archive.org/0/items/The_Russian_Way_of_War_Force_Structure_Tactics_and_Moderniza/The_Russian_Way_of_War__Force_Structure_Tactics_and_Modernization_of_the_Russian_Ground_Forces_Dr._Lester_W._Grau_and_Charles_K._Bartles.pdf'},
    'grau_sup': {'name': 'L. Grau, C. Bartles. The Russian Way of War (FMSO, 2016), lk 332–335, 350 (tagalarühmade masinad)', 'url': 'https://ia800705.us.archive.org/0/items/The_Russian_Way_of_War_Force_Structure_Tactics_and_Moderniza/The_Russian_Way_of_War__Force_Structure_Tactics_and_Modernization_of_the_Russian_Ground_Forces_Dr._Lester_W._Grau_and_Charles_K._Bartles.pdf'},
    'carnegie': {'name': 'Carnegie: Assessing Russian Military Adaptation in 2023 (ründeroodu UAV üksus: Mavic, Matrice, FPV)',
                 'url': 'https://carnegieendowment.org/research/2024/10/assessing-russian-military-adaptation-in-2023'},
    'balticsentinel': {'name': 'Baltic Sentinel: What Would Russian Drone Warfare Against a Baltic State Look Like? (FPV rühmad pataljonide juures)',
                       'url': 'https://balticsentinel.eu/8550803/analysis-what-would-russian-drone-warfare-against-a-baltic-state-look-like'},
    'fm10023': {'name': 'US Army FM 100-2-3 (1991), lk 4-22 (motolaskurpolgu keemiakaitserühm: RKhM)', 'url': 'https://www.scribd.com/document/45094375/'},
    'armyrec_mp': {'name': 'Army Recognition: Russian military police will receive 140 Patriot 4x4 patrol vehicles (2017)',
                   'url': 'https://www.armyrecognition.com/archives/archives-land-defense/land-defense-2017/russian-military-police-will-receive-140-patriot-4x4-patrol-vehicles'},
    'russiamil_vdv': {'name': 'Russian Military Reform: VDV (diviisi õhutõrjepolk: Strela-10, Igla, ZU-23-2)', 'url': 'https://russiamil.wordpress.com/tag/vdv/'},
    'wiki_verba': {'name': 'Wikipedia: 9K333 Verba (õhudessantväed)', 'url': 'https://en.wikipedia.org/wiki/9K333_Verba'},
    'defblog_barnaul': {'name': 'Defence Blog: Russian Airborne Troops received Barnaul-T', 'url': 'https://defence-blog.com/?p=33700'},
    'jamestown_vdv': {'name': 'Jamestown: An Assessment of the Russian Airborne Troops (2021): Tigr luureüksustes, kantav Kornet',
                      'url': 'https://jamestown.org/wp-content/uploads/2021/04/Jorgen-Russian-Airborne-Troops.pdf'},
    'jamestown_tanks': {'name': 'Jamestown: Russia Introduces Tank Units to Airborne Forces (76. diviisi tankipataljon, T-72B3)', 'url': 'https://jamestown.org/?p=79447'},
    'armyrec_237': {'name': 'Army Recognition: Russian Airborne Forces create airmobile units, part 2 (237. polk: BMD-4M, BTR-MDM)',
                    'url': 'https://www.armyrecognition.com/focus-analysis-conflicts/army/analysis-defense-and-security-industry/russian-airborne-forces-create-airmobile-units-part-2'},
    'armyrec_vdvew': {'name': 'Army Recognition (2015): Russian airborne units will receive EW systems (Pihkva jt: Infauna, Lorandit, Leer)',
                      'url': 'https://armyrecognition.com/focus-analysis-conflicts/army/armies-in-the-world/russian-army-airborne-units-will-receive-advanced-electronic-warfare-systems-end-of-2015-12610154'},
    'wiki_btrd': {'name': 'Wikipedia: BTR-D (656. pioneeripataljon: BTR-D, BMD-1KSh)', 'url': 'https://en.wikipedia.org/wiki/BTR-D'},
    'gs_vdv': {'name': 'GlobalSecurity: VDV Equipment (Tigr, Orlan-10)', 'url': 'https://www.globalsecurity.org/military/world/russia/vdv-equipment.htm'},
    'wiki_vdv': {'name': 'Wikipedia: Russian Airborne Forces (Orlan-10, Bumerang)', 'url': 'https://en.wikipedia.org/wiki/Russian_Airborne_Forces'},
    'grau_vdv': {'name': 'L. Grau, C. Bartles. The Russian Way of War: The History, Force Structure, and Tactics of the Russian Airborne Troops '
                         '(General Tadeusz Kościuszko Military University of Land Forces, 2026), lk 119–121 (76. õhuründediviisi koosseis)',
                 'url': ''},
}

# ---------------------------------------------------------------------------
# Masinate plokid (avalikud allikad, igal real ≥ 2 allikat)
def ifv(q):
    return [E('BMP-2', 'BMP-2', q, ['battleorder_bmp', 'grau', 'tradoc_ref'], alt='ifv'),
            E('BMP-3', 'BMP-3', q, ['battleorder_bmp', 'tradoc_ref'], alt='ifv'),
            E('BTR-82A', 'BTR-82A', q, ['battleorder_bmp', 'gs_49'], alt='ifv'),
            E('MT-LB', 'MT-LB', q, ['grau', 'battleorder_bmp', 'gs_49'], alt='ifv')]

ML_WEAPONS = [E('AK-74', 'AK-74M', None, ['battleorder_bmp', 'grau']),
              E('GP-25', 'GP-25', None, ['battleorder_bmp', 'grau']),
              E('PKM', 'PKM', None, ['battleorder_bmp', 'grau']),
              E('PKP Petšeneg', 'PKP „Pecheneg“ (6P41)', None, ['battleorder_bmp', 'cmbs']),
              E('RPG-7', 'RPG-7', None, ['battleorder_bmp', 'oocities'])]

def tanks(q):
    return [E('T-72', 'T-72', q, ['grau', 'janes_tank', 'natint_t72'], alt='tank'),
            E('T-80', 'T-80', q, ['janes_tank', 'janes_parade', 'armymil_losses'], alt='tank'),
            E('T-90M', 'T-90M', q, ['janes_tank', 'janes_parade', 'armymil_losses'], alt='tank')]

def howitzers(q):
    return [E('2S19 Msta-S', '2S19 Msta', q, ['grau', 'armyrec_art', 'tradoc_ref'], alt='how'),
            E('2S3 Akatsija', '2S3 Akatsiya', q, ['twz_art', 'gs_49'], alt='how')]

def mrl(q):
    return [E('BM-21 Grad', 'BM-21 Grad', q, ['grau', 'tradoc_ref', 'defence24_art'], alt='mrl'),
            E('2B17M Tornado-G', '2B17M Tornado-G', q, ['defence24_art', 'gs_58'], alt='mrl')]

MORTAR_120 = lambda q: [E('2B11/2S12', '2B11/2S12', q, ['grau', 'wiki_2s12', 'oocities', 'cmbs'])]
AGS17 = [E('AGS-17', 'AGS-17', None, ['grau', 'fmso_restr', 'oocities'])]
AGS17_ASSAULT = [E('AGS-17', 'AGS-17', None, ['euromaidan_assault', 'fmso_restr'])]
RPO = [E('RPO-A Šmel', 'RPO-A „Shmel“', None, ['fmso_restr', 'isw_assault'])]
METIS = [E('9K115 Metis-M1', 'AT-13 Saxhorn-2 (Metis-M1 / 9K115)', None, ['grau', 'battleorder_btr', 'oocities'])]
MANPADS = [E('9K38 Igla', 'Igla (9K38)', None, ['grau', 'tradoc_ref', 'armyrec_ad'], alt='manpads'),
           E('9K333 Verba', 'Verba (9K333)', None, ['grau', 'shephard_verba', 'armyrec_ad'], alt='manpads')]
RECON_VEH = [E('BRM-1K', 'BRM-1K', None, ['armyrec_brm', 'gs_brm']),
             E('GAZ-233014 Tigr', 'GAZ-233014/TIGR', None, ['defence24_recon', 'gs_recon2015'])]
RECON_UAV = [E('Orlan-10', 'Orlan-10', None, ['jamestown_uav', 'gs_recon2015']),
             E('Eleron-3', 'Eleron-3', None, ['jamestown_uav', 'gs_recon2015'])]
SNIPER = [E('SVD Dragunov', 'SVD „Dragunov“', None, ['jamestown_sniper', 'cmbs']),
          E('SVDM', 'SVDM', None, ['ie_sniper', 'armyrec_svdm']),
          E('SV-98', 'SV-98', None, ['defenceblog_sv98', 'athlon_sniper']),
          E('ASVK KORD', 'ASVK KORD', None, ['ie_sniper', 'armyrec_svdm'])]
KORNET_T = lambda q: [E('9P162 Kornet-T', '9P162 Kornet-T', q, ['grau', 'tradoc_ref'])]
RECON_VEH2 = [E('BRDM-2', 'BRDM-2 / BRDM-2M', None, ['grau_recon'])]
TAGALA_BN = [E('BREM-L', 'BREM-L', None, ['grau_mto']),
             E('REM-KL', 'REM-KL', None, ['grau_mto']),
             E('MTO-UB1', 'MTO-UB1', None, ['grau_mto']),
             E('Ural-4320', 'URAL-4320', None, ['grau_mto']),
             E('KamAZ-4350', 'KAMAZ-4350', None, ['grau_mto']),
             E('ATs-7,5-4320', 'ATs-7,5-4320', None, ['grau_mto'])]
ROAD_BRIDGE = [E('BAT-2', 'BAT-2', None, ['grau_eng', 'coldwargamer']),
               E('TMM-3', 'TMM-3', None, ['grau_eng', 'coldwargamer'])]
POLK_UAV = [E('Orlan-10', 'Orlan-10', None, ['natint_uav', 'jamestown_uav']),
            E('Eleron-3', 'Eleron-3', None, ['natint_uav', 'jamestown_uav'])]
ASSAULT_MORTAR = [E('2B14 Podnos', '2B14/2B24', None, ['eurasiantimes_assault', 'euromaidan_assault'], alt='assault_mortar'),
                  E('2B11', '2B11/2S12', None, ['eurasiantimes_assault', 'euromaidan_assault'], alt='assault_mortar')]
ASSAULT_SPG = [E('2S9 Nona-S', '2S9 Nona', None, ['eurasiantimes_assault', 'euromaidan_assault', 'isw_assault'])]
MED_CO = [E('BMM-3', 'BMM-3', None, ['armsnet_bmm', 'armyguide_bmm'])]
MINELAYERS = [E('GMZ-3', 'GMZ-3', '~2–3', ['fm2032', 'ebmil_eng']),
              E('UMZ', 'UMZ', '~3', ['fm2032', 'coldwargamer'])]

# rc172: seosed allüksustega. Allikas 'tta' = masina otstarve vastab üksuse ülesandele (ametikohad skeemil), otsest üksuse allikat ei ole.
FPV = [E('Upyr', 'Upyr', None, ['carnegie', 'balticsentinel', 'tta'], alt='fpv'),
       E('VT-40', 'VT-40', None, ['carnegie', 'balticsentinel', 'tta'], alt='fpv'),
       E('Knyaz Vandal Novgorodsky (KVN)', 'Knyaz Vandal Novgorodsky (KVN)', None, ['balticsentinel', 'tta'], alt='fpv')]
COPTER = [E('DJI Mavic 3', 'DJI Mavic 3', None, ['carnegie', 'tta'])]
BN_UAV = COPTER + FPV
INF_WEAPONS = [E('AK-74', 'AK-74M', None, ['grau']), E('PKM', 'PKM', None, ['grau']), E('RPG-7', 'RPG-7', None, ['grau'])]
RANGEFINDER = [E('LPR-1 Karalon-M', 'LPR-1', None, ['tta'], alt='lpr'), E('LPR-2 Anod', 'LPR-2', None, ['tta'], alt='lpr')]
TRUCKS = [E('Ural-4320', 'URAL-4320', None, ['grau_sup']), E('KamAZ-4350', 'KAMAZ-4350', None, ['grau_sup'])]
TRUCKS_CO = [E('Ural-4320', 'URAL-4320', None, ['grau_sup']), E('KamAZ-5350, 6x6', 'KAMAZ-5350, 6x6', None, ['tta'])]
TAGALA_SM = [E('MTO-UB1', 'MTO-UB1', None, ['grau_sup'])] + TRUCKS + [E('ATs-7,5-4320', 'ATs-7,5-4320', None, ['grau_sup'])]
FUEL = [E('ATs-7,5-4320', 'ATs-7,5-4320', None, ['grau_sup']), E('ATZ-7 5557', 'ATZ-7 5557', None, ['tta']),
        E('ATsG-5-4320', 'ATsG-5-4320', None, ['tta'])]
AMBUL = [E('UAZ-452', 'UAZ-452', None, ['tta'])]
AMBUL_TR = [E('MT-LB', 'MT-LB', None, ['tta'])] + AMBUL
AD_CP = [E('9S932-1 Barnaul-T', '9S932-1 Barnaul-T', None, ['tta'], alt='adcp'), E('9S482 PU-12', 'PU-12 (9S482)', None, ['tta'], alt='adcp')]

# PDF-i sidevahendid (siderühm). Q11: teise allika kast liidetakse põhiversiooniga.
def bn_signal(tank=False):
    first = E('T-62K', 'T-62', '1', kind='juhtimistank') if tank else E('BTR-80K', 'BTR-80', '1', kind='juhtimissoomuk')
    return [first,
            E('R-149MA1', 'R-149MA1', '1' if tank else '2', kind='juhtimis-sidesoomuk'),
            E('R-187P1 Azart', 'R-187-P1 Azart', '4', kind='raadiojaam'),
            E('R-168-5UN' if tank else 'R-168-5UN1', 'R-168-5UN Akveduk', '3', kind='raadiojaam')]


# ---------------------------------------------------------------------------
# Korduvad jaod
def uav_fpv(n=8):
    return [J('UAV jagu', 8, ['Jaoülem', 'Vanemoperaator', '4x Operaator', 'Operaator-pioneer', 'Sõidukijuht']),
            J('FPV jagu', 8, ['Jaoülem', 'Vanemoperaator', '4x Operaator', 'Operaator-pioneer', 'Sõidukijuht'])]

ML_JAGU = J('Motolaskurjagu', 9, ['Jaoülem*', 'Vanemlaskur', 'Meeskonnaliige', 'Granaadiheitur', 'Sihtur', 'Laskur',
                                   'Laskur-granaadiheituri abi', 'Vanemsõidukijuht', 'Sihtur'], k=3,
            note='Jalastuv meeskond 7, masina meeskond 2. *1. jao ülem on rühmaülema asetäitja.')

# ---------------------------------------------------------------------------
# 1. Motolaskurpataljon (lk 12–13)
runderood_bn = U('mlpat-runderood', 'Ründerood', 'ml', '15', 157, ru='Штурмовая рота',
    lead=[L('Ründeroodu juhtimine', 6, ['Rooduülem (kpt)', 'Rooduülema asetäitja (v-ltn)', 'Rooduülema asetäitja poliittöö alal (v-ltn)',
                                         'Rooduvanem (v-praportšik)', 'Velsker (praportšik)', 'Vanemraadiosidemees (kpr)'])],
    jaod=[J('Evakuatsioonijagu', 5, ['Jaoülem', '2x Sanitar', 'Juht-õde', 'Mehaanik-sõidukijuht'])],
    kids=[
        U('mlpat-runderood-runderuhm', 'Ründerühm', 'ml', '14', 19, k=5,
          staff=SL(['Rühmaülem (v-ltn)', 'Rühmaülema asetäitja (srs)']),
          jaod=[J('Ründejagu', 8, ['Jaoülem', 'Vanemlaskur', 'Sihtur', 'Meeskonnaliige', '3x Laskur', 'Laskur-pioneer']),
                J('Ründejagu', 9, ['Jaoülem', 'Vanemlaskur', 'Sihtur', 'Meeskonnaliige', 'Granaadiheitur', 'Sõidukijuht', 'Laskur',
                                   'Laskur-pioneer', 'Laskur-granaadiheituri abi'])]),
        U('mlpat-runderood-tuletoetus', 'Tuletoetusrühm', 'inf', '14', 39,
          staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Miinipildujajagu', 8, ['Jaoülem-miinipildujate ülem', 'Miinipildujate ülem', '2x Meeskonnaliige', '2x Vanemsihtur', '2x Sõidukijuht']),
                J('AGS-jagu', 6, ['Jaoülem', '2x Meeskonnaliige', '2x Sihtur', 'Sõidukijuht']),
                J('Tankitõrjejagu', 7, ['Jaoülem', '3x Vanemoperaator', '2x Operaator', 'Mehaanik-sõidukijuht']),
                J('Luurejagu', 6, ['Jaoülem', 'Vanemluuraja', 'Kuulipildur-luuraja', 'Täpsuslaskur-luuraja', 'Pioneer-luuraja-sõidukijuht', 'Sõidukijuht']),
                J('Leegiheitjate jagu', 5, ['Jaoülem', 'Vanemleegiheitur', '3x Leegiheitur']),
                J('Kuulipildujajagu', 6, ['Jaoülem', '2x Meeskonnaliige', '2x Sihtur', 'Sõidukijuht'])],
          eq=AGS17_ASSAULT + RPO),
        U('mlpat-runderood-uav', 'UAV rühm', 'uav', '14', 12,
          staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('UAV jagu', 4, ['Jaoülem-vanemoperaator', '2x Operaator', 'Sõidukijuht']),
                J('FPV jagu', 7, ['Jaoülem', '4x Operaator', 'Operaator-pioneer', 'Sõidukijuht'])]),
    ])

mlpat = U('mlpat', 'Motolaskurpataljon', 'ml', '16', 604, k=3, ru='Мотострелковый батальон',
    lead=[L('Pataljoni juhtimine', 4, ['Pataljoniülem (a-plk)', 'Pataljoniülema asetäitja (mjr)', 'Pataljoniülema asetäitja poliittöö alal (mjr)',
                                        'Pataljoniülema asetäitja relvastuse alal (mjr)']),
          L('Pataljoni staap', 3, ['Staabiülem-pataljoniülema asetäitja (mjr)', 'Staabiülema asetäitja (kpt)', 'Instruktor (srs)'])],
    kids=[
        U('mlpat-mlrood', 'Motolaskurrood', 'ml', '15', 94, k=3,
          lead=[L('Roodu juhtkond', 10, ['Rooduülem (kpt)', 'Rooduülema asetäitja poliittöö alal (v-ltn)', 'Vanemmehaanik (v-praportšik)',
                                          'Rooduvanem (v-praportšik)', 'Velsker (praportšik)', 'Jaoülem (srs)', 'Vanemsõidukijuht (kpr)',
                                          'Sihtur (rms)', 'Raadiosidemees (rms)', 'Operaator (rms)'])],
          eq=ifv('~10–11'),
          kids=[U('mlpat-mlrood-mlruhm', 'Motolaskurrühm', 'ml', '14', 28, k=3, staff=SL(['Rühmaülem (v-ltn)']),
                  jaod=[ML_JAGU], eq=ifv('~3') + ML_WEAPONS)]),
        runderood_bn,
        U('mlpat-miinipatarei', 'Miinipildujapatarei', 'mortar', '15', 45,
          staff=SL(['Patareiülem (kpt)', 'Patareivanem (v-praportšik)']),
          eq=MORTAR_120('~6–8'),
          kids=[U('mlpat-miinipatarei-ruhm', 'Miinipildujarühm', 'mortar', '14', None, k=2, nText='16 / 17',
                  note='1. rühmas 16, 2. rühmas 17 inimest. 1. rühma ülem on patarei vanemohvitser.',
                  jaod=[J('Miinipildujajagu', 5, ['Jaoülem**', 'Vanemsihtur', '2x Meeskonnaliige', 'Laskur'], k=3,
                          note='2. rühma 3. jaos on lisaks meister-meeskonnaliige. **1. jao ülem on rühmaülema asetäitja.')],
                  eq=MORTAR_120('~3')),
                U('mlpat-miinipatarei-juht', 'Juhtimisrühm', 'hq', '14', 10,
                  staff=SL(['Rühmaülem (v-ltn)', 'Vanemarvestaja (kpr)']),
                  jaod=[J('Suurtükiluure jagu', 4, ['Jaoülem', 'Luuraja', 'Kaugusmääraja', 'Sõidukijuht']),
                        J('Sidejagu', 4, ['Rühmaülema asetäitja-jaoülem', 'Vanemraadiosidemees', 'Raadiosidemees', 'Sõidukijuht-granaadiheitur'])])]),
        U('mlpat-ags', 'Automaatgranaadiheitjate rühm', 'ags', '14', 22,
          staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Granaadiheitjate jagu', 7, ['Jaoülem*', '2x Vanemsihtur', '2x Meeskonnaliige', 'Sihtur', 'Sõidukijuht'], k=3,
                  note='*1. jao ülem on rühmaülema asetäitja.')],
          eq=AGS17),
        U('mlpat-tt', 'Tankitõrjerühm', 'at', '14', 22,
          staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('TT-relv', 7, ['Jaoülem', '2x Vanemoperaator', '2x Operaator', 'Sihtur', 'Sõidukijuht'], k=3)],
          eq=METIS),
        U('mlpat-uav', 'UAV rühm', 'uav', '14', 19,
          staff=SL(['Rühmaülem (v-ltn)', 'Vanemoperaator (kpr)', 'Operaator (rms)']),
          jaod=uav_fpv()),
        U('mlpat-side', 'Siderühm', 'sig', '14', 13,
          staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Juhtimis-staabimasin (R-149MA1)', 4, ['Sidemees', 'Raadiosidemees', 'Mehaanik-raadiosidemees', 'Sõidukijuht-elektrik'], k=2),
                J('Sidejagu', 4, ['Jaoülem', 'Telefonioperaator', 'Sihtur', 'Sõidukijuht-granaadiheitur'])],
          eq=bn_signal()),
        U('mlpat-med', 'Meditsiinirühm', 'med', '14', 10,
          staff=SL(['Rühmaülem (v-ltn)', 'Velsker (praportšik)']),
          jaod=[J('Meditsiinijagu', 4, ['Jaoülem', 'Sanitar-instruktor', 'Sanitar', 'Vanemsanitar']),
                J('Evakuatsioonijagu', 4, ['Jaoülem', 'Vanemsanitar', 'Sanitar', 'Sõidukijuht-sanitar'])]),
        U('mlpat-tagala', 'Tagalarühm', 'sup', '14', 27,
          staff=SL(['Rühmaülem (v-praportšik)']),
          jaod=[J('Hooldus- ja remondijagu', 3, ['Jaoülem-vanemmeister', 'Vanemmehaanik-akude tehnik', 'Sõidukijuht']),
                J('Transpordijagu', 6, ['Jaoülem', 'Sõidukijuht-granaadiheitur', 'Sõidukijuht-pioneer', '2x Sõidukijuht-sidemees', 'Sõidukijuht']),
                J('Evakuatsioonijagu', 4, ['Jaoülem', 'Vanemmeister', '2x Sõidukijuht-meister']),
                J('Transpordijagu', 6, ['Jaoülem', '5x Sõidukijuht']),
                J('Toitlustusjagu', 7, ['Jaoülem', 'Vanemkokk', '3x Kokk', '2x Pagar'])],
          eq=TAGALA_BN),
    ])

# 2. Ründepataljon (lk 14)
rundepat = U('rundepat', 'Ründepataljon', 'assault', '16', 162, ru='Отряд (штурмовой)',
    lead=[L('Pataljoni juhtkond', 5, ['Pataljoniülem (a-plk)', 'Pataljoniülema asetäitja (mjr)', 'Pataljoniülema asetäitja poliittöö alal (mjr)',
                                       'Ohvitser (tulejuht) (v-ltn)', 'Luuraja-tulejuht (rms)'])],
    jaod=[J('Tankitõrjejagu', 3, ['Jaoülem', 'Vanemoperaator', 'Operaator']),
          J('Leegiheitjate jagu', 4, ['Jaoülem', '2x Leegiheitur', 'Sõidukijuht']),
          J('Luurejagu', 7, ['Jaoülem', 'Vanemluuraja', 'Luuraja', 'Luuraja-granaadiheitur', 'Luuraja-kuulipildur', 'Luuraja-snaiper', 'Sõidukijuht']),
          J('AGS-jagu', 6, ['Jaoülem', '2x Sihtur', '3x Meeskonnaliige']),
          J('Pioneerijagu', 5, ['Jaoülem', 'Vanempioneer', '2x Pioneer', 'Sõidukijuht']),
          J('Meditsiinijagu', 3, ['Jaoülem', 'Sanitar-instruktor', 'Sõidukijuht-sanitar'])],
    eq=AGS17_ASSAULT + RPO,
    kids=[
        U('rundepat-mlrood', 'Motolaskurrood', 'ml', '15', 93, ru='Мотострелковая рота отряда (штурмовой)',
          lead=[L('Motolaskurroodu juhtimine', 9, ['Rooduülem (kpt)', 'Rooduülema asetäitja poliittöö alal', 'Vanemtehnik', 'Rooduvanem',
                                                    'Velsker', 'Jaoülem', 'Vanemsõidukijuht', 'Sihtur', 'Sidemees'])],
          eq=[E('BMP-2', 'BMP-2', None, ['isw_assault', 'euromaidan_assault'])],
          kids=[U('rundepat-mlrood-ruhm', 'Motolaskurrühm', 'ml', '14', 28, k=3, staff=SL(['Rühmaülem (v-ltn)']),
                  jaod=[J('Motolaskurjagu', 9, ['Jaoülem*', 'Vanemlaskur', 'Granaadiheitur', 'Laskur-granaadiheituri abi', 'Laskur', 'Sihtur',
                                               'Meeskonnaliige', 'Sihtur', 'Sõidukijuht'], k=3, note='*1. jao ülem on rühmaülema asetäitja.')])]),
        U('rundepat-tank', 'Tankirühm', 'armor', '14', 9,
          jaod=[J('Tanki meeskond', 3, ['Tankikomandör/rühmaülem (1. tank)', 'Sihtur-operaator', 'Vanemmehaanik-tankijuht'], k=3)],
          eq=[E('T-72', 'T-72', '~3', ['isw_assault', 'euromaidan_assault'])]),
        U('rundepat-miini', 'Miinipildujarühm', 'mortar', '14', 17, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Relvameeskond', 4, ['Relva ülem', 'Vanemsihtur', 'Sõidukijuht', 'Meeskonnaliige'], k=4)],
          eq=ASSAULT_MORTAR),
        U('rundepat-liikur', 'Liikursuurtükirühm', 'spg', '14', 10, staff=SL(['Rühmaülem (v-ltn)', 'Sõidukijuht']),
          jaod=[J('Relvameeskond', 4, ['Relva ülem*', 'Meeskonnaliige**', 'Vanemsihtur', 'Mehaanik-sõidukijuht'], k=2,
                  note='*1. relva ülem on rühmaülema asetäitja. **2. relvameeskonna meeskonnaliige on granaadiheitur.')],
          eq=ASSAULT_SPG),
    ])

# 3. Laskurpataljon (reserv) (lk 15)
laskurpat = U('laskurpat', 'Laskurpataljon (reserv)', 'reserve', '16', 365, ru='Стрелковый батальон (резервный)',
    lead=[L('Laskurpataljoni juhtimine', 3, ['Pataljoniülem (plk/a-plk)', 'Pataljoniülema asetäitja (mjr)', 'Pataljoniülema asetäitja poliittöö alal (mjr)']),
          L('Staap', 2, ['Staabiülem-pataljoniülema asetäitja (mjr)', 'Staabiülema asetäitja (kpt)'])],
    kids=[U('laskurpat-rood', 'Laskurrood', 'reserve', '15', 120, k=3,
            lead=[L('Laskurroodu juhtimine', 4, ['Rooduülem (kpt)', 'Rooduülema asetäitja poliittöö alal (v-ltn)', 'Rooduvanem (v-praportšik)',
                                                 'Sanitar-instruktor (kpr)'])],
            kids=[U('laskurpat-rood-ruhm', 'Laskurrühm', 'reserve', '14', 29, k=4,
                    staff=SL(['Rühmaülem (v-ltn)', 'Rühmaülema asetäitja (srs)']),
                    jaod=[J('Laskurjagu', 9, ['Jaoülem', 'Sihtur', 'Meeskonnaliige', 'Vanemlaskur', '3x Laskur', 'Granaadiheitur',
                                              'Laskur-granaadiheituri abi'], k=3)])])])

# 4. Tankipataljon (lk 16)
tankipat = U('tankipat', 'Tankipataljon', 'armor', '16', 165, ru='Танковый батальон (ТБ)',
    lead=[L('Pataljoni juhtimine', 2, ['Pataljoniülem (a-plk)', 'Pataljoniülema asetäitja relvastuse alal (mjr)']),
          L('Staap', 3, ['Staabiülem-pataljoniülema asetäitja (mjr)', 'Staabiülema asetäitja (kpt)', 'Instruktor (srs)'])],
    eq=tanks('~31'),
    kids=[
        U('tankipat-rood', 'Tankirood', 'armor', '15', 33, k=3,
          lead=[L('Tankiroodu juhtimine', 6, ['Rooduülem (kpt)', 'Rooduülema asetäitja relvastuse alal (v-ltn)', 'Rooduvanem (v-praportšik)',
                                               'Tanki ülem (komandör) (v-srs)', 'Sanitar-instruktor (kpr)', 'Vanemmehaanik-sõidukijuht (kpr)'])],
          eq=tanks('~10'),
          kids=[U('tankipat-rood-ruhm', 'Tankirühm', 'armor', '14', 9, k=3,
                  staff=SL(['Rühmaülem (v-ltn)', 'Vanemmehaanik-sõidukijuht (kpr)', 'Sihtur-operaator (kpr)',
                            'Tanki komandör (v-srs)', 'Mehaanik-sõidukijuht (rms)', 'Sihtur-operaator (kpr)',
                            'Tanki komandör (v-srs)', 'Mehaanik-sõidukijuht (rms)', 'Sihtur-operaator (kpr)']),
                  eq=tanks('~3'))]),
        U('tankipat-uav', 'UAV rühm', 'uav', '14', 19,
          staff=SL(['Rühmaülem (v-ltn)', 'Vanemoperaator (kpr)', 'Operaator (rms)']), jaod=uav_fpv()),
        U('tankipat-side', 'Siderühm', 'sig', '14', 10,
          staff=SL(['Sideülem-rühmaülem (v-ltn)', 'Tanki komandör (v-srs)', 'Vanemmehaanik-sõidukijuht (kpr)']),
          jaod=[J('R-149MA1 masin', 3, ['Raadiojaama ülem (kpr)', 'Mehaanik-sidemees', 'Sõidukijuht-elektrik']),
                J('Sidejagu', 4, ['Jaoülem (srs)', 'Vanemsidemees-granaadiheitur', 'Sidemees', 'Sõidukijuht-elektrik'])],
          eq=bn_signal(tank=True)),
        U('tankipat-tagala', 'Tagalarühm', 'sup', '14', 28, staff=SL(['Rühmaülem (v-praportšik)']),
          jaod=[J('Evakuatsioonijagu', 4, ['Jaoülem', 'Vanemmeister', '2x Mehaanik-sõidukijuht']),
                J('Remondijagu', 3, ['Jaoülem-vanemmeister (kütus)', 'Vanemmehaanik (elektrik, elektroonika)-akumehaanik', 'Sõidukijuht-rehviparandaja']),
                J('1. transpordijagu', 8, ['Jaoülem', 'Vanemsõidukijuht', '3x Sõidukijuht', 'Sõidukijuht-granaadiheitur', '2x Sõidukijuht-pioneer']),
                J('2. transpordijagu', 7, ['Jaoülem', 'Vanemsõidukijuht-pioneer', '4x Sõidukijuht', 'Sõidukijuht-sidemees']),
                J('Toitlustusjagu', 5, ['Jaoülem', '2x Kokk', '2x Pagar'])]),
        U('tankipat-med', 'Meditsiinipunkt', 'med', None, 4,
          staff=SL(['Meditsiinipunkti ülem-velsker (praportšik)', 'Sanitar-instruktor', 'Sanitar', 'Sõidukijuht-sanitar'])),
    ])

# 5. Suurtükipataljon (lk 17)
def gun(n, lst, k=1, note=None):
    return J(n, None, lst, k=k, note=note)

suurtukipat = U('suurtukipat', 'Suurtükipataljon', 'spg', '16', 229, ru='Гаубичный артиллерийский дивизион (гадн)',
    lead=[L('Pataljoni juhtimine', 4, ['Pataljoniülem (a-plk)', 'Pataljoniülema asetäitja poliittöö alal (mjr)',
                                        'Pataljoniülema asetäitja relvastuse alal (mjr)', 'Velsker (praportšik)']),
          L('Pataljoni staap', 3, ['Staabiülem-pataljoniülema asetäitja (mjr)', 'Luureülem (v-ltn)', 'Instruktor (srs)'])],
    eq=howitzers('~18'),
    kids=[
        U('suurtukipat-patarei', 'Suurtükipatarei', 'spg', '15', 62, k=3,
          staff=SL(['Patareiülem (kpt)', 'Patareivanem (praportšik)']),
          eq=howitzers('~6'),
          kids=[
            U('suurtukipat-patarei-r1', '1. suurtükirühm', 'spg', '14', 26,
              staff=SL(['Rühmaülem-patarei vanemohvitser (v-ltn)']),
              jaod=[J('1. ja 2. relv', 7, ['Relvaülem*', '4x Meeskonnaliige', 'Vanemsihtur', 'Sõidukijuht'], k=2,
                      note='*1. relva ülem on rühmaülema asetäitja.'),
                    J('3. relv', 7, ['Relvaülem', '3x Meeskonnaliige', 'Meeskonnaliige-granaadiheitur', 'Vanemsihtur', 'Sõidukijuht']),
                    J('Patarei vanemohvitseri juhtimisjagu', 4, ['Jaoülem-arvestaja', 'Vanemsidemees', 'Operaator-topograaf', 'Sõidukijuht-elektrik'])],
              eq=howitzers('~3')),
            U('suurtukipat-patarei-r2', '2. suurtükirühm', 'spg', '14', 24,
              staff=SL(['Rühmaülem (v-ltn)']),
              jaod=[J('1. ja 2. relv', 8, ['Relvaülem*', 'Vanemsihtur', '4x Meeskonnaliige', '2x Sõidukijuht'], k=2,
                      note='*1. relva ülem on rühmaülema asetäitja.'),
                    J('3. relv', 7, ['Relvaülem', 'Vanemsihtur', '2x Meeskonnaliige', 'Meeskonnaliige-granaadiheitur', 'Meeskonnaliige-meister', 'Sõidukijuht'])],
              eq=howitzers('~3')),
            U('suurtukipat-patarei-juht', 'Patarei juhtimisrühm', 'hq', '14', 10,
              staff=SL(['Rühmaülem (v-ltn)']),
              jaod=[J('Juhtimisjagu (patarei komandör)', 4, ['Jaoülem-topogeodeet', 'Vanemluuraja-mõõdistaja', 'Sidemees', 'Sõidukijuht-elektrik']),
                    J('Juhtimisjagu', 5, ['Jaoülem-rühmaülema asetäitja', 'Vanemsidemees-granaadiheitur', 'Luuraja', 'Sidemees', 'Sõidukijuht'])])]),
        U('suurtukipat-juht', 'Pataljoni juhtimisrühm', 'hq', '14', 20, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Suurtükiluurejagu', 4, ['Jaoülem', 'Operaator-luuraja', 'Operaator-topogeodeet', 'Mehaanik-sõidukijuht']),
                J('Juhtimisjagu (pataljoniülem)', 4, ['Jaoülem-topogeodeet', 'Vanemluuraja-mõõdistaja', 'Vanemsidemees', 'Sõidukijuht-elektrik']),
                J('Juhtimisjagu (pataljoni staap)', 5, ['Jaoülem', 'Mehaanik-sidemees', 'Arvestaja', 'Sidemees', 'Sõidukijuht-elektrik']),
                J('Juhtimisjagu', 6, ['Jaoülem-rühmaülema asetäitja', 'Vanemluuraja', 'Vanemsidemees', 'Luuraja-granaadiheitur', 'Kaugusmõõtja', 'Sõidukijuht-elektrik'])]),
        U('suurtukipat-tagala', 'Tagalarühm', 'sup', '14', 16, staff=SL(['Rühmaülem (praportšik)']),
          jaod=[J('Hooldusjagu', 4, ['Jaoülem (kütus)', 'Vanemmehaanik (elekter, elektroonika)', 'Treial (remont)', 'Sõidukijuht-rehviparandaja']),
                J('Transpordijagu', 5, ['Jaoülem', '3x Sõidukijuht', 'Sõidukijuht-pioneer']),
                J('Toitlustusjagu', 6, ['Jaoülem', '3x Kokk', '2x Pagar'])]),
    ])

# 6. Reaktiivsuurtükipatarei (lk 18)
RELV_R1 = J('1. relv', 5, ['Masina ülem-rühmaülema asetäitja (srs)', 'Vanemsihtur', 'Vanemsõidukijuht-laadija', '2x Meeskonnaliige'])
RELV_R2 = J('2. relv', 5, ['Masina ülem', 'Vanemsihtur', 'Sõidukijuht-laadija', '2x Meeskonnaliige'])
reaktiiv = U('reaktiiv', 'Reaktiivsuurtükipatarei', 'mrl', '15', 43, ru='Реактивная артиллерийская батарея (реаб)',
    staff=SL(['Patareiülem (kpt)', 'Patareivanem (v-praportšik)']),
    eq=mrl('~4–6'),
    kids=[
        U('reaktiiv-r1', '1. reaktiivsuurtükirühm', 'mrl', '14', 14, staff=SL(['Rühmaülem-patarei vanemohvitser (v-ltn)']),
          jaod=[RELV_R1, RELV_R2, J('Juhtimisjagu (patarei vanemohvitseri)', 3, ['Jaoülem-arvestaja', 'Operaator-topogeodeet', 'Sõidukijuht-elektrik'])],
          eq=mrl('~2')),
        U('reaktiiv-r2', '2. reaktiivsuurtükirühm', 'mrl', '14', 19, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[RELV_R1, RELV_R2, J('Veojagu', 8, ['Jaoülem', 'Vanemsõidukijuht-laadija', '6x Sõidukijuht-laadija'])],
          eq=mrl('~2')),
        U('reaktiiv-juht', 'Juhtimisrühm (rooduülema)', 'hq', '14', 8, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Juhtimisjagu (rooduülema)', 3, ['Jaoülem-topogeodeet', 'Vanemluuraja-kaugusmääraja', 'Sõidukijuht-elektrik']),
                J('Juhtimisjagu', 4, ['Jaoülem-luuraja', 'Luuraja', 'Sidemees', 'Sõidukijuht'])]),
    ])

# 7. Luurerood (lk 19)
luurerood = U('luurerood', 'Luurerood', 'recon', '15', 80, ru='Разведывательная рота (РР)',
    lead=[L('Luureroodu juhtkond', 8, ['Rooduülem (kpt)', 'Vanemtehnik (v-praportšik)', 'Rooduvanem (v-praportšik)', 'Sanitar-instruktor (kpr)',
                                        'Vanemluuraja-operaator (kpr)', 'Vanemsõidukijuht (kpr)', 'Luuraja-sidemees (rms)', 'Sihtur (rms)'])],
    eq=RECON_VEH + RECON_VEH2,
    kids=[
        U('luurerood-ruhm', 'Luurerühm', 'recon', '14', 15, k=3, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Luurejagu', 7, ['Jaoülem (srs)', 'Vanemluuraja', 'Luuraja-granaadiheitur', 'Luuraja-kuulipildur', 'Luuraja-snaiper', 'Sihtur', 'Sõidukijuht'], k=2)]),
        U('luurerood-uav', 'UAV rühm (löögi)', 'uav', '14', 27, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Luure-löögi UAV jagu', 8, ['Jaoülem (srs)', 'Vanemoperaator', '4x Operaator', 'Operaator-pioneer', 'Sõidukijuht']),
                J('FPV-drooni jagu', 6, ['Jaoülem (srs)', 'Vanemoperaator', '2x Operaator', 'Operaator-pioneer', 'Sõidukijuht'], k=3)],
          eq=RECON_UAV),
    ])

# 8. Snaiprirood (lk 19)
snaiprirood = U('snaiprirood', 'Snaiprirood', 'sniper', '15', 45, ru='Стрелковая рота (снайперов) (СР(СН))',
    staff=SL(['Rooduülem (kpt)', 'Rooduvanem (v-praportšik)']),
    eq=SNIPER,
    kids=[
        U('snaiprirood-laskur', 'Laskurrühm (snaiper)', 'sniper', '14', 14, k=2, staff=SL(['Rühmaülem (v-ltn)', 'Sõidukijuht (rms)']),
          jaod=[J('Laskurjagu (snaiper)', 6, ['Jaoülem*', '2x Vanemsnaiper', '3x Snaiper'], k=2, note='*1. jao ülem on rühmaülema asetäitja.')]),
        U('snaiprirood-ml', 'Motolaskurrühm (snaiper, spetsiaalne)', 'sniper', '14', 15, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Motolaskurjagu (snaiper, spetsiaalne)', 7, ['Jaoülem*', '2x Vanemsnaiper', '3x Snaiper', 'Mehaanik-sõidukijuht'], k=2,
                  note='*1. jao ülem on rühmaülema asetäitja.')]),
    ])

# 9. Juhtimisrood (lk 20). Q11: teise allika kastide sidevahendid on liidetud põhiversiooniga.
STAABIMASIN = ['Raadiojaama ülem (kpr)', 'Mehaanik-raadiosidemees', 'Sõidukijuht-elektrik']
R166 = J('Raadiojaam R-166-0,5', 4, ['Raadiojaama ülem (srs)', 'Vanemraadiosidemees', 'Raadiosidemees', 'Sõidukijuht-elektrik'])
juhtimisrood = U('juhtimisrood', 'Juhtimisrood', 'hq', '15', 81, ru='Рота управления (РУ)',
    lead=[L('Juhtimisroodu juhtimine', 6, ['Rooduülem (kpt)', 'Rooduülema asetäitja poliittöö alal (v-ltn)', 'Rooduvanem (v-praportšik)',
                                            'Tehnik (praportšik)', 'Sanitar-instruktor (kpr)', 'Operaator (rms)'])],
    kids=[
        U('juhtimisrood-jp', 'Juhtimisrühm (juhtimispunkt)', 'hq', '14', 33, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Satelliidisidejaam R-441-0', 4, ['Tehnik (praportšik)', 'Vanemmehaanik', 'Mehaanik', 'Sõidukijuht-elektrik']),
                R166,
                J('Juhtimis-staabimasin (R-149AKSh-2)', 3, STAABIMASIN),
                J('1.–4. juhtimis-staabimasin', 3, STAABIMASIN, k=4),
                J('Aparaat P-240I', 5, ['Aparaadi ülem (praportšik)', 'Vanemmehaanik-sidemees', 'Mehaanik-sidemees', 'Mehaanik', 'Sõidukijuht-elektrik']),
                J('Mobiilne automatiseeritud aparaat', 2, ['Aparaadi ülem (srs)', 'Sõidukijuht-elektrik'], k=2)],
          eq=[E('R-441-0 Liven', 'R-441-0 Liven', '1', kind='satelliidisidejaam'),
              E('R-166-0,5', 'R-166-0,5', '1', kind='raadiojaam'),
              E('R-149MA1', 'R-149MA1', '4', kind='juhtimis-staabimasin'),
              E('R-168-5UN', 'R-168-5UN Akveduk', '5', kind='raadiojaam'),
              E('R-187P1 Azart', 'R-187-P1 Azart', '1', kind='raadiojaam'),
              E('Ural-43206', 'URAL-43206', '1', kind='veoauto')]),
        U('juhtimisrood-ejp', 'Juhtimisrühm (eesmine juhtimispunkt)', 'hq', '14', 20, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[R166,
                J('Juhtimis-staabimasin R-149MA1', 3, STAABIMASIN),
                J('Kantava satelliitsideseadme jagu', 4, ['Jaoülem (srs)', '3x Mehaanik']),
                J('Kantava sideseadme jagu', 6, ['Jaoülem (srs)', '4x Raadiosidemees', 'Sõidukijuht-raadiosidemees']),
                J('Aparaat P-391P1M', 2, ['Infovahetuspunkti ülem', 'Sõidukijuht-ekspediitor'])],
          eq=[E('R-166-0,5', 'R-166-0,5', '1', kind='raadiojaam'),
              E('R-149MA1', 'R-149MA1', '1', kind='juhtimis-staabimasin')]),
        U('juhtimisrood-komandant', 'Komandandirühm', 'fp', '14', 22, staff=SL(['Rühmaülem (v-praportšik)']),
          jaod=[J('Komandandijagu', 8, ['Jaoülem* (srs)', '3x Reguleerija', 'Reguleerija-sihtur', '2x Reguleerija-raadiotelefonist', 'Sõidukijuht-reguleerija'], k=2,
                  note='*1. jao ülem on rühmaülema asetäitja.'),
                J('Transpordijagu', 5, ['Jaoülem (srs)', '2x Sõidukijuht', 'Sõidukijuht-granaadiheitur', 'Sõidukijuht-elektrik'])]),
    ])

# 10. Väiksemad polgu üksused (lk 25)
sv_juht = U('svjuht', 'Suurtükiväe juhtimisrühm', 'fahq', '14', 8, ru='Взвод управления (начальника артиллерии) (вуна)',
    staff=SL(['Rühmaülem (v-ltn)']),
    jaod=[J('Suurtükiluurejagu', 4, ['Jaoülem-kaugusmääraja', 'Mehaanik-sõidukijuht', 'Operaator-luuraja', 'Operaator-topograaf']),
          J('Juhtimisjagu', 3, ['Jaoülem', 'Sõidukijuht-sidemees', 'Sidemees-granaadiheitur'])])

ttpatarei = U('ttpatarei', 'Tankitõrjepatarei', 'at', '15', 24, ru='Батарея противотанковых управляемых ракет (ПТУР)',
    staff=SL(['Patareiülem (kpt)', 'Patareivanem (v-praportšik)']),
    jaod=[J('Juhtimisjagu', 4, ['Jaoülem-sidemees', 'Kaugusmõõtja', 'Mehaanik-sõidukijuht', 'Sõidukijuht'])],
    eq=KORNET_T('~6–9'),
    kids=[U('ttpatarei-ruhm', 'Tankitõrjerühm', 'at', '14', 6, k=3,
            jaod=[J('Tankitõrjejagu', 2, ['Rühmaülem/jaoülem', 'Mehaanik-sõidukijuht-operaator'], k=3,
                    note='Kaheliikmeline tankitõrjesoomuk.')],
            eq=KORNET_T('~3'))])

otpatarei = U('otpatarei', 'Õhutõrjepatarei', 'ad', '15', 58, ru='Зенитная ракетная батарея (зрбатр)',
    staff=SL(['Patareiülem (kpt)', 'Patareivanem (v-praportšik)']),
    jaod=[J('Arvestuskeskus', 4, ['Ülem', 'Vanemoperaator', 'Operaator-telefonist', 'Mehaanik-juht-elektrik'])],
    eq=MANPADS,
    kids=[U('otpatarei-ruhm', 'Õhutõrjerühm', 'ad', '14', 13, k=4, staff=SL(['Rühmaülem (v-ltn)']),
            jaod=[J('Relvajagu', 4, ['Jaoülem*', '2x Laskur-õhutõrjur', 'Mehaanik-sõidukijuht'], k=3, note='*1. jao ülem on rühmaülema asetäitja.')],
            eq=MANPADS)])

pioneerirood = U('pioneerirood', 'Pioneerirood', 'eng', '15', 66, ru='Инженерно-саперная рота (ИСР)',
    lead=[L('Pioneeriroodu juhtimine', 6, ['Rooduülem (kpt)', 'Rooduvanem (v-praportšik)', 'Vanemtehnik (v-praportšik)', 'Sanitar-instruktor (kpr)',
                                            'Sihtur (rms)', 'Sõidukijuht-sidemees (rms)'])],
    kids=[
        U('pioneerirood-pioneer', 'Pioneerirühm', 'eng', '14', 21, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Pioneerijagu', 10, ['Jaoülem', 'Vanempioneer', '4x Pioneer', 'Pioneer-mehaanik', 'Sihtur', 'Sõidukijuht-elektrik', 'Sõidukijuht']),
                J('Tõkestusjagu', 6, ['Jaoülem-rühmaülema asetäitja', 'Masinaülem', '3x Mehaanik-sõidukijuht', 'Paigaldise ülem']),
                J('Pioneeritehnikajagu', 4, ['Jaoülem', 'Elektripaigaldise ülem', 'Ekskavaatori juht', 'Sõidukijuht'])]),
        U('pioneerirood-tokestus', 'Tõkestusrühm', 'eng', '14', 13, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Tõkestusjagu', 4, ['Jaoülem-lahingumasina ülem*', 'Mehaanik-sõidukijuht', 'Operaator', 'Sõidukijuht'], k=3,
                  note='*1. jao ülem on rühmaülema asetäitja.')],
          eq=MINELAYERS),
        U('pioneerirood-tee', 'Tee-ehitusrühm', 'eng', '14', 12, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Tee-ehitusjagu', 4, ['Jaoülem-rühmaülema asetäitja', 'Vanemsõidukijuht', '2x Mehaanik-sõidukijuht']),
                J('Mehhaniseeritud sillaehitusjagu', 7, ['Jaoülem-sõidukijuht', 'Vanempioneer', '2x Pioneer', 'Vanemsõidukijuht', '2x Mehaanik-sõidukijuht'])],
          eq=ROAD_BRIDGE),
        U('pioneerirood-tehnika', 'Tehnikarühm', 'eng', '14', 14, staff=SL(['Rühmaülem (v-ltn)']),
          jaod=[J('Pioneeri-positsioonijagu', 6, ['Jaoülem', 'Elektripaigaldise ülem', 'Mehaanik-sõidukijuht', '2x Sõidukijuht', 'Sõidukijuht-elektrik']),
                J('Filtreerimisjaam', 3, ['Jaama ülem', 'Mehaanik', 'Sõidukijuht-motorist']),
                J('Transpordijagu', 4, ['Jaoülem', '2x Sõidukijuht', 'Sõidukijuht-kraanajuht'])]),
    ])

tbk = U('tbk', 'TBK-kaitse rühm', 'cbrn', '14', 13, ru='Взвод радиационной, химической и биологической защиты (врхбз)',
    staff=SL(['Rühmaülem (v-ltn)']),
    jaod=[J('TBK jagu', 3, ['Jaoülem*', 'Keemik', 'Sõidukijuht-keemik'], k=2, note='*1. jao ülem on rühmaülema asetäitja.'),
          J('Gaasidevastane jagu', 6, ['Jaoülem', 'Vanemkeemik', 'Keemik', '2x Sõidukijuht-keemik'])])

HOOLDUS = J('Tehniline hooldusjagu', 3, ['Jaoülem-vanemmeister (kütusesüsteemid)', 'Vanemmehaanik', 'Sõidukijuht-rehviparandaja'])
remondirood = U('remondirood', 'Remondirood', 'maint', '15', 78, ru='Ремонтная рота (РЕМ.р)',
    lead=[L('Remondiroodu juhtimine', 4, ['Rooduülem (kpt)', 'Rooduülema asetäitja poliittöö alal (v-ltn)', 'Rooduvanem (v-praportšik)',
                                           'Sõidukijuht-sidemees (rms)'])],
    kids=[
        U('remondirood-soomus', 'Soomustehnika remondirühm', 'maint', '14', 20, staff=SL(['Rühmaülem (v-praportšik)']),
          jaod=[J('Evakuatsioonijagu', 4, ['Jaoülem-rühmaülema asetäitja', 'Vanemmeister', '2x Mehaanik-sõidukijuht']),
                J('Soomusmasinate remondijagu', 4, ['Jaoülem-vanemmeister (kütusesüsteemid)', 'Vanemmeister', 'Meister (elekter ja elektroonika)',
                                                    'Sõidukijuht-elektrik'], k=3),
                HOOLDUS]),
        U('remondirood-auto', 'Autotehnika remondirühm', 'maint', '14', 18, staff=SL(['Rühmaülem (v-praportšik)']),
          jaod=[J('Evakuatsioonijagu', 6, ['Jaoülem', '2x Vanemmeister', '3x Sõidukijuht-meister']),
                J('Autotehnika remondijagu', 4, ['Jaoülem', '2x Meister', 'Sõidukijuht-lukksepp'], k=2),
                HOOLDUS]),
        U('remondirood-eri', 'Eritööde remondirühm', 'maint', '14', 14, staff=SL(['Rühmaülem (v-praportšik)']),
          jaod=[J('Eritööde jagu (remondi- ja keevitustööd)', 7, ['Jaoülem', 'Mehaanik-plekksepp-sepp', 'Keevitaja', 'Lukksepp', 'Sõidukijuht-keevitaja',
                                                                 'Sõidukijuht-tisler', 'Sõidukijuht-survesüsteemid']),
                J('Elektriseadmete ja akude jagu', 6, ['Jaoülem', 'Vanemmeister-akude tehnik', 'Meister-akude tehnik', 'Meister-elektrik',
                                                      'Sõidukijuht-akude tehnik', 'Sõidukijuht-elektrik'])]),
        U('remondirood-relv', 'Relvastuse remondirühm', 'maint', '14', 22, staff=SL(['Rühmaülem (v-praportšik)']),
          jaod=[J('Remondijagu (suurtükid ja JTTRK)', 9, ['Jaoülem-rühmaülema asetäitja', 'Vanemmeister', '3x Meister', 'Lukksepp', '2x Sõidukijuht-elektrik',
                                                         'Sõidukijuht-tisler']),
                J('Remondijagu (akud sihikutele ja suurtükiseadmetele)', 3, ['Jaoülem', 'Meister', 'Sõidukijuht-elektrik (akud)']),
                J('Remondijagu (suurtükid ja tankirelvad)', 3, ['Jaoülem', 'Meister', 'Sõidukijuht-elektrik (akud)']),
                J('Tehnilise luure jagu', 6, ['Jaoülem', '2x Vanemmeister', '3x Sõidukijuht-meister'])]),
    ])

tagalarood = U('tagalarood', 'Tagalarood', 'sup', '15', 113, ru='Рота материального обеспечения (РМО)',
    staff=SL(['Rooduülem (kpt)', 'Rooduülema asetäitja poliittöö alal (v-ltn)', 'Rooduvanem (v-praportšik)']),
    kids=[
        U('tagalarood-moon', 'Autorühm (laskemoona juurdevedu)', 'trans', '14', 16, staff=SL(['Rühmaülem (v-praportšik)']),
          jaod=[J('1. autojagu', 8, ['Jaoülem*', 'Vanemsõidukijuht', 'Vanemsõidukijuht-raadiosidemees', '5x Sõidukijuht'], note='*1. jao ülem on rühmaülema asetäitja.'),
                J('2. transpordijagu', 7, ['Jaoülem', '5x Sõidukijuht', 'Sõidukijuht-granaadiheitur'])]),
        U('tagalarood-kytus', 'Autorühm (kütuse juurdevedu)', 'trans', '14', 32, staff=SL(['Rühmaülem (v-praportšik)']),
          jaod=[J('Kütusejagu', 10, ['Jaoülem*', 'Vanemsõidukijuht-pioneer', '7x Sõidukijuht', 'Sõidukijuht-pioneer'], k=2, note='*1. jao ülem on rühmaülema asetäitja.'),
                J('Kütusejagu', 11, ['Jaoülem', 'Vanemsõidukijuht-pioneer', '7x Sõidukijuht', 'Sõidukijuht-pioneer', 'Sõidukijuht-granaadiheitur', 'Sõidukijuht-sidemees'])]),
        U('tagalarood-toit', 'Autorühm (toit, riided, sõjaväevarustus)', 'trans', '14', 20, staff=SL(['Rühmaülem (v-praportšik)']),
          jaod=[J('Autojagu', 7, ['Jaoülem*', '2x Sõidukijuht', '2x Sõidukijuht-kokk', '2x Sõidukijuht-pagar'], k=2, note='*1. jao ülem on rühmaülema asetäitja.'),
                J('Autojagu', 5, ['Jaoülem', 'Sõidukijuht-granaadiheitur', 'Sõidukijuht-sidemees', '2x Sõidukijuht'])]),
        U('tagalarood-majandus', 'Majandusrühm', 'sup', '14', 34,
          staff=SL(['Rühmaülem (v-praportšik)', 'Operaator (soojusjaam) (rms)', 'Elektrik-motorist (generaator) (rms)']),
          jaod=[J('Autojagu', 9, ['Jaoülem', 'Vanemsõidukijuht', 'Sõidukijuht', '4x Sõidukijuht-kokk', 'Sõidukijuht-granaadiheitur', 'Sõidukijuht-sidemees']),
                J('Autojagu', 7, ['Jaoülem', 'Vanemsõidukijuht', '5x Sõidukijuht']),
                J('Väliköögijagu', 6, ['Jaoülem', 'Vanemkokk', '3x Kokk', 'Kokk-pagar']),
                J('Väliköögijagu', 5, ['Jaoülem', '3x Kokk', 'Kokk-pagar']),
                J('Riideparanduse töökoda', 4, ['Töökoja ülem', '2x Rätsep', 'Kingsepp'])]),
        U('tagalarood-laod', 'Laod', 'sup', None, 6, staff=SL(['3x Laoülem', 'Laojuhataja (sõjaväevarustus)', '2x Laojuhataja'])),
        U('tagalarood-reserv', 'Reservladu', 'sup', None, 2, staff=SL(['Laojuhataja (sõjaväevarustus)', 'Laojuhataja'])),
    ])

meditsiinirood = U('meditsiinirood', 'Meditsiinirood', 'med', '15', 57, ru='Медицинская рота (МР)',
    note='50 voodikohta.',
    eq=MED_CO,
    staff=SL(['Rooduülem-arst-spetsialist (meditsiiniteenistuse kapten)', 'Rooduvanem (v-praportšik)', 'Vanemtehnik (v-praportšik)',
              'Meditsiinistatistik (spetsialist)']),
    kids=[
        U('meditsiinirood-triaaz', 'Vastuvõtu- ja triaažirühm', 'med', '14', 11, staff=SL(['Rühmaülem (meditsiiniteenistuse v-ltn)']),
          jaod=[J('Vastuvõtujagu (triaaž ja evakuatsioon)', 5, ['2x Velsker (praportšik)', 'Sanitar-instruktor-dosimetrist (kpr)', '2x Sanitar (rms)']),
                J('Haavatute kogumis- ja evakuatsioonijagu', 5, ['Jaoülem-sanitar (srs)', '4x Sõidukijuht-sanitar (rms)'])]),
        U('meditsiinirood-op', 'Operatsiooni- ja sidumisrühm', 'med', '14', 11,
          staff=SL(['Rühmaülem (meditsiiniteenistuse v-ltn)', 'Operatsiooni vanemõde (v-srs)', '2x Operatsiooniõde (srs)', 'Radioloog (kpr)',
                    'Sanitar (kpr)', '2x Sõidukijuht-sanitar (rms)']),
          jaod=[J('Anestesioloogia- ja elustamisjagu', 3, ['Jaoülem-arst (spetsialist) (meditsiiniteenistuse v-ltn)', 'Meditsiiniõde-anestesioloog (kpr)',
                                                    'Meditsiiniõde-anestesioloog (spetsialist)'])]),
        U('meditsiinirood-haigla', 'Haiglarühm', 'med', '14', 14, staff=SL(['Rühmaülem-arst (meditsiiniteenistuse v-ltn)']),
          jaod=[J('Haiglajagu', 11, ['2x Arst (meditsiiniteenistuse v-ltn)', 'Vanemõde (v-srs)', '2x Õde (spetsialist)', '4x Valveõde (spetsialist)',
                                     'Füsioterapeut (spetsialist)', 'Sanitar (spetsialist)'])]),
        U('meditsiinirood-epid', 'Sanitaar- ja epidemioloogiarühm', 'med', '14', 7,
          staff=SL(['Rühmaülem-arst (meditsiiniteenistuse v-ltn)', '2x Laborant (kpr)', 'Sanitar-instruktor', 'Sõidukijuht-elektrik', 'Desinfitseerija', 'Sanitar'])),
        U('meditsiinirood-mp', 'Meditsiinipunkt', 'med', None, None,
          jaod=[J('Hambaravikabinet', 2, ['Kabineti ülem (arst-spetsialist) (meditsiiniteenistuse v-ltn)', 'Õde (spetsialist)']),
                J('Meditsiinitarvete jagu', 3, ['Jaoülem (meditsiiniteenistuse v-ltn)', 'Apteegi juhataja (spetsialist)', 'Lao juhataja (spetsialist)']),
                J('Transpordijagu', 4, ['Jaoülem', 'Sõidukijuht-sidemees', 'Sõidukijuht-elektrik', 'Elektrik-mehaanik']),
                J('Majandusjagu', 3, ['Jaoülem', '2x Kokk'])]),
    ])

mp = U('mp', 'Sõjaväepolitseirühm', 'mp', '14', 15, ru='Взвод военной полиции (ВЗВ.ВП)',
    staff=SL(['Rühmaülem (v-praportšik)']),
    jaod=[J('1. jagu', 7, ['Rühmaülema asetäitja-jaoülem', '5x Inspektor', 'Inspektor-sõidukijuht']),
          J('2. jagu', 7, ['Vaneminspektor', '5x Inspektor', 'Inspektor-sõidukijuht'])])

polk_uav = U('polkuav', 'UAV rühm', 'uav', '14', 24, ru='Взвод беспилотных летательных аппаратов (БЛА)',
    staff=SL(['Rühmaülem (v-ltn)']),
    jaod=[J('Lühimaa UAV jagu', 7, ['Jaoülem', '2x Vanemoperaator', '3x Operaator', 'Sõidukijuht']),
          J('Kopteri tüüpi UAV jagu', 8, ['Jaoülem', 'Vanemoperaator', '4x Operaator', 'Operaator-pioneer', 'Sõidukijuht']),
          J('FPV jagu', 8, ['Jaoülem', 'Vanemoperaator', '4x Operaator', 'Operaator-pioneer', 'Sõidukijuht'])],
    eq=POLK_UAV)

# Orkester (17 + 14 tsiviilisikut) ja klubi (3 tsiviilisikut) jäetakse välja (kasutaja 02.12.2026).

# ---------------------------------------------------------------------------
# Polk (lk 10–11)
polk = U('polk', 'Motolaskurpolk', 'ml', '17', 3549, ru='Мотострелковый полк',
    note='Vene relvajõudude motolaskurpolgu võimalik struktuur Ukraina sõja näitel (2024). Struktuur ei pruugi olla täielik.',
    lead=[
        L('Polgu juhtkond', 10, ['Polguülem (plk)', 'Polguülema asetäitja (a-plk)', 'Polguülema asetäitja sõjalise ja poliitilise kasvatuse alal (a-plk)',
                                 'Polguülema abi kehalise väljaõppe alal (kpt)', '4x Instruktor (srs)',
                                 'Instruktor (sõjalise ja poliitilise kasvatuse alal) (spetsialist)', 'Õigusnõunik (spetsialist)']),
        L('Polgu staap', 18, ['Staabiülem-polguülema asetäitja (a-plk)', 'Staabiülema asetäitja (mjr)',
                              'Staabiülema asetäitja sõjaväeteenistuse ja ohutuse alal (mjr)', 'Staabiülema asetäitja-luureülem (mjr)',
                              'Staabiülema asetäitja-sideülem (mjr)', 'Staabiülema vanemassistent (kpt)', 'Topograafilise teenistuse ülem (kpt)',
                              'Luureülema abi (kpt)', 'Sideülema abi (kpt)', 'Informatsioonijulgeoleku tagamise ohvitser (v-ltn)',
                              'Matemaatilise modelleerimise instruktor (srs)', 'Vanemkodeerija (v-srs)', 'Vanemoperaator (v-srs)', 'Kodeerija (rms)',
                              'Operaator-matemaatiline modelleerimine (n-srs)', '3x Asjaajaja (spetsialist)']),
        L('Mehitamata lennuvahendite teenistus', 2, ['UAV teenistuse ülem (kpt)', 'Teenistuse instruktor (srs)']),
        L('Salajane teenistus', 2, ['Salajase teenistuse ülem (praportšik)', 'Asjaajaja-ametnik (spetsialist)']),
        L('Psühholoogilise töö grupp', 4, ['Sõjalis-psühholoogilise teenistuse ülem (kpt)', 'Juhtivpsühholoog (spetsialist)', '2x Psühholoog (spetsialist)']),
        L('Väed ja teenistused', 6, ['Suurtükiväeülem (a-plk)', 'Õhutõrjeülem (mjr)', 'Pioneeriülem-insenerteenistuse ülem (kpt)', 'TBK-ülem (kpt)',
                                     'Meditsiiniteenistuse ülem (kpt)', 'Suurtükiväeülema abi (kpt)']),
        L('Personalijaoskond', 13, ['Personalijaoskonna ülem (kpt)', '2x Personalijaoskonna vanemohvitser (kpt)', '3x Personalijaoskonna ohvitser (v-ltn)',
                                    '2x Personalijaoskonna vanemoperaator (kpr)', '4x Personalijaoskonna operaator (rms)', 'Personali inspektor (rms)']),
        L('Tehnikateenistus', 2, ['Polguülema asetäitja relvastuse alal-tehnikateenistuse ülem (a-plk)',
                                  'Liiklusohutuse tehnik-tehnilise kontrollpunkti ülem (praportšik)']),
        L('Raketi- ja suurtükiväe teenistus', 4, ['Raketi- ja suurtükiväe teenistuse ülem (kpt)', 'Insener (v-ltn)', 'Tehnik (praportšik)',
                                                  'Asjaajaja-ametnik (spetsialist)']),
        L('Soomustehnika teenistus', 3, ['Soomustehnika teenistuse ülem (kpt)', 'Tehnik (praportšik)', 'Asjaajaja-ametnik (spetsialist)']),
        L('Autotransporditeenistus', 3, ['Autotransporditeenistuse ülem (kpt)', 'Tehnik (praportšik)', 'Asjaajaja (spetsialist)']),
        L('Tagalateenistus', 2, ['Polguülema asetäitja-tagalaülem (a-plk)', 'Kortermeister (spetsialist)']),
        L('Kütte- ja määrdeainete teenistus', 2, ['Kütte- ja määrdeainete teenistuse ülem (kpt)', 'Asjaajaja (spetsialist)']),
        L('Toitlustusteenistus', 4, ['Toitlustusteenistuse ülem (kpt)', 'Toitlustusteenistuse ülema abi (n-srs)', '2x Asjaajaja-ametnik (spetsialist)']),
        L('Varustusteenistus', 2, ['Varustusteenistuse ülem (kpt)', 'Teenistuse ülema abi (spetsialist)']),
    ],
    kids=[mlpat, rundepat, laskurpat, tankipat, suurtukipat, reaktiiv,
          luurerood, snaiprirood, juhtimisrood, sv_juht, ttpatarei, otpatarei,
          pioneerirood, tbk, remondirood, tagalarood, meditsiinirood, mp, polk_uav])
polk['leadNote'] = 'Polgu juhtkond 10 ja staap 67 ametikohta.'

# ---------------------------------------------------------------------------
# 76. ründedessantdiviis (Grau, Bartles 2026, lk 119–121). Üks ühele allika skeemidega:
# ainult allikas nimetatud üksused, isikkoosseis ja varustus (kogused allika järgi, polgu tasemel, sest allikas
# alluvate kaupa ei jaota). Kataloogis puuduvad (BMD-1R, R-149BMRD) jäävad välja (kasutaja 03.12.2026).
# Tingmärgid (kasutaja 18.12): ründedessant = soomusjalavägi (10121102) + Air Mobile/Air Assault (mod1 01);
# õhudessant (allikas Parachute) = sama + Airborne (mod2 01); dessanditoetusrood = varustus + mod1 01.
VDV = ('grau_vdv',)

def vdv_eq(rows):
    return [E(n, c, q, VDV) for n, c, q in rows]

def sub_eq(names):
    """Polgu varustus alluva juurde ilma koguseta (kogused on polgu tasemel, allikas alluvate kaupa ei jaota)."""
    return [E(n, c, None, VDV) for n, c in names]

# Alluvate varustus: Grau polgu loetelu masinad oma loogilise üksuse juurde (kasutaja 18.12).
# 1V119 ainult tulejuhtimise / suurtükiväe juhtimis- ja luure üksuse juures, mitte liikursuurtükipataljonis (kasutaja 18.12).
# Kataloogis puudu (lisada, kui pildid leitakse): BMD-1R (polk), R-149BMRD (suurtükiväepolgu juhtimis- ja luurepatarei).
def vdv_regiment(num, vo, n, eq):
    p = f'd76-{num}'
    has = bool(eq)
    se = (lambda rows: sub_eq(rows)) if has else (lambda rows: [])
    # BMD-4M / BTR-MDM variantidena (kasutaja 18.12): CNA 2021, Russian Defense Policy 2020, Defence24, Shephard 2018.
    NEW = ['cna_west', 'rdp_bmd4', 'd24_bmd4', 'shephard_bmd4']
    bn_eq = ([E('BMD-2', 'BMD-2', None, VDV, alt='bmd'), E('BMD-4M', 'BMD-4M', None, NEW, alt='bmd'),
              E('BTR-D', 'BTR-D', None, VDV, alt='btr'), E('BTR-MDM', 'BTR-MDM', None, NEW, alt='btr')] if has else [])
    if has: eq = eq + [E('BMD-4M', 'BMD-4M', None, NEW), E('BTR-MDM', 'BTR-MDM', None, NEW)]
    return U(p, f'{num}. ründedessantpolk', 'aa', '17', n, vo=vo, eq=eq, kids=[
        U(p + '-rdp', 'Ründedessantpataljon', 'aa', '16', None, k=2, eq=bn_eq),
        U(p + '-ldp', 'Õhudessantpataljon', 'para', '16', None, eq=bn_eq),
        U(p + '-spg', 'Liikursuurtükipataljon', 'spg', '16', None, eq=se([('2S9 Nona-S', '2S9 Nona')])),
        U(p + '-otsp', 'Õhutõrjepatarei', 'adaa', '15', None, eq=se([('BTR-ZD', 'BTR-ZD')])),
        # allikas 2 (tankitõrjepatarei + liikurtankitõrjepatarei); äpis üks (kasutaja 18.12)
        U(p + '-ttp', 'Tankitõrjepatarei', 'atv', '15', None, eq=se([('BTR-RD', 'BTR-RD'), ('2S25 Sprut-SD', '2S25 Sprut-SD')])),
        U(p + '-luure', 'Luurerood', 'recon', '15', None),
        U(p + '-pion', 'Pioneerirood', 'eng', '15', None),
        U(p + '-side', 'Siderood', 'sig', '15', None),
        U(p + '-log', 'Logistikarood', 'sup', '15', None),
        U(p + '-dtr', 'Dessandi tagalarood', 'land', '15', None),
        U(p + '-rem', 'Remondirood', 'maint', '15', None),
        U(p + '-kom', 'Komandandirühm', 'fp', '14', None),
        U(p + '-tbk', 'TBK-kaitse rühm', 'cbrn', '14', None),
        U(p + '-med', 'Meditsiinirood', 'med', '15', None),
        U(p + '-svj', 'Suurtükiväe tulejuhtimisrühm', 'fafc', '14', None, eq=se([('1V119', '1V119')])),
    ])

# 104. ja 234. polgu varustus (allikas sama); 237. polgule allikas varustust ei esita.
AA_REG_EQ = [('BMD-2', 'BMD-2', '112'), ('BTR-D', 'BTR-D', '41'), ('BMD-1KSh', 'BMD-1Ksh', '7'),
             ('BTR-RD', 'BTR-RD', '4'), ('BTR-ZD', 'BTR-ZD', '9'), ('1V119', '1V119', '12'),
             ('2S9 Nona-S', '2S9 Nona', '26'), ('2S25 Sprut-SD', '2S25 Sprut-SD', '6')]

sp1140 = U('d76-1140', '1140. suurtükiväepolk', 'art', '17', 563, vo='45377',
    eq=vdv_eq([('D-30', 'D-30', '12'), ('2S9 Nona', '2S9 Nona', '18'), ('BTR-RD', 'BTR-RD', '5'),
               ('1V119', '1V119', '10'), ('2S25 Sprut-SD', '2S25 Sprut-SD', '3')]),
    kids=[U('d76-1140-mp', 'Meditsiinipunkt', 'med', None, None),
          U('d76-1140-rem', 'Remondirühm', 'maint', '14', None),
          U('d76-1140-log', 'Logistikarood', 'sup', '15', None),
          U('d76-1140-dtr', 'Dessandi tagalarood', 'land', '15', None),
          U('d76-1140-how', 'Järelveetav haubitsapataljon', 'art', '16', None, eq=sub_eq([('D-30', 'D-30')])),
          U('d76-1140-spg', 'Liikursuurtükipataljon', 'spg', '16', None, eq=sub_eq([('2S9 Nona', '2S9 Nona')])),
          U('d76-1140-tjl', 'Suurtükiväe juhtimis- ja luurepatarei', 'tahq', '15', None, eq=sub_eq([('1V119', '1V119')])),
          U('d76-1140-ttp', 'Tankitõrjepatarei', 'atv', '15', None, eq=sub_eq([('BTR-RD', 'BTR-RD')])),
          U('d76-1140-ltt', 'Tankitõrjerühm', 'atarm', '14', None, eq=sub_eq([('2S25 Sprut-SD', '2S25 Sprut-SD')]))])

otp4 = U('d76-4ot', '4. õhutõrjepolk', 'adgen', '17', 158, vo='81851',
    eq=vdv_eq([('Strela-10MN', 'STRELA-10/SA-13 Gopher', '12'), ('BTR-ZD', 'BTR-ZD', '6'),
               ('BTR-D', 'BTR-D', '14'), ('BMD-1KSh', 'BMD-1Ksh', '1')]),
    kids=[U('d76-4ot-tj', 'Tulejuhtimisrühm', 'adfc', '14', None),
          # allika skeemil mitmekordne, arvuta; 12 Strela-10MN polgus / 6 patareis (Grau 2016, lk 270) = 2 (kasutaja 22.12: arv peab näha olema)
          U('d76-4ot-otr', 'Õhutõrjeraketipatarei', 'ad', '15', None, k=2,
            eq=[E('Strela-10MN', 'STRELA-10/SA-13 Gopher', '~6', ['grau_vdv', 'grau_ad'])]),
          U('d76-4ot-ots', 'Õhutõrjepatarei', 'adgen', '15', None, eq=sub_eq([('BTR-ZD', 'BTR-ZD')])),
          U('d76-4ot-toe', 'Toetusrühm', 'sup', '14', None)])

div76 = U('d76', '76. ründedessantdiviis', 'aa', '21', None, vo='07264',
    note='Paiknemine: Pihkva (Leningradi sõjaväeringkond).',
    kids=[vdv_regiment(104, '32515', 1772, vdv_eq(AA_REG_EQ)),
          vdv_regiment(234, '74268', 1772, vdv_eq(AA_REG_EQ)),
          vdv_regiment(237, '12865', None, []),
          sp1140, otp4,
          U('d76-124tp', '124. tankipataljon', 'armor', '16', None),
          U('d76-175lp', '175. luurepataljon', 'recon', '16', None, vo='54399'),
          U('d76-656pp', '656. pioneeripataljon', 'eng', '16', None, vo='45293'),
          U('d76-728sp', '728. sidepataljon', 'sig', '16', None, vo='24538'),
          U('d76-35med', '35. meditsiinisalk', 'medair', None, None, vo='64833'),
          U('d76-1682log', '1682. logistikapataljon', 'sup', '16', None, vo='42689'),
          U('d76-968dtr', '968. dessandi tagalarood', 'land', '15', None, vo='77011'),
          U('d76-ev', 'Elektroonilise võitluse rood', 'ew', '15', None),
          # Grau: UAV rood; LB.ua 03.03.2026: 25. eraldi mehitamata süsteemide pataljon (number jäetakse välja, kasutaja 18.12)
          U('d76-uav', 'UAV pataljon', 'uav', '16', None),
          ])  # 201. kullerteenistus jäetud välja (kasutaja 18.12)

# ---------------------------------------------------------------------------
# rc172 (kasutaja 22.12.2026): varustus allüksustele, millel seda ei olnud. Lisatakse üksuse olemasoleva varustuse järele.
# Tühjaks jäävad teadlikult üksused, mille kohta sobivat kataloogikirjet või allikat ei ole (vt Struktuurid-otsused.md).
def vdv_add(num):
    """Ründedessantpolgu allüksused. 237. polgul: allikas (Grau) varustust ei anna; BMD-4M/BTR-MDM = armyrec_237, muu sama liiki
    üksuse järgi nagu 104. ja 234. polgus, ilma koguseta."""
    p = f'd76-{num}-'
    d = {
        p + 'otsp': VDV_AD, p + 'ttp': VDV_ATGM,
        p + 'luure': [E('GAZ-233014 Tigr', 'GAZ-233014/TIGR', None, ['jamestown_vdv', 'gs_vdv'])],
        p + 'side': [E('BMD-1KSh', 'BMD-1Ksh', None, ['grau_vdv' if num != 237 else 'tta', 'tta'])],
        p + 'log': TRUCKS_CO + FUEL[:1], p + 'rem': VDV_REM, p + 'med': AMBUL,
    }
    if num == 237:
        new = [E('BMD-4M', 'BMD-4M', None, ['armyrec_237']), E('BTR-MDM', 'BTR-MDM', None, ['armyrec_237'])]
        d.update({p[:-1]: new, p + 'rdp': new, p + 'ldp': new,
                  p + 'spg': [E('2S9 Nona-S', '2S9 Nona', None, ['tta'])],
                  p + 'otsp': [E('BTR-ZD', 'BTR-ZD', None, ['tta'])] + VDV_AD,
                  p + 'ttp': [E('BTR-RD', 'BTR-RD', None, ['tta']), E('2S25 Sprut-SD', '2S25 Sprut-SD', None, ['tta'])] + VDV_ATGM,
                  p + 'svj': [E('1V119', '1V119', None, ['tta'])]})
    return d

VDV_AD = [E('BTR-D + ZU-23-2', 'BTR-D-ZU23', None, ['russiamil_vdv', 'tta']),
          E('9K38 Igla', 'Igla (9K38)', None, ['russiamil_vdv'], alt='manpads'),
          E('9K333 Verba', 'Verba (9K333)', None, ['wiki_verba'], alt='manpads')]
VDV_ATGM = [E('Kornet', 'AT-14 Spriggan (Kornet)', None, ['jamestown_vdv'], alt='atgm'),
            E('9K111-1 Konkurs', 'AT-5 Spandrel (9K111-1 Konkurs)', None, ['tta'], alt='atgm')]
VDV_REM = [E('BREM-D', 'BREM-D', None, ['tta'])]

EQ_ADD = {
    # Motolaskurpataljon
    'mlpat-runderood-runderuhm': INF_WEAPONS,
    'mlpat-runderood-tuletoetus': [E('2B14 Podnos', '2B14/2B24', None, ['eurasiantimes_assault'])],
    'mlpat-runderood-uav': BN_UAV,
    'mlpat-miinipatarei-juht': RANGEFINDER,
    'mlpat-uav': BN_UAV,
    'mlpat-med': AMBUL_TR,
    # Ründe- ja laskurpataljon
    'rundepat-mlrood-ruhm': [E('BMP-2', 'BMP-2', '~3', ['isw_assault', 'euromaidan_assault'])] + INF_WEAPONS,
    'laskurpat-rood-ruhm': INF_WEAPONS,
    # Tankipataljon
    'tankipat-uav': BN_UAV,
    'tankipat-tagala': [E('BREM-1', 'BREM-1', None, ['tta'])] + TAGALA_SM,
    'tankipat-med': AMBUL_TR,
    # Suurtükivägi. 1V13 = patarei vanemohvitseri masin (1. rühma juhtimisjagu), 1V15 = pataljoniülema masin
    'suurtukipat-patarei-r1': [E('1V13 (1V12)', '1V13', None, ['grau_fc'])],
    'suurtukipat-patarei-juht': [E('1V152 (1V126 Kapustnik-B)', '1V152 (1V126 Kapustnik-B)', None, ['tta'])],
    'suurtukipat-juht': [E('1V15 (1V12)', '1V15', None, ['grau_fc']), E('PRP-4', 'PRP-4', None, ['tta']),
                         E('1V152 (1V126 Kapustnik-B)', '1V152 (1V126 Kapustnik-B)', None, ['tta'])] + RANGEFINDER,
    'suurtukipat-tagala': TAGALA_SM,
    'reaktiiv-juht': [E('1V18 (1V17)', '1V18', None, ['tta'])],
    'svjuht': [E('PRP-4', 'PRP-4', None, ['tta'])] + RANGEFINDER,
    # Luure, snaiprid, õhutõrje, UAV
    'luurerood-ruhm': RECON_VEH + RECON_VEH2 + SNIPER[:1],
    'luurerood-uav': FPV,
    'snaiprirood-laskur': SNIPER,
    'snaiprirood-ml': SNIPER,
    'otpatarei': AD_CP,
    'polkuav': BN_UAV,
    # Pioneerid, TBK
    'pioneerirood-pioneer': [E('UR-77 Meteorit', 'UR-77', None, ['tta']),
                             E('EOV-3521', 'EOV-3521', None, ['tta'], alt='eov'), E('EOV-4421', 'EOV-4421', None, ['tta'], alt='eov'),
                             E('EOV-3523', 'EOV-3523', None, ['tta'], alt='eov')],
    'pioneerirood-tehnika': [E('MDK-3', 'MDK-3', None, ['tta'], alt='dig'), E('BTM-3', 'BTM-3', None, ['tta'], alt='dig'),
                             E('KS-4731-M2', 'KS-4731-M2', None, ['tta'])],
    'tbk': [E('RKhM-4', 'RKhM-4', None, ['tta'], alt='rkhm'), E('RHM', 'RHM', None, ['fm10023'], alt='rkhm')],
    # Remont, tagala, meditsiin, sõjaväepolitsei
    'remondirood-soomus': [E('BREM-1', 'BREM-1', None, ['tta']), E('BREM-L', 'BREM-L', None, ['tta']), E('BREM-K', 'BREM-K', None, ['tta']),
                           E('MTO-BT', 'MTO-BT', None, ['tta'])],
    'remondirood-auto': [E('REM-KL', 'REM-KL', None, ['tta']), E('MTP-A2.1', 'MTP-A2.1', None, ['tta'])],
    'remondirood-eri': [E('MTO-UB1', 'MTO-UB1', None, ['tta'])],
    'tagalarood-moon': TRUCKS_CO,
    'tagalarood-kytus': FUEL,
    'tagalarood-toit': TRUCKS_CO,
    'tagalarood-majandus': [E('ATsPT-5,6', 'ATsPT-5,6', None, ['tta'])] + TRUCKS_CO[:1],
    'meditsiinirood-triaaz': AMBUL_TR,
    'meditsiinirood-op': MED_CO,
    'mp': [E('UAZ Patriot', 'UAZ Patriot', None, ['armyrec_mp'])],
    # 76. diviis
    'd76-1140-mp': AMBUL, 'd76-1140-rem': VDV_REM, 'd76-1140-log': TRUCKS_CO + FUEL[:1], 'd76-1140-ttp': VDV_ATGM,
    'd76-4ot-tj': [E('BMD-1KSh', 'BMD-1Ksh', '1', VDV), E('9S932-1 Barnaul-T', '9S932-1 Barnaul-T', None, ['defblog_barnaul'])],
    'd76-4ot-ots': VDV_AD,
    'd76-4ot-toe': TRUCKS_CO,
    'd76-124tp': [E('T-72', 'T-72', None, ['jamestown_tanks'])],
    'd76-175lp': [E('GAZ-233014 Tigr', 'GAZ-233014/TIGR', None, ['jamestown_vdv', 'gs_vdv']), E('Orlan-10', 'Orlan-10', None, ['gs_vdv'])],
    'd76-656pp': [E('BTR-D', 'BTR-D', None, ['wiki_btrd']), E('BMD-1KSh', 'BMD-1Ksh', None, ['wiki_btrd'])],
    'd76-728sp': [E('R-440 ODB', 'R-440 ODB', None, ['tta'])],
    'd76-35med': AMBUL,
    'd76-1682log': TRUCKS_CO + FUEL[:1],
    'd76-ev': [E('RB-531B Infauna', 'RB-531B Infauna', None, ['armyrec_vdvew']), E('Lejer-2', 'Lejer-2/Leer-2', None, ['armyrec_vdvew', 'tta']),
               E('RP-377LA Lorandit', 'RP-377LA Lorandit', None, ['armyrec_vdvew', 'tta'])],
    'd76-uav': [E('Orlan-10', 'Orlan-10', None, ['gs_vdv', 'wiki_vdv']), E('ZALA Lancet', 'ZALA Lancet', None, ['tta']),
                E('Bumerang', 'Bumerang', None, ['wiki_vdv'])],
}
for _n in (104, 234, 237):
    EQ_ADD.update(vdv_add(_n))

def add_eq(u):
    new = EQ_ADD.pop(u['id'], None)
    if new:
        have = {e.get('cat') for e in u.get('eq', [])}
        assert not have & {e['cat'] for e in new}, u['id']
        u['eq'] = u.get('eq', []) + new
    for k in u.get('kids', []):
        add_eq(k)

# Juur: struktuuride nimekiri (Struktuurid › Motolaskurpolk / 76. ründedessantdiviis)
root = {'id': 'root', 'name': 'Struktuurid', 'list': True, 'kids': [polk, div76]}
add_eq(root)
assert not EQ_ADD, EQ_ADD.keys()

DATA = {'version': 2, 'asOf': 2024, 'root': root, 'sources': SOURCES}

out = sys.argv[1]
body = json.dumps(DATA, ensure_ascii=False, indent=1)
header = ('// Struktuurid: motolaskurpolgu võimalik struktuur (2024) ja 76. ründedessantdiviis. Kasutab structures.js.\n'
          '// Genereeritud (gen_structures.py). Allikad: Kaitseväe AVALIK skeem, lk 10–25 (polk); Grau, Bartles 2026, lk 119–121\n'
          '// (diviis); masinad: väli src -> sources. Äpp allikaid ei näita.\n')
open(out, 'w', encoding='utf-8').write(header + 'window.STRUCTURE_DATA = ' + body + ';\n')
print('ok', len(body))
