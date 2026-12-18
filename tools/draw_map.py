"""Own map in the style of the source: same coordinates, clean geometry.
Hills are a height model -> contours are always closed or run to the edge and never cross.

Kasutus: python3 tools/draw_map.py <nimi> images/tactics/<nimi>.svg  (nimi: joeuletus, kohtumislahing)
Sisend (tools/): <nimi>_guides.json (jõgi, teed, maantee keskjooned), <nimi>_forest.png,
<nimi>_settlements.png, <nimi>_swamp.png (maskid). Need tehakse allika jooniselt vectorize.py-ga.
Künkad (hill(...)) paigutatakse käsitsi allika kõrgusjoonte silmuste kohale; iga skeem saab oma HILLS-ploki."""
import json, sys, os, numpy as np, cv2
from PIL import Image
from scipy.interpolate import splprep, splev
from skimage import measure

NAME, OUT = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
P = lambda suf: os.path.join(HERE, f'{NAME}_{suf}')
g = json.load(open(P('guides.json')))
mask = lambda suf: np.array(Image.open(P(suf)).convert('L')) > 127
forest = mask('forest.png'); H, W = forest.shape; pale = mask('settlements.png').astype(np.uint8); swamp = mask('swamp.png')
k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
u8 = lambda m: m.astype(np.uint8)

# ---------- height model (hills placed where the source has contour loops) ----------
yy, xx = np.mgrid[0:H, 0:W].astype(float)
def hill(cx, cy, sx, sy, a, rot=0):
    c, s = np.cos(rot), np.sin(rot)
    dx, dy = xx - cx, yy - cy
    u, v = c * dx + s * dy, -s * dx + c * dy
    return a * np.exp(-(u ** 2 / (2 * sx ** 2) + v ** 2 / (2 * sy ** 2)))
def hills_joeuletus():
    Z = np.zeros((H, W))
    Z += hill(20, 95, 120, 48, 3.2)            # NW ridge running east
    Z += hill(500, 162, 55, 24, 1.6)           # small hill north of road bend
    Z += hill(515, -25, 55, 75, 2.4)           # hill entering from top edge
    Z += hill(662, 175, 26, 62, 2.6, 0.1)      # east ridge, northern summit
    Z += hill(680, 268, 18, 22, 1.4)           # east ridge, southern knoll
    Z += hill(675, 210, 45, 110, 0.8, 0.15)    # east ridge base
    Z += hill(800, 40, 40, 30, 1.5)            # NE corner
    # southern slope: rises to the south in wavy east-west bands
    y0 = 330 + 22 * np.sin(xx / 95.0) + 18 * np.sin(xx / 41.0 + 1.0) - 0.08 * (xx - 400)
    Z += 2.9 / (1 + np.exp(-(yy - y0) / 45.0))
    Z += hill(780, 520, 120, 80, 1.0)          # SE rise
    return Z

def hills_kohtumislahing():
    # allika kõrgusjoonte silmused (joonis 7-11, kaardi koordinaadid = allikas − (13, 11))
    Z = np.zeros((H, W))
    Z += hill(225, 450, 26, 38, 3.6)           # loode, põhja-lõuna kõrgendik: põhjatipp
    Z += hill(238, 565, 28, 55, 3.6)           # sama kõrgendiku lõunatipp
    Z += hill(232, 520, 60, 150, 1.4)          # kõrgendiku jalam
    Z += hill(540, 620, 55, 22, 2.0)           # keskel ovaalne küngas
    Z += hill(530, 610, 120, 50, 1.0)
    Z += hill(440, 310, 330, 32, 1.6, -0.05)   # põhjas ida-lääne seljak (sinised üksused)
    Z += hill(1300, 745, 160, 26, 2.8, 0.05)   # idas seljak paremast servast
    Z += hill(1250, 800, 200, 70, 1.0)
    Z += hill(500, 980, 70, 120, 1.9)          # lõunaserv keskel
    Z += hill(990, 990, 110, 70, 1.9)          # lõunaserv idas
    Z += hill(30, 870, 28, 70, 2.4)            # edelanurk
    Z += hill(100, 990, 170, 140, 1.1)
    Z += hill(160, 0, 260, 60, 1.6, -0.2)      # loodenurk
    Z += hill(1090, 200, 120, 60, 1.0)         # legendi all (allikas peidab), servajoon y≈300
    return Z

def hills_brigaadikaitse():
    # Kõrgusmudel allika kõrgusjoontest: iga nähtav joonetükk saab taseme (guides.json 'height'),
    # vahealad (tingmärkide all) täidab harmooniline interpolatsioon → jooned suletud või servani, ei lõiku.
    from scipy.sparse import lil_matrix
    from scipy.sparse.linalg import spsolve
    hgt = g['height']; f = 3; h, w = H // f + 1, W // f + 1
    val = np.full((h, w), np.nan)
    for pc in hgt['pieces']:
        for x, y in pc['pts']: val[int(y) // f, int(x) // f] = (pc['lv'] + 1) * 0.9
    for x, y, lv in hgt['seeds']: val[int(y) // f, int(x) // f] = (lv + 1) * 0.9
    idx = -np.ones((h, w), int); free = np.isnan(val); idx[free] = np.arange(free.sum())
    A = lil_matrix((free.sum(), free.sum())); b = np.zeros(free.sum())
    for (y, x) in zip(*np.nonzero(free)):
        i = idx[y, x]; nb = [(y + dy, x + dx) for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= y + dy < h and 0 <= x + dx < w]
        A[i, i] = len(nb)
        for q in nb:
            if free[q]: A[i, idx[q]] = -1
            else: b[i] += val[q]
    z = val.copy(); z[free] = spsolve(A.tocsr(), b)
    z = cv2.GaussianBlur(z.astype(np.float32), (0, 0), 1.2)
    return cv2.resize(z, (W, H), interpolation=cv2.INTER_CUBIC).astype(float)

Z = {'joeuletus': hills_joeuletus, 'kohtumislahing': hills_kohtumislahing, 'brigaadikaitse': hills_brigaadikaitse}[NAME]()

levels = np.arange(0.9, Z.max(), 0.9)

def smooth_line(p, s=1.0, n=None, closed=False):
    p = np.asarray(p, float)
    keep = np.r_[True, np.hypot(*np.diff(p, axis=0).T) > 0.5]; p = p[keep]
    if len(p) < 4: return p
    tck, _ = splprep(p.T, s=len(p) * s, per=1 if closed else 0)
    x, y = splev(np.linspace(0, 1, n or max(20, len(p) // 2)), tck)
    return np.column_stack([x, y])

def d_of(p, close=False):
    return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in p) + ('Z' if close else '')

contour_d = []
for lv in levels:
    for c in measure.find_contours(Z, lv):
        p = c[:, ::-1]
        if len(p) < 15: continue
        closed = np.hypot(*(p[0] - p[-1])) < 1.5
        contour_d.append(d_of(smooth_line(p, 0.5, closed=closed), closed))

# ---------- river: one smooth course through the traced centreline ----------
rv = [np.array(l, float) for l in g['river']]
HAS_RIVER = bool(rv)
rv.sort(key=lambda l: min(l[0][1], l[-1][1]))
pts = []
for l in rv:
    if l[0][1] > l[-1][1]: l = l[::-1]
    pts.extend(l.tolist())
if HAS_RIVER:
    pts = np.array(pts)
    river = smooth_line(pts, 1.5, 220)
    river[0][1] = -5; river[-1][1] = H + 5

# ---------- roads: smooth, ends snapped to the edge or to another road ----------
roads = [np.array(l, float) for l in g['roads'] if len(l) >= 25]
roads = [smooth_line(l, 3.0) for l in roads]
HAS_MAIN = len(g['main_road']) >= 4
main = smooth_line(np.array(g['main_road'], float), 2.0, 80) if HAS_MAIN else np.array([[-1e6, -1e6]])
if NAME == 'joeuletus': main[0] = [main[0][0] - 30, -5]  # main road leaves the map at the top edge
def connect_network(roads, main, settle_mask):
    """Every road end must reach the map edge, another road or a settlement."""
    sdist = cv2.distanceTransform(u8(~(settle_mask > 0)), cv2.DIST_L2, 5)
    def tangent(l, end):
        q = l[-6:] if end else l[:6][::-1]
        v = q[-1] - q[0]; n = np.hypot(*v); return v / n if n else v
    def ok(p, i, roads):
        if min(p[0], W - p[0], p[1], H - p[1]) < 2: return True
        xi, yi = int(np.clip(p[0], 0, W - 1)), int(np.clip(p[1], 0, H - 1))
        if sdist[yi, xi] < 3: return True
        for j, o in enumerate(roads + [main]):
            if j == i: continue
            if np.hypot(*(o - p).T).min() < 3: return True
        return False
    def curve(p, t, q, tq=None):
        d = np.hypot(*(q - p)); c1 = p + t * d * 0.4
        c2 = q - (tq if tq is not None else (q - c1) / (np.hypot(*(q - c1)) + 1e-6)) * d * 0.4
        u = np.linspace(0, 1, max(6, int(d / 4)))[:, None]
        return (1-u)**3*p + 3*(1-u)**2*u*c1 + 3*(1-u)*u**2*c2 + u**3*q
    def ray_to_edge(p, t):
        ts = [((0 if t[0] < 0 else W) - p[0]) / t[0] if abs(t[0]) > 1e-6 else 1e9,
              ((0 if t[1] < 0 else H) - p[1]) / t[1] if abs(t[1]) > 1e-6 else 1e9]
        s_ = min(x for x in ts if x > 0); return p + t * (s_ + 5), s_
    changed = True
    while changed:
        changed = False
        for i in range(len(roads)):
            for end in (0, 1):
                l = roads[i]; p = l[-1 if end else 0]
                if ok(p, i, roads): continue
                t = tangent(l, end); best = None
                # 1) another dangling end facing this one
                for j in range(len(roads)):
                    if j == i: continue
                    for e2 in (0, 1):
                        q = roads[j][-1 if e2 else 0]
                        if ok(q, j, roads): continue
                        v = q - p; d = np.hypot(*v)
                        if d < 90 and (v / d) @ t > 0.3 and (-(v / d)) @ tangent(roads[j], e2) > 0.3:
                            sc = d * 0.6
                            if best is None or sc < best[0]: best = (sc, 'join', j, e2)
                # 2) nearest point on another road or settlement ahead
                for j, o in enumerate(roads + [main]):
                    if j == i: continue
                    v = o - p; d = np.hypot(*v.T); fw = (v @ t) / (d + 1e-6)
                    cand = np.where((fw > 0.45) & (d < 120))[0]
                    if len(cand):
                        m = cand[d[cand].argmin()]
                        if best is None or d[m] < best[0]: best = (d[m], 'road', o[m])
                ys_, xs_ = np.nonzero(settle_mask)
                if len(xs_):
                    v = np.column_stack([xs_, ys_]) - p; d = np.hypot(*v.T); fw = (v @ t) / (d + 1e-6)
                    cand = np.where((fw > 0.6) & (d < 100))[0]
                    if len(cand):
                        m = cand[d[cand].argmin()]
                        if best is None or d[m] < best[0]: best = (d[m], 'road', np.array([xs_[m], ys_[m]], float))
                # 3) straight on to the map edge
                q, dist = ray_to_edge(p, t)
                if best is None and dist < 260: best = (dist, 'edge', q)
                # 4) a short stub that leads nowhere is dropped; longer ones go to the nearest road
                if best is None and np.hypot(*np.diff(l, axis=0).T).sum() < 150:
                    roads.pop(i); changed = True; break
                if best is None:
                    for j, o in enumerate(roads + [main]):
                        if j == i: continue
                        v = o - p; d = np.hypot(*v.T); fw = (v @ t) / (d + 1e-6)
                        cand = np.where((fw > -0.2) & (d < 170))[0]
                        if len(cand):
                            m = cand[d[cand].argmin()]
                            if best is None or d[m] < best[0]: best = (d[m], 'road', o[m])
                if best is None:
                    continue
                if best[1] == 'join':
                    j, e2 = best[2], best[3]
                    q = roads[j][-1 if e2 else 0]
                    seg = curve(p, t, q, -tangent(roads[j], e2))
                    A = l if end else l[::-1]
                    B = roads[j] if e2 == 0 else roads[j][::-1]
                    roads[i] = np.vstack([A, seg[1:-1], B]); roads.pop(j)
                else:
                    seg = curve(p, t, best[2])
                    roads[i] = np.vstack([l, seg[1:]]) if end else np.vstack([seg[::-1][:-1], l])
                changed = True
                break
            if changed: break
    dangling = [(i, e) for i in range(len(roads)) for e in (0, 1) if not ok(roads[i][-1 if e else 0], i, roads)]
    return roads, dangling

# ---------- forest and settlements ----------
def area_d(mask, blur=4.0, eps=1.0, min_area=120):
    S = 3
    m = cv2.resize(u8(mask) * 255, (W * S, H * S), interpolation=cv2.INTER_LINEAR)
    m = cv2.GaussianBlur(m, (0, 0), blur * S)
    _, m = cv2.threshold(m, 127, 255, cv2.THRESH_BINARY)
    cs, _ = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    out = []
    for c in cs:
        if cv2.contourArea(c) < min_area * S * S: continue
        c = cv2.approxPolyDP(c, eps * S, True)[:, 0, :] / S
        out.append(d_of(c, True))
    return ' '.join(out)
forest_d = area_d(forest)
roads, dangling = connect_network(roads, main, pale)
print('lahtisi teeotsi:', len(dangling), [tuple(roads[i][-1 if e else 0].round()) for i, e in dangling])
assert not dangling, 'Mõni tee lõpeb keset maastikku'
set_d = []
cs, _ = cv2.findContours(u8(pale), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
for c in cs:
    if cv2.contourArea(c) < 250: continue
    set_d.append(d_of(cv2.approxPolyDP(c, 2.5, True)[:, 0, :], True))

# ---------- swamp: standard marsh marks inside the source's swamp areas ----------
sw = cv2.dilate(u8(swamp), k(31))
sw = cv2.erode(sw, k(15)) > 0
marsh = []
ys, xs = np.nonzero(sw)
for y in range(0, H, 11):
    off = 9 if (y // 11) % 2 else 0
    for x in range(off, W, 18):
        if 0 <= y < H and 0 <= x < W and sw[y, x]:
            if ((x // 18) + (y // 11)) % 3 == 0:  # tuft
                marsh.append(f'M{x-4} {y}h8M{x} {y}v-5M{x} {y}l-3 -4M{x} {y}l3 -4')
            else:
                marsh.append(f'M{x-4} {y}h8')

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<rect width="{W}" height="{H}" fill="#C5E0B5"/>
<path id="mets" d="{forest_d}" fill="#A6D28D"/>
<path id="soo" d="{' '.join(marsh)}" fill="none" stroke="#4F5D49" stroke-width="1" stroke-linecap="round"/>
<path id="korgusjooned" d="{' '.join(contour_d)}" fill="none" stroke="#B8AC45" stroke-width="1.15"/>
<path id="asulad" d="{' '.join(set_d)}" fill="#D7EBCE" stroke="#6E6E70" stroke-width="1"/>
<path id="teed" d="{' '.join(d_of(l) for l in roads)}" fill="none" stroke="#828486" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
{f'<g id="maantee" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="{d_of(main)}" stroke="#2C2C2C" stroke-width="4.2"/><path d="{d_of(main)}" stroke="#FFFFFF" stroke-width="2"/></g>' if HAS_MAIN else ''}
{f'<path id="jogi" d="{d_of(river)}" fill="none" stroke="#1BA9E1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' if HAS_RIVER else ''}
</svg>'''
open(OUT, 'w').write(svg)
print('contours', len(contour_d), 'roads', len(roads), 'forest', len(forest_d))
