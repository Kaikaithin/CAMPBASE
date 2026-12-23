// 大人向けの動き。script.js のあとに読み込む。calm.css とこの1枚を外せば元に戻る
document.addEventListener("DOMContentLoaded", () => {
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  // 画面に入っているものだけ動かす
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    en.target.classList.toggle("is-live", en.isIntersecting);
    if (en.target.onLive) en.target.onLive(en.isIntersecting);
  }));

  /* ---------- 上部の車 ---------- */
  const road = document.querySelector(".road");
  const carEl = road.querySelector(".road-car");
  const wheel = (x) => `<g transform="translate(${x} 35)"><g class="wheel"><circle r="6" fill="#26302b"/><circle r="3.4" fill="#fff"/><path stroke="#26302b" stroke-width="1.3" d="M-3.4 0h6.8M0-3.4v6.8"/></g></g>`;
  const oldWheels = [...carEl.children].slice(-2);
  oldWheels.forEach((g) => g.remove());
  carEl.innerHTML = `<g class="car-body">${carEl.innerHTML}</g>${wheel(16)}${wheel(44)}`;
  const wheels = carEl.querySelectorAll(".wheel");
  const goal = road.querySelector(".road-goal");
  goal.style.overflow = "visible";
  goal.children[2].setAttribute("class", "goal-door");
  goal.insertAdjacentHTML("afterbegin", `<defs><radialGradient id="goalGlow"><stop offset="0" stop-color="#ffc65c" stop-opacity=".75"/><stop offset="1" stop-color="#ffc65c" stop-opacity="0"/></radialGradient></defs><ellipse class="goal-glow" cx="0" cy="-22" rx="82" ry="58" fill="url(#goalGlow)"/>`);

  // 車の後ろの空。読み進めると、朝 → 昼 → 夕焼け → 夜
  road.insertAdjacentHTML("beforebegin", `
    <div class="sky" aria-hidden="true">
      <i class="sky-day"></i><i class="sky-dusk"></i><i class="sky-night"></i>
      <b class="sun"></b><b class="moon"></b>
      <i class="ground"></i><i class="ground dark"></i>
    </div>`);
  const sky = road.previousElementSibling;
  const [day, dusk, night, sun, moon, , dark] = sky.children;
  const ramp = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
  const paintSky = (p) => {
    day.style.opacity = ramp(p, .06, .24);
    dusk.style.opacity = ramp(p, .5, .68);
    night.style.opacity = dark.style.opacity = ramp(p, .76, .9);
    const s = ramp(p, 0, .8), m = ramp(p, .8, .95);
    sun.style.transform = `translate(${((.1 + .76 * s) * sky.clientWidth).toFixed(1)}px, ${(31 - 27 * Math.sin(Math.PI * (.12 + .88 * s))).toFixed(1)}px)`;
    moon.style.transform = `translate(${(.72 * sky.clientWidth).toFixed(1)}px, ${(30 - 25 * m).toFixed(1)}px)`;
  };

  let parked, waiting = false;
  const roll = () => {
    waiting = false;
    const x = parseFloat(carEl.style.transform.slice(11)) || 0;
    if (!still.matches) wheels.forEach((w) => w.setAttribute("transform", `rotate(${(x / 4) * 57.3})`));
    const max = document.documentElement.scrollHeight - innerHeight;
    paintSky(max > 0 ? ramp(scrollY, 0, max) : 0);
    road.classList.toggle("is-arrived", scrollY >= document.documentElement.scrollHeight - innerHeight - 4);
  };
  addEventListener("scroll", () => {
    road.classList.add("is-driving");
    clearTimeout(parked);
    parked = setTimeout(() => road.classList.remove("is-driving"), 180);
    if (!waiting) { waiting = true; requestAnimationFrame(roll); }
  }, { passive: true });

  new ResizeObserver(() => { if (!waiting) { waiting = true; requestAnimationFrame(roll); } }).observe(document.body);
  roll();

  /* ---------- 見出し横の線画（96×96） ---------- */
  const ART = {
    "step-1": `<path d="M12 26l24-8 24 8 24-8v52l-24 8-24-8-24 8zM36 18v52M60 26v52"/><path class="mv route hot" pathLength="1" d="M20 64c8-2 6-16 16-16s8 12 18 10 6-20 18-22"/><path class="hot" fill="#fff" d="M73 37c-6-7-8-10-8-14a8 8 0 0 1 16 0c0 4-2 7-8 14z"/><circle class="hot" cx="73" cy="23" r="2.4"/>`,
    "step-2": `<path d="M48 22 14 76h68zM48 22l-4-7M48 22l4-7M23 62 8 78M73 62l15 16"/><path d="M48 26v50M48 26 62 76"/><path class="mv flap hot" fill="#fff" d="M48 26c-3 16-8 34-16 50h16z"/>`,
    "step-3": `<path d="M22 44h42v26c0 6-4 10-10 10H32c-6 0-10-4-10-10zM64 50h6c12 0 12 20 0 20h-6"/><path class="hot" d="M22 51h42"/><path class="mv steam" pathLength="1" d="M35 37c-7-8 7-12 0-22"/><path class="mv steam b" pathLength="1" d="M51 37c-7-8 7-12 0-22"/>`,
    "step-4": `<path d="M10 20c16-4 30-2 44 2s22 2 32-4M30 18l-7-8M70 22l6 9"/><g class="mv leaf-sway"><path d="M54 22v10"/><path class="hot" fill="#fff" d="M54 32c18 12 20 32 0 50-20-18-18-38 0-50z"/><path class="hot" d="M54 32v42M54 50l9-7M54 50l-9-7M54 62l8-7M54 62l-8-7"/></g>`,
    "step-6": `<circle class="mv breathe halo" cx="48" cy="54" r="35"/><path d="M34 26c0-20 28-20 28 0M36 26h24l5 8H31zM34 34h28v34H34zM31 68h34l3 12H28z"/><path class="mv wick amber" d="M48 63c-8 0-9-8-4-13 1 2 2 3 3 3-1-5 1-9 4-11 0 5 5 7 5 13 0 5-3 8-8 8z"/>`,
    "step-7": `<ellipse class="mv breathe halo" cx="48" cy="66" rx="32" ry="18"/><path d="M14 80l62-22 3 8-62 22zM82 80 20 58l-3 8 24 9M55 80l24 8z"/><g class="amber"><circle class="mv ember" cx="37" cy="58" r="4"/><circle class="mv ember b" cx="48" cy="54" r="5"/><circle class="mv ember c" cx="59" cy="58" r="3.6"/></g><path class="mv steam" pathLength="1" d="M48 44c-9-10 9-17 0-32"/>`
  };
  // 見出しの数字。日めくりのように、ひとつ前の数字からめくれる
  const settle = (rank) => { rank.classList.remove("is-flap", "is-turning"); rank.querySelectorAll("i").forEach((i) => i.remove()); };
  const loadFlap = (rank) => {
    const now = rank.textContent, old = now - 1;
    rank.classList.add("is-flap");
    rank.insertAdjacentHTML("beforeend", `<i class="up">${now}</i><i class="down">${old}</i><i class="up turn-old">${old}</i><i class="down turn-new">${now}</i>`);
  };
  const flip = (rank) => {
    rank.classList.add("is-turning");
    rank.querySelector(".turn-new").addEventListener("animationend", () => settle(rank));
  };
  // 印刷するときは、描き終わった状態にする
  addEventListener("beforeprint", () => {
    document.querySelectorAll(".rank.is-flap").forEach(settle);
    document.querySelectorAll(".line-art").forEach((svg) => { pen.unobserve(svg); svg.classList.remove("is-blank", "is-drawing"); });
  });

  // 画面に入ったときに、一度だけ描く。描き終わったら、いつもの小さな動きに移る
  const pen = new IntersectionObserver((entries) => entries.forEach(({ target: svg, isIntersecting }) => {
    if (!isIntersecting) return;
    pen.unobserve(svg);
    svg.classList.replace("is-blank", "is-drawing");
    flip(svg.parentElement.querySelector(".rank"));
    setTimeout(() => svg.classList.remove("is-drawing"), 1300 + 150 * svg.querySelectorAll(".ink").length);
  }), { rootMargin: "-90px 0px -14% 0px", threshold: .6 });
  Object.entries(ART).forEach(([id, art]) => {
    const head = document.querySelector(`#${id} .step-head`);
    head.insertAdjacentHTML("beforeend", `<svg class="line-art" viewBox="0 0 96 96" aria-hidden="true">${art}</svg>`);
    const svg = head.lastElementChild;
    io.observe(svg);
    if (still.matches) return;
    // 一筆ずつ描けるように、ひと続きの線ごとに分ける
    svg.querySelectorAll("path:not(.route):not(.steam):not(.amber)").forEach((el) => {
      if (el.closest(".amber")) return;
      el.getAttribute("d").split(/(?=M)/).forEach((d) => {
        const one = el.cloneNode();
        one.setAttribute("d", d);
        el.before(one);
      });
      el.remove();
    });
    const strokes = svg.querySelectorAll("path:not(.route):not(.steam):not(.amber), circle:not(.halo):not(.ember)");
    strokes.forEach((el, i) => {
      el.setAttribute("pathLength", "1");
      el.classList.add("ink");
      el.style.setProperty("--i", i);
    });
    svg.style.setProperty("--n", strokes.length);
    svg.classList.add("is-blank");
    loadFlap(head.querySelector(".rank"));
    pen.observe(svg);
  });

  /* ---------- 項目の開閉 ---------- */
  // 上からするっと広がり、写真が少し遅れて現れる。目次から開いたときは、すぐ全部見せる
  const moving = new WeakMap();
  document.addEventListener("click", (e) => {
    const summary = e.target.closest(".topic > summary");
    if (!summary || still.matches || !summary.animate) return;
    const box = summary.parentElement;
    if (moving.has(box)) { e.preventDefault(); return; }
    e.preventDefault();
    const opening = !box.open;
    const from = box.offsetHeight;
    if (opening) box.open = true;
    // 画面の外まで動かすと速すぎて見えないので、見えている高さまでにする
    const seen = Math.max(200, innerHeight - box.getBoundingClientRect().top + 40);
    const shut = summary.offsetHeight + 2;
    const steps = opening ? [from, Math.min(box.offsetHeight, from + seen)] : [Math.min(from, shut + seen), shut];
    box.style.overflow = "hidden";
    if (opening) {
      [...box.querySelectorAll("img")].filter((img) => img.getClientRects().length && img.getBoundingClientRect().top < innerHeight).slice(0, 8).forEach((img, i) =>
        img.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: 200 + i * 90, easing: "cubic-bezier(.2, .7, .3, 1)", fill: "backwards" }));
    }
    const a = box.animate([{ height: `${steps[0]}px` }, { height: `${steps[1]}px` }], { duration: opening ? 480 : 280, easing: "cubic-bezier(.25, .8, .3, 1)", fill: "forwards" });
    moving.set(box, a);
    a.finished.catch(() => {}).then(() => {
      if (!opening) box.open = false;
      a.cancel();
      box.style.overflow = "";
      moving.delete(box);
    });
  });

  /* ---------- 夜の焚き火 ---------- */
  // いつも同じ景色になるよう、決まった種から散らす
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stars = Array.from({ length: 64 }, () => `<circle class="star" cx="${(rnd() * 1280).toFixed()}" cy="${(rnd() ** 1.4 * 215).toFixed()}" r="${(0.6 + rnd() * 1.1).toFixed(1)}" fill="#f4ead2"/>`).join("");
  const pine = (x, y, h) => {
    const w = h * 0.2;
    let d = `M${x} ${y - h}`;
    for (let i = 1; i <= 6; i++) d += `L${(x + w * i / 6 + 1).toFixed(1)} ${(y - h + h * .9 * i / 6).toFixed(1)}L${(x + w * i / 6 * .5).toFixed(1)} ${(y - h + h * .9 * i / 6 - 2).toFixed(1)}`;
    d += `L${x + 2} ${y}L${x - 2} ${y}`;
    for (let i = 6; i >= 1; i--) d += `L${(x - w * i / 6 * .5).toFixed(1)} ${(y - h + h * .9 * i / 6 - 2).toFixed(1)}L${(x - w * i / 6 - 1).toFixed(1)} ${(y - h + h * .9 * i / 6).toFixed(1)}`;
    return d + "z";
  };
  const forest = (y, min, max, step) => { let d = ""; for (let x = -10; x < 1300; x += step * (0.6 + rnd() * .8)) d += pine(+x.toFixed(), y + 6, min + rnd() * (max - min)); return d; };
  const near = [[318, 210], [366, 150], [408, 184], [872, 196], [914, 146], [962, 218], [1050, 160], [1120, 200], [1205, 170], [60, 190], [130, 150], [210, 200], [262, 140]].map(([x, h]) => pine(x, 362, h)).join("");
  const chair = (x, dir) => `<g transform="translate(${x} 384) scale(${dir} 1)"><path fill="#0a121b" d="M-26-50c-1-3 4-4 5-1l10 28 26 1c3 0 3 4 0 4l-29 1z"/><path fill="none" stroke="#0a121b" stroke-width="2.6" stroke-linecap="round" d="M-13-20 12 0M14-20-14 0M-20-34H8"/><path fill="none" stroke="#e08a3c" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round" d="M-10-24l25 1M9-34h-8"/></g>`;
  const sparks = Array.from({ length: 12 }, (_, i) => `<circle class="spark" cx="${(626 + rnd() * 28).toFixed()}" cy="${(330 + rnd() * 20).toFixed()}" r="${(0.9 + rnd()).toFixed(1)}" fill="#ffb65a" style="--dx:${(rnd() * 90 - 35).toFixed()}px;animation-delay:-${(i * .53).toFixed(2)}s;animation-duration:${(3.4 + rnd() * 3).toFixed(1)}s"/>`).join("");
  document.querySelector(".site-footer").insertAdjacentHTML("beforebegin", `
    <svg class="campfire" viewBox="0 0 1280 440" preserveAspectRatio="xMidYMax slice" role="img" aria-label="夜のキャンプ場。テントの前で焚き火が静かに燃えている">
      <defs>
        <linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="#101d2d"/><stop offset=".55" stop-color="#1f3448"/><stop offset=".82" stop-color="#3f5160"/></linearGradient>
        <radialGradient id="glow"><stop offset="0" stop-color="#ffa347" stop-opacity=".62"/><stop offset=".4" stop-color="#f0812f" stop-opacity=".24"/><stop offset="1" stop-color="#f0812f" stop-opacity="0"/></radialGradient>
        <linearGradient id="canvas" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9994f"/><stop offset="1" stop-color="#f3bd6b"/></linearGradient>
      </defs>
      <path fill="url(#sky)" d="M0 0h1280v440H0z"/>${stars}
      <path fill="#2a4052" d="M0 268c90-30 150-64 240-50s140 40 230 8 150-60 250-34 150 50 260 22 190-44 300-6v232H0z"/>
      <path fill="#1b2e3d" d="${forest(312, 34, 74, 19)}M0 306h1280v134H0z"/>
      <path fill="#111f2b" d="${near}M0 352c220-12 420-8 640-4s430-6 640 2v90H0z"/>
      <g transform="translate(772 372)"><path fill="#6b4a2c" d="M0-104 92 0H-70z"/><path fill="url(#canvas)" d="M0-104 34 0H-70z"/><path fill="#3a2919" d="M0-104 34 0h58z" opacity=".55"/><path fill="#ffe0a0" d="M-6-70 10 0h-46z"/><path stroke="#2c2016" stroke-width="2" d="M-6-70-14 0"/><path stroke="#0a121b" stroke-width="1.4" d="M-44-38-100 4M58-38l52 42"/></g>
      <path fill="#0b131c" d="M0 384c200-20 420-16 640-10s440-12 640 2v64H0z"/>
      <ellipse id="fireLight" cx="640" cy="336" rx="300" ry="104" fill="url(#glow)"/>
      ${chair(536, 1)}
      <g id="flames" transform="translate(640 380)"><path fill="#e4572b"/><path fill="#f79433"/><path fill="#ffd676"/></g>
      <g stroke-linecap="round"><path stroke="#1c120b" stroke-width="10" d="M612 388l54-14M668 389l-54-15"/><path stroke="#7a4524" stroke-width="2" d="M622 381l38-10M658 382l-36-10"/></g>
      <path fill="none" stroke="#26313a" stroke-width="5" stroke-linecap="round" d="M598 392c22 8 62 8 84 0"/>
      ${sparks}
    </svg>`);

  // 炎の輪郭を毎回なめらかに描き直す。上にいくほど大きくゆれる
  const scene = document.querySelector(".campfire");
  const layers = scene.querySelectorAll("#flames path"), light = scene.querySelector("#fireLight");
  const tongue = (t, x, w, h, p) => {
    const N = 9, L = [], R = [];
    const tall = h * (1 + .09 * Math.sin(t * 2.7 + p) + .06 * Math.sin(t * 4.9 + p * 2));
    for (let i = 0; i <= N; i++) {
      const u = i / N, half = w * Math.pow(1 - u, .85) * Math.pow(u + .12, .4) * 1.35;
      const lean = u * u * w * (.42 * Math.sin(t * 2.1 + p - u * 2.6) + .2 * Math.sin(t * 4.3 + p * 3 - u * 5));
      const lick = u * (1 - u) * w * .5;
      L.push([x + lean - half + lick * Math.sin(t * 3.7 + p - u * 7), -u * tall]);
      R.push([x + lean + half + lick * Math.sin(t * 3.3 + p * 1.7 - u * 7 + 2), -u * tall]);
    }
    const pts = [...L, ...R.reverse().slice(1)];
    let d = `M${pts[0][0].toFixed(1)} 0`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      d += `Q${ax.toFixed(1)} ${ay.toFixed(1)} ${((ax + bx) / 2).toFixed(1)} ${((ay + by) / 2).toFixed(1)}`;
    }
    return d + `L${pts[pts.length - 1][0].toFixed(1)} 0z`;
  };
  const draw = (t) => {
    layers[0].setAttribute("d", tongue(t, 0, 27, 98, 0) + tongue(t, -17, 15, 58, 2.1) + tongue(t, 18, 15, 66, 4.2));
    layers[1].setAttribute("d", tongue(t * 1.1, 0, 19, 68, .8) + tongue(t * 1.1, 13, 9, 40, 3.6));
    layers[2].setAttribute("d", tongue(t * 1.2, -1, 11, 38, 1.5));
    light.setAttribute("opacity", (.88 + .08 * Math.sin(t * 3.1) + .05 * Math.sin(t * 7.3)).toFixed(3));
  };
  draw(1.2);
  let frame = 0;
  const loop = (ms) => { draw(ms / 1000); frame = requestAnimationFrame(loop); };
  scene.onLive = (on) => {
    cancelAnimationFrame(frame);
    if (on && !still.matches) frame = requestAnimationFrame(loop);
  };
  io.observe(scene);
});
