/* ランドネストシェルター（TP-259）の3D再現。単位は m、x=長さ方向、y=高さ、z=幅方向
   寸法の根拠は docs/superpowers/specs/2026-12-24-tent-walk-design.md */
(() => {
  "use strict";
  // ---------- ベクトル ----------
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = (a) => Math.hypot(...a);
  const norm = (a) => mul(a, 1 / (len(a) || 1));
  const mix = (a, b, t) => add(mul(a, 1 - t), mul(b, t));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  // ---------- 寸法 ----------
  const S = {
    footX: 1.22, footZ: 1.80,          // A型とC型のポールの足元
    endX: 3.10, endZ: 1.40,            // 両端の角
    ridgeY: 2.10, apexY: 1.98, apexZ: 1.04, // 上の棒の頂点と、A型の頂点
    cX: 1.87, cY: 1.80,                // C型ポールの頂点
    ridgeSleeve: .60, cSleeve: .72,    // 筒状の布でポールを包む範囲（中央からの距離）
    ventY: 1.50,                       // 三角ドアの上端
    skirt: .22
  };

  // ---------- ポールの曲線 ----------
  const cPole = (sx, a) => { // a: 0=手前の足元, 1=奥の足元
    const t = a * Math.PI, c0 = Math.cos(t), c = Math.sign(c0) * Math.pow(Math.abs(c0), .94), k = Math.pow(Math.max(0, Math.sin(t)), .94);
    return [sx * (S.footX + (S.cX - S.footX) * Math.pow(k, 1.15)), S.cY * k, S.footZ * c];
  };
  const aPole = (sx, sz, t) => { // t: 0=足元, 1=頂点
    const m = [S.footX / 2 + .12, S.apexY / 2 + .39, (S.footZ + S.apexZ) / 2 + .02], u = 1 - t;
    return [sx * (u * u * S.footX + 2 * u * t * m[0]), 2 * u * t * m[1] + t * t * S.apexY,
      sz * (u * u * S.footZ + 2 * u * t * m[2] + t * t * S.apexZ)];
  };
  const ridge = (z) => [0, S.ridgeY - (S.ridgeY - S.apexY) * (z / S.apexZ) ** 2, z];

  // ---------- 生地の縁（ポールから少し内側に下がる） ----------
  const HEART = [0, .7, 0];
  const inward = (p, d) => add(p, mul(norm(sub([HEART[0] + p[0] * .55, HEART[1], p[2] * .45], p)), d));
  const cFab = (sx, a) => {
    const p = cPole(sx, a), z = Math.abs(p[2]);
    const gap = z < S.cSleeve ? .055 : .055 * smooth(0, .35, p[1]);
    return inward(p, gap);
  };
  const APEX_FAB = S.apexY - .19;
  const legFab = (sx, sz, t) => {
    const p = aPole(sx, sz, t);
    const drop = .19 * smooth(.62, 1, t) ;
    return [p[0] * (1 - .03 * smooth(0, .3, t)), p[1] - drop, p[2] - sz * .03 * smooth(0, .3, t)];
  };
  const ridgeFab = (z) => {
    const s = Math.abs(z), top = (q) => ridge(q)[1] - .075;
    if (s <= S.ridgeSleeve) return [0, top(s), z];
    const t = (s - S.ridgeSleeve) / (S.apexZ - .03 - S.ridgeSleeve);
    return [0, top(S.ridgeSleeve) + (APEX_FAB - top(S.ridgeSleeve)) * Math.pow(clamp(t), .8), z];
  };
  // 折れ線を長さで等分し直す
  const resample = (pts, n) => {
    const d = [0];
    for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + len(sub(pts[i], pts[i - 1])));
    const out = []; let j = 0;
    for (let i = 0; i <= n; i++) {
      const q = d[d.length - 1] * i / n;
      while (j < d.length - 2 && d[j + 1] < q) j++;
      out.push(mix(pts[j], pts[j + 1], (q - d[j]) / (d[j + 1] - d[j] || 1)));
    }
    return out;
  };
  const range = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

  // ---------- 形の組み立て ----------
  const C = { roof: [.36, .315, .265], wall: [.43, .38, .325], door: [.45, .40, .345], skirt: [.17, .15, .135], pole: [.80, .81, .82], black: [.05, .05, .05], inner: [.66, .60, .51], floor: [.20, .17, .15], cord: [.85, .82, .74], sleeve: [.24, .21, .18], peg: [.55, .56, .58], roll: [.52, .47, .41] };
  class Mesh {
    constructor() { this.v = []; }
    tri(p, n, uv, col, m) { for (let i = 0; i < 3; i++) this.v.push(...p[i], ...n[i], ...uv[i], ...col, ...m); }
    // g[i][j] の格子。out を渡すと、その点から外へ向く面を表にする。m=[透け, しわ, 室内の暗さ, 種類]
    grid(g, col, m, out = HEART) {
      const R = g.length, K = g[0].length, N = [];
      const at = (i, j) => g[clamp(i, 0, R - 1)][clamp(j, 0, K - 1)];
      let s = 0;
      for (let i = 0; i < R; i++) { N.push([]); for (let j = 0; j < K; j++) {
        let n = cross(sub(at(i + 1, j), at(i - 1, j)), sub(at(i, j + 1), at(i, j - 1)));
        N[i].push(norm(n)); if (out) s += dot(N[i][j], sub(at(i, j), out));
      } }
      const f = out && s < 0 ? -1 : 1;
      for (const r of N) for (let j = 0; j < r.length; j++) {
        if (len(r[j]) < .5) r[j] = r[j ? j - 1 : j + 1];
        r[j] = mul(r[j], f);
      }
      for (let i = 0; i < R - 1; i++) for (let j = 0; j < K - 1; j++) {
        const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
        for (const t of [[0, 1, 2], [0, 2, 3]]) {
          const k = f > 0 ? t : [t[0], t[2], t[1]];
          this.tri(k.map((x) => g[q[x][0]][q[x][1]]), k.map((x) => N[q[x][0]][q[x][1]]), k.map((x) => [q[x][0] / (R - 1), q[x][1] / (K - 1)]), typeof col === "function" ? col(i, j) : col, m);
        }
      }
    }
    tube(pts, r, col, m = [0, 0, 1, 1], sides = 8) {
      let u = [0, 1, 0]; const g = [];
      pts.forEach((p, i) => {
        const d = norm(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]));
        if (Math.abs(dot(u, d)) > .95) u = [1, 0, .1];
        u = norm(sub(u, mul(d, dot(u, d)))); const w = cross(d, u);
        g.push(Array.from({ length: sides + 1 }, (_, k) => { const a = k / sides * 2 * Math.PI, rr = typeof r === "function" ? r(i / (pts.length - 1)) : r; return add(p, add(mul(u, Math.cos(a) * rr), mul(w, Math.sin(a) * rr))); }));
      });
      for (let i = 0; i < g.length - 1; i++) for (let k = 0; k < sides; k++) {
        const P = [[i, k], [i + 1, k], [i + 1, k + 1], [i, k + 1]], pt = P.map(([a, b]) => g[a][b]), nn = P.map(([a, b]) => norm(sub(g[a][b], pts[a])));
        for (const t of [[0, 2, 1], [0, 3, 2]]) this.tri(t.map((x) => pt[x]), t.map((x) => nn[x]), t.map(() => [0, 0]), col, m);
      }
    }
  }
  const FLY = (sheer, wrinkle) => [sheer, wrinkle, 1, 0];
  const HARD = [0, 0, 1, 1], CLOTH = [.15, .2, 1, 2], MESH = [0, 0, 1, 3];

  // 三角ドア側の面。a=高さの割合, b=左右
  const legLine = (sx, sz) => range(60, (t) => legFab(sx, sz, t));
  const atHeight = (line, y) => { for (let i = 1; i < line.length; i++) if (line[i][1] >= y) return mix(line[i - 1], line[i], (y - line[i - 1][1]) / (line[i][1] - line[i - 1][1])); return line[line.length - 1]; };

  // opts：ドームMのように、同じ骨組みで寝室・すそ・入口だけ違うときに使う
  const build = (opts = {}) => {
    const fly = new Mesh(), poles = new Mesh(), inner = new Mesh(), net = new Mesh(), closed = new Mesh(), open = new Mesh(), cords = new Mesh();

    // 屋根：A型＋上の棒 から C型 まで
    for (const sx of [-1, 1]) {
      const A = resample([...range(40, (t) => legFab(sx, 1, t)), ...range(40, (t) => ridgeFab((S.apexZ - .04) * (1 - 2 * t))), ...range(40, (t) => legFab(sx, -1, 1 - t))], 96);
      const B = resample(range(160, (a) => cFab(sx, a)), 96);
      fly.grid(A.map((p, i) => range(18, (w) => {
        const b = B[i], span = len(sub(b, p)), q = mix(p, b, w), s = Math.sin(Math.PI * Math.pow(w, .8));
        return add(q, [-sx * s * span * .015, -s * span * .05, -Math.sign(q[2]) * s * span * .03 * smooth(0, .8, Math.abs(q[2]))]);
      })), C.roof, FLY(.10, .55));

      // 端のドア：C型の上端から地面まで
      const zs = S.cSleeve, a0 = Math.acos(Math.pow(zs / S.footZ, 1 / .94)) / Math.PI;
      const K = (z) => [sx * S.endX, .012, z];
      const top = range(24, (t) => cFab(sx, a0 + (1 - 2 * a0) * t));
      (opts.endDoor === sx ? closed : fly).grid(top.map((p, i) => range(16, (w) => {
        const q = mix(p, K(S.endZ * (1 - 2 * i / 24)), w); q[1] -= Math.sin(Math.PI * w) * .045; return q;
      })), C.door, FLY(.38, .8));
      if (opts.endDoor === sx) {
        open.tube(top.map((p) => add(p, [sx * .05, -.05, 0])), (t) => .046 + .005 * Math.sin(t * 23), C.roll, CLOTH, 12);
      }
      // 端のドアの両脇の面
      for (const sz of [-1, 1]) {
        const edge = resample(range(50, (t) => cFab(sx, sz > 0 ? a0 * t : 1 - a0 * t)), 30), D = edge[30];
        const seam = (t) => { const q = mix(K(sz * S.endZ), D, t); q[1] -= Math.sin(Math.PI * t) * .045; return q; };
        fly.grid(edge.map((p, i) => range(14, (w) => {
          const q = mix(p[1] < .012 ? [p[0], .012, p[2]] : p, seam(i / 30), w), s = Math.sin(Math.PI * w) * Math.sin(Math.PI * Math.min(1, i / 30 + .02));
          return add(q, [-sx * s * .02, 0, -sz * s * .06]);
        })), C.wall, FLY(.30, 1));
        fly.tube(range(30, seam), .013, C.skirt, CLOTH, 6);
      }
    }

    // 三角ドア側（前後2面）
    for (const sz of [-1, 1]) {
      const L = legLine(-1, sz), R = legLine(1, sz), v = S.ventY;
      const row = (y, inset = 0) => { const l = atHeight(L, y), r = atHeight(R, y), k = inset / (len(sub(r, l)) || 1); return [mix(l, r, k), mix(r, l, k)]; };
      const hood = (b, y) => { const k = Math.sin(Math.PI * b); return [0, k * .085 * (1 - smooth(v, v + .24, y)), sz * k * .12 * (1 - smooth(v, v + .26, y))]; };
      // 換気口から上
      fly.grid(range(12, (t) => { const y = v + (APEX_FAB - v - .01) * t, [l, r] = row(y); return range(16, (b) => add(mix(l, r, b), hood(b, y))); }), C.wall, FLY(.30, .5));
      // 換気口の網とつっかえ棒
      const [vl, vr] = row(v);
      net.grid([range(16, (b) => mix(vl, vr, b)), range(16, (b) => add(mix(vl, vr, b), hood(b, v)))], C.black, MESH);
      fly.tube([add(mix(vl, vr, .5), [0, .0, 0]), add(mix(vl, vr, .5), mul(hood(.5, v), .97))], .008, C.black, HARD, 6);
      // ドアの左右に残る帯
      for (const e of [0, 1]) fly.grid(range(20, (t) => { const y = .012 + (v - .012) * t, a = row(y)[e], b = row(y, .13)[e]; return [a, mix(a, b, .5), b]; }), C.wall, FLY(.30, .3));
      for (const e of [0, 1]) fly.tube(range(20, (t) => row(.012 + (v - .012) * t, .13)[e]), .009, C.skirt, CLOTH, 6);
      fly.tube(range(8, (b) => mix(...row(v, .02), b)), .010, C.skirt, CLOTH, 6);
      // ドア：手前は開閉できる。奥は閉じたまま
      (sz > 0 && !opts.endDoor ? closed : fly).grid(range(18, (t) => { const y = .012 + (v - .012) * t, [l, r] = row(y, .13); return range(18, (b) => add(mix(l, r, b), [0, 0, -sz * .03 * Math.sin(Math.PI * b) * Math.sin(Math.PI * t)])); }), C.door, FLY(.38, .8));
      if (sz > 0 && !opts.endDoor) {
        const [l, r] = row(v - .055, .13);
        open.tube(range(24, (b) => add(mix(l, r, b), [0, -.012 * Math.sin(Math.PI * b), -.02])), (t) => .046 + .005 * Math.sin(t * 23), C.roll, CLOTH, 12);
        for (const b of [.25, .75]) open.tube(range(12, (t) => { const c = add(mix(l, r, b), [0, -.01, -.02]); return add(c, [0, Math.cos(t * 6.283) * .054, Math.sin(t * 6.283) * .054]); }), .005, C.black, HARD, 5);
      }
    }

    // すその布
    const foot = [[S.endX, S.endZ], [S.footX, S.footZ], [-S.footX, S.footZ], [-S.endX, S.endZ], [-S.endX, -S.endZ], [-S.footX, -S.footZ], [S.footX, -S.footZ], [S.endX, -S.endZ]];
    if (opts.skirt !== false) foot.forEach((p, i) => {
      const q = foot[(i + 1) % 8], d = norm([q[0] - p[0], 0, q[1] - p[1]]); let n = [d[2], 0, -d[0]];
      if (n[0] * (p[0] + q[0]) + n[2] * (p[1] + q[1]) < 0) n = mul(n, -1);
      const steps = 24;
      fly.grid(range(steps, (t) => {
        const b = [p[0] + (q[0] - p[0]) * t, 0, p[1] + (q[1] - p[1]) * t], wob = .012 * Math.sin(t * 19 + i * 2) + .008 * Math.sin(t * 41 + i), w = S.skirt + wob;
        const flare = (t - .5) * 2 * .05;
        return [[b[0], .05, b[2]], add(b, add(mul(n, w * .45), [0, .028 + wob * .6, 0])), add(b, add(add(mul(n, w), mul(d, flare)), [0, .008, 0]))];
      }), C.skirt, FLY(.02, .5), [0, -2, 0]);
    });

    // ポールと、ポールを包む布
    const r = .00875, silver = [0, 0, 1, 4];
    for (const sx of [-1, 1]) {
      poles.tube(range(90, (a) => cPole(sx, a)), .008, C.pole, silver);
      const a0 = Math.acos(Math.pow(S.cSleeve / S.footZ, 1 / .94)) / Math.PI;
      const arc = range(30, (t) => a0 + (1 - 2 * a0) * t);
      for (const o of [-.011, .011]) fly.grid(arc.map((a) => { const p = cPole(sx, a), q = cFab(sx, a), u = norm(sub(p, q)); return [add(q, [sx * o, 0, 0]), add(add(p, mul(u, .004)), [sx * o, 0, 0]), add(p, mul(u, .012))]; }), C.sleeve, FLY(.02, .2));
      for (const sz of [-1, 1]) poles.tube(range(40, (t) => aPole(sx, sz, t)), r, C.pole, silver);
    }
    poles.tube(range(40, (t) => ridge((S.apexZ + .05) * (1 - 2 * t))), r, C.pole, silver);
    for (const o of [-.011, .011]) fly.grid(range(24, (t) => { const z = S.ridgeSleeve * (1 - 2 * t), p = ridge(z), q = ridgeFab(z); return [add(q, [o * 1.6, -.005, 0]), add(p, [o, .004, 0]), add(p, [0, .012, 0])]; }), C.sleeve, FLY(.02, .2));

    // フック、頂点の吊りベルト、足元の輪
    const hook = (p, q, w = .016) => { const d = norm(sub(q, p)); poles.tube([sub(p, mul(d, .013)), add(q, mul(d, .004))], w, C.black, HARD, 6); };
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      for (const t of [.22, .42, .74]) hook(aPole(sx, sz, t), legFab(sx, sz, t));
      for (const a of [.09, .195, .30]) hook(cPole(sx, sz > 0 ? a : 1 - a), cFab(sx, sz > 0 ? a : 1 - a));
      const f = [sx * S.footX, .02, sz * S.footZ];
      poles.tube([add(f, [0, .03, 0]), add(f, [sx * .01, .0, sz * .13])], .009, C.black, HARD, 6);
      const e = [sx * S.endX, .03, sz * S.endZ];
      poles.tube([e, add(e, [sx * .09, -.02, sz * .09])], .009, C.black, HARD, 6);
    }
    for (const sz of [-1, 1]) {
      poles.tube([ridge(sz * S.apexZ), [0, APEX_FAB, sz * (S.apexZ - .03)]], .012, C.black, HARD, 6);
      poles.tube([[-.05, S.apexY - .035, sz * (S.apexZ + .002)], [0, S.apexY, sz * S.apexZ], [.05, S.apexY - .035, sz * (S.apexZ + .002)]], .013, [.62, .63, .64], HARD, 8);
    }
    // 張り綱
    const cord = (a, b) => { cords.tube(range(10, (t) => { const p = mix(a, b, t); p[1] -= Math.sin(Math.PI * t) * .02; return p; }), .0028, C.cord, HARD, 5); cords.tube([mix(a, b, .28), mix(a, b, .31)], .008, C.black, HARD, 6); cords.tube([add(b, [0, .05, 0]), add(b, [0, -.05, 0])], .005, C.peg, HARD, 6); };
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const peg = [sx * .97, .02, sz * 3.0], a = .182;
      cord(cPole(sx, sz > 0 ? a : 1 - a), peg); cord(aPole(sx, sz, .405), peg);
      cord(cPole(sx, sz > 0 ? .345 : .655), [sx * 3.9, .02, sz * 2.45]);
    }

    // 寝室（右側に吊り下げ）
    if (opts.inner === false) return { cords, fly, poles, inner, closed, open, net };
    const IN = [.12, .25, .62, 2], X0 = .75, X1 = 2.95, F0 = 1.69, F1 = 1.31, mid = [1.55, .8, 0];
    const front = (z01, h) => { // 正面の壁：下端から上端へ
      const s = Math.abs(z01), topY = 1.80 - .34 * Math.pow(s, 1.6), zt = .84 * z01, zb = F0 * z01;
      return [X0 + .12 * h, .02 + (topY - .02) * h, zb + (zt - zb) * h];
    };
    // 角の丸いドアを開けた状態。ドアの輪郭から壁の端までを面にする
    const zz = range(48, (t) => -1 + 2 * t), RING = 96;
    const hole = (t) => { const c = Math.cos(t * 2 * Math.PI), k = Math.sin(t * 2 * Math.PI), h = .47 + .385 * Math.sign(k) * Math.sqrt(Math.abs(k)); return [(.60 - .05 * h) * Math.sign(c) * Math.sqrt(Math.abs(c)), h]; };
    const rim = (t) => { const c = Math.cos(t * 2 * Math.PI), k = Math.sin(t * 2 * Math.PI), q = 1 / Math.max(Math.abs(c), Math.abs(k)); return [c * q, .5 + .5 * k * q]; };
    inner.grid(range(RING, (t) => range(8, (w) => { const p = hole(t), q = rim(t); return front(p[0] + (q[0] - p[0]) * w, p[1] + (q[1] - p[1]) * w); })), C.inner, IN, mid);
    inner.tube(range(RING, (t) => front(...hole(t))), .008, C.black, HARD, 6);
    inner.grid(zz.map((z) => [add(front(z, 0), [-.006, 0, 0]), add(front(z, .05), [-.006, 0, 0])]), C.floor, [0, .1, .62, 2], mid);
    const roofBack = (z01) => [1.90, 1.55 - .09 * z01 * z01, .72 * z01];
    inner.grid(range(24, (t) => { const z = -1 + 2 * t; return range(10, (w) => { const q = mix(front(z, 1), roofBack(z), w); q[1] -= Math.sin(Math.PI * w) * .03; return q; }); }), C.inner, IN, mid);
    const back = (z01, h) => mix([X1, .02, F1 * z01], roofBack(z01), h);
    inner.grid(range(24, (t) => range(12, (h) => { const q = back(-1 + 2 * t, h); q[1] -= Math.sin(Math.PI * h) * .03; return q; })), C.inner, IN, mid);
    const mz = F1 + (F0 - F1) * .5;
    for (const sz of [-1, 1]) inner.grid(range(14, (h) => range(14, (w) => {
      const b = mix([X0, .02, sz * F0], [X1, .02, sz * F1], w), t = mix(front(sz, 1), roofBack(sz), w); return add(mix(b, t, h), [0, 0, -sz * .03 * Math.sin(Math.PI * h) * Math.sin(Math.PI * w)]);
    })), C.inner, IN, mid);
    inner.grid([[[X0, .025, -F0], [X0, .025, F0]], [[(X0 + X1) / 2, .025, -mz], [(X0 + X1) / 2, .025, mz]], [[X1, .025, -F1], [X1, .025, F1]]], C.floor, [0, .3, .45, 2], [1.8, -2, 0]);

    return { cords, fly, poles, inner, closed, open, net };
  };

  window.CampTent = { build, Mesh, S, C, HARD, CLOTH, range, aPole, v: { add, sub, mul, dot, cross, norm, mix, clamp, smooth, len } };
})();
