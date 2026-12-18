"""Allika joonise kaardiosast juhisjooned omakaardi jaoks (allika pilti hoidlasse ei panda).
Kasutus: python3 tools/vectorize.py <allikas.png> <nimi>
Skeemi seaded CFG-s: frame = kaardi raam allika pildil, road = maantee punktid (käsitsi, allika koordinaadid),
unblend = rünnakunoolte poolläbipaistva oranži eemaldamine (maastik noole all), hide = kastid (legend), mida ei loeta.
Väljund jooksvasse kausta: <nimi>_guides.json, <nimi>_forest.png, <nimi>_settlements.png, <nimi>_swamp.png,
<nimi>_kontroll.svg, <nimi>_varjatud.png. Need tõsta tools/ kausta (kontrollfaile mitte).
"""
import sys, json
import numpy as np, cv2
import lines as LN
from PIL import Image

CFG = {
  'joeuletus': dict(frame=(22, 9, 842, 566), unblend=False, hide=[], road=[(p[0] + 22, p[1] + 9) for p in [
      (70,0),(110,12),(135,27),(152,42),(165,60),(182,95),(190,110),(205,120),(240,120),(275,121),(300,122),
      (320,124),(345,130),(365,140),(390,160),(407,177),(415,200),(417,225),(425,250),(435,280),(440,290)]]),
  'kohtumislahing': dict(frame=(13, 11, 1327, 972), unblend=True, hide=[(706, 28, 1310, 304)],
      roads_extra=[  # teed rünnakunoolte ja tingmärkide all (allikas peidab), allika koordinaadid
        [(521,419),(470,418),(420,421),(370,425),(348,418)],
        [(348,418),(342,470),(337,540),(332,610),(338,665),(360,705),(400,715),(436,716)],
        [(911,671),(913,686),(915,701)], [(1031,699),(1034,712),(1040,728)],
        [(704,129),(722,190),(745,250),(775,290),(800,309)], [(1071,27),(1074,9)], [(877,27),(880,19),(884,9)]],  # legendi all
      swamp_boxes=[(620, 835, 840, 955), (650, 11, 860, 32), (900, 11, 1265, 32)],  # soo märgid on mustad
      road=[
      (1331,928),(1290,915),(1250,905),(1219,900),(1173,881),(1145,860),(1120,835),(1100,808),(1083,780),(1060,752),
      (1040,728),(1010,712),(976,704),(946,702),(903,701),(859,703),(821,702),(783,697),(745,688),(720,675),(705,655),
      (696,632),(685,605),(670,582),(662,555),(658,525),(648,495),(637,469),(626,443),(620,426)]),
  'brigaadikaitse': dict(frame=(3, 3, 1317, 604), unblend=False, hide=[], road=[]),  # 7-? motolaskurbrigaad kaitses: teed, jõge ei ole
}
src, NAME = sys.argv[1], sys.argv[2]
C = CFG[NAME]
X0, Y0, X1, Y1 = C['frame']
out_svg, out_dbg = f'{NAME}_kontroll.svg', f'{NAME}_varjatud.png'
img = np.array(Image.open(src).convert('RGB'))[Y0:Y1, X0:X1].astype(np.int32)
H, W = img.shape[:2]
if C['unblend']:
    # noole täidis = oranž (238, 89, 41) läbipaistvusega 0.613 maastiku peal → arvuta maastiku värv tagasi
    O, a = np.array([238, 89, 41.]), 0.613
    base = (img - a * O) / (1 - a)
    pal = np.array([(197,224,181),(166,210,141),(215,235,206),(27,169,225),(130,132,134),(192,185,80),(88,89,90)], float)
    d0 = np.sqrt(((img[..., None, :] - pal) ** 2).sum(-1)).min(-1)
    db = np.sqrt(((base[..., None, :] - pal) ** 2).sum(-1)).min(-1)
    ok = (db < 40) & (d0 > 25) & (base.min(-1) > -20) & (base.max(-1) < 275)
    img = img.copy(); img[ok] = np.clip(base[ok], 0, 255).astype(np.int32)
    img[np.sqrt(((img - np.array((175, 125, 120))) ** 2).sum(2)) < 22] = (27, 169, 225)   # jõgi noole all

def near(rgb, tol):
    d = np.sqrt(((img - np.array(rgb)) ** 2).sum(2))
    return d < tol

bg = near((197, 224, 181), 14)
forest = near((166, 210, 141), 14)
pale = near((215, 235, 206), 9)
blue = near((34, 169, 225), 4) | near((48, 82, 97), 20)
river_px = near((27, 169, 225), 5)
hidebox = np.zeros((H, W), bool)
for a_, b_, c_, d_ in C['hide']:
    hidebox[max(0, b_ - Y0):d_ - Y0, max(0, a_ - X0):c_ - X0] = True
orange = near((210, 140, 78), 30) | near((222, 141, 95), 30)
olive = near((192, 185, 80), 30)
gray = near((130, 132, 134), 30) | near((103, 102, 102), 30)
road_light = near((195, 193, 192), 14) | near((222, 220, 220), 14)
swamp = near((79, 93, 73), 25) | near((87, 96, 83), 25)
if C.get('swamp_boxes'):
    sb = np.zeros((H, W), bool)
    for a_, b_, c_, d_ in C['swamp_boxes']:
        sb[max(0, b_ - Y0):d_ - Y0, max(0, a_ - X0):c_ - X0] = True
    swamp = swamp | (sb & ((img.sum(2) < 200) | near((74, 91, 62), 30)))
red = (img[..., 0] > 180) & (img[..., 1] < 110) & (img[..., 2] < 110)
black = img.sum(2) < 120
white = img.min(2) > 240
yellow = (img[..., 0] > 230) & (img[..., 1] > 170) & (img[..., 2] < 90)

k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
u8 = lambda m: m.astype(np.uint8)

# Orange: thick blobs are attack arrows, thin lines are contours
thick = cv2.dilate(u8(orange), k(3)) > 0
arrows = thick
contour_or = orange & ~arrows

# Blue: compact filled components are friendly symbols, long thin one is the river
river = river_px

# Main road: marked by hand (tracing step), points snapped to the road's black casing
MANUAL_ROAD = [(x - X0, y - Y0) for x, y in C['road']]
def snap(p, r=5):
    x, y = p
    ys, xs = np.nonzero(black[max(0,y-r):y+r+1, max(0,x-r):x+r+1])
    if len(xs) == 0: return p
    return (int(xs.mean()) + max(0,x-r), int(ys.mean()) + max(0,y-r))
road_line = [snap(p) for p in MANUAL_ROAD]
road_core = np.zeros_like(white)

# Everything that is not terrain: symbols, text boxes, arrows, explosions, outlines
occ = red | black | (white & ~road_core) | yellow | arrows | blue | hidebox
occ_raw = occ.copy()
occ = cv2.dilate(u8(occ), k(5)) > 0

# Area layers: fill occluded and line pixels with nearest area class
area = np.full((H, W), 255, np.uint8)
area[bg] = 0; area[forest] = 1; area[pale] = 2
known = (area != 255) & ~occ
dist, idx = cv2.distanceTransformWithLabels(u8(~known), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
ys, xs = np.nonzero(known)
lut = np.zeros(idx.max() + 1, np.uint8)
lut[idx[known]] = area[known]
area_f = lut[idx]
if hidebox.any():  # legendi all: mets ümbruse järgi sujuvalt (mitte lähima piksli triibud)
    fz = cv2.GaussianBlur((area_f == 1).astype(np.float32), (0, 0), 28)
    area_f[hidebox & (area_f != 2)] = np.where(fz[hidebox & (area_f != 2)] > 0.35, 1, 0)


from skimage.morphology import skeletonize

NB = [(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]

def trace(mask, min_len=12):
    sk = skeletonize(mask > 0)
    pts = set(zip(*np.nonzero(sk)))
    deg = {p: sum((p[0]+dy, p[1]+dx) in pts for dy, dx in NB) for p in pts}
    seen = set(); lines = []
    def walk(start):
        line = [start]; seen.add(start); cur = start
        while True:
            nxt = [(cur[0]+dy, cur[1]+dx) for dy, dx in NB if (cur[0]+dy, cur[1]+dx) in pts and (cur[0]+dy, cur[1]+dx) not in seen]
            if not nxt: break
            cur = nxt[0]; seen.add(cur); line.append(cur)
            if deg[cur] > 2: break
        return line
    for p in sorted(pts, key=lambda q: deg[q]):
        if p in seen or deg[p] > 2 and False: continue
        if deg[p] <= 1 or p not in seen:
            l = walk(p)
            if len(l) >= min_len: lines.append([(x, y) for y, x in l])
    return lines

def bridge(lines, occ_mask, gap):
    # join line ends only when the join runs through hidden (occluded) pixels
    changed = True
    while changed:
        changed = False
        best = None
        for i in range(len(lines)):
            for j in range(len(lines)):
                if i >= j: continue
                for ei, a in ((0, lines[i][0]), (1, lines[i][-1])):
                    for ej, b in ((0, lines[j][0]), (1, lines[j][-1])):
                        d = np.hypot(a[0]-b[0], a[1]-b[1])
                        if d < 3 or d > gap: continue
                        n = int(d)
                        xs = np.linspace(a[0], b[0], n).astype(int); ys = np.linspace(a[1], b[1], n).astype(int)
                        if occ_mask[ys, xs].mean() < 0.6: continue
                        if best is None or d < best[0]: best = (d, i, ei, j, ej)
        if best:
            _, i, ei, j, ej = best
            li = lines[i] if ei == 1 else lines[i][::-1]
            lj = lines[j] if ej == 0 else lines[j][::-1]
            lines[i] = li + lj; del lines[j]; changed = True
    return lines

def chaikin(p, it=2):
    p = np.array(p, float)
    for _ in range(it):
        if len(p) < 3: break
        q = 0.75*p[:-1] + 0.25*p[1:]; r = 0.25*p[:-1] + 0.75*p[1:]
        p = np.vstack([p[:1], np.column_stack([q, r]).reshape(-1, 2), p[-1:]])
    return p

def lines_path(lines, eps=0.8):
    d = []
    for l in lines:
        if len(l) < 2: continue
        c = cv2.approxPolyDP(np.array(l, np.int32).reshape(-1, 1, 2), eps, False)[:, 0, :]
        c = chaikin(c)
        d.append('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in c))
    return ' '.join(d)

n_, lab_, st_, _ = cv2.connectedComponentsWithStats(u8(swamp))
touch = cv2.dilate(u8(occ_raw & ~swamp), k(3)) > 0
swamp_clean = np.zeros_like(swamp)
for i in range(1, n_):
    m_ = lab_ == i
    if not (m_ & touch).any() and st_[i][4] >= 3:
        swamp_clean |= m_
# keep only marks that sit in a cluster of marks (real swamp areas), not lone ticks or outlines
pale_edge = cv2.morphologyEx(cv2.morphologyEx(u8(area_f == 2), cv2.MORPH_CLOSE, k(5)), cv2.MORPH_GRADIENT, k(7)) > 0
swamp_clean &= ~pale_edge
n_, lab_, st_, cen_ = cv2.connectedComponentsWithStats(u8(swamp_clean))
for i in range(1, n_):
    dists = np.hypot(*(cen_[1:] - cen_[i]).T)
    if (dists < 35).sum() < 5:
        swamp_clean[lab_ == i] = False

S = 3  # supersample for smooth outlines

def poly_path(mask, min_area=250, eps=2.5):
    cs, _ = cv2.findContours(u8(mask), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    d = []
    for c in cs:
        if cv2.contourArea(c) < min_area: continue
        c = cv2.approxPolyDP(c, eps, True)[:, 0, :]
        d.append('M' + 'L'.join(f'{x} {y}' for x, y in c) + 'Z')
    return ' '.join(d)

def to_path(mask, smooth=2.0, eps=0.6, min_area=40):
    m = cv2.resize(u8(mask) * 255, (W * S, H * S), interpolation=cv2.INTER_LINEAR)
    m = cv2.GaussianBlur(m, (0, 0), smooth * S)
    _, m = cv2.threshold(m, 127, 255, cv2.THRESH_BINARY)
    cs, hier = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    d = []
    for c in cs:
        if cv2.contourArea(c) < min_area * S * S:
            continue
        c = cv2.approxPolyDP(c, eps * S, True)
        pts = c[:, 0, :] / S
        d.append('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + 'Z')
    return ' '.join(d)

def line_layer(mask, min_len=25):
    keep = cv2.morphologyEx(u8(mask), cv2.MORPH_CLOSE, k(3))
    n, lab, st, _ = cv2.connectedComponentsWithStats(keep)
    out = np.zeros_like(keep)
    for i in range(1, n):
        if max(st[i][2], st[i][3]) >= min_len:
            out[lab == i] = 1
    return out

layers = [
    ('mets', to_path(area_f == 1, 2.0, 0.8, 60), '#A6D28D', None),
    ('asula', poly_path(cv2.morphologyEx(u8(area_f == 2), cv2.MORPH_CLOSE, k(5))), '#D7EBCE', '#6E6E70'),

    ('soo', to_path(swamp_clean, 0.3, 0.3, 1), '#4F5D49', None),
]

svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
       f'<rect id="taust" width="{W}" height="{H}" fill="#C5E0B5"/>']
for name, d, fill, stroke in layers:
    if d:
        s = f' stroke="{stroke}" stroke-width="0.8"' if stroke else ''
        svg.append(f'<path id="{name}" d="{d}" fill="{fill}" fill-rule="evenodd"{s}/>')
occ_hidden = cv2.dilate(u8(occ_raw), k(9)) > 0
occ_line = cv2.dilate(u8(occ_raw), k(3)) > 0
pal = np.array([(197, 224, 181), (166, 210, 141), (215, 235, 206)], np.uint8)
bgcol = pal[area_f]
cont, _ = LN.extract(img, bgcol, (192, 185, 80), occ_line, occ_hidden)
pale_area = cv2.morphologyEx(u8(area_f == 2), cv2.MORPH_CLOSE, k(5))
edge = cv2.morphologyEx(pale_area, cv2.MORPH_GRADIENT, k(5)) > 0
road, _ = LN.extract(img, bgcol, (125, 126, 128), occ_line | edge, occ_hidden, thr=0.3)
strokes = [
    ('kõrgusjoon', cont, '#C0B950', 1.0),
    ('tee', road, '#828486', 1.2),
    ('maantee', [road_line], None, 0),
    ('jõgi', bridge(trace(cv2.morphologyEx(u8(river), cv2.MORPH_CLOSE, k(5)), 8), occ_hidden, 70), '#22A9E1', 6.0),
]
for name, ls, col, w in strokes:
    d = LN.to_d(ls) if name in ('kõrgusjoon', 'tee') else lines_path(ls)
    if name == 'maantee':
        svg.append(f'<g id="maantee" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="{d}" stroke="#67666A" stroke-width="4.5"/><path d="{d}" stroke="#FFFFFF" stroke-width="2.2"/></g>')
    else:
        svg.append(f'<path id="{name}" d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
    print(name, len(ls), 'joont')
svg.append('</svg>')
open(out_svg, 'w').write('\n'.join(svg))

dbg = np.zeros((H, W, 3), np.uint8)
dbg[occ] = (255, 0, 255)
Image.fromarray(dbg).save(out_dbg)
print('layers:', {n: len(d) for n, d, *_ in layers}, 'occluded %:', round(occ.mean() * 100, 1))

# guides for the redrawn map
def dense(l, step=3.0):  # käsitsi tee: punktid iga 3 px järel (draw_map võtab ainult pikad jooned)
    p = np.array(l, float) - (X0, Y0); out = [p[0]]
    step = min(step, np.hypot(*np.diff(p, axis=0).T).sum() / 30)  # vähemalt 30 punkti
    for a_, b_ in zip(p[:-1], p[1:]):
        n = max(1, int(np.hypot(*(b_ - a_)) / step))
        out += [a_ + (b_ - a_) * t for t in np.linspace(0, 1, n + 1)[1:]]
    return np.round(out, 1).tolist()
import json
json.dump({
    'contours': [np.asarray(l).round(1).tolist() for l in cont],
    'roads': [np.asarray(l).round(1).tolist() for l in road] + [dense(l) for l in C.get('roads_extra', [])],
    'main_road': [list(map(int, p)) for p in road_line],
    'river': [np.asarray(l).tolist() for l in strokes[3][1]],
}, open(f'{NAME}_guides.json', 'w'))
Image.fromarray(u8(area_f == 1) * 255).save(f'{NAME}_forest.png')
Image.fromarray(cv2.morphologyEx(u8(area_f == 2), cv2.MORPH_CLOSE, k(5)) * 255).save(f'{NAME}_settlements.png')
Image.fromarray(u8(swamp_clean) * 255).save(f'{NAME}_swamp.png')
