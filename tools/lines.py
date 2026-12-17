"""Continuous line extraction: unmixing -> skeleton graph -> chain joining -> spline smoothing."""
import numpy as np, cv2
from skimage.morphology import skeletonize
from scipy.interpolate import splprep, splev

NB = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]


def line_alpha(img, bgcol, linecol):
    """Coverage of a line colour over a known local background (per pixel)."""
    P = img.astype(np.float32); B = bgcol.astype(np.float32)
    L = np.array(linecol, np.float32)
    v = L - B
    vv = (v * v).sum(2) + 1e-6
    a = ((P - B) * v).sum(2) / vv
    resid = np.sqrt((((P - B) - a[..., None] * v) ** 2).sum(2))
    return np.where(resid < 22, np.clip(a, 0, 1), 0)


def branches(sk):
    """Split a skeleton into pixel paths between end/junction nodes."""
    pts = set(zip(*np.nonzero(sk)))
    nbrs = {p: [(p[0] + dy, p[1] + dx) for dy, dx in NB if (p[0] + dy, p[1] + dx) in pts] for p in pts}
    node = {p for p in pts if len(nbrs[p]) != 2}
    used = set(); out = []
    for n in node:
        for m in nbrs[n]:
            if (n, m) in used: continue
            path = [n, m]; used.add((n, m)); used.add((m, n))
            prev, cur = n, m
            while cur not in node:
                nx = [q for q in nbrs[cur] if q != prev and (cur, q) not in used]
                if not nx: break
                used.add((cur, nx[0])); used.add((nx[0], cur))
                prev, cur = cur, nx[0]; path.append(cur)
            out.append(path)
    # pure loops (no node)
    rest = pts - {p for b in out for p in b}
    while rest:
        s = rest.pop(); path = [s]; prev, cur = None, s
        while True:
            nx = [q for q in nbrs[cur] if q != prev and q in rest]
            if not nx: break
            prev, cur = cur, nx[0]; rest.discard(cur); path.append(cur)
        path.append(s); out.append(path)
    return [[(x, y) for y, x in b] for b in out]


def chain(br, spur=6):
    """Drop short spurs and merge branches meeting at degree-2 junctions (smoothest continuation)."""
    br = [b for b in br if len(b) >= 2]
    def ends(b): return [tuple(b[0]), tuple(b[-1])]
    def tangent(b, at_end):
        q = np.array(b[-8:] if at_end else b[:8][::-1], float)
        d = q[-1] - q[0]; n = np.hypot(*d)
        return d / n if n else d
    changed = True
    while changed:
        changed = False
        deg = {}
        for i, b in enumerate(br):
            for e in ends(b): deg.setdefault(e, []).append(i)
        # remove spurs: short branch with one free end
        for i, b in enumerate(br):
            if len(b) < spur:
                e0, e1 = ends(b)
                if (len(deg[e0]) == 1) != (len(deg[e1]) == 1):
                    br.pop(i); changed = True; break
        if changed: continue
        for e, idx in deg.items():
            idx = list(dict.fromkeys(idx))
            if len(idx) < 2: continue
            best = None
            for a in range(len(idx)):
                for c in range(a + 1, len(idx)):
                    A, C = br[idx[a]], br[idx[c]]
                    ta = tangent(A, tuple(A[-1]) == e); tc = tangent(C, tuple(C[-1]) == e)
                    s = -(ta @ tc)  # 1 = straight through
                    if best is None or s > best[0]: best = (s, idx[a], idx[c])
            if best and best[0] > 0.3 and best[1] != best[2]:
                _, i, j = best
                A = br[i] if tuple(br[i][-1]) == e else br[i][::-1]
                C = br[j] if tuple(br[j][0]) == e else br[j][::-1]
                br[i] = A + C[1:]; br.pop(j); changed = True; break
    return br


def join_gaps(lines, hidden, short=14, long=60):
    """Join line ends whose directions agree; long gaps only across hidden (covered) pixels."""
    def tang(l, at_end):
        q = np.array(l[-10:] if at_end else l[:10][::-1], float)
        d = q[-1] - q[0]; n = np.hypot(*d)
        return d / n if n else d
    closed = [False] * len(lines)
    while True:
        best = None
        E = [(i, s) for i in range(len(lines)) if not closed[i] for s in (0, 1)]
        for a in range(len(E)):
            i, si = E[a]; pa = np.array(lines[i][-1 if si else 0], float); ta = tang(lines[i], si)
            for b in range(a + 1, len(E)):
                j, sj = E[b]
                if i == j and (si == sj or len(lines[i]) < 30): continue
                pb = np.array(lines[j][-1 if sj else 0], float)
                v = pb - pa; d = np.hypot(*v)
                if d < 1 or d > long: continue
                u = v / d; tb = tang(lines[j], sj)
                al = min(ta @ u, -(tb @ u))
                if al < (0.0 if d <= 9 else 0.55): continue
                if d > short:
                    n = int(d); xs = np.linspace(pa[0], pb[0], n).astype(int); ys = np.linspace(pa[1], pb[1], n).astype(int)
                    if hidden[ys.clip(0, hidden.shape[0] - 1), xs.clip(0, hidden.shape[1] - 1)].mean() < 0.5: continue
                score = d * (2 - al)
                if best is None or score < best[0]: best = (score, i, si, j, sj)
        if not best: return lines
        _, i, si, j, sj = best
        if i == j:
            lines[i] = lines[i] + [lines[i][0]]; closed[i] = True; continue
        A = lines[i] if si == 1 else lines[i][::-1]
        B = lines[j] if sj == 0 else lines[j][::-1]
        lines[i] = A + B
        lines.pop(j); closed.pop(j)


def smooth(l, s_per_pt=0.6):
    p = np.array(l, float)
    keep = np.r_[True, np.hypot(*np.diff(p, axis=0).T) > 0]
    p = p[keep]
    if len(p) < 5: return p
    is_closed = np.hypot(*(p[0] - p[-1])) < 3
    try:
        tck, _ = splprep(p.T, s=len(p) * s_per_pt, per=1 if is_closed else 0)
        n = max(8, len(p) // 3)
        x, y = splev(np.linspace(0, 1, n), tck)
        return np.column_stack([x, y])
    except Exception:
        return p


def extract(img, bgcol, linecol, occ, hidden, thr=0.28, min_len=10):
    a = line_alpha(img, bgcol, linecol)
    m = (a > thr) & ~occ
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
    sk = skeletonize(m > 0)
    ls = chain(branches(sk))
    ls = [l for l in ls if len(l) >= 4]
    ls = join_gaps(ls, hidden)
    ls = [l for l in ls if len(l) >= min_len]
    return [smooth(l) for l in ls], m


def to_d(lines):
    out = []
    for p in lines:
        closed_ = np.hypot(*(p[0] - p[-1])) < 2
        out.append('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in p) + ('Z' if closed_ else ''))
    return ' '.join(out)
