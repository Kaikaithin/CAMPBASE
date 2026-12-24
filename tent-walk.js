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
          this.tri(k.map((x) => g[q[x][0]][q[x][1]]), k.map((x) => N[q[x][0]][q[x][1]]), k.map((x) => [q[x][0] / (R - 1), q[x][1] / (K - 1)]), col, m);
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

  const build = () => {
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
      fly.grid(top.map((p, i) => range(16, (w) => {
        const q = mix(p, K(S.endZ * (1 - 2 * i / 24)), w); q[1] -= Math.sin(Math.PI * w) * .045; return q;
      })), C.door, FLY(.38, .8));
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
      (sz > 0 ? closed : fly).grid(range(18, (t) => { const y = .012 + (v - .012) * t, [l, r] = row(y, .13); return range(18, (b) => add(mix(l, r, b), [0, 0, -sz * .03 * Math.sin(Math.PI * b) * Math.sin(Math.PI * t)])); }), C.door, FLY(.38, .8));
      if (sz > 0) {
        const [l, r] = row(v - .055, .13);
        open.tube(range(24, (b) => add(mix(l, r, b), [0, -.012 * Math.sin(Math.PI * b), -.02])), (t) => .046 + .005 * Math.sin(t * 23), C.roll, CLOTH, 12);
        for (const b of [.25, .75]) open.tube(range(12, (t) => { const c = add(mix(l, r, b), [0, -.01, -.02]); return add(c, [0, Math.cos(t * 6.283) * .054, Math.sin(t * 6.283) * .054]); }), .005, C.black, HARD, 5);
      }
    }

    // すその布
    const foot = [[S.endX, S.endZ], [S.footX, S.footZ], [-S.footX, S.footZ], [-S.endX, S.endZ], [-S.endX, -S.endZ], [-S.footX, -S.footZ], [S.footX, -S.footZ], [S.endX, -S.endZ]];
    foot.forEach((p, i) => {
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

    // 地面
    const ground = new Mesh(), G = 60;
    ground.grid([[[-G, 0, -G], [-G, 0, G]], [[G, 0, -G], [G, 0, G]]], [.42, .40, .28], [0, 0, 1, 5], [0, -5, 0]);
    return { cords, fly, poles, inner, closed, open, ground, net };
  };

  // ---------- 描画 ----------
  const canvas = document.getElementById("view");
  const gl = canvas.getContext("webgl2", { antialias: true, preserveDrawingBuffer: /shot/.test(location.hash) });
  if (!gl) { document.getElementById("fail").hidden = false; return; }
  const program = (vs, fs) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, "#version 300 es\nprecision highp float;\n" + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    ["aP", "aN", "aUV", "aC", "aM"].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p);
    return { p, u: (n) => gl.getUniformLocation(p, n) };
  };
  const main = program(`
    in vec3 aP,aN,aC; in vec2 aUV; in vec4 aM; uniform mat4 uVP; out vec3 P,N,K; out vec2 T; out vec4 M;
    void main(){P=aP;N=aN;K=aC;T=aUV;M=aM;gl_Position=uVP*vec4(aP,1.);}`, `
    in vec3 P,N,K; in vec2 T; in vec4 M; out vec4 o;
    uniform vec3 uEye,uSun; uniform mat4 uLight; uniform highp sampler2DShadow uShadow; uniform bool uCover;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}
    float shadow(vec3 p){vec4 q=uLight*vec4(p,1.);vec3 c=q.xyz*.5+.5;if(any(lessThan(c,vec3(0)))||any(greaterThan(c,vec3(1))))return 1.;float s=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=texture(uShadow,vec3(c.xy+vec2(x,y)*.0007,c.z-.0006));return s/9.;}
    float inFoot(vec2 p){p=abs(p);float z=p.x<1.22?1.8:mix(1.8,1.4,(p.x-1.22)/1.88);return smoothstep(.25,-.35,max(p.x-3.1,p.y-z));}
    void main(){
      int kind=int(M.w+.5); vec3 n=normalize(N); bool back=!gl_FrontFacing; vec3 base=pow(K,vec3(2.2));
      if(kind==3){vec2 g=fract(P.xy*420.);o=vec4(.03,.03,.03,.72);return;}
      if(kind==0||kind==2){ // 生地のしわ
        float a=fbm(vec2(T.x*26.+T.y*5.,T.y*3.5)), b=fbm(P.xz*7.+P.y*5.);
        vec3 t=normalize(cross(n,vec3(.31,.9,.27))), u=cross(n,t); float e=.05;
        float a1=fbm(vec2((T.x+e*.1)*26.+T.y*5.,T.y*3.5)), a2=fbm(vec2(T.x*26.+(T.y+e)*5.,(T.y+e)*3.5));
        n=normalize(n+M.y*(.55*(a1-a)*t+.45*(a2-a)*u)+M.y*.05*(b-.5)*t); base*=.95+.1*b;
      }
      vec3 V=normalize(uEye-P); if(back&&kind!=1&&kind!=4)n=-n;
      float under=uCover?inFoot(P.xz):0.;
      if(kind==5){float f=fbm(P.xz*1.7),g=fbm(P.xz*14.);base=mix(vec3(.115,.085,.052),vec3(.085,.10,.045),smoothstep(.35,.65,f));base*=.55+.9*g;}
      float d=dot(n,uSun); vec3 sp=P+n*sign(d)*.03;
      float sh=shadow(sp+uSun*.02);
      vec3 sun=vec3(1.0,.93,.80)*2.55, sky=vec3(.55,.66,.78)*1.0, gnd=vec3(.34,.31,.22)*.85;
      vec3 amb=mix(gnd,sky,n.y*.5+.5); float ao=1.;
      if(kind==0&&back)ao=.85; else if(kind==2||kind==5||kind==1||kind==4)ao=mix(1.,kind==5?.6:.75,under*(P.y<1.9?1.:0.));
      if((kind==1||kind==4)&&P.y>.0&&!back){ao=1.;}
      if(kind==2)ao*=M.z>0.?M.z*1.5:1.;
      vec3 c=base*(amb*ao+sun*max(d,0.)*sh*(kind==0&&back?.9:1.));
      if(M.x>0.){float s2=shadow(P-n*.05+uSun*.05);c+=base*base*sun*max(-d,0.)*s2*M.x*1.7;c+=base*sky*M.x*1.6*(back?1.:.2);}
      vec3 H=normalize(V+uSun); float sp1=pow(max(dot(n,H),0.),kind==4?60.:22.);
      c+=sun*sh*sp1*(kind==4?.6:kind==0&&!back?.07:.0);
      if(kind==4)c+=.22*sky*(.6+.4*n.y);
      float fog=1.-exp(-max(length(uEye-P)-26.,0.)*.035); c=mix(c,vec3(.66,.74,.76),fog*step(4.5,M.w));
      c=c*(1.+c*.12)/(1.+c); o=vec4(pow(c*1.18,vec3(1./2.2)),1.);
    }`);
  const depth = program(`in vec3 aP; uniform mat4 uVP; void main(){gl_Position=uVP*vec4(aP,1.);}`, `out vec4 o; void main(){o=vec4(1);}`);

  const parts = {};
  for (const [k, m] of Object.entries(build())) {
    const vao = gl.createVertexArray(), f = new Float32Array(m.v), st = 15 * 4;
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
    [[3, 0], [3, 3], [2, 6], [3, 8], [4, 11]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, st, o * 4); });
    parts[k] = { vao, n: f.length / 15 };
  }
  // 行列は列優先
  const mat = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
  const viewMat = (e, yaw, pitch, roll = 0) => {
    const [cy, sy, cp, sp, cr, sr] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch), Math.cos(roll), Math.sin(roll)];
    let x = [cy, 0, sy], y = [sp * sy, cp, -sp * cy], z = [-cp * sy, sp, cp * cy];
    [x, y] = [sub(mul(x, cr), mul(y, sr)), add(mul(x, sr), mul(y, cr))];
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]);
  };
  const persp = (fov, asp, n = .05, f = 150) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };

  const SUN = norm([-.62, .80, .42]);
  const lightVP = (() => {
    const yaw = Math.atan2(-SUN[0], SUN[2]), pitch = Math.asin(SUN[1]), v = viewMat(mul(SUN, 12), yaw, pitch), w = 5.2;
    return mat(new Float32Array([1 / w, 0, 0, 0, 0, 1 / w, 0, 0, 0, 0, -2 / 23, 0, 0, 0, -25 / 23, 1]), v);
  })();
  const SM = 2048, tex = gl.createTexture(), fbo = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SM, SM);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0); gl.drawBuffers([gl.NONE]);

  // ---------- 見る場所 ----------
  const DEG = Math.PI / 180;
  // orbit: 中心を回る / look: その場で見回す
  const VIEWS = {
    "斜め前": { orbit: [0, .85, 0], yaw: .52, pitch: .12, dist: 10.5, fov: 38 },
    "入口側": { orbit: [0, .85, 0], yaw: 0, pitch: .05, dist: 10.5, fov: 38 },
    "端のドア側": { orbit: [0, .85, 0], yaw: 90 * DEG, pitch: .05, dist: 10.5, fov: 38 },
    "真上": { orbit: [0, .5, 0], yaw: 0, pitch: 89 * DEG, dist: 11, fov: 38 },
    "リビング": { look: [-1.75, 1.35, .3], yaw: 96 * DEG, pitch: .10, fov: 70 },
    "寝室": { look: [2.02, .92, -.25], yaw: -88 * DEG, pitch: .02, fov: 72 },
    "写真の角度": { look: [-7.26, 1.517, 12.171], yaw: .522, pitch: .046, roll: -.009, fov: 18.12, shift: [.0445, -.0076], hidden: true }
  };
  const cam = {}; const show = { open: true, bones: false, inner: true };
  let shadowDirty = true, queued = false;
  const list = () => ["ground", "cords", "poles", ...(show.inner ? ["inner"] : []), ...(show.bones ? [] : ["fly", show.open ? "open" : "closed"])];
  const drawParts = (names) => names.forEach((k) => { gl.bindVertexArray(parts[k].vao); gl.drawArrays(gl.TRIANGLES, 0, parts[k].n); });
  const draw = () => {
    queued = false;
    const dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(canvas.clientWidth * dpr), H = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    gl.enable(gl.DEPTH_TEST);
    if (shadowDirty) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, SM, SM); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(depth.p);
      gl.uniformMatrix4fv(depth.u("uVP"), false, lightVP); drawParts(list().slice(2)); shadowDirty = false;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(.81, .865, .875, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    // 下のボタンに隠れない範囲の中央にテントを置く
    const bar = /shot/.test(location.hash) ? 0 : document.querySelector(".bar").offsetHeight, asp = W / H, free = 1 - bar / canvas.clientHeight;
    let e, dist = cam.dist;
    let fov = cam.fov * DEG;
    if (cam.orbit) {
      const a = asp / free; if (a < 1.6) dist *= Math.min(2.2, 1.6 / a);
      e = add(cam.orbit, mul([-Math.sin(cam.yaw) * Math.cos(cam.pitch), Math.sin(cam.pitch), Math.cos(cam.yaw) * Math.cos(cam.pitch)], dist)); e[1] = Math.max(e[1], .15);
    } else { e = cam.look; }
    const P = persp(2 * Math.atan(Math.tan(fov / 2) / free), asp); P[8] = cam.shift ? cam.shift[0] : 0; P[9] = -(1 - free) + (cam.shift ? cam.shift[1] : 0);
    const VP = mat(P, viewMat(e, cam.yaw, cam.pitch, cam.roll || 0));
    gl.useProgram(main.p); gl.uniformMatrix4fv(main.u("uVP"), false, VP); gl.uniformMatrix4fv(main.u("uLight"), false, lightVP);
    gl.uniform3fv(main.u("uEye"), e); gl.uniform3fv(main.u("uSun"), SUN); gl.uniform1i(main.u("uCover"), show.bones ? 0 : 1);
    gl.bindTexture(gl.TEXTURE_2D, tex); drawParts(list());
    if (!show.bones) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); drawParts(["net"]); gl.disable(gl.BLEND); }
  };
  const redraw = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };

  // ---------- 操作 ----------
  const viewBtns = document.getElementById("views"), togs = document.getElementById("toggles");
  const go = (name) => {
    for (const k of ["orbit", "look", "roll", "dist", "shift"]) delete cam[k]; Object.assign(cam, VIEWS[name]);
    [...viewBtns.children].forEach((b) => b.setAttribute("aria-pressed", b.textContent === name)); redraw();
  };
  const button = (box, text, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = text; b.onclick = () => fn(b); box.append(b); return b; };
  Object.keys(VIEWS).filter((k) => !VIEWS[k].hidden).forEach((k) => button(viewBtns, k, () => go(k)));
  for (const [key, text] of [["open", "入口を開ける"], ["inner", "寝室を付ける"], ["bones", "骨組みだけ"]])
    button(togs, text, (b) => { show[key] = !show[key]; b.setAttribute("aria-pressed", show[key]); shadowDirty = true; redraw(); }).setAttribute("aria-pressed", show[key]);

  const pts = new Map(); let pinch = 0;
  const zoom = (f) => { if (cam.orbit) cam.dist = clamp(cam.dist * f, 4.5, 20); else cam.fov = clamp(cam.fov * f, 35, 90); redraw(); };
  canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); pinch = 0; });
  canvas.addEventListener("pointermove", (e) => {
    const p = pts.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / d); pinch = d; return; }
    const s = cam.orbit ? .006 : -.004;
    cam.yaw += dx * s; cam.pitch = cam.orbit ? clamp(cam.pitch + dy * s, .01, 1.555) : clamp(cam.pitch + dy * s, -1.3, 1.3); redraw();
  });
  for (const t of ["pointerup", "pointercancel"]) canvas.addEventListener(t, (e) => { pts.delete(e.pointerId); pinch = 0; });
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); zoom(Math.exp(e.deltaY * .001)); }, { passive: false });
  addEventListener("resize", redraw);
  canvas.addEventListener("webglcontextlost", () => location.reload());

  go("斜め前");
  window.tentWalk = { build, go, show, S, refresh: () => { shadowDirty = true; draw(); } };
})();
