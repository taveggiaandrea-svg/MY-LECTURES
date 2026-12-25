"""Numeri citati e disegnati nei video degli esami di Computer Programming: qui si eseguono le soluzioni, con i semi e i dati dei file d'esame,
e si scrive dati.js, che i copioni leggono (V.D). Uso: python3 video/esami/calcoli.py. Servono numpy e scipy."""
import json, os, time, functools
import numpy as np
from scipy.optimize import minimize
from scipy.special import erfc
D = {}
r = lambda a, k=4: np.round(np.asarray(a, dtype=float), k).tolist()

# ---------------------------------------------------------------- 14 dicembre 2022
def word_break(s, dic, lmax=None):
    n = len(s); R = np.zeros(n + 1, dtype=bool); R[0] = True; W = -np.ones(n + 1, dtype=int); c = 0
    for i in range(1, n + 1):
        for j in range(0 if lmax is None else max(0, i - lmax), i):
            c += 1
            if R[j] and s[j:i] in dic: R[i] = True; W[i] = j; break
    return R[-1], W, c
words = ["car", "carrot", "rotten", "cat", "cart", "tenure", "create"]; dic = set(words)
b, W, c = word_break("carrottenure", dic); assert b and W.tolist() == [-1, -1, -1, 0, -1, -1, 0, -1, -1, 3, -1, -1, 6]
np.random.seed(0); s = ''.join(np.random.choice(words) for _ in range(1000))
t = time.time(); a1 = word_break(s, dic); t1 = time.time() - t; t = time.time(); a2 = word_break(s, dic, 6); t2 = time.time() - t
assert np.array_equal(a1[1], a2[1])
traj = lambda t, x, v, a: x + v * t + .5 * a * t**2
xt, at, vt = np.array([.5, 1.2, -10.]), np.array([-.1, .5, 2.5]), np.array([1.5, 3.2, -2.1]); to = np.linspace(.1, 10, 40)
np.random.seed(0); xo = traj(to.reshape(40, 1), xt, vt, at) + .1 * np.random.randn(40, 3)
fe = lambda z: np.mean([np.dot(d, d) for d in (traj(ti, z[:3], z[3:6], z[6:]) - x for ti, x in zip(to, xo))])
z0 = np.hstack(([.1] * 3, [.2] * 3, [.3] * 3)); q = minimize(fe, z0)
D['e1'] = dict(whence=W.tolist(), len=len(s), slow=a1[2], fast=a2[2], tslow=round(t1, 2), tfast=round(t2, 4), t=r(to), xo=r(xo), fit=r(q.x), err=r(q.fun, 5), err0=r(fe(z0), 1),
               dx=r(np.sum((q.x[:3] - xt)**2), 5), dv=r(np.sum((q.x[3:6] - vt)**2), 5), da=r(np.sum((q.x[6:] - at)**2), 6), nit=q.nit, nfev=q.nfev)

# ---------------------------------------------------------------- 4 luglio 2023
p1 = [23, 52, 72, 6, 47]; calls = [0]
def rec(p, i, j, memo):
    calls[0] += 1
    if j == i + 1: return 0, []
    if memo is not None and (i, j) in memo: return memo[i, j]
    best = (np.inf, None)
    for k in range(i + 1, j):
        cl, sl = rec(p, i, k, memo); cr, sr = rec(p, k, j, memo); c = cl + cr + p[i] * p[k] * p[j]
        if c < best[0]: best = (c, [k] + sl + sr)
    if memo is not None: memo[i, j] = best
    return best
assert rec(p1, 0, 4, {}) == (36126, [3, 1, 2])
p3 = [23, 52, 72, 6, 47, 80, 22, 26, 10, 72, 5, 45, 20, 44, 49, 37]; assert rec(p3, 0, 15, {})[0] == 96630
def ncalls(n):  # chiamate senza memo: C(n) = 1 + 2 somma C(k)
    C = [0, 1]
    for m in range(2, n + 1): C.append(1 + 2 * sum(C[1:m]))
    return C[n]
def ncalls_memo(n):  # con il memo controllato prima di chiamare, come nel file d'esame: una chiamata per ogni sottoproblema diverso
    return n * (n + 1) // 2
def bodies(p):  # verifica diretta sul codice dell'esame
    cnt = [0]
    def f(i, j, memo):
        cnt[0] += 1
        if j - i == 1: return 0
        b = np.inf
        for k in range(i + 1, j):
            if (i, k) not in memo: memo[i, k] = f(i, k, memo)
            if (k, j) not in memo: memo[k, j] = f(k, j, memo)
            b = min(b, memo[i, k] + memo[k, j] + p[i] * p[k] * p[j])
        return b
    f(0, len(p) - 1, {}); return cnt[0]
assert bodies(p3) == ncalls_memo(15), (bodies(p3), ncalls_memo(15))
D['e2'] = dict(c={'%d,%d' % (i, j): rec(p1, i, j, {})[0] for i in range(4) for j in range(i + 1, 5)}, naive15=ncalls(15), memo15=ncalls_memo(15), naive4=ncalls(4), memo4=ncalls_memo(4))
np.random.seed(1); v = np.random.rand(10); a = np.random.randn(10); bb = np.random.randn(10); la, lb, lv = .1, .5, .8
Cv = lambda v: -((la * a * a.reshape(-1, 1) + lb * bb * bb.reshape(-1, 1)) * v).sum() + lv * (v * v).sum(); assert abs(Cv(v) - 1.2854017955534736) < 1e-12
q = minimize(Cv, np.ones(10)); q2 = minimize(Cv, -np.ones(10)); J = la * np.outer(a, a) + lb * np.outer(bb, bb); vs = J.sum(0) / (2 * lv)
assert np.allclose(q.x, vs, atol=1e-4) and np.allclose(q2.x, vs, atol=1e-4)
D['e2'].update(cost=r(Cv(v), 4), opt=r(q.fun, 4), v=r(q.x, 3), closed=r(vs, 3))

# ---------------------------------------------------------------- 28 agosto 2023
def accept(d, beta): return True if d <= 0 else False if beta == np.inf else np.random.rand() < np.exp(-beta * d)
def betas(b0, b1, n): B = np.zeros(n); B[:-1] = np.linspace(b0, b1, n - 1); B[-1] = np.inf; return B
def matching_sa(dist, seed, mc, b0, b1, ns, film=False):
    n = len(dist); np.random.seed(seed); nb = np.random.permutation(n); I = np.arange(n); c = dist[I, nb].sum(); best = nb.copy(); bc = c; F = [(None, c, nb.copy())]; acc = []
    for beta in betas(b0, b1, ns):
        ok = 0
        for _ in range(mc):
            j1 = np.random.randint(n); j2 = (j1 + np.random.randint(1, n)) % n
            d = dist[j1, nb[j2]] + dist[j2, nb[j1]] - dist[j1, nb[j1]] - dist[j2, nb[j2]]
            if accept(d, beta):
                nb[j1], nb[j2] = nb[j2], nb[j1]; c += d; ok += 1
                if c <= bc: bc = c; best = nb.copy()
        acc.append(ok / mc)
        if film: F.append((beta, c, nb.copy()))
    return bc, best, F, acc
n = 30; np.random.seed(112); Ax, Ay, Bx, By = (np.random.rand(n) for _ in range(4))
dist = np.sqrt((Ax.reshape(n, 1) - Bx)**2 + (Ay.reshape(n, 1) - By)**2); loop = np.array([[np.sqrt((Ax[i] - Bx[j])**2 + (Ay[i] - By[j])**2) for j in range(n)] for i in range(n)])
assert np.allclose(dist, loop)
uff = np.sqrt((Ax - np.reshape(Bx, (n, 1)))**2 + (Ay - np.reshape(By, (n, 1)))**2); assert np.allclose(uff, loop.T) and not np.allclose(uff, loop)  # la riga della soluzione ufficiale dà la trasposta
from scipy.optimize import linear_sum_assignment
ro, co = linear_sum_assignment(dist); opt = dist[ro, co].sum()
few = [matching_sa(dist, 123 + i, 100, 1., 10., 5)[0] for i in range(5)]
uf = [matching_sa(dist, 123 + i, 400, .5, 200., 100)[0] for i in range(5)]
def greedy(rep, it, seed):
    np.random.seed(seed); out = []
    for _ in range(rep):
        nb = np.random.permutation(n); c = dist[np.arange(n), nb].sum()
        for _ in range(it):
            j1 = np.random.randint(n); j2 = (j1 + np.random.randint(1, n)) % n; d = dist[j1, nb[j2]] + dist[j2, nb[j1]] - dist[j1, nb[j1]] - dist[j2, nb[j2]]
            if d <= 0: nb[j1], nb[j2] = nb[j2], nb[j1]; c += d
        out.append(c)
    return out
prova = {}
for mc, ns, b0, b1 in ((400, 100, .5, 200.), (1000, 100, .5, 100.), (1000, 100, 1., 50.), (2000, 100, 1., 50.), (2000, 100, 1., 100.), (3000, 100, 2., 60.)):
    prova['%d/%d/%g/%g' % (mc, ns, b0, b1)] = [round(matching_sa(dist, 123 + i, mc, b0, b1, ns)[0], 4) for i in range(5)]
bc, best, F, acc = matching_sa(dist, 123, 2000, 1., 100., 100, True); g = greedy(10, 10**4, 12345)
D['e3'] = dict(A=r(np.c_[Ax, Ay]), B=r(np.c_[Bx, By]), opt=round(opt, 4), nopt=co.tolist(), few=r(few), uff=r(uf), prova=prova, greedy=r(g), start=F[0][2].tolist(), c0=round(F[0][1], 3), fine=best.tolist(), cf=round(bc, 4),
               film=[[None if x[0] in (None, np.inf) else round(x[0], 1), round(x[1], 3), x[2].tolist()] for x in F[::10]], acc=r(acc[::11], 3))
pol = lambda co, x: sum(co[i] * x**i for i in range(len(co)))
np.random.seed(1234567); tc = np.random.randn(5); xs = np.linspace(-2, 2, 50); ys = pol(tc, xs) + np.random.randn(50); q = minimize(lambda c: ((ys - pol(c, xs))**2).sum() / 50, np.zeros(5))
D['e3'].update(px=r(xs, 3), py=r(ys, 3), true=r(tc, 3), sol=r(q.x, 3), mse=r(q.fun, 3), mse0=r((ys**2).mean(), 3), msetrue=r(((ys - pol(tc, xs))**2).mean(), 3), poly=r(np.polyfit(xs, ys, 4)[::-1], 3))

# ---------------------------------------------------------------- 13 dicembre 2023
def subset(v, s, fix=True):
    v = np.array(v); n = len(v); m = np.zeros((s + 1, n + 1), dtype=bool); w = -np.ones((s + 1, n + 1), dtype=int); m[0, :] = True
    for ss in range(1, s + 1):
        for j in range(1, n + 1):
            rest = ss - v[j - 1]
            if fix and rest < 0: continue
            if m[rest, j - 1]: m[ss, j:] = True; w[ss, j:] = j - 1; break
    if not m[s, n]: return m, w, None
    I = []; R = s; j = n
    while w[R, j] != -1: j = int(w[R, j]); R -= v[j]; I.append(j)
    return m, w, I[::-1]
m, w, I = subset([3, 7, 2, 10], 5); assert I == [0, 2]
fail = []
for s in range(24):
    try: m2, w2, I2 = subset([3, 7, 2, 10], s, False)
    except IndexError as e: fail.append([s, 'IndexError', str(e)]); continue
    ok = subset([3, 7, 2, 10], s)[2] is not None
    if (I2 is not None) != ok or (I2 is not None and sum([3, 7, 2, 10][i] for i in I2) != s): fail.append([s, I2, 'esiste' if ok else 'non esiste'])
m5, w5, _ = subset([3, 7, 2, 10], 5, False)
D['e4'] = dict(m=m.astype(int).tolist(), w=w.tolist(), fail=fail, m5=m5.astype(int).tolist(), w5=w5.tolist())
f = lambda x, w, b: np.tanh(np.dot(w, x) + b); assert abs(f(np.ones(3), np.ones(3), .5) - .9981778976111987) < 1e-10
np.random.seed(46347); wt = np.random.randn(20); bt = np.random.randn(); xtr = np.random.random((30, 20)); ytr = np.array([f(x, wt, bt) for x in xtr]) + .01 * np.random.randn(30)
w0 = np.random.randn(20); b0 = np.random.randn(); fit = lambda z: np.sum((np.array([f(x, z[:-1], z[-1]) for x in xtr]) - ytr)**2) / 30
q = minimize(fit, np.append(w0, b0)); q0 = minimize(fit, np.append(w0, 0.))
D['e4'].update(wt=r(wt, 3), bt=r(bt, 3), w=r(q.x[:-1], 3), b=r(q.x[-1], 3), err=float('%.3g' % q.fun), w_0=r(q0.x[:-1], 3), b_0=r(q0.x[-1], 3), err_0=float('%.3g' % q0.fun), start=r(fit(np.append(w0, 0.)), 3), maxd=r(np.abs(q0.x[:-1] - wt).max(), 3))

# ---------------------------------------------------------------- 24 gennaio 2024
def med_points(n, seed): np.random.seed(seed); x = np.random.rand(n); y = np.random.rand(n); return x, y
x, y = med_points(40, 324355); dd = np.sqrt((x - x.reshape(40, 1))**2 + (y - y.reshape(40, 1))**2)
def med_sa(k, Dn, seed, mc, b0, b1, ns):
    nei = np.argsort(dd)[:, 1:Dn + 1]; np.random.seed(seed); C = np.random.permutation(40)[:k]; cost = lambda C: dd[:, C].min(1).sum(); c = cost(C); st = C.copy(), c; bc = c; best = C.copy()
    for beta in betas(b0, b1, ns):
        for _ in range(mc):
            j = np.random.randint(k); v = np.random.choice(nei[C[j]]); N = C.copy(); N[j] = v; d = float(sum(dd[:, N].min(1) - dd[:, C].min(1)))  # punto per punto, come compute_delta_cost: con l'arrotondamento cambia l'esito di qualche mossa
            if accept(d, beta):
                C = N; c += d
                if c <= bc: bc = c; best = C.copy()
    return bc, best, st
cost0 = dd[:, np.arange(5)].min(1).sum()
r5 = [med_sa(5, 5, 8386535 + i, 100, 5., 50., 60) for i in range(3)]
r8 = {DD: [round(med_sa(8, DD, 8386535 + i, 100, 5., 50., 150)[0], 4) for i in range(10)] for DD in (5, 6)}
bad8 = [round(med_sa(8, 5, 8386535 + i, 100, 5., 5., 5)[0], 4) for i in range(10)]
b5 = min(r5, key=lambda q: q[0])
D['e5'] = dict(P=r(np.c_[x, y]), cost0=round(cost0, 3), best5=round(b5[0], 4), c5=b5[1].tolist(), all5=[round(q[0], 4) for q in r5], k8=r8, bad8=bad8, ex_i=int(np.argsort(dd[12])[0]), near12=np.argsort(dd[12])[:6].tolist())
def soft(z, xp, yp, b=100.):
    d = (z[::2] - xp.reshape(-1, 1))**2 + (z[1::2] - yp.reshape(-1, 1))**2; return -np.log(np.sum(np.exp(-b * d), axis=1)).sum() / b
np.random.seed(7538639); xp = np.random.rand(20); yp = np.random.rand(20); R = []
for i in range(20): z = np.random.rand(10); q = minimize(lambda z: soft(z, xp, yp), z); R.append((q.fun, q.x))
bz = min(R, key=lambda q: q[0]); q01 = minimize(lambda z: soft(z, xp, yp, .1), np.random.rand(10))
D['e5'].update(Q=r(np.c_[xp, yp]), runs=r([q[0] for q in R]), z=r(bz[1]), fun=r(bz[0]), z1=r(R[0][1]), zb=r(q01.x, 3), mean=r([xp.mean(), yp.mean()], 3))

# ---------------------------------------------------------------- 2 luglio 2024
P1 = np.array([[[.60271912, 0], [.39728088, 0]], [[0, .23510823], [0, .76489177]]]); P2 = np.array([[[0, 0], [.55435491, .44564509]], [[.86483329, .13516671], [0, 0]]])
def tree(seq, P, memo):
    L = len(seq); p = np.zeros(2); ch = [None, None]
    if L == 1: p[seq[0]] = 1; memo[str(seq)] = p, ch; return p
    for k in range(1, L):
        l, rr = seq[:k], seq[k:]; pl = memo[str(l)][0] if str(l) in memo else tree(l, P, memo); pr = memo[str(rr)][0] if str(rr) in memo else tree(rr, P, memo)
        for hp in range(2):
            for hl in range(2):
                for hr in range(2):
                    q = pl[hl] * pr[hr] * P[hp, hl, hr]
                    if q > p[hp]: p[hp] = q; ch[hp] = (k, hl, hr)
    memo[str(seq)] = p, ch; return p
def build(seq, memo, h): c = memo[str(seq)][1][h]; return h if c is None else [h, build(seq[:c[0]], memo, c[1]), build(seq[c[0]:], memo, c[2])]
S1 = np.array([0, 0, 1, 0, 1, 0, 0]); mm = {}; assert np.allclose(tree(S1, P2, mm), [.07121367, .08858539]) and mm[str(S1)][1] == [(4, 1, 0), (6, 0, 0)]
E = np.array([1, 0, 1, 1, 0]); me = {}; pe = tree(E, P2, me); fig = P2[0, 1, 0] * P2[0, 1, 1] * P2[1, 0, 0] * P2[1, 1, 0]
ms = {}; T3 = np.array([1, 0, 1]); tree(T3, P2, ms)
D['e6'] = dict(ex=r(pe, 5), exc=me[str(E)][1], tree=build(E, me, int(np.argmax(pe))), fig=r(fig, 5), fig1=r(P1[0, 1, 0] * P1[0, 1, 1] * P1[1, 0, 0] * P1[1, 1, 0], 5), s1=r(mm[str(S1)][0], 5), s1c=mm[str(S1)][1], s1t=build(S1, mm, 1), nsub=len(mm),
               t3={k: [r(v[0], 4), v[1]] for k, v in ms.items()}, esub={k: [r(v[0], 4), v[1]] for k, v in me.items()}, cat=[1, 1, 2, 5, 14, 42, 132])
fc = lambda x, J: .25 * np.sum(x**4) + np.sum(J * x[:-1] * x[1:]); assert abs(fc(np.array([.1, 2., -1.2, 3.]), np.array([-.1, 2.1, -.5])) - 21.508425) < 1e-6
np.random.seed(12345); J = 2 * np.random.rand(19) - 1; z = minimize(lambda x: fc(x, J), np.zeros(20)); H = np.diag(J, 1) + np.diag(J, -1); ev = np.linalg.eigvalsh(H); R = [minimize(lambda x: fc(x, J), np.random.rand(20)) for _ in range(20)]
D['e6'].update(zero=[r(z.fun, 4), z.nit], ev=r([ev.min(), ev.max()], 3), runs=r([q.fun for q in R]), best=r(min(q.fun for q in R)), bx=r(min(R, key=lambda q: q.fun).x, 3))

# ---------------------------------------------------------------- 28 agosto 2024
def graph(n, sigma, seed, k=3):
    if seed is not None: np.random.seed(seed)
    s = int(np.sqrt(n)); x = np.zeros(n); y = np.zeros(n); p = 0
    for i in range(s):
        for j in range(s): x[p] = j + sigma * np.random.randn(); y[p] = i + sigma * np.random.randn(); p += 1
    d = np.sqrt((x - x.reshape(n, 1))**2 + (y - y.reshape(n, 1))**2); N = {i: [] for i in range(n)}
    for i in range(n):
        for j in np.argsort(d[i])[1:k + 1]:
            j = int(j)
            if j not in N[i]: N[i].append(j)
            if i not in N[j]: N[j].append(i)
    return x, y, N
def color_sa(N, c, seed, mc, b0, b1, ns):
    n = len(N); np.random.seed(seed); K = np.random.choice(c, n); cost = sum(K[j] == K[i] for i in N for j in N[i]) / 2; st = K.copy(), cost; bc = cost; best = K.copy(); acc = []; tr = [cost]
    for beta in betas(b0, b1, ns):
        ok = 0
        for _ in range(mc):
            i = np.random.randint(n); nw = (K[i] + np.random.randint(1, c)) % c; d = sum(int(K[j] == nw) - int(K[j] == K[i]) for j in N[i])
            if accept(d, beta):
                K[i] = nw; cost += d; ok += 1
                if cost <= bc: bc = cost; best = K.copy()
        acc.append(ok / mc); tr.append(cost)
    return bc, best, st, acc, tr
x, y, N = graph(100, .1, 1234); assert N[0] == [10, 1, 11] and N[1] == [0, 2, 11] and N[10] == [0, 20, 11] and N[20] == [10, 21, 30]
ne = sum(map(len, N.values())) // 2; R = [color_sa(N, 3, 3865 + i, 100, 2., 10., 200) for i in range(10)]; few = [int(color_sa(N, 3, 3865 + i, 10, 2., 10., 2)[0]) for i in range(10)]
D['e7'] = dict(P=r(np.c_[x, y], 3), E=[[i, j] for i in N for j in N[i] if i < j], ne=ne, costs=[int(q[0]) for q in R], few=few, start=R[0][2][0].tolist(), c0=int(R[0][2][1]), best=R[0][1].tolist(), acclast=[q[3][-1] for q in R], tr=[int(v) for v in R[0][4][:60]])
def clique(N): return next(([a, b, c, d] for a in N for b in N[a] if b > a for c in N[b] if c > b and c in N[a] for d in N[c] if d > c and d in N[a] and d in N[b]), None)
fr = 0; pick = None
for sd in range(200):
    X, Y, M = graph(25, .2, sd); q = clique(M); fr += q is not None
    if pick is None and q is not None: pick = sd, r(np.c_[X, Y], 3), [[i, j] for i in M for j in M[i] if i < j], q, color_sa(M, 3, 1, 300, 2., 10., 60)
ng = 0
for sd in range(40):
    X, Y, M = graph(25, .2, sd); q = color_sa(M, 3, 1, 200, 2., 10., 40); ng += (q[0] > 0) == (clique(M) is not None)
D['e7'].update(k4=fr / 200, agree=ng, K=dict(seed=pick[0], P=pick[1], E=pick[2], q=pick[3], cost=int(pick[4][0]), col=pick[4][1].tolist()))
ga = lambda x: (2 * np.pi)**-.5 * np.exp(-x**2 / 2); ph = lambda x: .5 * erfc(-x / np.sqrt(2)); a, b, c, d = .1, .2, .1, .4; g = lambda x: a * ph(b * x)**2 - c * ph(x) + d
dg1 = lambda x: 2 * a * ph(b * x) * ga(b * x) + c * ga(x); dg2 = lambda x: 2 * a * b * ph(b * x) * ga(b * x) - c * ga(x); dg3 = lambda x: 4 * a**2 * ga(b * x) - c * ga(x); num = lambda x: (g(x + 1e-5) - g(x - 1e-5)) / 2e-5
q = minimize(lambda z: g(z[0]), 0.); T = [[X] + [float('%.5f' % h(X)) for h in (num, dg1, dg2, dg3)] for X in (-1., .5, 2.)]
gx = np.linspace(-10, 10, 201); x0 = -5.
while abs(minimize(lambda z: g(z[0]), x0).x[0] - q.x[0]) > 1e-2: x0 += .01
far = minimize(lambda z: g(z[0]), -4.)
from scipy.optimize import brentq
top = brentq(dg2, -4, -.5)
D['e7'].update(gx=r(gx, 2), gy=r(g(gx), 5), xmin=r(q.x[0], 4), gmin=r(q.fun, 5), nfev=q.nfev, T=T, thr=round(x0, 2), far=[r(far.x[0], 2), r(far.fun, 4), far.nit], top=[r(top, 3), r(g(top), 5)], ginf=[a * 0 + d, a - c + d])

# ---------------------------------------------------------------- 27 agosto 2025
def change(amount, coins):
    dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)]
    for i in range(len(coins) + 1): dp[i][0] = 1
    for i in range(1, len(coins) + 1):
        for A in range(1, amount + 1):
            dp[i][A] = dp[i - 1][A]
            if A >= coins[i - 1]: dp[i][A] += dp[i][A - coins[i - 1]]
    return dp
def change_opt(amount, coins):
    dp = [1] + [0] * amount
    for i in range(1, len(coins) + 1):
        nx = [1] + [0] * amount
        for A in range(1, amount + 1):
            nx[A] = dp[A]
            if A - coins[i - 1] >= 0: nx[A] += nx[A - coins[i - 1]]
        dp = nx
    return dp[amount]
def ogf(amount, coins):
    co = np.zeros(amount + 1, dtype=np.int64); co[0] = 1
    for c in coins: fa = np.zeros(amount + 1, dtype=np.int64); fa[::c] = 1; co = np.convolve(co, fa)[:amount + 1]
    return co[-1]
for am, cs, ex in [(5, [1, 2, 5], 4), (3, [2], 0), (0, [1, 2, 5], 1), (10, [10], 1), (10, [2, 5], 2), (7, [1, 3, 4, 5], 6), (12, [2, 3, 7], 4), (5, [], 0), (4, [1, 2], 3), (11, [1, 2, 5], 11), (6, [1, 3, 5], 4), (8, [2, 3, 5], 3)]:
    assert change(am, cs)[-1][am] == ex == change_opt(am, cs) == ogf(am, cs)
D['e8'] = dict(dp=change(5, [1, 2, 5]), alias=[[0] * 3] * 2)
F = lambda x: (x + 1)**2 * (1 + np.sin(2 * x)**2); h = .01; fo = lambda x: (F(x + h) - F(x)) / h; ce = lambda x: (F(x + h) - F(x - h)) / (2 * h); dF = lambda x: 2 * (x + 1) * (1 + np.sin(2 * x)**2) + (x + 1)**2 * 2 * np.sin(4 * x)
T1, T2 = [4.025], [4.025]; cb = lambda xk, L: L.append(float(np.asarray(xk).ravel()[0])); F1 = lambda x: F(x[0]); 
r1 = minimize(F, 4.025, jac=fo, callback=lambda xk: cb(xk, T1)); r2 = minimize(F, 4.025, jac=ce, callback=lambda xk: cb(xk, T2))
fx = np.linspace(-2, 5, 351); loc = [float(v) for v in fx[1:-1][(F(fx)[1:-1] < F(fx)[:-2]) & (F(fx)[1:-1] < F(fx)[2:])]]; gd = 4.025
for _ in range(20000): gd -= 1e-3 * dF(gd)
D['e8'].update(fx=r(fx, 3), fy=r(F(fx), 4), fow=[r(r1.x[0], 4), r(r1.fun, 4), r1.nit, bool(r1.success)], cen=[r(r2.x[0], 4), r(r2.fun, 6), r2.nit, bool(r2.success)], T1=r(T1, 4), T2=r(T2, 4), f0=r(F(4.025), 3), d0=r([fo(4.025), ce(4.025), dF(4.025)], 4), loc=r(loc, 3), gd=[r(gd, 4), r(F(gd), 4)], locf=r([F(v) for v in loc], 3), msg=[r1.message, r2.message])

# ---------------------------------------------------------------- 16 dicembre 2025
def jumps(R, C):
    n = len(R); K = len(C); dp = -np.ones(n); pr = -np.ones(n, dtype=int); dp[0] = R[0]
    for j in range(1, n):
        for i in range(max(0, j - K), j):
            if dp[i] < C[j - i - 1]: continue
            k = dp[i] - C[j - i - 1] + R[j]
            if k > dp[j]: dp[j] = k; pr[j] = i
    if pr[-1] == -1: return dp, pr, []
    j = n - 1; path = [j]
    while j > 0: j = int(pr[j]); path.append(j)
    return dp, pr, path[::-1]
Re = np.array([3., .4, .3, 1.8, .5]); Co = np.array([1.5, 2.4, 2.]); dp, pr, path = jumps(Re, Co); assert path == [0, 3, 4] and abs(dp[-1] - 1.8) < 1e-9
D['e9'] = dict(dp=r(dp, 2), pr=pr.tolist(), path=path)
G = lambda x, t: np.array([np.exp(t[0] * x[0]), np.tanh(t[1] * x[1] + t[2])]); Hh = lambda x, o: np.array([np.cos(o[0] * x[0]), np.exp(o[1] * x[1] + o[2])])
np.random.seed(12345678); da = .1 * np.random.rand(2, 10)
def loopm(t, o): return sum((G(da[:, i], t)[j] - Hh(da[:, i], o)[j])**2 for i in range(10) for j in range(2)) / 20
vec = lambda t, o: ((G(da, t) - Hh(da, o))**2).mean(); assert abs(loopm(np.ones(3), np.ones(3)) - vec(np.ones(3), np.ones(3))) < 1e-14
ms = lambda z: vec(z[:3], z[3:]); q = minimize(ms, np.ones(6)); tt = np.linspace(-1, 1, 101); W3 = [np.random.randn(6) for _ in range(3)]; sl = [[float('%.5f' % ms(q.x + t * w)) for t in tt] for w in W3]; slz = [float('%.7f' % ms(q.x + t * W3[2])) for t in np.linspace(-.1, .6, 71)]
D['e9'].update(theta=r(q.x[:3], 3), omega=r(q.x[3:], 3), mse=float('%.3g' % q.fun), mse1=r(ms(np.ones(6)), 4), sl=sl, slz=slz, da=r(da, 4))

here = os.path.dirname(os.path.abspath(__file__))
class E(json.JSONEncoder):
    def default(self, o): return o.item() if hasattr(o, 'item') else str(o)
open(here + '/dati.js', 'w').write('/* generato da calcoli.py */\nwindow.V.D=' + json.dumps(D, cls=E, separators=(',', ':')) + ';\n')
if __name__ == '__main__':
    sh = {k: {a: b for a, b in v.items() if len(json.dumps(b, cls=E)) < 420} for k, v in D.items()}
    print(json.dumps(sh, cls=E, indent=0).replace('\n', ' '))
