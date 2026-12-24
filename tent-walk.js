/* 描画と操作。tent-shelter.js・tent-models.js（テントの形）と tent-site.js（景色と装備）のあとに読み込む。
   どのテントを張るかは、URL の ?tent=… で決まる */
(() => {
  "use strict";
  const { v: { add, mul, norm, clamp } } = window.CampTent, E = window.CampEngine, { mat, axes, viewMat, persp } = E, Site = window.CampSite, Models = window.CampModels;
  const $ = (id) => document.getElementById(id), DEG = Math.PI / 180;
  const asked = new URLSearchParams(location.search).get("tent"), id = Models.list.some(([k]) => k === asked) ? asked : Models.list[0][0];
  const canvas = $("view"), photo = /photo/.test(location.hash);
  const gl = canvas.getContext("webgl2", { antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: photo });
  if (!gl) { $("fail").hidden = false; $("bar").hidden = true; return; }

  // ---------- シェーダー ----------
  const program = E.programs(gl), main = program(...E.MAIN);
  const skyP = program(`in vec3 aP; out vec2 q; void main(){q=aP.xy;gl_Position=vec4(aP.xy,.99999,1.);}`, `
    in vec2 q; out vec4 o; uniform vec3 uR,uU,uF,uFog,uTop; uniform float uExpo,uStars; uniform sampler2D uNoise;
    void main(){vec3 d=normalize(uF+uR*q.x+uU*q.y);float h=max(d.y,0.);vec3 c=mix(uFog,uTop,smoothstep(.02,.55,h));
      vec2 s=d.xz/(1.+d.y)*2.2;float st=texture(uNoise,s).g;c+=uStars*smoothstep(.985,1.,st)*smoothstep(.1,.4,h);
      c*=uExpo;c=c*(1.+c*.12)/(1.+c);o=vec4(pow(c*1.18,vec3(1./2.2)),1.);}`);
  const depth = program(...E.DEPTH);

  // ---------- 形を送る ----------
  const tent = Models.create(id), forest = Site.buildForest(tent.sd), parts = {};
  const upload = (name, mesh, at) => {
    const vao = gl.createVertexArray(), f = new Float32Array(mesh.v);
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
    [[3, 0], [3, 3], [2, 6], [3, 8], [4, 11]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 60, o * 4); });
    if (at) { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(at.flat()), gl.STATIC_DRAW); gl.enableVertexAttribArray(5); gl.vertexAttribPointer(5, 4, gl.FLOAT, false, 16, 0); gl.vertexAttribDivisor(5, 1); }
    parts[name] = { vao, n: f.length / 15, count: at ? at.length : 0 };
  };
  // ---------- 天井の高さ（頭がぶつかる所ではかがむ） ----------
  const body = E.body(tent), { ceilRaw, inTent, atDoor } = body, door = tent.door;
  const gear = Site.buildGear(tent, ceilRaw);
  for (const [k, m] of Object.entries({ ...tent.parts, gear: gear.gear, glow: gear.glow, ...Site.buildGround(), car: Site.buildCar(), flame: Site.buildFlame() })) upload(k, m);
  const woods = [], leaves = ["tuft", "fern"];
  forest.kinds.forEach((k, i) => { upload("wood" + i, k.wood, k.at); upload("leaf" + i, k.leaf, k.at); woods.push("wood" + i); leaves.push("leaf" + i); });
  upload("tuft", forest.tuft.mesh, forest.tuft.at); upload("fern", forest.fern.mesh, forest.fern.at);
  upload("sky", { v: [[-1, -1], [3, -1], [-1, 3]].flatMap(([x, y]) => [x, y, ...Array(13).fill(0)]) });
  gl.bindVertexArray(null);

  // ---------- 模様 ----------
  const texture = E.textures(gl);
  E.noiseTexture(gl, texture, 1);
  texture(2, () => { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, Site.paintLeaves()); gl.generateMipmap(gl.TEXTURE_2D); }, [["MIN_FILTER", "LINEAR_MIPMAP_LINEAR"], ["MAG_FILTER", "LINEAR"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]]);
  const SM = matchMedia("(pointer: coarse)").matches ? 2048 : 4096, fbo = gl.createFramebuffer();
  const smap = texture(0, () => gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SM, SM), [["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"], ["COMPARE_MODE", "COMPARE_REF_TO_TEXTURE"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]]);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, smap, 0); gl.drawBuffers([gl.NONE]);

  // ---------- 行列（列優先） ----------
  const lightVP = (sun) => { const w = 7.6, v = viewMat(add(mul(sun, 16), [.6, 0, 1.2]), axes(Math.atan2(-sun[0], sun[2]), Math.asin(sun[1]))); return mat(new Float32Array([1 / w, 0, 0, 0, 0, 1 / w, 0, 0, 0, 0, -2 / 32, 0, 0, 0, -1, 1]), v); };

  // ---------- 時間 ----------
  const TIMES = {
    day: { label: "昼", sun: norm([-.62, .80, .42]), sunC: [4.3, 3.9, 3.1], sky: [.66, .78, .66], gnd: [.27, .27, .16], fog: [.36, .45, .31], top: [.70, .84, .90], lamp: 0, fire: 0, expo: 1.12, stars: 0 },
    dusk: { label: "夕方", sun: norm([-.80, .34, .50]), sunC: [2.5, 1.15, .42], sky: [.34, .30, .34], gnd: [.16, .12, .09], fog: [.27, .18, .14], top: [.42, .36, .46], lamp: .75, fire: .9, expo: 1.2, stars: 0 },
    night: { label: "夜", sun: norm([.45, .78, -.30]), sunC: [.050, .068, .105], sky: [.020, .028, .046], gnd: [.010, .012, .014], fog: [.0075, .0105, .016], top: [.012, .018, .036], lamp: 1, fire: 1, expo: 1.75, stars: .8 }
  };
  const EYES = { adult: ["大人", 1.55], child: ["子ども", 1.0], sit: ["座る", .74] };
  const state = { time: "day", eye: "adult", gear: true, open: true, inner: true };

  const ceilAt = (x, z) => body.ceilAt(x, z, state.inner);

  // ---------- ぶつかる所 ----------
  const trunks = forest.kinds.flatMap((k) => k.at.map(([x, z, s]) => [x, z, .24 * s])).filter(([x, z]) => Math.hypot(x, z) < 22);
  const CARBOX = [Site.CAR[0], Site.CAR[1], .92, 2.35];
  const resolve = (x, z) => {
    for (let k = 0; k < 3; k++) [x, z] = E.pushOut(x, z, body.walls(state.open, state.inner), [...(state.gear ? gear.boxes : []), CARBOX], trunks);
    const d = Math.hypot(x - 1, z - 2); if (d > 15) { x = 1 + (x - 1) / d * 15; z = 2 + (z - 2) / d * 15; }
    return [x, z];
  };
  const LOW = .78; // これより天井が低い所へは進めない
  const walk = (dx, dz) => {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / .06));
    for (let i = 0; i < n; i++) for (const [a, b] of [[dx / n, 0], [0, dz / n]]) {
      const [x, z] = resolve(cam.x + a, cam.z + b), c = ceilAt(x, z);
      if (inTent(x, z) !== inTent(cam.x, cam.z) && !(state.open && atDoor(x, z))) continue;
      if (c < LOW && c < ceilAt(cam.x, cam.z)) continue;
      cam.x = x; cam.z = z;
    }
  };

  // ---------- 場所 ----------
  const inside = E.views(tent);
  const PLACES = {
    around: { label: "全体", orbit: true, yaw: -.35, pitch: .24, dist: 8.6 },
    outside: { label: "サイト", x: -3.3, z: 6.5, yaw: .52, pitch: .06 },
    living: inside.living ? { label: "リビング", ...inside.living } : { label: "食卓", x: -1.75, z: 4.35, yaw: Math.atan2(-1.35, 1.65), pitch: .22 },
    bed: { label: "寝室", ...inside.bed },
    fire: { label: "焚き火", x: -1.15, z: 6.35, yaw: 46 * DEG, pitch: .20 }
  };
  const cam = { x: 0, z: 0, y: 1.55, yaw: 0, pitch: 0, dist: 9, orbit: false };
  const eyeGoal = () => Math.max(.5, Math.min(EYES[state.eye][1], ceilAt(cam.x, cam.z) - .13));

  // ---------- 描画 ----------
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let adapt = 1, shadowDirty = true, scale = 1, clock = 0, slow = 0, count = 0;
  const planes = new Float32Array(24); for (let i = 0; i < 8; i++) planes.set(tent.planes[i] || [0, 0, 9], i * 3);
  const drawParts = (names) => names.forEach((k) => { const p = parts[k]; gl.bindVertexArray(p.vao); if (p.count) gl.drawArraysInstanced(gl.TRIANGLES, 0, p.n, p.count); else { gl.vertexAttrib4f(5, 0, 0, 1, 0); gl.drawArrays(gl.TRIANGLES, 0, p.n); } });
  const draw = () => {
    const t = TIMES[photo ? "day" : state.time], dpr = Math.min(devicePixelRatio || 1, 2) * scale, W = Math.max(1, Math.round(canvas.clientWidth * dpr)), H = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const solid = ["poles", "fly", state.open ? "open" : "closed", ...(state.inner ? ["inner"] : []), ...(!photo ? ["car", "props", ...(state.gear ? ["gear"] : [])] : [])];
    const LVP = lightVP(t.sun);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    if (shadowDirty) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, SM, SM); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(depth.p);
      gl.uniformMatrix4fv(depth.u("uVP"), false, LVP); drawParts(solid); shadowDirty = false;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(1, 1, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const asp = W / H;
    let fov = (asp < 1 ? 74 : 62) * DEG, e = [cam.x, cam.y, cam.z], yaw = cam.yaw, pitch = cam.pitch, roll = 0, off = [0, 0];
    if (cam.orbit) {
      fov = 44 * DEG; const d = cam.dist * clamp(1.25 / asp, 1, 1.55);
      e = add([.3, .75, .5], mul([-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)], d)); e[1] = Math.max(e[1], .3);
    }
    if (photo) { e = [-7.26, 1.517, 12.171]; yaw = .522; pitch = .046; roll = -.009; fov = 18.12 * DEG; off = [.0445, -.0076]; }
    const ax = axes(yaw, pitch, roll), P = persp(fov, asp); P[8] = off[0]; P[9] = off[1];
    const u = main.u, tan = Math.tan(fov / 2);
    gl.useProgram(main.p); gl.uniformMatrix4fv(u("uVP"), false, mat(P, viewMat(e, ax))); gl.uniformMatrix4fv(u("uLight"), false, LVP);
    for (const [k, v] of Object.entries({ uEye: e, uRight: ax[0], uSun: t.sun, uSunC: t.sunC, uSky: t.sky, uGnd: t.gnd, uFog: t.fog, uLamp: gear.lamp, uFire: [Site.FIRE[0], .55, Site.FIRE[2]], uLampC: state.gear ? mul([2.5, 1.55, .72], t.lamp) : [0, 0, 0], uFireC: state.gear ? mul([7.5, 3.0, .80], t.fire) : [0, 0, 0] })) gl.uniform3fv(u(k), v);
    gl.uniform4f(u("uRoad"), 10.4, 1.5, Site.CAR[0] + 1.6, Site.CAR[1] + .4);
    for (const [k, v] of Object.entries({ uTime: clock, uAtS: 1, uTurn: tent.turn ? 1 : 0, uBedX: tent.room.x0, uCover: 1, uOpen: state.open ? 1 : 0, uSite: photo ? 0 : 1, uExpo: photo ? 1 : t.expo * adapt })) gl.uniform1f(u(k), v);
    gl.uniform3fv(u("uPl[0]"), planes); gl.uniform4f(u("uDoor"), door.at[0] - door.n[0] * door.in, door.at[1] - door.n[1] * door.in, ...door.n); gl.uniform4f(u("uDoorS"), door.half, door.top, door.h, gear.lampIn ? 1 : 0);
    gl.uniform1i(u("uShadow"), 0); gl.uniform1i(u("uNoise"), 1); gl.uniform1i(u("uLeaf"), 2);
    drawParts([...solid, "cords", ...(state.gear && !photo ? ["glow"] : []), ...(photo ? [] : [...woods, ...leaves]), ...(photo ? [] : ["ground"])]);
    if (!photo) {
      gl.useProgram(skyP.p); gl.uniform3fv(skyP.u("uR"), mul(ax[0], tan * asp)); gl.uniform3fv(skyP.u("uU"), mul(ax[1], tan)); gl.uniform3fv(skyP.u("uF"), mul(ax[2], -1));
      gl.uniform3fv(skyP.u("uFog"), t.fog); gl.uniform3fv(skyP.u("uTop"), t.top); gl.uniform1f(skyP.u("uExpo"), t.expo * adapt); gl.uniform1f(skyP.u("uStars"), t.stars); gl.uniform1i(skyP.u("uNoise"), 1); drawParts(["sky"]); gl.useProgram(main.p);
    }
    gl.enable(gl.BLEND); gl.depthMask(false); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); drawParts(["net"]);
    if (!photo && state.gear && t.fire) { gl.blendFunc(gl.ONE, gl.ONE); drawParts(["flame"]); }
    gl.depthMask(true); gl.disable(gl.BLEND);
  };

  // ---------- 動かす ----------
  let last = 0, dirty = true, skip = false;
  const frame = (now) => {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000), raw = now - last; last = now;
    const [f, s] = input.move();
    const m = Math.hypot(f, s); let moving = false;
    if (m > .08 && !cam.orbit) {
      const v = 2.6 * Math.min(1, m) * dt / m; walk((Math.sin(cam.yaw) * f + Math.cos(cam.yaw) * s) * v, (-Math.cos(cam.yaw) * f + Math.sin(cam.yaw) * s) * v); moving = true;
      if (current) mark(null);
    }
    const g = eyeGoal(); if (!cam.orbit && Math.abs(g - cam.y) > .002) { cam.y += (g - cam.y) * (1 - Math.exp(-dt * 11)); moving = true; }
    const want = !cam.orbit && inTent(cam.x, cam.z) ? { day: 2.1, dusk: 1.25, night: 1 }[state.time] : 1;
    if (Math.abs(want - adapt) > .01) { adapt += (want - adapt) * (1 - Math.exp(-dt * 4)); moving = true; }
    if (still.matches && !moving && !dirty) return;
    if (!still.matches) clock += dt;
    // 止まっているときは半分のコマ数で足りる
    if (!moving && !dirty && (skip = !skip)) return;
    // 重い端末では画面の細かさを下げる
    if (moving && raw < 200) { slow += raw; if (++count === 24) { const a = slow / 24; if (a > 30 && scale > .5) scale = Math.max(.5, scale - .15); slow = count = 0; } }
    dirty = false; draw();
  };

  // ---------- ボタン ----------
  let current = null;
  const mark = (k) => { current = k; for (const b of $("places").children) if (b.dataset.k) b.setAttribute("aria-pressed", b.dataset.k === k); };
  const go = (k) => { const p = PLACES[k]; cam.orbit = !!p.orbit; if (p.orbit) cam.dist = p.dist; else [cam.x, cam.z] = resolve(p.x, p.z); cam.yaw = p.yaw; cam.pitch = p.pitch; cam.y = eyeGoal(); $("stick").hidden = cam.orbit; mark(k); dirty = true; };
  const button = (box, text, fn, k) => { const b = document.createElement("button"); b.type = "button"; b.textContent = text; if (k) b.dataset.k = k; b.onclick = () => fn(b); box.append(b); return b; };
  for (const [k, p] of Object.entries(PLACES)) button($("places"), p.label, () => go(k), k);
  const setBtn = button($("places"), "設定", (b) => { const o = $("panel").hidden; $("panel").hidden = !o; b.setAttribute("aria-expanded", o); if (matchMedia("(pointer: coarse)").matches) $("stick").hidden = o || cam.orbit; dirty = true; });
  setBtn.setAttribute("aria-expanded", "false"); setBtn.setAttribute("aria-controls", "panel");
  const choose = (box, key, list) => { const bs = list.map(([k, label]) => { const b = button(box, label, () => set({ [key]: k })); b.dataset.v = k; return b; }); return () => bs.forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === state[key])); };
  const sync = [choose($("setTime"), "time", Object.entries(TIMES).map(([k, t]) => [k, t.label])), choose($("setEye"), "eye", Object.entries(EYES).map(([k, e]) => [k, e[0]]))];
  for (const [k, label] of [["gear", "装備を置く"], ["inner", "寝室を付ける"], ["open", "入口を開ける"]]) { const b = button($("setShow"), label, () => set({ [k]: !state[k] })); sync.push(() => b.setAttribute("aria-pressed", state[k])); }
  function set(o) {
    Object.assign(state, o); sync.forEach((f) => f()); shadowDirty = dirty = true;
    [cam.x, cam.z] = resolve(cam.x, cam.z); // 装備を戻したときに、中に埋まらないようにする
  }

  // テントの切り替え。開き直すので、URL をそのまま人に送れる
  const pick = $("setTent"); for (const [k, name] of Models.list) pick.append(new Option(name, k, false, k === id));
  pick.onchange = () => { location.search = "?tent=" + pick.value; };
  document.title = `${tent.name}の中を歩く｜CAMP BASE`; $("basis").textContent = tent.basis; $("back").href = "tent-review.html#tent-" + id;
  canvas.setAttribute("aria-label", `林間サイトに張った${tent.name}の3D表示`);

  // ---------- 操作 ----------
  const input = E.controls({ canvas, stick: $("stick"), hint: $("hint"), cam, range: [5, 11], touch: () => { dirty = true; }, start: () => { if (cam.orbit) go("outside"); } });
  addEventListener("resize", () => { dirty = true; });
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); location.reload(); });

  if (photo) for (const q of ["bar", "hint", "stick"]) $(q).hidden = true;
  set({}); go("outside"); requestAnimationFrame(frame);
  window.tentWalk = { go, set, state, cam, walk, tent, gear, ceilAt, ceilRaw, inTent, atDoor, draw: () => { cam.y = eyeGoal(); draw(); } };
})();
