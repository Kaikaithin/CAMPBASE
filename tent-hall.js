/* テントの展示室。tent-shelter.js・tent-models.js・tent-site.js・tent-engine.js のあとに読み込む */
(() => {
  "use strict";
  /* =========================================================
     並べるテント（1位から順。左・右・左・右…と置く）
     ・[id, 大きさ]。id は tent-models.js と tent-review.html の TENTS と同じ
     ・入れ替えるときは、tent-models.js に形を作り、ここを ["id", "長さ×幅×高さcm"] に書き換える。
       形ができるまで null にしておくと「準備中」になる
  ========================================================= */
  const SLOTS = [
    ["landnest-shelter", "620×360×210cm"],
    ["toughscreen", "560×340×215cm"],
    ["kurve", "680×355×200cm"],
    ["landnest-dome", "450×280×170cm"],
    ["toughdome", "450×300×180cm"],
    ["kamaboko", "640×300×195cm"],
    ["doublexl", "520×300×205cm"],
    ["landlock", "625×405×205cm"],
    ["arnica", "620×320×210cm"],
    ["airseconds", "480×290×190cm"]
  ];

  const { Mesh, HARD, v: { add, sub, mul, dot, cross, norm, clamp } } = window.CampTent, E = window.CampEngine, { mat, axes, viewMat, persp } = E, Site = window.CampSite, Models = window.CampModels;
  const $ = (id) => document.getElementById(id), canvas = $("view");
  const gl = canvas.getContext("webgl2", { antialias: true, powerPreference: "high-performance" });
  if (!gl) { $("fail").hidden = false; for (const k of ["bar", "load", "stick", "hint"]) $(k).hidden = true; return; }
  const program = E.programs(gl), main = program(...E.MAIN), depth = program(...E.DEPTH), coarse = matchMedia("(pointer: coarse)").matches;

  // ---------- 部屋の寸法 ----------
  const PITCH = 8.4, AISLE = 2.2, COLS = Math.ceil(SLOTS.length / 2), HX = COLS * PITCH / 2 + 1.4, HZ = 8.6, H = 5.2, RUG = [3.95, 5.5];
  const SUN = norm([.20, .95, .10]), GREEN = [.176, .353, .247], CREAM = [.96, .94, .89];

  // ---------- 文字の板（1枚の絵にまとめて描く） ----------
  const ATLAS = 2048, flag = (i) => [(i % 2) * 1024, 1000 + (i >> 1) * 200, 1024, 200], card = (i) => [(i % 4) * 500, (i >> 2) * 330, 480, 320];
  const nameOf = (s) => s ? Models.list.find(([k]) => k === s[0])[1] : "準備中";
  const paint = () => {
    const cv = document.createElement("canvas"); cv.width = cv.height = ATLAS; const g = cv.getContext("2d"), font = (px, w = 700) => `${w} ${px}px "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif`;
    const fit = (t, x, y, w, px, weight) => { do g.font = font(px--, weight); while (g.measureText(t).width > w && px > 14); g.fillText(t, x, y); };
    g.fillStyle = "#2d5a3f"; g.fillRect(0, 0, ATLAS, ATLAS); g.textBaseline = "middle";
    SLOTS.forEach((s, i) => {
      let [x, y] = flag(i); g.fillStyle = "#f5f0e3"; fit(`${i + 1}`, x + 46, y + 104, 190, 150); fit("位", x + (i > 8 ? 236 : 146), y + 136, 60, 52); fit(nameOf(s), x + 316, y + 104, 670, 66);
      [x, y] = card(i); g.fillStyle = "#faf7ef"; g.fillRect(x, y, 480, 320); g.fillStyle = "#2d5a3f"; g.fillRect(x, y, 480, 14); fit(`${i + 1}位`, x + 30, y + 74, 200, 58);
      g.fillStyle = "#1f1f1e"; fit(nameOf(s), x + 30, y + 150, 420, 42); g.fillStyle = "#57544e"; fit(s ? s[1] : "次のテントが入ります", x + 30, y + 214, 420, 34, 500);
      if (s) { g.fillStyle = "#2d5a3f"; fit("押すと紹介を読めます", x + 30, y + 274, 420, 26, 500); }
    });
    return cv;
  };
  // 四角い板。n の向きが表。rect があれば、絵のその部分を貼る
  const quad = (m, o, u, w, n, col, kind, rect) => {
    const p = [o, add(o, u), add(add(o, u), w), add(o, w)], uv = rect ? [[0, 1], [1, 1], [1, 0], [0, 0]].map(([a, b]) => [(rect[0] + a * rect[2]) / ATLAS, (rect[1] + b * rect[3]) / ATLAS]) : [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (let t of [[0, 1, 2], [0, 2, 3]]) { if (dot(cross(u, w), n) < 0) t = [t[0], t[2], t[1]]; m.tri(t.map((i) => p[i]), t.map(() => n), t.map((i) => uv[i]), col, kind); }
  };
  const box = (m, [x, y, z], [w, h, d], col, kind = HARD) => { for (const s of [-1, 1]) { quad(m, [x + s * w / 2, y - h / 2, z - d / 2], [0, 0, d], [0, h, 0], [s, 0, 0], col, kind); quad(m, [x - w / 2, y + s * h / 2, z - d / 2], [w, 0, 0], [0, 0, d], [0, s, 0], col, kind); quad(m, [x - w / 2, y - h / 2, z + s * d / 2], [w, 0, 0], [0, h, 0], [0, 0, s], col, kind); } };

  const buildRoom = () => {
    const m = new Mesh(), wall = [.90, .885, .85], up = [0, H, 0];
    quad(m, [-HX, 0, -HZ], [2 * HX, 0, 0], [0, 0, 2 * HZ], [0, 1, 0], [.70, .63, .54], [0, 0, 1, 13]);
    quad(m, [-HX, H, -HZ], [2 * HX, 0, 0], [0, 0, 2 * HZ], [0, -1, 0], [.93, .92, .90], HARD);
    for (const s of [-1, 1]) {
      quad(m, [-HX, 0, s * HZ], [2 * HX, 0, 0], up, [0, 0, -s], wall, HARD); quad(m, [s * HX, 0, -HZ], [0, 0, 2 * HZ], up, [-s, 0, 0], wall, HARD);
      quad(m, [-HX, 0, s * (HZ - .02)], [2 * HX, 0, 0], [0, .14, 0], [0, 0, -s], [.42, .36, .29], HARD);
      // 天井の照明
      for (let i = 0; i < COLS; i++) quad(m, [(i - (COLS - 1) / 2) * PITCH - 2.6, H - .03, s * 4.2 - .12], [5.2, 0, 0], [0, 0, .24], [0, -1, 0], [1, 1, 1], [0, 0, 1, 10]);
    }
    for (const { i, cx, g } of slots) quad(m, [cx - g * 2.35, 3.02, -g * (HZ - .05)], [g * 4.7, 0, 0], [0, .918, 0], [0, 0, g], [1, 1, 1], [0, 0, 1, 12], flag(i));
    return m;
  };
  // 1区画ぶん：床の敷物、足元の札。座標は区画の中（+z が通路側）
  const buildStand = (i, zf, signX) => {
    const m = new Mesh(), empty = !SLOTS[i], c = empty ? [.60, .57, .50] : [.50, .53, .42], z1 = zf + .22, z0 = Math.max(z1 - RUG[1] - (zf > 3 ? .9 : 0), -HZ + AISLE + zf + .1), X = RUG[0];
    m.grid([[[-X, .004, z0], [-X, .004, z1]], [[X, .004, z0], [X, .004, z1]]], c, [0, .25, .62, 2], [0, -5, 0]);
    const line = [.86, .83, .74], L = (a, b, w, d) => quad(m, [a, .007, b], [w, 0, 0], [0, 0, d], [0, 1, 0], line, HARD);
    if (empty) { for (let k = 0; k < 9; k++) for (const z of [z0 + .3, z1 - .36]) L(-3.5 + k * .8, z, .5, .06); for (let k = 0; k < 6; k++) for (const x of [-3.5, 3.34]) L(x, z0 + .42 + k * .8, .06, .5); }
    else for (const z of [z0 + .06, z1 - .10]) L(-X + .06, z, 2 * X - .12, .04);
    const sz = zf + .5, tilt = norm([0, .62, .78]); m.tube([[signX, 0, sz], [signX, .92, sz]], .016, [.12, .12, .12], [0, 0, 1, 4]); m.tube([[signX, .005, sz], [signX, .02, sz]], .15, [.12, .12, .12], [0, 0, 1, 4], 20); m.tube([[signX, .019, sz], [signX, .021, sz]], (t) => .15 * (1 - t) + .001, [.12, .12, .12], [0, 0, 1, 4], 20);
    const w = [0, .30 * .78 / .78, -.30 * .62 / .78], o = [signX - .29, .82, sz + .13]; quad(m, o, [.58, 0, 0], w, tilt, [1, 1, 1], [0, 0, 1, 12], card(i)); quad(m, add(o, mul(tilt, -.012)), [.58, 0, 0], w, mul(tilt, -1), [.12, .12, .12], HARD);
    return m;
  };

  // ---------- 形を送る（1点32バイトに詰める） ----------
  const halfMemo = new Map(), f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer);
  const half = (v) => { let h = halfMemo.get(v); if (h === undefined) { f32[0] = v; const x = u32[0], e = ((x >> 23) & 255) - 112; h = e <= 0 ? 0 : ((x >> 16) & 0x8000) | (e << 10) | ((x >> 13) & 1023); if (halfMemo.size < 5000) halfMemo.set(v, h); } return h; };
  const upload = ({ v }) => {
    const n = v.length / 15, buf = new ArrayBuffer(n * 32), F = new Float32Array(buf), B = new Int8Array(buf), U = new Uint8Array(buf), W = new Uint16Array(buf);
    for (let i = 0; i < n; i++) {
      const s = i * 15, b = i * 32; for (let k = 0; k < 3; k++) { F[i * 8 + k] = v[s + k]; B[b + 12 + k] = Math.round(clamp(v[s + 3 + k], -1, 1) * 127); U[b + 20 + k] = Math.round(clamp(v[s + 8 + k]) * 255); }
      W[i * 16 + 8] = half(v[s + 6]); W[i * 16 + 9] = half(v[s + 7]); for (let k = 0; k < 4; k++) W[i * 16 + 12 + k] = half(v[s + 11 + k]);
    }
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, buf, gl.STATIC_DRAW);
    [[3, gl.FLOAT, false, 0], [3, gl.BYTE, true, 12], [2, gl.HALF_FLOAT, false, 16], [3, gl.UNSIGNED_BYTE, true, 20], [4, gl.HALF_FLOAT, false, 24]].forEach(([c, t, nm, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, c, t, nm, 32, o); });
    gl.bindVertexArray(null); return { vao, n };
  };
  const join = (...ms) => { const o = new Mesh(); o.v = [].concat(...ms.map((m) => m.v)); return o; };

  // ---------- 区画 ----------
  // to … 部屋の座標から区画の中の座標へ、out … その逆。右側（奇数番目）は180度回す
  const slots = SLOTS.map((s, i) => { const g = i % 2 ? -1 : 1; return { i, id: s && s[0], size: s && s[1], name: nameOf(s), g, cx: ((i >> 1) - (COLS - 1) / 2) * PITCH, turn: i % 2 ? Math.PI : 0 }; });
  const place = (s, zf, signX) => {
    s.cz = -s.g * (AISLE + zf); s.zf = zf; s.to = (x, z) => [s.g * (x - s.cx), s.g * (z - s.cz)]; s.out = (x, z) => [s.cx + s.g * x, s.cz + s.g * z]; s.sign = [signX, 1.0, zf + .5]; s.stand = upload(buildStand(s.i, zf, signX));
  };
  const loadSlot = (s) => {
    if (!s.id) { place(s, 2.0, 0); s.front = { x: -1.6, z: 5.2, yaw: .34, pitch: .10 }; return; }
    const t = Models.create(s.id), P = t.parts, zf = Math.max(...t.foot.map((p) => p[1])) + t.reach; s.tent = t; s.body = E.body(t);
    const gear = Site.buildGear(t, s.body.ceilRaw, true); s.boxes = gear.boxes; s.gearMesh = gear.gear;
    place(s, zf, t.door.at[0] + t.door.half + (t.dome ? .55 : .85));
    s.shell = upload(join(P.fly, P.open, P.poles)); s.inside = upload(join(P.inner, gear.gear, gear.glow)); s.net = upload(P.net);
    s.planes = new Float32Array(24); for (let i = 0; i < 8; i++) s.planes.set(t.planes[i] || [0, 0, 9], i * 3);
    const v = E.views(t); s.in = v.living || v.bed; s.front = { x: -2.2, z: zf + 3.4, yaw: .36, pitch: .08 };
    if (!window.tentHallDebug) { t.parts = null; s.gearMesh = null; }
  };

  // ---------- 模様と影 ----------
  const texture = E.textures(gl); E.noiseTexture(gl, texture, 1);
  const board = () => texture(2, () => { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paint()); gl.generateMipmap(gl.TEXTURE_2D); const a = gl.getExtension("EXT_texture_filter_anisotropic"); if (a) gl.texParameteri(gl.TEXTURE_2D, a.TEXTURE_MAX_ANISOTROPY_EXT, 8); }, [["MIN_FILTER", "LINEAR_MIPMAP_LINEAR"], ["MAG_FILTER", "LINEAR"]]);
  const SW = coarse ? 3072 : 4096, SH = SW / 2, fbo = gl.createFramebuffer();
  const smap = texture(0, () => gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SW, SH), [["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"], ["COMPARE_MODE", "COMPARE_REF_TO_TEXTURE"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]]);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, smap, 0); gl.drawBuffers([gl.NONE]);
  // 真上に近い光なので、影の絵の横を部屋の長さに合わせる
  const LVP = (() => { const z = SUN, x = norm([1, -SUN[0] / SUN[1], 0]), y = cross(z, x), v = viewMat(mul(SUN, 14), [x, y, z]), w = HX + 1.2, h = HZ + 1; return mat(new Float32Array([1 / w, 0, 0, 0, 0, 1 / h, 0, 0, 0, 0, -2 / 30, 0, 0, 0, -1, 1]), v); })();

  // ---------- 歩く ----------
  const cam = { x: -HX + 1.6, z: .2, y: 1.55, yaw: Math.PI / 2, pitch: .05, dist: 30, orbit: false }, EYE = 1.55;
  const inside = (x, z) => slots.find((s) => s.tent && s.body.inTent(...s.to(x, z))) || null;
  const ceilAt = (x, z) => { const s = inside(x, z); return s ? s.body.ceilAt(...s.to(x, z), true) : 9; };
  const resolve = (x, z) => {
    for (const s of slots) {
      if (!s.to) continue; let [a, b] = s.to(x, z); if (Math.abs(a) > 5 || Math.abs(b) > 5) continue;
      for (let k = 0; k < 3; k++) [a, b] = E.pushOut(a, b, s.tent ? s.body.walls(true, true) : [], s.boxes || [], [[s.sign[0], s.sign[2], .16]]);
      [x, z] = s.out(a, b);
    }
    return [clamp(x, -HX + .4, HX - .4), clamp(z, -HZ + .4, HZ - .4)];
  };
  const LOW = .78;
  const walk = (dx, dz) => {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / .06));
    for (let i = 0; i < n; i++) for (const [a, b] of [[dx / n, 0], [0, dz / n]]) {
      const [x, z] = resolve(cam.x + a, cam.z + b), c = ceilAt(x, z), from = inside(cam.x, cam.z), to = inside(x, z), s = from || to;
      if (from !== to && !((!from || !to) && s.body.atDoor(...s.to(x, z)))) continue;
      if (c < LOW && c < ceilAt(cam.x, cam.z)) continue;
      cam.x = x; cam.z = z;
    }
  };
  const eyeGoal = () => Math.max(.5, Math.min(EYE, ceilAt(cam.x, cam.z) - .13));

  // ---------- 描画 ----------
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let room = null, ready = 0, shadowDirty = true, dirty = true, scale = 1, adapt = 1, view = null, last = 0, slow = 0, count = 0;
  const put = (p, s) => { if (!p) return; gl.bindVertexArray(p.vao); gl.vertexAttrib4f(5, s ? s.cx : 0, s ? s.cz : 0, 1, s ? s.turn : 0); gl.drawArrays(gl.TRIANGLES, 0, p.n); };
  const draw = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2) * scale, W = Math.max(1, Math.round(canvas.clientWidth * dpr)), Hh = Math.max(1, Math.round(canvas.clientHeight * dpr)), asp = W / Hh, D = Math.PI / 180;
    if (canvas.width !== W || canvas.height !== Hh) { canvas.width = W; canvas.height = Hh; }
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    if (shadowDirty) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, SW, SH); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(depth.p); gl.uniformMatrix4fv(depth.u("uVP"), false, LVP);
      for (const s of slots) if (s.tent) { put(s.shell, s); put(s.inside, s); } shadowDirty = false;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, Hh); gl.clearColor(.29, .32, .285, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    let fov = (asp < 1 ? 74 : 62) * D, e = [cam.x, cam.y, cam.z];
    if (cam.orbit) { fov = 44 * D; const d = cam.dist * (asp < 1 ? 1.25 : clamp(1.6 / asp, 1, 1.6)); e = add([asp < 1 ? -2.5 : 0, .5, 0], mul([-Math.sin(cam.yaw) * Math.cos(cam.pitch), Math.sin(cam.pitch), Math.cos(cam.yaw) * Math.cos(cam.pitch)], d)); }
    const ax = axes(cam.yaw, cam.pitch), VP = mat(persp(fov, asp), viewMat(e, ax)), u = main.u; view = { VP, e };
    gl.useProgram(main.p); gl.uniformMatrix4fv(u("uVP"), false, VP); gl.uniformMatrix4fv(u("uLight"), false, LVP);
    for (const [k, v] of Object.entries({ uEye: e, uRight: ax[0], uSun: SUN, uSunC: [1.35, 1.27, 1.14], uSky: [.98, .97, .94], uGnd: [.72, .69, .63], uFog: [0, 0, 0], uLamp: [0, 9, 0], uFire: [0, 9, 0], uLampC: [0, 0, 0], uFireC: [0, 0, 0] })) gl.uniform3fv(u(k), v);
    for (const [k, v] of Object.entries({ uTime: 0, uCover: 1, uOpen: 1, uSite: 0, uExpo: 1.12 * adapt })) gl.uniform1f(u(k), v);
    gl.uniform1i(u("uShadow"), 0); gl.uniform1i(u("uNoise"), 1); gl.uniform1i(u("uLeaf"), 2);
    // 部屋は内側からだけ見える面にして、上から眺めるときに天井が邪魔をしないようにする
    const none = new Float32Array(24).fill(0).map((_, i) => i % 3 === 2 ? -9 : 0);
    gl.uniform3fv(u("uPl[0]"), none); gl.uniform2f(u("uAt"), 0, 0); gl.uniform1f(u("uAtS"), 1); gl.enable(gl.CULL_FACE); put(room); gl.disable(gl.CULL_FACE);
    // 視界の外の区画は描かない。遠くのテントは、中の寝室と装備を省く
    const seen = slots.filter((s) => { if (!s.stand) return false; if (cam.orbit) return true; const d = sub([s.cx, 1.2, s.cz], e); return dot(d, mul(ax[2], -1)) > -5.2; });
    const use = (s) => { gl.uniform2f(u("uAt"), s.cx, s.cz); gl.uniform1f(u("uAtS"), s.g); gl.uniform1f(u("uTurn"), s.tent && s.tent.turn ? 1 : 0); gl.uniform3fv(u("uPl[0]"), s.planes || none); };
    for (const s of seen) { use(s); put(s.stand, s); put(s.shell, s); if (s.inside && (cam.orbit ? false : Math.hypot(s.cx - e[0], s.cz - e[2]) < 15)) put(s.inside, s); }
    gl.enable(gl.BLEND); gl.depthMask(false); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); for (const s of seen) if (s.net) { use(s); put(s.net, s); } gl.depthMask(true); gl.disable(gl.BLEND);
  };

  // ---------- いま見ているテント ----------
  let now = -1, held = true;
  const show = (i) => {
    if (i === now) return; now = i; const s = slots[i], box = $("now"); box.textContent = "";
    const b = document.createElement("b"), t = document.createElement("span"); b.textContent = `${i + 1}位 ${s.name}`; t.textContent = s.id ? s.size : "次のテントが入る場所です"; box.append(b, t);
    for (const [k, h] of [["read", `tent-review.html#tent-${s.id}`], ["forest", `tent-walk.html?tent=${s.id}`]]) { if (s.id) $(k).href = h; else $(k).removeAttribute("href"); $(k).style.visibility = s.id ? "" : "hidden"; }
    $("enter").disabled = !s.id;
  };
  const nearest = () => { let m = 99, k = 0; for (const s of slots) { if (!s.to) continue; const [a, b] = s.to(cam.x, cam.z), dx = (s.sign[0] - a) * s.g, dz = (s.zf - b) * s.g, f = Math.sin(cam.yaw) * s.g * -a - Math.cos(cam.yaw) * s.g * -b, d = Math.hypot(a, b) - (f > 0 ? 1.5 : 0); if (d < m) { m = d; k = s.i; } } return (inside(cam.x, cam.z) || slots[k]).i; };
  const stand = (s, p) => { const [x, z] = s.out(p.x, p.z); cam.orbit = false; [cam.x, cam.z] = resolve(x, z); cam.yaw = p.yaw + s.turn; cam.pitch = p.pitch; cam.y = eyeGoal(); $("stick").hidden = false; held = true; show(s.i); dirty = true; };
  const go = (i) => { const s = slots[(i + slots.length) % slots.length]; if (s.front) stand(s, s.front); };
  const enter = () => { const s = slots[now]; if (s.in) stand(s, s.in); };
  const overview = () => { const tall = canvas.clientWidth < canvas.clientHeight; Object.assign(cam, { orbit: true, yaw: tall ? Math.PI / 2 - .12 : -.18, pitch: tall ? .86 : .72, dist: tall ? 41 : 34 }); $("stick").hidden = true; dirty = true; };

  // ---------- 動かす ----------
  const input = E.controls({ canvas, stick: $("stick"), hint: $("hint"), cam, range: [14, 52], touch: () => { dirty = true; held = false; }, start: () => { if (cam.orbit) go(now); } });
  const frame = (t) => {
    requestAnimationFrame(frame); const raw = t - last, dt = Math.min(.05, raw / 1000); last = t;
    const [f, s] = input.move(), m = Math.hypot(f, s); let moving = false;
    if (m > .08 && !cam.orbit) { const v = 2.6 * Math.min(1, m) * dt / m; walk((Math.sin(cam.yaw) * f + Math.cos(cam.yaw) * s) * v, (-Math.cos(cam.yaw) * f + Math.sin(cam.yaw) * s) * v); moving = true; held = false; }
    const g = eyeGoal(); if (!cam.orbit && Math.abs(g - cam.y) > .002) { cam.y += (g - cam.y) * (1 - Math.exp(-dt * 11)); moving = true; }
    const want = !cam.orbit && inside(cam.x, cam.z) ? 1.75 : 1; if (Math.abs(want - adapt) > .01) { adapt += (want - adapt) * (1 - Math.exp(-dt * 4)); moving = true; }
    if (!moving && !dirty) return;
    if (!held && !cam.orbit) show(nearest());
    if (moving && ready === slots.length && raw < 200) { slow += raw; if (++count === 24) { if (slow / 24 > 30 && scale > .5) scale = Math.max(.5, scale - .15); slow = count = 0; } }
    dirty = false; draw();
  };

  // ---------- 操作 ----------
  $("prev").onclick = () => go(now - 1); $("next").onclick = () => go(cam.orbit || started ? now + 1 : 0); $("enter").onclick = enter; $("all").onclick = overview;
  let started = false; for (const k of ["prev", "next", "enter"]) $(k).addEventListener("click", () => { started = true; });
  addEventListener("resize", () => { dirty = true; });
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); location.reload(); });
  // 足元の札を押したら、紹介の欄へ。上から見ているときは、押したテントの前へ
  let down = null; canvas.addEventListener("pointerdown", (e) => { down = [e.clientX, e.clientY, e.timeStamp]; });
  const project = ([x, y, z]) => { const m = view.VP, w = m[3] * x + m[7] * y + m[11] * z + m[15], r = canvas.getBoundingClientRect(); return w <= .1 ? null : [r.left + ((m[0] * x + m[4] * y + m[8] * z + m[12]) / w * .5 + .5) * r.width, r.top + (.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * .5) * r.height, w]; };
  const hit = (x, y) => { let best = null, bd = 1e9; for (const s of slots) { if (!s.to) continue; const at = cam.orbit ? [0, .8] : [s.sign[0], s.sign[2]], [a, b] = s.out(...at), p = project([a, .95, b]); if (!p || (!cam.orbit && p[2] > 6)) continue; const d = Math.hypot(p[0] - x, p[1] - y), lim = cam.orbit ? 70 : Math.max(26, .36 * canvas.clientHeight / p[2]); if (d < lim && d < bd) { bd = d; best = s; } } return best; };
  canvas.addEventListener("pointerup", (e) => { if (!down || !view || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8 || e.timeStamp - down[2] > 500) return; const s = hit(e.clientX, e.clientY); if (!s) return; if (cam.orbit) go(s.i); else if (s.id) location.href = `tent-review.html#tent-${s.id}`; });

  // 1張りずつ並べて、途中の様子も見せる
  const step = () => {
    if (ready < slots.length) { loadSlot(slots[ready++]); $("load").textContent = `テントを並べています ${ready} / ${slots.length}`; shadowDirty = dirty = true; setTimeout(step, 0); }
    else { $("load").hidden = true; dirty = true; }
  };
  board(); room = upload(buildRoom());
  loadSlot(slots[ready++]); show(0); const asked = slots.find((s) => s.id && s.id === new URLSearchParams(location.search).get("tent"));
  requestAnimationFrame(frame); setTimeout(() => { step(); }, 30);
  const wait = asked && setInterval(() => { if (asked.front) { clearInterval(wait); go(asked.i); } }, 50);
  window.tentHall = { slots, cam, go, enter, overview, walk, resolve, inside, ceilAt, hit, project, ready: () => $("load").hidden, HX, HZ };
})();
