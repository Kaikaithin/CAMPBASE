/* 林間サイトの景色と装備。tent-shelter.js のあとに読み込む。単位は m
   面の種類（色のうしろの4つ目の数字）：1 かたい物 / 2 布 / 4 金属 / 5 地面 / 6 葉 / 7 木の幹 / 8 炎 / 9 車の塗装 / 10 光る物 */
(() => {
  "use strict";
  const { Mesh, HARD, range, v: { add, sub, mul, norm, mix } } = window.CampTent;
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const between = (a, b) => a + (b - a) * rnd();
  const METAL = [0, 0, 1, 4], FABRIC = [.05, .35, .62, 2], WOODEN = [0, 0, 1, 11];
  const col = { wood: [.62, .47, .32], black: [.08, .08, .08], alu: [.70, .71, .72], olive: [.36, .37, .26], sand: [.66, .58, .45], navy: [.20, .27, .36], rust: [.55, .30, .20], cream: [.85, .81, .72], mat: [.33, .36, .36] };

  // ---------- 部品 ----------
  const box = (m, [x, y, z], [w, h, d], c, k = HARD) => {
    const X = [x - w / 2, x + w / 2], Y = [y - h / 2, y + h / 2], Z = [z - d / 2, z + d / 2], o = [x, y, z];
    for (const s of [0, 1]) {
      m.grid([[[X[s], Y[0], Z[0]], [X[s], Y[0], Z[1]]], [[X[s], Y[1], Z[0]], [X[s], Y[1], Z[1]]]], c, k, o);
      m.grid([[[X[0], Y[s], Z[0]], [X[0], Y[s], Z[1]]], [[X[1], Y[s], Z[0]], [X[1], Y[s], Z[1]]]], c, k, o);
      m.grid([[[X[0], Y[0], Z[s]], [X[1], Y[0], Z[s]]], [[X[0], Y[1], Z[s]], [X[1], Y[1], Z[s]]]], c, k, o);
    }
  };
  // 上下にふたのある筒
  const can = (m, [x, y, z], r, h, c, k = HARD, sides = 20) => {
    const ring = (yy, rr) => range(sides, (t) => [x + Math.cos(t * 6.2832) * rr, yy, z + Math.sin(t * 6.2832) * rr]);
    const f = typeof r === "function" ? r : () => r, n = typeof r === "function" ? 10 : 1;
    m.grid(range(n, (t) => ring(y + h * t, f(t))), c, k, [x, y + h / 2, z]);
    m.grid([ring(y + h, f(1)), ring(y + h, .001)], c, k, [x, y, z]);
  };
  const stamp = (dst, src, [x, y, z], rot = 0, s = 1) => {
    const c = Math.cos(rot), k = Math.sin(rot), v = src.v;
    for (let i = 0; i < v.length; i += 15) {
      dst.v.push(x + s * (v[i] * c + v[i + 2] * k), y + s * v[i + 1], z + s * (-v[i] * k + v[i + 2] * c),
        v[i + 3] * c + v[i + 5] * k, v[i + 4], -v[i + 3] * k + v[i + 5] * c, ...v.slice(i + 6, i + 15));
    }
  };

  // ---------- 装備 ----------
  const chair = (cloth) => { // +x を向いて座る、背の低いイス
    const m = new Mesh(), W = .26;
    const seat = [[.27, .37], [.14, .34], [-.02, .31], [-.15, .33], [-.21, .42], [-.27, .60], [-.32, .80]];
    m.grid(seat.map(([x, y]) => range(6, (t) => [x, y - .025 * Math.sin(Math.PI * t), W * (1 - 2 * t)])), cloth, FABRIC, [.1, 1, 0]);
    for (const s of [-1, 1]) {
      const z = s * W;
      m.tube(seat.map(([x, y]) => [x, y, z]), .011, col.alu, METAL);
      m.tube([[.27, .37, z], [-.24, .01, z]], .011, col.alu, METAL); m.tube([[-.20, .40, z], [.25, .01, z]], .011, col.alu, METAL);
      m.tube([[.24, .37, z], [.24, .54, z * 1.08]], .010, col.alu, METAL);
      box(m, [.02, .55, z * 1.08], [.50, .02, .055], col.wood, WOODEN);
    }
    m.tube([[-.24, .012, -W], [-.24, .012, W]], .011, col.alu, METAL); m.tube([[.25, .012, -W], [.25, .012, W]], .011, col.alu, METAL);
    return m;
  };
  const lantern = (m, glow, [x, y, z], s = 1) => {
    can(m, [x, y, z], .055 * s, .035 * s, col.black); can(glow, [x, y + .035 * s, z], (t) => (.044 + .010 * Math.sin(Math.PI * t)) * s, .095 * s, [1, .80, .50], [0, 0, 1, 10]);
    can(m, [x, y + .13 * s, z], (t) => (.056 - .03 * t) * s, .035 * s, col.black);
    m.tube(range(12, (t) => [x + Math.cos(Math.PI * t) * .05 * s, y + (.15 + .07 * Math.sin(Math.PI * t)) * s, z]), .003, col.alu, METAL, 5);
  };

  const FIRE = [.35, .42, 5.35];
  // tent … CampModels.create の結果。ceil(x, z) … 外の布の高さ（ランタンを下げる位置に使う）
  // inside … true なら、テントの中に収まる物だけ（展示室用）
  const buildGear = (tent, ceil, inside = false) => {
    const spin = tent.turn && (inside || !tent.dome), all = new Mesh(), glowAll = new Mesh(), boxes = []; let m = new Mesh(), glow = new Mesh();
    // 2ルームは中のリビングに、ドーム型は外に食卓を置く
    const set = tent.dome && inside ? { cooler: tent.porch } : tent.dome ? { table: [-3.1, 2.7], shelf: [-3.35, 1.25], cooler: [-2.55, 1.35], lamp: null } : tent.set;
    const T = set.table, cx = set.chairX ?? .77, box0 = (x, z, w, h) => boxes.push(spin ? [z, -x, h, w] : [x, z, w, h]);
    let lamp; const c1 = chair(col.sand), c2 = chair(col.olive);
    if (T) {
    // テーブル 70×120cm、高さ50cm
    for (let i = 0; i < 7; i++) box(m, [T[0] - .30 + i * .10, .49, T[1]], [.094, .018, 1.2], mul(col.wood, .94 + .1 * rnd()), WOODEN);
    for (const s of [-1, 1]) for (const e of [-1, 1]) m.tube([[T[0] + s * .27, .48, T[1] + e * .48], [T[0] - s * .27, .01, T[1] + e * .52]], .011, col.black, METAL);
    for (const e of [-1, 1]) m.tube([[T[0] - .30, .47, T[1] + e * .48], [T[0] + .30, .47, T[1] + e * .48]], .010, col.black, METAL);
    box0(T[0], T[1], .36, .60);
    // イス4脚（リビングが狭いテントは、寝室側の2脚だけ）
    if (!set.two) { stamp(m, c1, [T[0] - cx, 0, T[1] + .36], 0); stamp(m, c2, [T[0] - cx, 0, T[1] - .36], 0); box0(T[0] - cx, T[1], .32, .66); }
    stamp(m, c2, [T[0] + cx, 0, T[1] + .33], Math.PI - .08); stamp(m, c1, [T[0] + cx, 0, T[1] - .40], Math.PI + .06); box0(T[0] + cx, T[1] - .03, .30, .64);
    // 食器
    const top = .50, at = (x, z) => [T[0] + x, top, T[1] + z];
    for (const [x, z] of [[-.20, .34], [-.20, -.34], [.20, .34], [.20, -.36]]) { can(m, at(x, z), (t) => .075 + .03 * t, .022, col.cream); can(m, at(x + .02, z + .17), .036, .075, col.alu, METAL, 14); }
    const pot = at(0, -.02); can(m, pot, .10, .10, col.black, METAL); can(m, add(pot, [0, .10, 0]), (t) => .104 - .08 * t, .03, col.black, METAL); can(m, add(pot, [0, .13, 0]), .014, .025, col.wood);
    // ランタン：2ルームは天井から下げ、ドーム型は食卓に置く
    if (set.lamp) {
      const [x, , z] = set.lamp, h = spin ? ceil(z, -x) : ceil(x, z); lamp = [x, Math.min(set.lamp[1], h - .34), z];
      lantern(m, glow, [x, lamp[1] - .08, z], 1.1); m.tube([[x, lamp[1] + .15, z], [x, h, z]], .003, col.black, HARD, 5);
    } else { lamp = add(at(0, .20), [0, .12, 0]); lantern(m, glow, at(0, .20), 1.1); }
    } else { lamp = [set.cooler[0], .49, set.cooler[1]]; lantern(m, glow, [set.cooler[0], .413, set.cooler[1]], 1.1); }
    // 棚と、その上の道具
    if (set.shelf) {
      const [X, Z] = set.shelf;
      for (const y of [.18, .42, .60]) for (let i = 0; i < 3; i++) box(m, [X, y, Z + (i - 1) * .1], [.78, .016, .092], col.wood, WOODEN);
      for (const x of [-.37, .37]) for (const z of [-.14, .14]) m.tube([[X + x, .01, Z + z], [X + x, .62, Z + z]], .010, col.black, METAL);
      can(m, [X - .23, .61, Z], .085, .24, [.24, .36, .40]); can(m, [X - .23, .85, Z], .03, .03, col.black);
      can(m, [X + .10, .61, Z], .07, .13, col.alu, METAL); can(m, [X + .27, .61, Z - .02], .045, .11, col.rust);
      box(m, [X - .15, .52, Z], [.30, .18, .22], col.olive, FABRIC); box(m, [X + .21, .50, Z], [.24, .14, .22], col.sand, FABRIC);
      box(m, [X, .29, Z], [.56, .20, .24], [.30, .28, .25], FABRIC); box0(X, Z, .40, .17);
    }
    // クーラーボックス
    { const [X, Z] = set.cooler;
      box(m, [X, .20, Z], [.60, .32, .36], col.cream); box(m, [X, .385, Z], [.62, .055, .38], [.36, .42, .38]); box(m, [X, .03, Z], [.56, .03, .33], col.black);
      m.tube([[X - .31, .33, Z], [X - .34, .28, Z], [X - .31, .23, Z]], .012, col.black); box0(X, Z, .32, .20); }
    for (const [a, b] of [[all, m], [glowAll, glow]]) stamp(a, b, [0, 0, 0], spin ? Math.PI / 2 : 0);
    if (spin) lamp = [lamp[2], lamp[1], -lamp[0]];
    m = all; glow = glowAll;
    // 寝室：マットと寝袋4人分（入口側が頭）。奥がすぼまる寝室では、マットを細くして外側を斜めに置く
    const r = tent.room, depth = r.x1 - r.x0, head = r.x0 + Math.min(.23, (depth - 1.86) * .6), foot = head + 1.86, kid = r.w1 < 1.2 ? 1.30 : 1.86, bed = new Mesh();
    let W = .60, zh, zf; const mid = (x) => zh + (zf - zh) * (x - head) / 1.86;
    do { W -= .005; zh = Math.min(1.5 * (W + .02), r.half(head) - .05 - W / 2); zf = Math.min(1.5 * (W + .02), r.half(foot) - .05 - W / 2); } while (mid(head + kid) - W / 2 < W + .01 && W > .40);
    const pad = (line, matL, bagL, c) => {
      const loft = (x0, L, w, h, y0, cc, seg) => bed.grid(range(seg, (t) => range(12, (b) => {
        const q = 1 - 2 * b, e = Math.pow(Math.sin(Math.PI * Math.min(.999, Math.max(.001, t))), .18), k = Math.pow(1 - Math.pow(Math.abs(q), 4), .35), x = x0 + L * t;
        return [x, y0 + h * e * k * (.90 + .10 * Math.abs(Math.sin(t * seg * .5 * Math.PI * .5))), line(x) + q * w / 2];
      })), cc, [.02, .5, .62, 2], [x0 + L / 2, -1, line(x0 + L / 2)]);
      loft(head, matL, W, .06, .03, col.mat, 24); loft(head + .26, bagL, W * .9, .13, .085, c, 40);
      loft(head + .04, .26, W * .7, .11, .085, col.cream, 10);
    };
    pad((x) => -mid(x), 1.86, 1.58, col.navy); pad(() => -(W + .02) / 2, kid, kid === 1.86 ? 1.15 : 1.0, col.rust); pad(() => (W + .02) / 2, kid, kid === 1.86 ? 1.15 : 1.0, [.62, .52, .24]); pad(mid, 1.86, 1.58, col.olive);
    if (tent.turn) stamp(m, bed, [0, 0, 0], Math.PI / 2); else stamp(m, bed, [0, 0, 0]);
    if (inside) return { gear: m, glow, lamp, boxes };
    // 焚き火台と薪
    const [fx, , fz] = FIRE, plate = (r, y, c) => range(4, (t) => [fx + Math.cos(t * 6.2832 + .785) * r, y, fz + Math.sin(t * 6.2832 + .785) * r]);
    m.grid([plate(.30, .40), plate(.09, .18)], [.42, .42, .42], METAL, [fx, .9, fz]); m.grid([plate(.305, .398), plate(.095, .178)], [.36, .36, .36], METAL, [fx, .9, fz]);
    m.grid([plate(.09, .18), plate(.001, .18)], [.2, .2, .2], METAL, [fx, 0, fz]);
    for (let i = 0; i < 4; i++) { const a = i * 1.5708 + .785, c = Math.cos(a), s = Math.sin(a); m.tube([[fx + c * .28, .37, fz + s * .28], [fx + c * .17, .01, fz + s * .17]], .010, col.alu, METAL); }
    for (let i = 0; i < 5; i++) { const a = i * 1.26, c = Math.cos(a), s = Math.sin(a); m.tube([[fx + c * .17, .27, fz + s * .17], [fx - c * .06, .43, fz - s * .06]], .026, [.20, .15, .11], WOODEN, 7); }
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) m.tube([[1.75, .06 + r * .095, fz - .30 + i * .115 + r * .057], [2.12, .06 + r * .095, fz - .29 + i * .115 + r * .057]], .048 + .008 * rnd(), mul([.50, .38, .26], .8 + .4 * rnd()), WOODEN, 7);
    can(m, [-.75, 0, fz + .5], (t) => .12 + .03 * t, .27, [.38, .42, .44], METAL);
    // 焚き火のまわりのイス
    stamp(m, c1, [-.95, 0, 5.05], .12); stamp(m, c2, [.0, 0, 6.6], 1.35);
    boxes.push([.35, 5.35, .32, .32], [1.93, 5.35, .22, .36], [-.95, 5.05, .30, .30], [0, 6.6, .30, .30], [-.75, 5.85, .15, .15]);
    return { gear: m, glow, lamp, lampIn: !!set.lamp, boxes, matW: W };
  };

  // ---------- 車（ミニバンくらいの大きさ） ----------
  const CAR = [4.98, 1.7];
  const buildCar = () => {
    const m = new Mesh(), L = 4.65, W = .87, paint = [.52, .56, .55], glass = [.045, .055, .06], K = [0, 0, 1, 9];
    // [前からの位置, 腰の高さ, 屋根の高さ, 屋根の幅, 前後の絞り]
    const P = [[0, .62, .64, .80, .80], [.03, .80, .82, .80, .88], [.10, .90, .93, .80, .95], [.5, .97, 1.01, .80, 1], [.92, 1.02, 1.07, .78, 1], [1.25, 1.03, 1.42, .74, 1], [1.60, 1.04, 1.72, .70, 1], [2.0, 1.05, 1.82, .69, 1], [2.75, 1.06, 1.85, .69, 1], [3.5, 1.07, 1.83, .69, 1], [4.15, 1.08, 1.78, .69, .99], [4.42, 1.07, 1.60, .70, .97], [4.58, 1.04, 1.18, .74, .94], [4.65, .90, .93, .76, .90]];
    const at = (u) => { const x = u * L; let i = 1; while (i < P.length - 1 && P[i][0] < x) i++; const a = P[i - 1], b = P[i], t = (x - a[0]) / (b[0] - a[0]); return a.map((q, k) => q + (b[k] - q) * t); };
    const N = 62, rows = range(N, (u) => {
      const [x, belt, roof, rw, tuck] = at(u), z = x - L / 2, w = W * tuck, tw = rw * tuck, mid = belt + (roof - belt) * .82;
      const half = [[w * .92, .26], [w * .99, .40], [w, .62], [w * .985, belt - .05], [w * .955, belt], [tw * 1.06, mid], [tw * .98, mid + (roof - mid) * .55], [tw * .84, roof - .015], [tw * .4, roof]];
      return [...half.map(([a, y]) => [a, y, z]), ...half.slice().reverse().map(([a, y]) => [-a, y, z])];
    });
    m.grid(rows, (i, j) => {
      const x = (i + .5) / N * L, side = j === 4 || j === 12, pillar = [1.62, 2.55, 3.55].some((p) => Math.abs(x - p) < .05);
      if (side && x > 1.18 && x < 4.32 && !pillar) return glass;
      if (((x > 1.0 && x < 1.58) || (x > 4.24 && x < 4.56)) && j >= 5 && j <= 11) return glass;
      return j === 0 || j === 16 ? [.10, .10, .10] : paint;
    }, K, [0, .8, 0]);
    for (const s of [-1, 1]) {
      for (const z of [-1.45, 1.38]) { const tire = (x, r) => range(28, (t) => [x, .325 + Math.sin(t * 6.2832) * r, z + Math.cos(t * 6.2832) * r]);
        m.grid([tire(s * .70, .325), tire(s * .885, .325), tire(s * .89, .30), tire(s * .885, .22)], [.06, .06, .06], HARD, [0, .325, z]); m.grid([tire(s * .885, .22), tire(s * .87, .05), tire(s * .88, .001)], [.55, .56, .57], METAL, [0, .325, z]);
        m.grid([tire(s * .876, .375), tire(s * .876, .001)], [.03, .03, .03], HARD, [0, .325, z]); }
      box(m, [s * .60, .72, -2.27], [.30, .11, .06], [.85, .87, .88], K); box(m, [s * .70, .98, 2.24], [.10, .26, .06], [.50, .07, .05], K);
      box(m, [s * .96, 1.08, -1.05], [.16, .12, .09], paint, K);
    }
    box(m, [0, .52, -2.315], [.90, .16, .03], col.black); box(m, [0, .60, 2.32], [.34, .17, .02], col.cream);
    const out = new Mesh(); stamp(out, m, [CAR[0], 0, CAR[1]], 0); return out;
  };

  // ---------- 木 ----------
  const card = (m, c, right, up, tint, cell, sheer, sway, n) => {
    const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => add(c, add(mul(right, a), mul(up, b)))), uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (const t of [[0, 1, 2], [0, 2, 3]]) m.tri(t.map((i) => q[i]), t.map((i) => n || norm(sub(q[i], add(c, [0, -1.2, 0])))), t.map((i) => uv[i]), tint, [sheer, sway, cell, 6]);
  };
  const BARK = (c) => [c, [0, 0, 1, 7]];
  const broadleaf = () => {
    const wood = new Mesh(), leaf = new Mesh(), H = between(8.5, 11), b0 = between(4.0, 5.0), lean = [between(-.4, .4), between(-.4, .4)], [bc, bk] = BARK([.44, .39, .33]);
    const trunk = (t) => [lean[0] * t * t + .06 * Math.sin(t * 7), H * .86 * t, lean[1] * t * t + .06 * Math.cos(t * 6) - .06];
    wood.tube(range(14, trunk), (t) => .17 * (1 - t) + .02 + .10 * Math.exp(-t * 26), bc, bk, 10);
    for (let i = 0; i < 12; i++) {
      const t = b0 / (H * .86) + (1 - b0 / (H * .86)) * i / 12, p = trunk(t), a = i * 2.4 + rnd(), r = (1.1 - t * .55) * between(2.0, 3.0), e = [p[0] + Math.cos(a) * r, p[1] + r * between(.35, .6), p[2] + Math.sin(a) * r], mid = add(mix(p, e, .5), [0, .18, 0]);
      wood.tube([p, mid, e], (u) => .055 * (1 - u) * (1.2 - t) + .010, bc, bk, 6);
      for (let k = 0; k < 9; k++) {
        const c = add(mix(mid, e, k / 6), [between(-.8, .8), between(-.35, .6), between(-.8, .8)]), ya = rnd() * 6.283, s = between(.75, 1.15), ti = between(-.6, .6);
        card(leaf, c, [Math.cos(ya) * s, ti * .3, Math.sin(ya) * s], [-Math.sin(ya) * ti * s, s * .8, Math.cos(ya) * ti * s], mul([.62, .74, .36], between(.75, 1.15)), 0, .8, .05);
      }
    }
    return { wood, leaf };
  };
  const cedar = () => {
    const wood = new Mesh(), leaf = new Mesh(), H = between(13, 16), [bc, bk] = BARK([.42, .30, .23]);
    wood.tube(range(8, (t) => [.05 * Math.sin(t * 4), H * t, 0]), (t) => .21 * (1 - t) + .012 + .12 * Math.exp(-t * 34), bc, bk, 10);
    for (let i = 0; i < 150; i++) {
      const t = i / 150, y = 4.6 + (H - 4.6) * t, a = i * 2.39996, r = 2.0 * Math.pow(1 - t, .75) + .15, o = [Math.cos(a), 0, Math.sin(a)];
      if (i % 4 === 0) wood.tube([[0, y, 0], [o[0] * r, y - .25 * r, o[2] * r]], (u) => .022 * (1 - u) + .006, bc, bk, 5);
      const w = .45 + r * .22; card(leaf, [o[0] * r * .62, y - .16 * r, o[2] * r * .62], mul(o, r * .62 + .25), add([0, w * .62, 0], [-o[2] * w * .55, 0, o[0] * w * .55]), mul([.42, .56, .34], between(.8, 1.1)), 1, .45, .03);
    }
    return { wood, leaf };
  };

  const SITE = { x0: -4.4, x1: 6.1, z0: -3.7, z1: 7.3 };
  const buildForest = (tentGap) => {
    const kinds = [broadleaf(), cedar(), broadleaf(), cedar()].map((k) => ({ ...k, at: [] })), spots = [];
    const put = (x, z, k, s) => { spots.push([x, z]); kinds[k].at.push([x, z, s, rnd() * 6.283]); };
    // サイトのすぐ外の木は、眺めと木陰を考えて手で置く
    [[-5.6, -2.6, 0], [-6.2, 3.4, 2], [-5.2, 7.9, 1], [.8, -5.2, 1], [-2.6, -6.0, 2], [4.4, -4.8, 0], [7.6, -2.4, 1], [2.6, 9.6, 2], [-1.6, 10.6, 3], [7.9, 5.4, 2]].forEach(([x, z, k]) => put(x, z, k, between(.92, 1.1)));
    for (let i = 0; i < 1500 && spots.length < 150; i++) {
      const a = rnd() * 6.283, r = 7 + 38 * Math.sqrt(rnd()) , x = 1 + Math.cos(a) * r, z = 1.5 + Math.sin(a) * r;
      const road = x > 8.6 && x < 12.2, site = x > SITE.x0 - 1.4 && x < 8.8 && z > SITE.z0 - 1.4 && z < SITE.z1 + 1.6;
      if (road || site || spots.some(([p, q]) => Math.hypot(p - x, q - z) < 2.5)) continue;
      put(x, z, Math.floor(rnd() * 4), between(.8, 1.2));
    }
    // 下草
    const tuft = new Mesh(), fern = new Mesh(), tuftAt = [], fernAt = [];
    for (const a of [0, 1.05, 2.1]) card(tuft, [0, .10, 0], [Math.cos(a) * .16, 0, Math.sin(a) * .16], [0, .11, 0], [.52, .60, .28], 2, .6, .02, [0, 1, 0]);
    for (let i = 0; i < 7; i++) { const a = i * .9, o = [Math.cos(a), 0, Math.sin(a)]; card(fern, [o[0] * .28, .22, o[2] * .28], [-o[2] * .20, 0, o[0] * .20], [o[0] * .28, .20, o[2] * .28], [.42, .60, .28], 3, .7, .02, [0, 1, 0]); }
    const tent = (x, z) => tentGap(x, z) < .4;
    for (let i = 0; i < 2600; i++) {
      const a = rnd() * 6.283, r = 17 * Math.sqrt(rnd()), x = 1 + Math.cos(a) * r, z = 2 + Math.sin(a) * r;
      const inSite = x > SITE.x0 && x < SITE.x1 && z > SITE.z0 && z < SITE.z1;
      if (tent(x, z) || (x > 8.4 && x < 12.2) || (inSite && rnd() < .55) || Math.hypot(x - FIRE[0], z - FIRE[2]) < 1.3) continue;
      tuftAt.push([x, z, between(.45, inSite ? .9 : 1.7), rnd() * 6.283]);
    }
    for (let i = 0; i < 900 && fernAt.length < 300; i++) {
      const a = rnd() * 6.283, r = 6 + 24 * Math.sqrt(rnd()), x = 1 + Math.cos(a) * r, z = 1.5 + Math.sin(a) * r;
      if ((x > SITE.x0 - .5 && x < 8.6 && z > SITE.z0 - .5 && z < SITE.z1 + .5) || (x > 8.2 && x < 12.6)) continue;
      fernAt.push([x, z, between(.8, 1.9), rnd() * 6.283]);
    }
    return { kinds, tuft: { mesh: tuft, at: tuftAt }, fern: { mesh: fern, at: fernAt } };
  };

  const buildGround = () => {
    const ground = new Mesh(), props = new Mesh(), G = 70;
    ground.grid([[[-G, 0, -G], [-G, 0, G]], [[G, 0, -G], [G, 0, G]]], [.4, .4, .3], [0, 0, 1, 5], [0, -5, 0]);
    // 区画の杭とロープ
    const c = [[SITE.x1, 5.9], [SITE.x1, SITE.z1], [SITE.x0, SITE.z1], [SITE.x0, SITE.z0], [SITE.x1, SITE.z0], [SITE.x1, -1.6]], posts = [];
    c.forEach((p, i) => { if (!i) { posts.push([p]); return; } const q = c[i - 1], n = Math.max(1, Math.round(Math.hypot(p[0] - q[0], p[1] - q[1]) / 2.6)); for (let k = 1; k <= n; k++) posts.push([[q[0] + (p[0] - q[0]) * k / n, q[1] + (p[1] - q[1]) * k / n]]); });
    posts.forEach(([p], i) => {
      can(props, [p[0], 0, p[1]], .05, .42, mul([.48, .37, .26], .85 + .3 * rnd()), WOODEN, 9);
      if (i) { const q = posts[i - 1][0]; props.tube(range(8, (t) => [q[0] + (p[0] - q[0]) * t, .34 - .07 * Math.sin(Math.PI * t), q[1] + (p[1] - q[1]) * t]), .008, [.70, .62, .46], HARD, 5); }
    });
    // 石
    for (let i = 0; i < 26; i++) { const a = rnd() * 6.283, r = between(8, 16), x = 1 + Math.cos(a) * r, z = 1.5 + Math.sin(a) * r, s = between(.08, .32); if (x > 8 && x < 12.6) continue; props.grid(range(7, (t) => range(9, (b) => { const p = t * 1.6, w = s * (1 + .22 * Math.sin(b * 12.566 + i) + .12 * Math.cos(t * 5 + i)); return [x + Math.cos(b * 6.2832) * Math.cos(p) * w, Math.sin(p) * w * .62, z + Math.sin(b * 6.2832) * Math.cos(p) * w]; })), mul([.42, .42, .39], between(.8, 1.1)), WOODEN, [x, 0, z]); }
    return { ground, props };
  };
  // 炎：カメラを向く板。nに板の中での位置を入れる
  const buildFlame = () => {
    const m = new Mesh();
    for (const [dx, dz, s] of [[0, 0, 1], [.09, .05, .72], [-.10, .03, .66], [.02, -.09, .8]]) {
      const c = [FIRE[0] + dx, .32, FIRE[2] + dz], o = [[-.5, 0], [.5, 0], [.5, 1], [-.5, 1]];
      for (const t of [[0, 1, 2], [0, 2, 3]]) m.tri(t.map(() => c), t.map((i) => [o[i][0] * .50 * s, o[i][1] * .72 * s, 0]), t.map((i) => [o[i][0] + .5, o[i][1]]), [dx * 9 + .5, s, 0], [0, 0, 1, 8]);
    }
    return m;
  };

  // ---------- 葉の絵 ----------
  const paintLeaves = () => {
    const S = 512, cv = document.createElement("canvas"); cv.width = cv.height = S * 2; const g = cv.getContext("2d", { willReadFrequently: true });
    const shade = (a = .55, b = 1) => { const v = between(a, b); return `rgb(${v * between(195, 225) | 0},${v * 232 | 0},${v * between(170, 200) | 0})`; };
    const leaf = (x, y, l, w, a, c) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * .4, -w, l, 0); g.quadraticCurveTo(l * .4, w, 0, 0); g.fill(); g.restore(); };
    const cell = (i, f) => { g.save(); g.beginPath(); g.rect((i % 2) * S + 6, (i >> 1) * S + 6, S - 12, S - 12); g.clip(); g.translate((i % 2) * S, (i >> 1) * S); f(); g.restore(); };
    cell(0, () => { for (let b = 0; b < 15; b++) { const a = rnd() * 6.283; let x = 256, y = 256; for (let k = 0; k < 13; k++) { const d = a + between(-.5, .5); x += Math.cos(d) * 15; y += Math.sin(d) * 15; for (let n = 0; n < 2; n++) leaf(x, y, between(28, 48), between(11, 17), a + between(-1.3, 1.3), shade(.5 + k * .025, .75 + k * .02)); } } });
    cell(1, () => { for (let i = 0; i < 26; i++) { const t = i / 26, x = 20 + 470 * t, l = 190 * Math.pow(Math.sin(Math.PI * (.12 + t * .86)), .7); for (const s of [-1, 1]) for (let k = 0; k < 12; k++) { const q = k / 12; leaf(x + q * l * .55, 256 + s * q * l, 32, 6, s * between(.2, 1.4), shade(.5, .9)); } } });
    cell(2, () => { for (let i = 0; i < 42; i++) { const x = between(140, 372), h = between(180, 480), d = between(-110, 110), w = between(5, 10); g.fillStyle = shade(.55, 1); g.beginPath(); g.moveTo(x - w, 512); g.quadraticCurveTo(x, 512 - h * .6, x + d, 512 - h); g.quadraticCurveTo(x + w, 512 - h * .5, x + w, 512); g.fill(); } });
    cell(3, () => { g.strokeStyle = "rgb(150,170,110)"; g.lineWidth = 6; g.beginPath(); g.moveTo(256, 512); g.lineTo(256, 30); g.stroke(); for (let i = 0; i < 24; i++) { const y = 480 - i * 18.5, l = 220 * Math.pow(Math.sin(Math.PI * (.10 + i / 24 * .86)), .8); for (const s of [-1, 1]) leaf(256, y, l, 13, s > 0 ? -.35 : Math.PI + .35, shade(.6, 1)); } });
    const d = g.getImageData(0, 0, S * 2, S * 2), p = d.data; for (let i = 0; i < p.length; i += 4) if (p[i + 3] < 8) { p[i] = 150; p[i + 1] = 170; p[i + 2] = 130; } return d;
  };

  window.CampSite = { buildGear, buildCar, buildForest, buildGround, buildFlame, paintLeaves, FIRE, CAR, SITE };
})();
