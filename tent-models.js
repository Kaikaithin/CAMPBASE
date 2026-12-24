/* テント10選のテントの形。tent-shelter.js のあとに読み込む。
   単位は m。どのテントも、まず「長さ方向が x、寝室が +x 側」で組み立てる。
   前（-x側）が入口のテントは、最後に90度回して、入口を焚き火の側へ向ける。
   basis … 何をもとに形を作ったか（ページの設定欄に出る） */
(() => {
  "use strict";
  const { build: buildShelter, Mesh, HARD, CLOTH, range, v: { add, mul, norm, mix, clamp, smooth } } = window.CampTent;
  const BLACK = [.06, .06, .06], SILVER = [.80, .81, .82], POLE = [0, 0, 1, 4], NET = [0, 0, 1, 3], CORD = [.85, .82, .74];
  const FLY = (sheer, wrinkle = .7) => [sheer, wrinkle, 1, 0];

  // ---------- 曲線と面の部品 ----------
  // 両足が地面につくアーチ。v: 0=手前の足元 → 1=奥の足元。n が大きいほど肩が張る
  const arch = (x, w, h, n = 2.2, lean = 0) => (v) => {
    const a = Math.PI * v, c = Math.cos(a), k = Math.max(0, Math.sin(a)), y = h * Math.pow(k, 2 / n);
    return [x + lean * y / h, y, w * Math.sign(c) * Math.pow(Math.abs(c), 2 / n)];
  };
  const bend = (a, b, by) => (t) => { const m = add(mix(a, b, .5), mul(by, 2)), u = 1 - t; return add(add(mul(a, u * u), mul(m, 2 * u * t)), mul(b, t * t)); };
  const ruled = (c1, c2, sag = () => [0, 0, 0]) => (t, w) => add(mix(c1(t), c2(t), w), sag(t, w));
  const patch = (m, S, [t0, t1], [w0, w1], nt, nw, col, mat, out) => { if (t1 - t0 > 1e-4 && w1 - w0 > 1e-4) m.grid(range(nt, (a) => range(nw, (b) => S(t0 + (t1 - t0) * a, w0 + (w1 - w0) * b))), col, mat, out); };
  // 四角い穴（入口や網の窓）を残して、まわりだけを張る
  const around = (m, S, [t0, t1, w0, w1], col, mat, n = 14) => {
    patch(m, S, [0, t0], [0, 1], n, n * 2, col, mat); patch(m, S, [t1, 1], [0, 1], n, n * 2, col, mat);
    patch(m, S, [t0, t1], [0, w0], n, n, col, mat); patch(m, S, [t0, t1], [w1, 1], n, n, col, mat);
  };
  const edge = (m, S, [t0, t1, w0, w1], col, r = .010, bottom = false) => {
    const line = (f) => m.tube(range(24, f), r, col, CLOTH, 6);
    line((q) => S(t0 + (t1 - t0) * q, w1)); if (bottom) line((q) => S(t0 + (t1 - t0) * q, w0));
    line((q) => S(t0, w0 + (w1 - w0) * q)); line((q) => S(t1, w0 + (w1 - w0) * q));
  };
  const roll = (m, pts, col) => { m.tube(pts, (t) => .044 + .005 * Math.sin(t * 23), mul(col, 1.08), CLOTH, 12); for (const q of [.2, .5, .8]) { const p = pts[Math.round(q * (pts.length - 1))]; m.tube(range(12, (t) => add(p, [0, Math.cos(t * 6.283) * .053, Math.sin(t * 6.283) * .053])), .005, BLACK, HARD, 5); } };
  // 曲線の上で、高さ y になる所を探す（手前側）
  const atY = (c, y) => { let a = 0, b = .5; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (c(m)[1] < y) a = m; else b = m; } return a; };

  const newTent = () => Object.fromEntries(["fly", "poles", "inner", "net", "closed", "open", "cords"].map((k) => [k, new Mesh()]));
  const skirt = (m, foot, col, w = .20) => foot.forEach((p, i) => {
    const q = foot[(i + 1) % foot.length], d = norm([q[0] - p[0], 0, q[1] - p[1]]); let n = [d[2], 0, -d[0]]; if (n[0] * (p[0] + q[0]) + n[2] * (p[1] + q[1]) < 0) n = mul(n, -1);
    m.grid(range(24, (t) => {
      const b = [p[0] + (q[0] - p[0]) * t, 0, p[1] + (q[1] - p[1]) * t], wob = .012 * Math.sin(t * 19 + i * 2) + .008 * Math.sin(t * 41 + i);
      return [add(b, [0, .05, 0]), add(b, add(mul(n, w * .45), [0, .028 + wob * .6, 0])), add(b, add(add(mul(n, w + wob), mul(d, (t - .5) * .1)), [0, .008, 0]))];
    }), col, FLY(.02, .5), [0, -2, 0]);
  });
  const guy = (T, a, b, col = CORD) => { T.cords.tube(range(10, (t) => { const p = mix(a, b, t); p[1] -= Math.sin(Math.PI * t) * .02; return p; }), .0028, col, HARD, 5); T.cords.tube([mix(a, b, .28), mix(a, b, .31)], .008, BLACK, HARD, 6); T.cords.tube([add(b, [0, .05, 0]), add(b, [0, -.05, 0])], .005, [.55, .56, .58], HARD, 6); };

  // 端の面：アーチ arc から、地面の線（x=bx、幅±bw）まで
  const arcEnd = (T, arc, bx, bw, va, st, o = {}) => {
    T.fly.tube(range(70, (v) => { const q = arc(v); return [q[0], Math.max(.012, q[1]) - .006, q[2]]; }), .014, st.trim, CLOTH, 6); // 縫い目
    const s = Math.sign(bx), base = (v) => [bx, .012, bw * (1 - 2 * clamp((v - va) / (1 - 2 * va)))];
    const S = (v, w) => { const p = arc(v), q = mix([p[0], Math.max(.012, p[1]), p[2]], base(v), w); q[1] -= Math.sin(Math.PI * w) * (o.sag ?? .04) * Math.sin(Math.PI * v); return q; };
    for (const [a, b] of [[0, va], [1 - va, 1]]) patch(T.fly, S, [a, b], [0, 1], 16, 14, st.wall, FLY(st.sheer, .9));
    const D = (t, w) => S(va + (1 - 2 * va) * t, w), full = [0, 1, 0, 1];
    if (o.door) {
      if (o.doorNet) { const H = [.12, .88, .06, .50]; around(T.closed, D, H, st.wall, FLY(st.sheer, .6), 10); patch(T.closed, D, [H[0], H[1]], [H[2], H[3]], 12, 10, BLACK, NET); }
      else patch(T.closed, D, [0, 1], [0, 1], 24, 16, st.wall, FLY(st.sheer, .8));
      if (o.canopy) { // ドアの布を、ポール2本で跳ね上げる
        const hw = Math.abs(D(0, 0)[2]), y0 = D(0, 0)[1], y1 = o.canopy[1], x1 = arc(.5)[0] + s * o.canopy[0];
        T.open.grid(range(20, (t) => range(12, (w) => { const p = D(t, 0), q = [x1, y1, hw * 1.05 * (1 - 2 * t)], m = mix(p, q, w); m[1] -= Math.sin(Math.PI * w) * .05 + w * Math.sin(Math.PI * t) * .05; return m; })), st.wall, FLY(st.sheer, .4), [x1 - s, -2, 0]);
        for (const z of [-1, 1]) { const top = [x1, y1 + .02, z * hw * 1.05]; T.open.tube([[x1, 0, z * hw * 1.05], top], .010, st.canopyPole || BLACK, POLE); guy(T, top, [x1 + s * .9, .02, z * (hw * 1.05 + .55)], st.cord); }
      } else roll(T.open, range(24, (t) => add(D(t, 0), [s * .05, -.05, 0])), st.wall);
    } else if (o.net) {
      const H = o.net === true ? [.05, .95, .10, .86] : o.net; around(T.fly, D, H, st.wall, FLY(st.sheer, .6), 8); patch(T.net, D, [H[0], H[1]], [H[2], H[3]], 16, 16, BLACK, NET); edge(T.fly, D, H, st.trim, .009, true);
    } else patch(T.fly, D, [0, 1], [0, 1], 24, 16, st.wall, FLY(st.sheer, .8));
    for (const t of [0, 1]) T.fly.tube(range(20, (w) => add(D(t, w), [s * .004, .004, 0])), .011, st.trim, CLOTH, 6);
  };

  // 吊り下げ式の寝室。x0/x1=前後、w0/w1=前後の半分の幅、h=高さ、back=奥の壁の[傾き, 高さ]
  const hangInner = (T, r, st) => {
    const IN = [st.dark ? .02 : .12, .25, st.dark ? .55 : .62, 2], mid = [(r.x0 + r.x1) / 2, .7, 0], wall = st.inner, floor = st.floor || [.20, .19, .18];
    const zt = r.top ?? .62, lean = r.lean ?? .10, corner = r.corner ?? .82;
    const front = (z, h) => { const ty = r.h * (1 - (1 - corner) * Math.pow(Math.abs(z), 1.8)); return [r.x0 + lean * h, .02 + (ty - .02) * h, (r.w0 + (r.w0 * zt - r.w0) * h) * z]; };
    const dw = r.door?.[0] ?? .60, dh = r.door?.[1] ?? .385;
    const hole = (t) => { const c = Math.cos(t * 6.28319), k = Math.sin(t * 6.28319), h = .09 + dh + dh * Math.sign(k) * Math.sqrt(Math.abs(k)); return [(dw - .05 * h) * Math.sign(c) * Math.sqrt(Math.abs(c)), h]; };
    const rim = (t) => { const c = Math.cos(t * 6.28319), k = Math.sin(t * 6.28319), q = 1 / Math.max(Math.abs(c), Math.abs(k)); return [c * q, .5 + .5 * k * q]; };
    T.inner.grid(range(96, (t) => range(8, (w) => { const p = hole(t), q = rim(t); return front(p[0] + (q[0] - p[0]) * w, p[1] + (q[1] - p[1]) * w); })), wall, IN, mid);
    T.inner.tube(range(96, (t) => front(...hole(t))), .008, BLACK, HARD, 6);
    const bx = r.x1 - r.back[0], ridge = (z) => [bx, r.back[1] * (1 - .06 * z * z), r.w1 * Math.min(.95, zt * 1.05) * z];
    T.inner.grid(range(24, (t) => range(10, (w) => { const z = -1 + 2 * t, q = mix(front(z, 1), ridge(z), w); q[1] += Math.sin(Math.PI * w) * (r.crown ?? 0) * (1 - z * z); return q; })), wall, IN, mid);
    T.inner.grid(range(24, (t) => range(12, (h) => { const z = -1 + 2 * t; return mix([r.x1, .02, r.w1 * z], ridge(z), h); })), wall, IN, mid);
    for (const s of [-1, 1]) T.inner.grid(range(12, (h) => range(10, (w) => mix(mix([r.x0, .02, s * r.w0], [r.x1, .02, s * r.w1], w), mix(front(s, 1), ridge(s), w), h))), wall, IN, mid);
    T.inner.grid([[[r.x0, .025, -r.w0], [r.x0, .025, r.w0]], [[r.x1, .025, -r.w1], [r.x1, .025, r.w1]]], floor, [0, .3, .45, 2], [mid[0], -2, 0]);
  };

  // 2本のアーチの間に張る布。near/far … 側面をどうするか（door=開けられる入口、net=全面の網、win=窓、null=布）
  const bay = (T, c1, c2, span, o, near, far, st) => {
    const S = (t, v) => { const q = mix(c1(v), c2(v), t), s = Math.sin(Math.PI * t) * span * (o.sag ?? .035); q[1] = Math.max(.012, q[1] - s * Math.sin(Math.PI * v)); q[2] -= Math.sign(q[2]) * s * .6 * Math.sin(Math.PI * Math.min(1, 2 * Math.min(v, 1 - v))); return q; };
    const vTop = atY(c1, o.eave ?? 1.62), m = .06 / span + .03;
    // 屋根と、両側の壁
    patch(T.fly, S, [0, 1], [vTop, 1 - vTop], 14, 34, st.roof, FLY(st.sheerRoof ?? st.sheer * .5, .45));
    for (const far_ of [0, 1]) {
      const kind = far_ ? far : near, W = (t, w) => S(t, far_ ? 1 - w * vTop : w * vTop), H = kind === "win" ? [m + .06, .94 - m, .36, .88] : [m, 1 - m, kind === "door" ? 0 : .12, .93];
      if (!kind) { patch(T.fly, W, [0, 1], [0, 1], 16, 20, st.wall, FLY(st.sheer, .9)); continue; }
      around(T.fly, W, H, st.wall, FLY(st.sheer, .6), 8); edge(T.fly, W, H, st.trim, .009, kind !== "door");
      if (kind !== "door") patch(T.net, W, [H[0], H[1]], [H[2], H[3]], 12, 16, BLACK, NET);
      else { patch(T.closed, W, [H[0], H[1]], [H[2], H[3]], 16, 18, st.wall, FLY(st.sheer, .8)); roll(T.open, range(24, (t) => add(W(H[0] + (H[1] - H[0]) * t, H[3]), [0, -.05, .03])), st.wall); }
    }
  };
  // 頂点のあるポールを、布から少し浮かせて留める
  const hooked = (T, c, col, ts, from = 0, to = 1) => {
    const out = (v, d) => { const q = c(v), n = norm([0, q[1] * .8, q[2]]); return add(q, mul(n, d)); };
    T.poles.tube(range(70, (t) => out(from + (to - from) * t, .03)), .0095, col, POLE);
    for (const v of ts) T.poles.tube([out(v, -.004), out(v, .040)], .014, BLACK, HARD, 6);
  };

  // ---------- トンネル型 ----------
  const tunnel = (p) => {
    const T = newTent(), st = p.style, A = p.arches.map((a) => arch(a.x, a.w, a.h, a.n ?? p.n, a.lean ?? 0));
    for (let i = 0; i < A.length - 1; i++) bay(T, A[i], A[i + 1], Math.abs(p.arches[i + 1].x - p.arches[i].x), p, p.near[i], p.far[i], st);
    const [a0, a1] = [A[0], A[A.length - 1]];
    arcEnd(T, a0, p.front[0], p.front[1], p.front[2] ?? .24, st, p.frontOpt); arcEnd(T, a1, p.back[0], p.back[1], p.back[2] ?? .24, st, p.backOpt);
    // ポール
    p.arches.forEach((a, i) => {
      const col = a.color || st.pole;
      if (p.air) T.poles.tube(range(60, (v) => { const q = A[i](v); return [q[0], q[1] * .965, q[2] * .965]; }), p.air, col, HARD, 12);
      else {
        T.poles.tube(range(70, (v) => { const q = A[i](v), n = norm([0, q[1] / a.h / a.h, q[2] / a.w / a.w]); return add(q, mul(n, .022)); }), .0095, col, POLE);
        if (a.sleeve !== false) T.fly.tube(range(60, (v) => { const u = .10 + .80 * v, q = A[i](u), n = norm([0, q[1] / a.h / a.h, q[2] / a.w / a.w]); return add(q, mul(n, .016)); }), .020, a.sleeve || BLACK, CLOTH, 8);
        else for (const v of [.09, .17, .26, .36, .5, .64, .74, .83, .91]) { const q = A[i](v), n = norm([0, q[1], q[2]]); T.poles.tube([add(q, mul(n, -.004)), add(q, mul(n, .032))], .014, BLACK, HARD, 6); }
      }
      if (a.x <= p.arches[0].x || a.x >= p.arches[p.arches.length - 1].x || i % 2) for (const s of [-1, 1]) { const v = atY(A[i], 1.15), q = A[i](s > 0 ? v : 1 - v); guy(T, q, [a.x * 1.12 + (i ? .15 : -.15), .02, s * (a.w + .95)], st.cord); }
    });
    // 屋根の上を縦に通るポール
    const x0 = p.arches[0].x, x1 = p.arches[p.arches.length - 1].x, topAt = (x) => { let i = 0; while (i < p.arches.length - 2 && p.arches[i + 1].x < x) i++; const a = p.arches[i], b = p.arches[i + 1], t = clamp((x - a.x) / (b.x - a.x)); return a.h + (b.h - a.h) * t; };
    for (const v of p.ridges || []) T.poles.tube(range(40, (t) => { const x = x0 + (x1 - x0) * t, i = Math.min(A.length - 2, Math.floor(t * (A.length - 1))), q = mix(A[i](v), A[i + 1](v), t * (A.length - 1) - i); return [x, q[1] + .03, q[2]]; }), .008, st.pole, POLE);
    // 屋根の重ね布
    if (p.roofFly) {
      const o = p.roofFly, L = x0 - o.over, R = x1 + o.over, prof = (x) => arch(x, p.arches[0].w * 1.01, topAt(x) + .07, p.n);
      T.fly.grid(range(30, (t) => { const x = L + (R - L) * t, c = prof(x); return range(24, (b) => { const q = c(o.v + (1 - 2 * o.v) * b); q[1] -= .05 * Math.pow(Math.abs(t * 2 - 1), 3) - .035 * Math.sin(Math.PI * t); return q; }); }), o.color || st.roof, FLY(.06, .4));
    }
    const foot = [[p.front[0], p.front[1]], ...p.arches.map((a) => [a.x, a.w]), [p.back[0], p.back[1]]], poly = [...foot, ...foot.map(([x, z]) => [x, -z]).reverse()];
    if (st.skirt) skirt(T.fly, poly, st.skirt);
    return { T, foot: poly };
  };

  // ---------- 交差ポールのドーム ----------
  // 四隅から頂点へ上がるポール。壁は、となり合う2本の間に張る
  // 足元からほぼまっすぐ立ち上がり、肩で折れて頂点へ向かう曲線（タフスクリーンの写真に合わせた）
  const crossDome = (x0, x1, w0, w1, h, [k1, y1, k2, y2] = [.87, .62, .72, .94]) => {
    const cx = (x0 + x1) / 2;
    const leg = (sx, sz) => (t) => { const u = 1 - t, k = u * u * u + 3 * u * u * t * k1 + 3 * u * t * t * k2, y = 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t; return [cx + ((sx < 0 ? x0 : x1) - cx) * k, h * y, sz * (sx < 0 ? w0 : w1) * k]; };
    return { leg, cx, h };
  };
  const face = (a, b, sag = .05, dir = [0, 0, 1]) => ruled(a, b, (t, w) => { const s = -sag * Math.sin(Math.PI * w) * Math.sin(Math.PI * Math.min(1, t * 1.2)); return [dir[0] * s, dir[1] * s, dir[2] * s]; });
  const over = (leg) => (v) => v < .5 ? leg(1)(v * 2) : leg(-1)(2 - v * 2); // 左右の足をつないだアーチ
  const domePoles = (T, D, col, r = .0085) => {
    for (const [a, b] of [[[-1, 1], [1, -1]], [[-1, -1], [1, 1]]]) T.poles.tube(range(80, (t) => { const q = t < .5 ? D.leg(...a)(t * 2) : D.leg(...b)(2 - 2 * t), n = norm([q[0] - D.cx, q[1] * 1.2, q[2]]); return add(q, mul(n, .024)); }), r, col, POLE);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const t of [.12, .24, .36, .5, .66, .82]) { const q = D.leg(sx, sz)(t), n = norm([q[0] - D.cx, q[1], q[2]]); T.poles.tube([add(q, mul(n, -.004)), add(q, mul(n, .032))], .014, BLACK, HARD, 6); }
  };

  // ---------- 仕上げ ----------
  // 寝室の布が外の布を突き抜けないように、天井の高さに合わせて下げる
  const ceilingOf = (mesh, x0, z0, nx, nz, cell = .05) => {
    const g = new Float32Array(nx * nz).fill(9), v = mesh.v;
    for (let i = 0; i < v.length; i += 45) {
      const a = [v[i], v[i + 1], v[i + 2]], b = [v[i + 15], v[i + 16], v[i + 17]], c = [v[i + 30], v[i + 31], v[i + 32]]; if (Math.max(a[1], b[1], c[1]) < .12) continue;
      const D = (b[0] - a[0]) * (c[2] - a[2]) - (c[0] - a[0]) * (b[2] - a[2]); if (Math.abs(D) < 1e-7) continue;
      const lo = (k, o, m) => clamp(Math.floor((Math.min(a[k], b[k], c[k]) - o) / cell), 0, m - 1), hi = (k, o, m) => clamp(Math.ceil((Math.max(a[k], b[k], c[k]) - o) / cell), 0, m - 1);
      for (let x = lo(0, x0, nx); x <= hi(0, x0, nx); x++) for (let z = lo(2, z0, nz); z <= hi(2, z0, nz); z++) {
        const px = x0 + x * cell, pz = z0 + z * cell, s = ((px - a[0]) * (c[2] - a[2]) - (c[0] - a[0]) * (pz - a[2])) / D, t = ((b[0] - a[0]) * (pz - a[2]) - (px - a[0]) * (b[2] - a[2])) / D;
        if (s < -.01 || t < -.01 || s + t > 1.01) continue; const y = a[1] + (b[1] - a[1]) * s + (c[1] - a[1]) * t; if (y > .12 && y < g[z * nx + x]) g[z * nx + x] = y;
      }
    }
    return (x, z) => { let m = 9; for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { const i = Math.round((x - x0) / cell) + a, j = Math.round((z - z0) / cell) + b; if (i >= 0 && j >= 0 && i < nx && j < nz) m = Math.min(m, g[j * nx + i]); } return m; };
  };
  const fitInner = (T, gap = .035) => {
    const both = new Mesh(); both.v = T.fly.v.concat(T.closed.v); const c = ceilingOf(both, -3.8, -2.6, 153, 105), v = T.inner.v; let most = 0;
    for (let i = 0; i < v.length; i += 15) if (v[i + 1] > .1) { const y = c(v[i], v[i + 2]) - gap; if (y < v[i + 1]) { most = Math.max(most, v[i + 1] - y); v[i + 1] = Math.max(.05, y); } }
    return most;
  };
  const scaleMesh = (m, [a, b, c]) => { const v = m.v; for (let i = 0; i < v.length; i += 15) { v[i] *= a; v[i + 1] *= b; v[i + 2] *= c; const n = norm([v[i + 3] / a, v[i + 4] / b, v[i + 5] / c]); v[i + 3] = n[0]; v[i + 4] = n[1]; v[i + 5] = n[2]; } };
  const turnMesh = (m) => { const v = m.v; for (let i = 0; i < v.length; i += 15) for (const k of [0, 3]) { const x = v[i + k], z = v[i + k + 2]; v[i + k] = z; v[i + k + 2] = -x; } };
  const recolor = (m, map) => { const v = m.v; for (let i = 0; i < v.length; i += 15) for (const [a, b] of map) if (Math.abs(v[i + 8] - a[0]) + Math.abs(v[i + 9] - a[1]) + Math.abs(v[i + 10] - a[2]) < .004) { v[i + 8] = b[0]; v[i + 9] = b[1]; v[i + 10] = b[2]; break; } };

  // ---------- 10張り ----------
  const sand = { roof: [.60, .51, .37], wall: [.63, .54, .40], trim: [.42, .35, .25], skirt: [.40, .34, .25], pole: BLACK, inner: [.70, .65, .55], sheer: .28 };
  const MODELS = {
    "landnest-shelter": {
      name: "ランドネストシェルター", basis: "取扱説明書の図と写真、寸法をもとに作りました。",
      make: () => ({ T: buildShelter(), foot: [[-3.1, 1.4], [-1.22, 1.8], [1.22, 1.8], [3.1, 1.4], [3.1, -1.4], [1.22, -1.8], [-1.22, -1.8], [-3.1, -1.4]] }),
      door: { at: [0, 1.8], n: [0, 1], half: 1.08, top: .35, h: 1.5, in: .3 }, room: { x0: .75, x1: 2.95, w0: 1.69, w1: 1.31, gap: .88 }, fixed: true,
      set: { table: [-1.2, 0], shelf: [-.05, -1.30], cooler: [-1.18, -1.18], lamp: [-1.18, 1.52, 0] }
    },
    toughscreen: {
      name: "タフスクリーン2ルームエアー/MDX+", basis: "商品写真と寸法をもとに作りました。前の布は、写真と同じく日よけとして張り出しています。",
      make: () => {
        const T = newTent(), st = { roof: [.69, .74, .80], wall: [.66, .71, .77], trim: [.72, .13, .13], skirt: [.58, .63, .69], pole: SILVER, inner: [.13, .13, .14], floor: [.10, .10, .11], sheer: .05, dark: true, cord: [.9, .9, .9] };
        const L = crossDome(-2.70, .10, 1.62, 1.70, 2.15), B = crossDome(.10, 2.80, 1.70, 1.55, 1.95), mat = FLY(st.sheer, .45);
        // リビングの両側は入口と網、前は網
        for (const s of [1, -1]) {
          const S = face(L.leg(-1, s), L.leg(1, s), .05, [0, 0, s]), H = [0, .60, .13, .86]; around(T.fly, S, H, st.wall, mat, 12); edge(T.fly, S, H, st.trim, .010);
          if (s > 0) { patch(T.closed, S, [H[0], H[1]], [H[2], H[3]], 20, 20, st.wall, FLY(st.sheer, .7)); roll(T.open, range(24, (w) => add(S(H[1], H[2] + (H[3] - H[2]) * w), [0, -.05, .03])), st.wall); } else patch(T.net, S, [H[0], H[1]], [H[2], H[3]], 16, 16, BLACK, NET);
          // 入口の上の、三角のひさし
          T.fly.grid(range(20, (w) => { const q = S(.61, .10 + .79 * w), k = Math.sin(Math.PI * w); return [add(q, [0, .02 + k * .10, s * (.03 + k * .10)]), S(.80, .22 + .55 * w)]; }), st.roof, mat); T.fly.tube(range(20, (w) => { const q = S(.61, .10 + .79 * w), k = Math.sin(Math.PI * w); return add(q, [0, .02 + k * .10, s * (.03 + k * .10)]); }), .009, st.trim, CLOTH, 6);
          const R = face(B.leg(-1, s), B.leg(1, s), .04, [0, 0, s]), Wn = [.14, .50, .28, .72]; around(T.fly, R, Wn, st.wall, mat, 10); patch(T.net, R, [Wn[0], Wn[1]], [Wn[2], Wn[3]], 10, 10, BLACK, NET); edge(T.fly, R, Wn, st.trim, .008, true);
          // リビングと寝室の間の屋根
          patch(T.fly, ruled(L.leg(1, s), B.leg(-1, s), (t, w) => [0, -.10 * Math.sin(Math.PI * w) * t, 0]), [0, 1], [0, 1], 30, 14, st.roof, mat);
          for (const x of [-2.70, .10]) guy(T, L.leg(x < 0 ? -1 : 1, s)(.36), [x + (x < 0 ? -.3 : 0), .02, s * 2.75], st.cord); guy(T, B.leg(1, s)(.36), [3.45, .02, s * 2.35], st.cord);
        }
        const F = face(L.leg(-1, 1), L.leg(-1, -1), .03, [-1, 0, 0]), Hf = [.04, .58, .10, .90]; around(T.fly, F, Hf, st.wall, mat, 12); patch(T.net, F, [Hf[0], Hf[1]], [Hf[2], Hf[3]], 16, 16, BLACK, NET); edge(T.fly, F, Hf, st.trim, .010, true);
        const e = (w) => F(.59, .08 + .84 * w); T.fly.grid(range(20, (t) => range(10, (w) => { const q = mix(e(t), [-3.85, 1.86, 1.30 * (1 - 2 * t)], w); q[1] -= .05 * Math.sin(Math.PI * w); return q; })), st.roof, FLY(.10, .4), [-3.4, -2, 0]);
        for (const s of [-1, 1]) { T.poles.tube([[-3.85, 0, s * 1.3], [-3.85, 1.90, s * 1.3]], .010, BLACK, POLE); guy(T, [-3.85, 1.88, s * 1.3], [-4.25, .02, s * 1.9], st.cord); }
        patch(T.fly, face(B.leg(1, 1), B.leg(1, -1), .04, [1, 0, 0]), [0, 1], [0, 1], 24, 20, st.wall, FLY(st.sheer, .7));
        domePoles(T, L, SILVER); domePoles(T, B, SILVER);
        const foot = [[-2.70, 1.62], [.10, 1.70], [2.80, 1.55], [2.80, -1.55], [.10, -1.70], [-2.70, -1.62]]; skirt(T.fly, foot, st.skirt, .16); return { T, foot, st };
      },
      door: { at: [-1.31, 1.665], n: [0, 1], half: 1.0, top: .75, h: 1.75, in: .08 }, room: { x0: .22, x1: 2.72, w0: 1.5, w1: 1.5, h: 1.62, back: [.60, 1.28], top: .66, crown: .13, door: [.55, .39], gap: .72 },
      set: { table: [-1.40, -.45], shelf: [-1.2, -1.32], cooler: [-2.25, -1.22], lamp: [-1.32, 1.62, -.3], chairX: .74 }
    },
    kurve: {
      name: "クーヴァ（KURVE）", basis: "商品写真と寸法をもとに作りました。",
      make: () => { const st = { ...sand, roof: [.56, .48, .35], wall: [.55, .47, .35], trim: [.38, .32, .23], skirt: [.46, .39, .29], cord: [.75, .25, .22] }; const red = [.70, .12, .12];
        return { ...tunnel({ n: 2.75, sag: .02, eave: 1.60, style: st, arches: [{ x: -2.42, w: 1.68, h: 1.86, color: red, lean: -.10 }, { x: 0, w: 1.775, h: 1.98 }, { x: 2.42, w: 1.68, h: 1.86, color: red, lean: .10 }], near: ["door", null], far: [null, null], front: [-3.4, 1.42, .20], back: [3.4, 1.42, .20], ridges: [.5], roofFly: { over: .42, v: .235 } }), st }; },
      door: { at: [-1.21, 1.73], n: [0, 1], half: 1.08, top: 1.0, h: 1.48, in: .08 }, room: { x0: .62, x1: 2.67, w0: 1.625, w1: 1.55, h: 1.88, back: [.45, 1.66], top: .70, gap: .85 },
      set: { table: [-1.35, -.30], shelf: [-1.0, -1.38], cooler: [-2.35, -1.05], lamp: [-1.3, 1.52, -.2] }
    },
    "landnest-dome": {
      name: "ランドネストドームM", porch: [-1.05, -.72], basis: "取扱説明書の、上と横から見た図と寸法をもとに作りました。色は推測です。", turn: true, dome: true,
      make: () => {
        const T = newTent(), st = { roof: [.36, .315, .265], wall: [.43, .38, .325], trim: [.17, .15, .135], skirt: [.17, .15, .135], pole: SILVER, inner: [.66, .60, .51], sheer: .28 };
        // 中央の骨組み：逆Y字。頂点のアーチが、左右の節（高さ0.99m）で2本の足に分かれる
        const node = (s) => [0, .99, s * 1.02], leg = (sx, s) => bend([sx * .70, .012, s * 1.40], node(s), [sx * .015, .02, s * .03]);
        const M = (sx) => (v) => v < .3 ? leg(sx, 1)(v / .3) : v > .7 ? leg(sx, -1)((1 - v) / .3) : (() => { const a = (v - .3) / .4 * Math.PI, c = Math.cos(a); return [0, .99 + .71 * Math.pow(Math.max(0, Math.sin(a)), .86), 1.02 * Math.sign(c) * Math.pow(Math.abs(c), .86)]; })();
        const C = (sx) => arch(sx * .70, 1.40, 1.46, 2.1, sx * .67);
        for (const sx of [-1, 1]) {
          patch(T.fly, ruled(M(sx), C(sx), (v, w) => { const k = Math.sin(Math.PI * w) * Math.sin(Math.PI * v); return [0, -.05 * k, -Math.sign(.5 - v) * .03 * k]; }), [0, 1], [0, 1], 80, 16, st.roof, FLY(.12, .5));
          hooked(T, C(sx), SILVER, [.07, .15, .23, .77, .85, .93]); T.fly.tube(range(40, (t) => add(C(sx)(.28 + .44 * t), [sx * .01, .022, 0])), .030, st.trim, CLOTH, 8);
          for (const s of [-1, 1]) { T.poles.tube(range(20, (t) => add(leg(sx, s)(t), [0, .01, s * .025])), .0095, SILVER, POLE); guy(T, C(sx)(s > 0 ? .20 : .80), [sx * 2.0, .02, s * 2.15]); }
        }
        // 側面の三角窓
        for (const s of [-1, 1]) {
          const S = ruled(leg(-1, s), leg(1, s)), H = [.24, .86, .12, .88]; around(T.fly, S, H, st.wall, FLY(st.sheer, .4), 10); patch(T.net, S, [H[0], H[1]], [H[2], H[3]], 10, 10, BLACK, NET); edge(T.fly, S, H, st.trim, .008, true);
          T.poles.tube([add(node(s), [0, -.03, s * .03]), add(node(s), [0, .04, s * .025])], .017, BLACK, HARD, 8); guy(T, node(s), [0, .02, s * 2.25]);
        }
        hooked(T, M(1), SILVER, [.33, .67], .3, .7); T.fly.tube(range(40, (t) => add(M(1)(.36 + .28 * t), [0, .025, 0])), .034, st.trim, CLOTH, 8);
        arcEnd(T, C(-1), -2.25, 1.12, .37, st, { door: true }); arcEnd(T, C(1), 2.25, 1.12, .37, st);
        return { T, st, foot: [[-2.25, 1.12], [-.70, 1.40], [.70, 1.40], [2.25, 1.12], [2.25, -1.12], [.70, -1.40], [-.70, -1.40], [-2.25, -1.12]] };
      },
      door: { at: [-2.25, 0], n: [-1, 0], half: 1.0, top: .55, h: 1.40, in: .9 }, room: { x0: -.62, x1: 2.03, w0: 1.325, w1: 1.0, h: 1.58, lean: .55, back: [.70, 1.31], top: .52, corner: .78, gap: .60 }
    },
    toughdome: {
      name: "タフドームエアー/3025+", porch: [-1.35, -.85], basis: "ひとつ前の型（タフドーム/3025+）の取扱説明書の図と写真に、エアーの寸法を合わせて作りました。前の布は巻き上げた状態です。", turn: true, dome: true,
      make: () => {
        const T = newTent(), st = { roof: [.69, .74, .80], wall: [.66, .71, .77], trim: [.40, .43, .47], pole: SILVER, inner: [.13, .13, .14], floor: [.10, .10, .11], sheer: .05, dark: true, cord: [.80, .74, .58] };
        const D = crossDome(-.90, 1.60, 1.50, 1.50, 1.80, [.82, .52, .55, .99]), mat = FLY(st.sheer, .5), hoop = arch(-.92, 1.50, 1.62, 2.3, -.36);
        for (const s of [1, -1]) {
          const S = face(D.leg(-1, s), D.leg(1, s), .04, [0, 0, s]); patch(T.fly, S, [0, 1], [0, 1], 26, 20, st.wall, mat);
          // 屋根の換気口：網と、つっぱった覆い
          const V = (t, w) => add(S(.66 + .10 * t, .34 + .32 * w), [0, .012, s * .012]); patch(T.net, V, [0, 1], [0, 1], 4, 8, BLACK, NET); edge(T.fly, V, [0, 1, 0, 1], st.trim, .007, true);
          T.fly.grid(range(8, (w) => [V(1, w), add(V(.25, w), [0, .07 * Math.sin(Math.PI * w), s * .12 * Math.sin(Math.PI * w)])]), st.roof, mat);
          guy(T, S(.42, .5), [.35, .02, s * 2.5], st.cord); guy(T, D.leg(-1, s)(.40), [-1.6, .02, s * 2.35], st.cord); guy(T, D.leg(1, s)(.40), [2.35, .02, s * 2.2], st.cord);
        }
        patch(T.fly, ruled(over((s) => D.leg(-1, s)), hoop, (v, w) => [0, -.04 * Math.sin(Math.PI * w) * Math.sin(Math.PI * v), 0]), [0, 1], [0, 1], 50, 12, st.roof, mat);
        T.poles.tube(range(60, (v) => { const q = hoop(v); return [q[0] + .03, q[1] * .97, q[2] * .97]; }), .0075, BLACK, POLE);
        arcEnd(T, hoop, -2.25, 1.28, .33, st, { door: true });
        // 後ろは、1点のペグに向かってすぼまる
        arcEnd(T, over((s) => D.leg(1, s)), 2.25, .06, .30, st, { sag: .02 });
        return { T, st, foot: [[-2.25, 1.28], [-.90, 1.50], [1.60, 1.50], [2.25, .06], [2.25, -.06], [1.60, -1.50], [-.90, -1.50], [-2.25, -1.28]] };
      },
      door: { at: [-2.25, 0], n: [-1, 0], half: 1.15, top: .62, h: 1.55, in: .9 }, room: { x0: -.84, x1: 1.56, w0: 1.44, w1: 1.44, h: 1.20, back: [.50, 1.08], top: .54, crown: .52, lean: .42, gap: .68 }
    },
    kamaboko: {
      name: "カマボコテント3M", basis: "取扱説明書の図と、寸法をもとに作りました。夏向きに、前とリビングの横を網にした状態です。",
      make: () => { const st = { roof: [.55, .46, .38], wall: [.56, .47, .39], trim: [.34, .28, .23], skirt: [.50, .42, .35], pole: BLACK, inner: [.62, .56, .48], sheer: .22, cord: [.9, .88, .82] }, a = (x, lean = 0) => ({ x, w: 1.5, h: 1.93, lean });
        return { ...tunnel({ n: 2.15, sag: .03, eave: 1.52, style: st, arches: [a(-2.24, -.05), a(-.75), a(.75), a(2.24, .05)], near: ["net", "door", null], far: ["net", "net", null], front: [-3.2, 1.0, .30], back: [3.2, 1.0, .30], frontOpt: { net: [.17, .83, .08, .88] } }), st }; },
      door: { at: [0, 1.5], n: [0, 1], half: .65, top: .61, h: 1.40, in: .14 }, room: { x0: .78, x1: 2.98, w0: 1.38, w1: 1.10, h: 1.68, back: [.62, 1.35], top: .62, corner: .80, gap: .72 },
      set: { table: [-1.50, -.10], shelf: [-.05, -1.10], cooler: [-2.48, -.80], lamp: [-1.4, 1.48, 0], chairX: .74 }
    },
    doublexl: {
      name: "スクリーンドゥーブルXL-BG", basis: "取扱説明書の、上から見た図と外観の図、寸法をもとに作りました。前のパネルは、付属のポールでひさしにした状態です。色は推測です。", turn: true, reach: .85,
      make: () => {
        const T = newTent(), st = { roof: [.44, .42, .34], wall: [.42, .40, .325], trim: [.80, .77, .68], skirt: [.24, .23, .19], pole: BLACK, inner: [.72, .69, .60], sheer: .20, cord: [.9, .88, .8] }, pale = [.78, .75, .65], mat = FLY(st.sheer, .55);
        // 3m四方のドームが2つ、前後に重なる。側面では、2つのポールが×の字に交わる
        const K = [.80, .50, .50, .98], L = crossDome(-2.20, .76, 1.5, 1.5, 2.05, K), B = crossDome(-.36, 2.60, 1.5, 1.5, 2.05, K);
        let tc = .5; { let a = 0, b = 1; for (let i = 0; i < 30; i++) { tc = (a + b) / 2; if (L.leg(1, 1)(tc)[0] > B.leg(-1, 1)(tc)[0]) a = tc; else b = tc; } }
        const swap = (p, q) => (t) => (t < tc ? p : q)(t);
        for (const s of [1, -1]) {
          const le = L.leg(1, s), bl = B.leg(-1, s), E1 = swap(bl, le), E2 = swap(le, bl), dir = [0, 0, s];
          const S = face(L.leg(-1, s), E1, .03, dir), H = [.14, .60, .22, .80]; around(T.fly, S, H, st.wall, mat, 14); patch(T.net, S, [H[0], H[1]], [H[2], H[3]], 14, 14, BLACK, NET); edge(T.fly, S, H, st.trim, .012);
          patch(T.fly, ruled(E1, E2), [0, tc], [0, 1], 20, 10, pale, mat); patch(T.fly, ruled(E1, E2, (t, w) => [0, -.05 * Math.sin(Math.PI * w) * (t - tc) / (1 - tc), 0]), [tc, 1], [0, 1], 20, 14, pale, mat);
          patch(T.fly, face(E2, B.leg(1, s), .03, dir), [0, 1], [0, 1], 34, 18, st.wall, mat);
          guy(T, B.leg(1, s)(.45), [3.35, .02, s * 2.1], st.cord); guy(T, le(.45), [.85, .02, s * 2.5], st.cord); guy(T, L.leg(-1, s)(.45), [-2.5, .02, s * 2.4], st.cord);
        }
        patch(T.fly, face(B.leg(1, 1), B.leg(1, -1), .03, [1, 0, 0]), [0, 1], [0, 1], 34, 20, st.wall, mat);
        // 前：高さ1.6mの短いポールから、張り出した床の線まで
        const tr = (() => { let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (L.leg(-1, 1)(m)[1] < 1.62) a = m; else b = m; } return a; })(), X = -2.60, Z = 1.0;
        const up = L.leg(-1, 1), un = L.leg(-1, -1), rid = (t) => { const q = mix(up(tr), un(tr), t); q[1] += .07 * Math.sin(Math.PI * t); return q; };
        patch(T.fly, (t, w) => { const q = mix(up(tr + (1 - tr) * t), un(tr + (1 - tr) * t), w); q[1] += .07 * Math.sin(Math.PI * w) * (1 - t); return q; }, [0, 1], [0, 1], 12, 20, st.roof, mat);
        for (const s of [1, -1]) { const leg = s > 0 ? up : un, e = (t) => mix([X, .012, s * Z], rid(s > 0 ? 0 : 1), t), side = (t, w) => mix(leg(t * tr), e(t), w); patch(T.fly, side, [0, 1], [0, 1], 20, 10, st.wall, mat); T.fly.tube(range(20, e), .010, st.trim, CLOTH, 6); }
        T.poles.tube(range(24, (t) => add(rid(t), [-.01, .03, 0])), .0085, BLACK, POLE);
        const D = (t, w) => mix(rid(t), [X, .012, Z * (1 - 2 * t)], w); patch(T.closed, D, [0, 1], [0, 1], 20, 20, st.wall, mat);
        const tip = [-3.42, 1.80], C = (t, w) => { const q = mix(rid(t), [tip[0], tip[1], Z * (1 - 2 * t)], w); q[1] += .10 * Math.sin(Math.PI * w) * (.4 + .6 * Math.sin(Math.PI * t)); return q; };
        T.open.grid(range(20, (t) => range(14, (w) => C(t, w))), st.roof, FLY(.24, .35), [-2.6, -2, 0]);
        for (const g of [0, 1]) T.open.tube(range(30, (t) => add(C(g ? 1 - t : t, t), [0, .014, 0])), .010, BLACK, CLOTH, 6);
        for (const s of [-1, 1]) { T.open.tube([[tip[0], 0, s * Z], [tip[0], tip[1] + .03, s * Z]], .010, SILVER, POLE); guy(T, [tip[0], tip[1], s * Z], [-4.1, .02, s * 1.7], st.cord); }
        domePoles(T, L, BLACK); domePoles(T, B, BLACK);
        for (const M of [L, B]) for (const sx of [-1, 1]) for (const sz of [-1, 1]) T.fly.tube(range(20, (t) => { const q = M.leg(sx, sz)(.62 + .38 * t); return add(q, mul(norm([q[0] - M.cx, q[1] * 1.2, q[2]]), .018)); }), .022, st.skirt, CLOTH, 8);
        return { T, st, foot: [[X, Z], [-2.20, 1.5], [2.60, 1.5], [2.60, -1.5], [-2.20, -1.5], [X, -Z]] };
      },
      door: { at: [-2.60, 0], n: [-1, 0], half: .92, top: .62, h: 1.58, in: .95 }, room: { x0: -.14, x1: 2.52, w0: 1.35, w1: 1.35, h: 1.62, lean: .22, back: [.85, 1.50], top: .52, crown: .10, gap: .70 },
      set: { table: [-1.12, -.42], shelf: null, cooler: [-.62, 1.04], lamp: [-1.0, 1.50, -.35], two: true, chairX: .62 }
    },
    landlock: {
      name: "ランドロック", basis: "取扱説明書の、上と横から見た図と写真、寸法をもとに作りました。色は推測です。",
      make: () => {
        const T = newTent(), st = { roof: [.33, .29, .245], wall: [.40, .355, .305], trim: [.16, .14, .125], skirt: [.16, .14, .125], pole: SILVER, inner: [.68, .62, .53], sheer: .26 }, W = 2.025, n = 2.2;
        const at = (v) => { const a = Math.PI * v, c = Math.cos(a); return [Math.pow(Math.max(0, Math.sin(a)), 2 / n), W * Math.sign(c) * Math.pow(Math.abs(c), 2 / n)]; };
        // A型（足は外、頂点は内）とC型（足は内、頂点は外）が、側面で×の字に交差する
        const Ap = (g) => (v) => { const [s, z] = at(v); return [g * (2.22 - .92 * s), 1.77 * s + .20 * smooth(.62, 1, s), z]; }, Cp = (g) => (v) => { const [s, z] = at(v); return [g * (.88 + 1.04 * s), 1.77 * s, z]; };
        const swap = (p, q) => (v) => mix(p(v), q(v), smooth(.60, .77, at(v)[0])), O = (g) => swap(Ap(g), Cp(g)), I = (g) => swap(Cp(g), Ap(g)), mid = (v) => { const [s, z] = at(v); return [0, 2.03 * s, z]; }, o = { sag: .03, eave: 1.60 };
        bay(T, O(-1), I(-1), .8, o, null, null, st); bay(T, I(-1), mid, 1.0, o, "door", "net", st); bay(T, mid, I(1), 1.0, o, "win", "win", st); bay(T, I(1), O(1), .8, o, null, null, st);
        for (const g of [-1, 1]) {
          arcEnd(T, O(g), g * 3.125, 1.48, .365, st);
          hooked(T, Ap(g), SILVER, [.06, .13, .20, .28, .72, .80, .87, .94]); hooked(T, Cp(g), SILVER, [.05, .12, .20, .28, .72, .80, .88, .95]);
          T.fly.tube(range(40, (t) => add(Cp(g)(.33 + .34 * t), [g * .01, .024, 0])), .032, st.trim, CLOTH, 8);
          for (const z of [-1, 1]) { const v = z > 0 ? .215 : .785; guy(T, Cp(g)(v), [g * 1.55, .02, z * 3.0]); guy(T, Cp(g)(z > 0 ? .30 : .70), [g * 3.35, .02, z * 2.35]); guy(T, mid(z > 0 ? .25 : .75), [0, .02, z * 2.95]); }
        }
        hooked(T, mid, SILVER, [.05, .12, .19, .81, .88, .95]); T.fly.tube(range(50, (t) => add(mid(.24 + .52 * t), [0, .022, 0])), .032, st.trim, CLOTH, 8);
        T.poles.tube(range(30, (t) => { const x = -1.32 + 2.64 * t; return [x, 2.075 - .06 * (x / 1.3) ** 2, 0]; }), .0095, SILVER, POLE); T.fly.tube(range(24, (t) => { const x = -.95 + 1.9 * t; return [x, 2.055 - .06 * (x / 1.3) ** 2, 0]; }), .030, st.trim, CLOTH, 8);
        // 屋根の換気口
        for (const z of [-1, 1]) { const V = (t, w) => { const q = mix(mix(I(-1)(z > 0 ? .30 + .06 * t : .70 - .06 * t), mid(z > 0 ? .30 + .06 * t : .70 - .06 * t), .55 + .3 * w), [0, 0, 0], 0); return add(q, [0, .015, z * .01]); }; patch(T.net, V, [0, 1], [0, 1], 4, 8, BLACK, NET); T.fly.grid(range(8, (w) => [V(1, w), add(V(0, w), [0, .05 * Math.sin(Math.PI * w), z * .10 * Math.sin(Math.PI * w)])]), st.roof, FLY(.1, .4)); }
        const foot = [[-3.125, 1.48], [-2.22, W], [2.22, W], [3.125, 1.48], [3.125, -1.48], [2.22, -W], [-2.22, -W], [-3.125, -1.48]]; skirt(T.fly, foot, st.skirt); return { T, foot, st };
      },
      door: { at: [-.44, 2.025], n: [0, 1], half: .37, top: .50, h: 1.48, in: .14 }, room: { x0: .17, x1: 2.87, w0: 1.79, w1: 1.42, h: 1.90, back: [.87, 1.62], top: .62, gap: .84 },
      set: { table: [-1.30, -.35], shelf: [-.45, -1.36], cooler: [-1.70, -1.38], lamp: [-1.4, 1.52, -.2] }
    },
    arnica: {
      name: "アルニカ", basis: "取扱説明書の、上から見た図と外観の図、寸法をもとに作りました。色は、サンドストーンという色名からの推測です。横の入口は巻き上げた状態です。",
      make: () => {
        const st = { ...sand, roof: [.60, .53, .41], wall: [.66, .59, .47], trim: [.45, .39, .29], skirt: [.52, .45, .34], cord: [.88, .85, .76] }, sleeve = [.40, .345, .26];
        const arches = [{ x: -1.55, w: 1.6, h: 1.93, lean: -.33, sleeve }, { x: -.59, w: 1.6, h: 2.08, lean: -.03, sleeve }, { x: .59, w: 1.6, h: 2.08, lean: .03, sleeve }, { x: 1.55, w: 1.6, h: 1.93, lean: .33, sleeve }];
        const r = tunnel({ n: 2.2, sag: .03, eave: 1.56, style: st, arches, near: [null, "door", null], far: ["net", "net", null], front: [-3.1, 1.41, .325], back: [3.1, 1.41, .325], frontOpt: { net: [.10, .90, .10, .50] } });
        // 両肩を縦に通るブリッジフレーム。上から見ると、中央が外へふくらむ
        const A = arches.map((a) => arch(a.x, a.w, a.h, 2.2, a.lean)), v = [.325, .295, .295, .325];
        for (const s of [1, -1]) {
          const P = A.map((c, i) => add(c(s > 0 ? v[i] : 1 - v[i]), [0, .035, s * .03])), S = (t) => { const u = t * 3, i = Math.min(2, Math.floor(u)), f = u - i, p = P[Math.max(0, i - 1)], a = P[i], b = P[i + 1], q = P[Math.min(3, i + 2)]; return [0, 1, 2].map((k) => .5 * (2 * a[k] + (b[k] - p[k]) * f + (2 * p[k] - 5 * a[k] + 4 * b[k] - q[k]) * f * f + (3 * a[k] - p[k] - 3 * b[k] + q[k]) * f * f * f)); };
          r.T.poles.tube(range(60, S), .0095, BLACK, POLE); for (const t of [.12, .28, .5, .72, .88]) r.T.poles.tube([add(S(t), [0, -.03, 0]), add(S(t), [0, .012, 0])], .014, BLACK, HARD, 6);
        }
        return { ...r, st };
      },
      door: { at: [0, 1.6], n: [0, 1], half: .50, top: .46, h: 1.44, in: .14 }, room: { x0: .76, x1: 2.94, w0: 1.46, w1: 1.29, h: 1.84, back: [.85, 1.50], top: .62, gap: .78 },
      set: { table: [-1.35, -.25], shelf: [-.12, -1.18], cooler: [-2.35, -.85], lamp: [-1.3, 1.50, -.1] }
    },
    airseconds: {
      name: "AIR SECONDS 4.1 F&B", basis: "取扱説明書の図をもとに作りました。長さは販売店の480cmの表記に合わせています。空気の柱の間隔は、図から読み取った目安です。", turn: true,
      make: () => {
        const T = newTent(), st = { roof: [.76, .77, .76], wall: [.74, .75, .74], trim: [.45, .50, .53], inner: [.10, .10, .11], floor: [.30, .32, .34], sheer: .10, dark: true, cord: [.85, .85, .85] }, o = { sag: .02, eave: 1.30 };
        const beam = [[-.95, 1.45, 1.88], [.35, 1.40, 1.70], [1.10, 1.34, 1.44]].map(([x, w, h]) => arch(x, w, h, 2.35)), hoop = arch(-1.35, 1.36, 1.74, 2.3, -.18);
        bay(T, hoop, beam[0], .5, o, null, null, st); bay(T, beam[0], beam[1], 1.3, { ...o, eave: 1.45 }, "win", "win", st); bay(T, beam[1], beam[2], .75, o, null, null, st);
        for (const [i, c] of beam.entries()) {
          T.poles.tube(range(60, (v) => { const q = c(v); return [q[0], q[1] * 1.012, q[2] * 1.012]; }), .058, st.trim, HARD, 12);
          for (const s of [-1, 1]) for (const v of [.10, .17]) guy(T, mul(c(s > 0 ? v : 1 - v), 1.03), [[-1.0, .5, 1.45][i], .02, s * [2.45, 2.3, 2.15][i]], st.cord);
        }
        // 正面：下は布、上は網の入口。その上に、ポールで張り出したひさし
        arcEnd(T, hoop, -2.40, 1.05, .22, st, { door: true, doorNet: true });
        const lip = (v) => { const q = hoop(v), k = Math.sin(Math.PI * clamp((v - .18) / .64)); return [q[0] - .55 * k, q[1] - .10 * k, q[2] * (1 + .04 * k)]; };
        T.fly.grid(range(40, (t) => { const v = .18 + .64 * t; return range(8, (w) => { const q = mix(hoop(v), lip(v), w); q[1] += .05 * Math.sin(Math.PI * w); return q; }); }), st.roof, FLY(st.sheer, .4), [-1.6, -2, 0]); T.fly.tube(range(40, (t) => lip(.18 + .64 * t)), .013, BLACK, CLOTH, 6);
        for (const s of [-1, 1]) guy(T, lip(s > 0 ? .36 : .64), [-3.2, .02, s * 1.55], st.cord);
        arcEnd(T, beam[2], 2.40, .95, .24, st);
        return { T, st, foot: [[-2.40, 1.05], [-1.35, 1.37], [-.95, 1.45], [.35, 1.40], [1.10, 1.34], [2.40, .95], [2.40, -.95], [1.10, -1.34], [.35, -1.40], [-.95, -1.45], [-1.35, -1.37], [-2.40, -1.05]] };
      },
      door: { at: [-2.40, 0], n: [-1, 0], half: .92, top: .62, h: 1.62, in: .75 }, room: { x0: -.12, x1: 1.98, w0: 1.36, w1: 1.04, h: 1.62, back: [.82, 1.28], top: .62, gap: .68 },
      set: { table: [-1.0, -.60], shelf: null, cooler: [-.62, 1.0], lamp: [-1.05, 1.42, -.62], two: true, chairX: .62 }
    }
  };

  // ---------- 1張り分を組み立てる ----------
  const create = (id) => {
    const m = MODELS[id], { T, foot, st } = m.make(), room = m.room; let dropped = 0;
    if (!m.fixed) { hangInner(T, room, { inner: [.68, .62, .52], ...st }); dropped = fitInner(T); }
    // 床の輪郭を、z≧0 側の「辺の向きと位置」で持つ（どのテントも奥行き方向に左右対称）
    const planes = [];
    foot.forEach((p, i) => { const q = foot[(i + 1) % foot.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); let n = [(q[1] - p[1]) / L, -(q[0] - p[0]) / L], d = n[0] * p[0] + n[1] * p[1]; if (d < 0) { n = [-n[0], -n[1]]; d = -d; } if (n[1] > -1e-6) planes.push([n[0], n[1], d]); });
    const toModel = m.turn ? (x, z) => [-z, x] : (x, z) => [x, z];
    const sd = (x, z) => { const [a, b] = toModel(x, z); return Math.max(...planes.map(([u, v, d]) => u * a + v * Math.abs(b) - d)); };
    const w2 = m.turn ? ([x, z]) => [z, -x] : (p) => p;
    if (m.turn) for (const k of Object.values(T)) turnMesh(k);
    return {
      id, planes, sd, toModel, name: m.name, basis: m.basis, dome: !!m.dome, dark: !!st?.dark, turn: !!m.turn, set: m.set, porch: m.porch, reach: m.reach || 0, parts: T, dropped, w2, yaw: m.turn ? -Math.PI / 2 : 0,
      foot: foot.map(w2), door: { ...m.door, at: w2(m.door.at), n: w2(m.door.n) }, room: { ...room, quad: [[room.x0 + .04, room.w0], [room.x1, room.w1], [room.x1, -room.w1], [room.x0 + .04, -room.w0]].map(w2), half: (x) => room.w0 + (room.w1 - room.w0) * clamp((x - room.x0) / (room.x1 - room.x0)) }
    };
  };
  window.CampModels = { list: Object.entries(MODELS).map(([id, m]) => [id, m.name]), create };
})();
