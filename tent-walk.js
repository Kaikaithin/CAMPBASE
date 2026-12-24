/* 描画と操作。tent-shelter.js・tent-models.js（テントの形）と tent-site.js（景色と装備）のあとに読み込む。
   どのテントを張るかは、URL の ?tent=… で決まる */
(() => {
  "use strict";
  const { v: { add, sub, mul, dot, norm, clamp } } = window.CampTent, Site = window.CampSite, Models = window.CampModels;
  const $ = (id) => document.getElementById(id), DEG = Math.PI / 180;
  const asked = new URLSearchParams(location.search).get("tent"), id = Models.list.some(([k]) => k === asked) ? asked : Models.list[0][0];
  const canvas = $("view"), photo = /photo/.test(location.hash);
  const gl = canvas.getContext("webgl2", { antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: photo });
  if (!gl) { $("fail").hidden = false; $("bar").hidden = true; return; }

  // ---------- シェーダー ----------
  const program = (vs, fs) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, "#version 300 es\nprecision highp float;\n" + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    ["aP", "aN", "aUV", "aC", "aM", "aI"].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p);
    const memo = {}; return { p, u: (n) => memo[n] ?? (memo[n] = gl.getUniformLocation(p, n)) };
  };
  const main = program(`
    in vec3 aP,aN,aC; in vec2 aUV; in vec4 aM,aI; uniform mat4 uVP; uniform vec3 uRight; uniform float uTime; out vec3 P,N,K; out vec2 T; out vec4 M;
    void main(){
      float c=cos(aI.w),s=sin(aI.w); vec3 p=aP*aI.z; p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)+vec3(aI.x,0,aI.y);
      N=vec3(aN.x*c+aN.z*s,aN.y,-aN.x*s+aN.z*c); K=aC;
      int k=int(aM.w+.5);
      if(k==8){p=aP+uRight*aN.x+vec3(0,aN.y,0);N=vec3(0,1,0);}
      if(k==6){float w=uTime*1.1+p.x*.7+p.z*.9;p+=vec3(sin(w),.3*sin(w*1.7),cos(w*.83))*aM.y*(aM.z>1.5?aUV.y:1.);K*=.86+.28*fract(aI.x*3.7+aI.y*5.3);}
      P=p;T=aUV;M=aM;gl_Position=uVP*vec4(p,1.);}`, `
    in vec3 P,N,K; in vec2 T; in vec4 M; out vec4 o;
    uniform vec3 uEye,uSun,uSunC,uSky,uGnd,uFog,uLamp,uLampC,uFire,uFireC; uniform vec4 uRoad;
    uniform mat4 uLight; uniform highp sampler2DShadow uShadow; uniform sampler2D uNoise,uLeaf;
    uniform float uTime,uCover,uOpen,uSite,uExpo,uTurn,uBedX; uniform vec3 uPl[8]; uniform vec4 uDoor,uDoorS;
    float fbm(vec2 p){return texture(uNoise,p/32.).r;}
    float shadow(vec3 p){vec4 q=uLight*vec4(p,1.);vec3 c=q.xyz*.5+.5;if(any(lessThan(c,vec3(.003)))||any(greaterThan(c,vec3(.997))))return 1.;float s=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=texture(uShadow,vec3(c.xy+vec2(x,y)*.0006,c.z-.0008));return s/9.;}
    // 木漏れ日：枝葉の高さに置いた模様を、日の向きに落とす
    float dapple(vec3 p){if(uSite<.5)return 1.;vec2 q=p.xz-uSun.xz/max(uSun.y,.25)*(p.y-9.)+.10*vec2(sin(uTime*.7),cos(uTime*.53));float a=fbm(q*.42+3.),b=fbm(q*1.9);return .10+.90*smoothstep(.44,.56,a*.62+b*.38);}
    // テントの床の輪郭までの距離（内側が負）と、入口を通る光
    vec2 local(vec2 p){return uTurn>.5?vec2(-p.y,p.x):p;}
    float footGap(vec2 p){p=local(p);p.y=abs(p.y);float d=-9.;for(int i=0;i<8;i++)d=max(d,dot(p,uPl[i].xy)-uPl[i].z);return d;}
    float doorway(vec3 a,vec3 b){float s=dot(a.xz-uDoor.xy,uDoor.zw),e=dot(b.xz-uDoor.xy,uDoor.zw);if(s*e>=0.)return 0.;vec3 m=mix(a,b,s/(s-e));float l=abs(dot(m.xz-uDoor.xy,vec2(-uDoor.w,uDoor.z)));return uOpen*smoothstep(.10,-.10,max(l-mix(uDoorS.x,uDoorS.y,m.y/uDoorS.z),m.y-uDoorS.z+.05));}
    void main(){
      int kind=int(M.w+.5); vec3 n=normalize(N), base=pow(K,vec3(2.2)); bool back=!gl_FrontFacing; float trans=M.x, spec=0., gloss=20., gao=1.;
      float dist=length(uEye-P);
      if(kind==3){o=vec4(.03,.03,.03,footGap(uEye.xz)<0.?.42:.72);return;}
      if(kind==8){vec2 q=vec2((T.x-.5)*2.,T.y);float w=fbm(vec2(q.x*2.2+K.x*9.,q.y*2.6-uTime*2.3+K.x*5.))-.48,v=fbm(vec2(q.x*5.+K.x*3.,q.y*5.-uTime*4.))-.48;q.x+=(w*2.2+v*.7)*q.y;float f=(1.-abs(q.x)*(1.15+q.y*1.9))-q.y*.75+w*1.1;f*=smoothstep(0.,.10,T.y);float a=smoothstep(.0,.42,f);vec3 c=mix(vec3(1.3,.22,.02),vec3(2.2,1.25,.42),smoothstep(.10,.75,f));o=vec4(c*a,0.);return;}
      if(kind==10){vec3 c=mix(base*(uSky*1.2+.25),vec3(3.2,2.1,1.05),clamp(uLampC.r,0.,1.));o=vec4(pow(c/(1.+c)*1.15,vec3(1./2.2)),1.);return;}
      if(kind==6){vec2 uv=(vec2(mod(M.z,2.),floor(M.z*.5))+vec2(T.x,1.-T.y))*.5;vec4 t=texture(uLeaf,uv);if(t.a*(1.+min(dist*.03,.9))<.5)discard;base*=pow(t.rgb,vec3(1.6));trans=.9;if(back)n=-n;n=normalize(n+vec3(0,.35,0));}
      if(kind==0||kind==2){
        float a=fbm(vec2(T.x*26.+T.y*5.,T.y*3.5)), b=fbm(P.xz*7.+P.y*5.);
        vec3 t=normalize(cross(n,vec3(.31,.9,.27))), u=cross(n,t); float e=.05;
        float a1=fbm(vec2((T.x+e*.1)*26.+T.y*5.,T.y*3.5)), a2=fbm(vec2(T.x*26.+(T.y+e)*5.,(T.y+e)*3.5));
        n=normalize(n+M.y*(.55*(a1-a)*t+.45*(a2-a)*u)+M.y*.05*(b-.5)*t); base*=.95+.1*b;
      }
      if(kind==7){float g=fbm(vec2(atan(N.x,N.z)*5.,P.y*1.1)),h2=fbm(vec2(atan(N.x,N.z)*13.,P.y*4.));base*=.45+.7*g+.5*h2;base=mix(base,vec3(.05,.075,.025),smoothstep(.5,.62,fbm(vec2(P.y*1.3+N.x*2.,N.z*2.)))*.7*smoothstep(2.6,0.,P.y));n=normalize(n+vec3(h2-.48,0,g-.48)*.9);}
      if(kind==11)base*=.75+.5*fbm(P.xz*vec2(18.,5.)+P.y*24.);
      vec3 V=normalize(uEye-P); if(back&&(kind==0||kind==2||kind==4||kind==9))n=-n;
      float gap=footGap(P.xz), foot=uCover*smoothstep(.10,-.12,gap)*step(P.y,2.05), in_=kind==0?(back?1.:0.):foot;
      if(kind==5){
        float f=fbm(P.xz*.9),g=fbm(P.xz*7.),l=fbm(P.xz*23.),q=texture(uNoise,P.xz*.61).g; float near=smoothstep(26.,4.,dist);
        vec3 soil=mix(vec3(.080,.058,.036),vec3(.125,.088,.050),g), litter=mix(vec3(.16,.095,.045),vec3(.22,.15,.075),q), moss=mix(vec3(.045,.065,.022),vec3(.075,.10,.035),g);
        base=mix(soil,litter,smoothstep(.46,.56,l*.6+f*.4)*.75*near+.25*(1.-near)); base=mix(base,moss,smoothstep(.50,.62,f*.7+l*.3));
        float rd=smoothstep(.35,-.35,max(abs(P.x-uRoad.x)-uRoad.y+(g-.5)*.8,-1.)), dr=smoothstep(.3,-.3,max(abs(P.x-uRoad.z)-1.5,abs(P.z-uRoad.w)-3.2)+(g-.5)*.9);
        base=mix(base,mix(vec3(.12,.11,.095),vec3(.24,.225,.20),texture(uNoise,P.xz*1.7).g)*(.7+.6*g),max(rd,dr*.55)); base*=.62+.8*l;
        vec2 fd=P.xz-uFire.xz; base*=mix(.35,1.,smoothstep(.15,.75,length(fd)+(g-.5)*.4));
        n=normalize(vec3((fbm(P.xz*23.+vec2(.4,0))-l)*1.6*near,1.,(fbm(P.xz*23.+vec2(0,.4))-l)*1.6*near));
      }
      if(kind==4){spec=.6;gloss=60.;} if(kind==9){spec=.45;gloss=90.;} if(kind==0&&!back)spec=.05; if(kind==1)spec=.04;
      float d=dot(n,uSun), dp=dapple(P);
      float sh=shadow(P+n*sign(d)*.03+uSun*.02)*dp;
      vec3 amb=mix(uGnd,uSky,n.y*.5+.5); float ao=mix(1.,kind==5?.45:.62,in_*(kind==0?0.:1.));
      if(kind==0&&back)ao=.62; if(kind==5)ao*=mix(.55,1.,smoothstep(.1,.6,gap)); if(kind==6&&M.z>1.5)ao*=.45+.55*T.y;
      vec3 c=base*(amb*ao+uSunC*max(d,0.)*sh);
      if(trans>0.){float s2=(kind==6?1.:shadow(P-n*.05+uSun*.05))*dp;c+=base*mix(base,vec3(.35,.42,.12),kind==6?.5:0.)*uSunC*max(-d,0.)*s2*trans*1.7;if(kind==0||kind==2)c+=base*uSky*trans*1.3*(back?1.:.2);}
      // ランタンと焚き火
      if(uLampC.r>0.){
        vec3 L=uLamp-P;float d2=dot(L,L);L/=sqrt(d2);float at=1./(d2+.35),bed=mix(1.,.62,smoothstep(uBedX,uBedX+.2,local(P.xz).x));
        float w=max(dot(n,L),0.)*.8+.2, th=uDoorS.w>.5?(in_>.5?bed:doorway(uLamp,P)):(in_>.5?doorway(uLamp,P):1.);
        c+=base*uLampC*at*w*th;
        if(in_>.5)c+=base*uLampC*.055*bed;
        if(kind==0&&!back)c+=base*uLampC*(.75*at+.045)*M.x*2.4*bed;
      }
      if(uFireC.r>0.){
        vec3 L=uFire-P;float d2=dot(L,L);L/=sqrt(d2);float fl=.86+.28*(fbm(vec2(uTime*2.7,1.3))-.2),w=kind==6?.55:max(dot(n,L),0.)*.85+.15;
        c+=base*uFireC*fl*w/(d2+.5)*(in_>.5?doorway(uFire,P):1.);
      }
      vec3 H=normalize(V+uSun); c+=uSunC*sh*pow(max(dot(n,H),0.),gloss)*spec;
      if(kind==4||kind==9){vec3 r=reflect(-V,n);float fr=.25+.75*pow(1.-max(dot(n,V),0.),3.);c+=mix(uGnd,uSky*(.4+1.1*fbm(r.xz*3.+r.y*2.)),smoothstep(-.1,.5,r.y))*fr*(kind==4?.30:.42)*mix(1.,.3,in_);}
      float fog=1.-exp(-pow(max(dist-7.,0.)*.030,1.35)); if(uSite<.5)fog=0.; c=mix(c,uFog,fog);
      c*=uExpo; c=c*(1.+c*.12)/(1.+c); o=vec4(pow(c*1.18,vec3(1./2.2)),1.);
    }`);
  const skyP = program(`in vec3 aP; out vec2 q; void main(){q=aP.xy;gl_Position=vec4(aP.xy,.99999,1.);}`, `
    in vec2 q; out vec4 o; uniform vec3 uR,uU,uF,uFog,uTop; uniform float uExpo,uStars; uniform sampler2D uNoise;
    void main(){vec3 d=normalize(uF+uR*q.x+uU*q.y);float h=max(d.y,0.);vec3 c=mix(uFog,uTop,smoothstep(.02,.55,h));
      vec2 s=d.xz/(1.+d.y)*2.2;float st=texture(uNoise,s).g;c+=uStars*smoothstep(.985,1.,st)*smoothstep(.1,.4,h);
      c*=uExpo;c=c*(1.+c*.12)/(1.+c);o=vec4(pow(c*1.18,vec3(1./2.2)),1.);}`);
  const depth = program(`in vec3 aP; uniform mat4 uVP; void main(){gl_Position=uVP*vec4(aP,1.);}`, `out vec4 o; void main(){o=vec4(1);}`);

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
  const CELL = .05, NX = 173, NZ = 173, X0 = -4.3, Z0 = -4.3;
  const heights = (...meshes) => {
    const g = new Float32Array(NX * NZ).fill(9);
    for (const { v } of meshes) for (let i = 0; i < v.length; i += 45) {
      const a = [v[i], v[i + 1], v[i + 2]], b = [v[i + 15], v[i + 16], v[i + 17]], c = [v[i + 30], v[i + 31], v[i + 32]];
      if (Math.max(a[1], b[1], c[1]) < .3) continue;
      const D = (b[0] - a[0]) * (c[2] - a[2]) - (c[0] - a[0]) * (b[2] - a[2]); if (Math.abs(D) < 1e-7) continue;
      const lo = (k, o, m) => clamp(Math.floor((Math.min(a[k], b[k], c[k]) - o) / CELL), 0, m - 1), hi = (k, o, m) => clamp(Math.ceil((Math.max(a[k], b[k], c[k]) - o) / CELL), 0, m - 1);
      for (let x = lo(0, X0, NX); x <= hi(0, X0, NX); x++) for (let z = lo(2, Z0, NZ); z <= hi(2, Z0, NZ); z++) {
        const px = X0 + x * CELL, pz = Z0 + z * CELL, s = ((px - a[0]) * (c[2] - a[2]) - (c[0] - a[0]) * (pz - a[2])) / D, t = ((b[0] - a[0]) * (pz - a[2]) - (px - a[0]) * (b[2] - a[2])) / D;
        if (s < -.01 || t < -.01 || s + t > 1.01) continue;
        const y = a[1] + (b[1] - a[1]) * s + (c[1] - a[1]) * t; if (y > .3 && y < g[z * NX + x]) g[z * NX + x] = y;
      }
    }
    return g;
  };
  const ceilFly = heights(tent.parts.fly, tent.parts.open), ceilInner = heights(tent.parts.inner);
  const ceilRaw = (x, z) => ceilFly[Math.round((z - Z0) / CELL) * NX + Math.round((x - X0) / CELL)];
  const gear = Site.buildGear(tent, ceilRaw);
  for (const [k, m] of Object.entries({ ...tent.parts, gear: gear.gear, glow: gear.glow, ...Site.buildGround(), car: Site.buildCar(), flame: Site.buildFlame() })) upload(k, m);
  const woods = [], leaves = ["tuft", "fern"];
  forest.kinds.forEach((k, i) => { upload("wood" + i, k.wood, k.at); upload("leaf" + i, k.leaf, k.at); woods.push("wood" + i); leaves.push("leaf" + i); });
  upload("tuft", forest.tuft.mesh, forest.tuft.at); upload("fern", forest.fern.mesh, forest.fern.at);
  upload("sky", { v: [[-1, -1], [3, -1], [-1, 3]].flatMap(([x, y]) => [x, y, ...Array(13).fill(0)]) });
  gl.bindVertexArray(null);

  // ---------- 模様 ----------
  const texture = (unit, set, params) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); set(); for (const [k, v] of params) gl.texParameteri(gl.TEXTURE_2D, gl["TEXTURE_" + k], gl[v]); return t; };
  const noise = (() => {
    const n = 512, out = new Float32Array(n * n * 2), hash = (x, y, o) => { const h = Math.sin(x * 127.1 + y * 311.7 + o * 74.7) * 43758.5453; return h - Math.floor(h); };
    for (let o = 0, amp = .5, cells = 32; o < 4; o++, amp *= .5, cells *= 2) {
      const lat = new Float32Array(cells * cells); for (let i = 0; i < lat.length; i++) lat[i] = hash(i % cells, Math.floor(i / cells), o);
      const step = cells / n, f = (t) => t * t * (3 - 2 * t);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const X = x * step, Y = y * step, i = Math.floor(X), j = Math.floor(Y), u = f(X - i), v = f(Y - j), i1 = (i + 1) % cells, j1 = ((j + 1) % cells) * cells, j0 = j * cells;
        out[(y * n + x) * 2] += amp * ((lat[j0 + i] * (1 - u) + lat[j0 + i1] * u) * (1 - v) + (lat[j1 + i] * (1 - u) + lat[j1 + i1] * u) * v);
      }
    }
    for (let i = 0; i < n * n; i++) out[i * 2 + 1] = hash(i % n, Math.floor(i / n), 9);
    return out;
  })();
  texture(1, () => { for (let n = 512, d = noise, l = 0; ; l++) {
      gl.texImage2D(gl.TEXTURE_2D, l, gl.RG16F, n, n, 0, gl.RG, gl.FLOAT, d); if (n === 1) break;
      const h = n / 2, q = new Float32Array(h * h * 2);
      for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) for (let c = 0; c < 2; c++) q[(y * h + x) * 2 + c] = (d[(y * 2 * n + x * 2) * 2 + c] + d[(y * 2 * n + x * 2 + 1) * 2 + c] + d[((y * 2 + 1) * n + x * 2) * 2 + c] + d[((y * 2 + 1) * n + x * 2 + 1) * 2 + c]) / 4;
      d = q; n = h;
    } }, [["MIN_FILTER", "LINEAR_MIPMAP_LINEAR"], ["MAG_FILTER", "LINEAR"]]);
  texture(2, () => { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, Site.paintLeaves()); gl.generateMipmap(gl.TEXTURE_2D); }, [["MIN_FILTER", "LINEAR_MIPMAP_LINEAR"], ["MAG_FILTER", "LINEAR"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]]);
  const SM = matchMedia("(pointer: coarse)").matches ? 2048 : 4096, fbo = gl.createFramebuffer();
  const smap = texture(0, () => gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SM, SM), [["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"], ["COMPARE_MODE", "COMPARE_REF_TO_TEXTURE"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]]);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, smap, 0); gl.drawBuffers([gl.NONE]);

  // ---------- 行列（列優先） ----------
  const mat = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
  const axes = (yaw, pitch, roll = 0) => {
    const [cy, sy, cp, sp, cr, sr] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch), Math.cos(roll), Math.sin(roll)];
    const x = [cy, 0, sy], y = [sp * sy, cp, -sp * cy];
    return [sub(mul(x, cr), mul(y, sr)), add(mul(x, sr), mul(y, cr)), [-cp * sy, sp, cp * cy]];
  };
  const viewMat = (e, [x, y, z]) => new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]);
  const persp = (fov, asp, n = .05, f = 160) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };
  const lightVP = (sun) => { const w = 7.6, v = viewMat(add(mul(sun, 16), [.6, 0, 1.2]), axes(Math.atan2(-sun[0], sun[2]), Math.asin(sun[1]))); return mat(new Float32Array([1 / w, 0, 0, 0, 0, 1 / w, 0, 0, 0, 0, -2 / 32, 0, 0, 0, -1, 1]), v); };

  // ---------- 時間 ----------
  const TIMES = {
    day: { label: "昼", sun: norm([-.62, .80, .42]), sunC: [4.3, 3.9, 3.1], sky: [.66, .78, .66], gnd: [.27, .27, .16], fog: [.36, .45, .31], top: [.70, .84, .90], lamp: 0, fire: 0, expo: 1.12, stars: 0 },
    dusk: { label: "夕方", sun: norm([-.80, .34, .50]), sunC: [2.5, 1.15, .42], sky: [.34, .30, .34], gnd: [.16, .12, .09], fog: [.27, .18, .14], top: [.42, .36, .46], lamp: .75, fire: .9, expo: 1.2, stars: 0 },
    night: { label: "夜", sun: norm([.45, .78, -.30]), sunC: [.050, .068, .105], sky: [.020, .028, .046], gnd: [.010, .012, .014], fog: [.0075, .0105, .016], top: [.012, .018, .036], lamp: 1, fire: 1, expo: 1.75, stars: .8 }
  };
  const EYES = { adult: ["大人", 1.55], child: ["子ども", 1.0], sit: ["座る", .74] };
  const state = { time: "day", eye: "adult", gear: true, open: true, inner: true };

  const inTent = (x, z) => tent.sd(x, z) < 0;
  const inRoom = (x, z) => { const [a, b] = tent.toModel(x, z), r = tent.room; return state.inner && a > r.x0 + .05 && a < r.x1 && Math.abs(b) < r.half(a); };
  const ceilAt = (x, z) => {
    if (!inTent(x, z)) return 9; const g = inRoom(x, z) ? ceilInner : ceilFly; let m = 9;
    for (const [a, b] of [[0, 0], [.12, 0], [-.12, 0], [0, .12], [0, -.12]]) { const i = Math.round((x + a - X0) / CELL), j = Math.round((z + b - Z0) / CELL); if (i >= 0 && j >= 0 && i < NX && j < NZ) m = Math.min(m, g[j * NX + i]); }
    return m;
  };


  // ---------- ぶつかる所 ----------
  const R = .20, trunks = forest.kinds.flatMap((k) => k.at.map(([x, z, s]) => [x, z, .24 * s])).filter(([x, z]) => Math.hypot(x, z) < 22);
  // 外の壁は床の輪郭どおり。入口のある辺だけ、入口の幅を空ける
  const door = tent.door, along = [-door.n[1], door.n[0]];
  const outer = (open) => tent.foot.flatMap((p, i) => {
    const q = tent.foot[(i + 1) % tent.foot.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], w = [door.at[0] - p[0], door.at[1] - p[1]], t = w[0] * u[0] + w[1] * u[1];
    if (!open || t < 0 || t > L || Math.abs(w[0] * u[1] - w[1] * u[0]) > .12) return [[...p, ...q]];
    const a = Math.max(0, t - door.half), b = Math.min(L, t + door.half); return [[...p, p[0] + u[0] * a, p[1] + u[1] * a], [p[0] + u[0] * b, p[1] + u[1] * b, ...q]];
  });
  const roomWalls = (() => { const [a, b, c, d] = tent.room.quad, g = tent.room.gap / tent.room.w0, m = (t) => [a[0] + (d[0] - a[0]) * t, a[1] + (d[1] - a[1]) * t]; return [[...a, ...b], [...b, ...c], [...c, ...d], [...a, ...m(.5 - g / 2)], [...m(.5 + g / 2), ...d]]; })();
  const SHUT = outer(false), OPEN = outer(true), walls = () => [...(state.open ? OPEN : SHUT), ...(state.inner ? roomWalls : [])];
  const atDoor = (x, z) => { const a = x - door.at[0], b = z - door.at[1]; return Math.abs(a * along[0] + b * along[1]) < door.half - .06 && Math.abs(a * door.n[0] + b * door.n[1]) < .4; };
  const resolve = (x, z) => {
    for (let k = 0; k < 3; k++) {
      const push = (px, pz, r) => { const dx = x - px, dz = z - pz, d = Math.hypot(dx, dz); if (d < r && d > 1e-6) { x = px + dx / d * r; z = pz + dz / d * r; } };
      for (const [a, b, c, d] of walls()) { const t = clamp(((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)); push(a + (c - a) * t, b + (d - b) * t, R); }
      for (const [a, b, r] of trunks) push(a, b, r + R);
      for (const [a, b, w, h] of [...(state.gear ? gear.boxes : []), [Site.CAR[0], Site.CAR[1], .92, 2.35]]) {
        const dx = x - a, dz = z - b;
        if (Math.abs(dx) < w && Math.abs(dz) < h) { if (w - Math.abs(dx) < h - Math.abs(dz)) x = a + Math.sign(dx || 1) * (w + R); else z = b + Math.sign(dz || 1) * (h + R); }
        else push(a + clamp(dx, -w, w), b + clamp(dz, -h, h), R);
      }
    }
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
  // 食卓を見渡せる所に立つ
  const living = () => {
    if (tent.dome) return { label: "食卓", x: -1.75, z: 4.35, yaw: Math.atan2(-1.35, 1.65), pitch: .22 };
    const [tx, tz] = tent.set.table, x = Math.min(tx + 1.5, tent.room.x0 - .42), z = tz + .85; const p = tent.w2([x, z]); return { label: "リビング", x: p[0], z: p[1], yaw: Math.atan2(tx - x, z - tz) - .08 + tent.yaw, pitch: tent.set.two ? .32 : .20 };
  };
  const PLACES = {
    around: { label: "全体", orbit: true, yaw: -.35, pitch: .24, dist: 8.6 },
    outside: { label: "サイト", x: -3.3, z: 6.5, yaw: .52, pitch: .06 },
    living: living(),
    bed: (() => { const r = tent.room, [x, z] = tent.w2([r.x0 + .37 + (r.lean ?? 0) * .9, -(r.w0 - .74)]); return { label: "寝室", x, z, yaw: 140 * DEG + tent.yaw, pitch: .42 }; })(),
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
    for (const [k, v] of Object.entries({ uTime: clock, uTurn: tent.turn ? 1 : 0, uBedX: tent.room.x0, uCover: 1, uOpen: state.open ? 1 : 0, uSite: photo ? 0 : 1, uExpo: photo ? 1 : t.expo * adapt })) gl.uniform1f(u(k), v);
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
  const keys = new Set(), stick = { x: 0, y: 0 }; let last = 0, dirty = true, skip = false;
  const frame = (now) => {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000), raw = now - last; last = now;
    const has = (...k) => k.some((q) => keys.has(q)) ? 1 : 0;
    let f = has("KeyW", "ArrowUp") - has("KeyS", "ArrowDown") - stick.y, s = has("KeyD", "ArrowRight") - has("KeyA", "ArrowLeft") + stick.x;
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
  const hint = $("hint"), hideHint = () => hint.classList.add("is-off");
  hint.textContent = matchMedia("(pointer: coarse)").matches ? "左の丸で歩く、画面をなぞって見回す" : "W A S D か矢印キーで歩く、ドラッグで見回す";
  setTimeout(hideHint, 9000);
  const pts = new Map(); let pinch = 0;
  canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); pinch = 0; });
  canvas.addEventListener("pointermove", (e) => {
    const p = pts.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); dirty = true;
    if (pts.size === 2 && cam.orbit) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) cam.dist = clamp(cam.dist * pinch / d, 5, 11); pinch = d; return; }
    const k = cam.orbit ? .006 : -.0042; cam.yaw += dx * k; cam.pitch = cam.orbit ? clamp(cam.pitch + dy * k, .02, 1.0) : clamp(cam.pitch + dy * k, -1.3, 1.3);
  });
  for (const t of ["pointerup", "pointercancel"]) canvas.addEventListener(t, (e) => { pts.delete(e.pointerId); pinch = 0; });
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); if (cam.orbit) { cam.dist = clamp(cam.dist * Math.exp(e.deltaY * .001), 5, 11); dirty = true; } }, { passive: false });
  const st = $("stick"), knob = st.firstElementChild; let sid = null;
  const moveStick = (e) => { const r = st.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1; const d = Math.max(1, Math.hypot(x, y)); stick.x = x / d; stick.y = y / d; knob.style.transform = `translate(${stick.x * 34}px,${stick.y * 34}px)`; };
  st.addEventListener("pointerdown", (e) => { sid = e.pointerId; st.setPointerCapture(sid); moveStick(e); hideHint(); });
  st.addEventListener("pointermove", (e) => { if (e.pointerId === sid) moveStick(e); });
  for (const t of ["pointerup", "pointercancel"]) st.addEventListener(t, (e) => { if (e.pointerId === sid) { sid = null; stick.x = stick.y = 0; knob.style.transform = ""; } });
  addEventListener("keydown", (e) => { if (e.ctrlKey || e.metaKey || e.altKey || !/^(Key[WASD]|Arrow)/.test(e.code)) return; e.preventDefault(); if (cam.orbit) go("outside"); keys.add(e.code); hideHint(); });
  addEventListener("keyup", (e) => keys.delete(e.code)); addEventListener("blur", () => keys.clear());
  addEventListener("resize", () => { dirty = true; });
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); location.reload(); });

  if (photo) for (const q of ["bar", "hint", "stick"]) $(q).hidden = true;
  set({}); go("outside"); requestAnimationFrame(frame);
  window.tentWalk = { go, set, state, cam, walk, tent, gear, ceilAt, ceilRaw, inTent, atDoor, draw: () => { cam.y = eyeGoal(); draw(); } };
})();
