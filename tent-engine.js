/* 3D表示の共通部分。tent-shelter.js のあと、tent-walk.js（林間サイト）と tent-hall.js（展示室）の前に読み込む。
   面の種類は tent-site.js の先頭を参照。12 絵や文字の板 / 13 展示室の床 は展示室だけで使う */
(() => {
  "use strict";
  const { v: { add, sub, mul, dot, clamp } } = window.CampTent;

  // ---------- シェーダー ----------
  const programs = (gl) => (vs, fs) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, "#version 300 es\nprecision highp float;\n" + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    ["aP", "aN", "aUV", "aC", "aM", "aI"].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p);
    const memo = {}; return { p, u: (n) => memo[n] ?? (memo[n] = gl.getUniformLocation(p, n)) };
  };
  const MAIN = [`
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
    uniform float uTime,uCover,uOpen,uSite,uExpo,uTurn,uBedX; uniform vec3 uPl[8]; uniform vec4 uDoor,uDoorS; uniform vec2 uAt; uniform float uAtS;
    float fbm(vec2 p){return texture(uNoise,p/32.).r;}
    float shadow(vec3 p){vec4 q=uLight*vec4(p,1.);vec3 c=q.xyz*.5+.5;if(any(lessThan(c,vec3(.003)))||any(greaterThan(c,vec3(.997))))return 1.;float s=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=texture(uShadow,vec3(c.xy+vec2(x,y)*.0006,c.z-.0008));return s/9.;}
    // 木漏れ日：枝葉の高さに置いた模様を、日の向きに落とす
    float dapple(vec3 p){if(uSite<.5)return 1.;vec2 q=p.xz-uSun.xz/max(uSun.y,.25)*(p.y-9.)+.10*vec2(sin(uTime*.7),cos(uTime*.53));float a=fbm(q*.42+3.),b=fbm(q*1.9);return .10+.90*smoothstep(.44,.56,a*.62+b*.38);}
    // テントの床の輪郭までの距離（内側が負）と、入口を通る光
    vec2 local(vec2 p){p=(p-uAt)*uAtS;return uTurn>.5?vec2(-p.y,p.x):p;}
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
      if(kind==12)base=pow(texture(uLeaf,T).rgb,vec3(2.2));
      if(kind==13)base*=.86+.28*fbm(P.xz*vec2(.35,1.1))+.10*(fbm(P.xz*9.)-.48);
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
      if(kind==13)c+=uSky*pow(1.-max(V.y,0.),4.)*.22;
      float fog=1.-exp(-pow(max(dist-7.,0.)*.030,1.35)); if(uSite<.5)fog=0.; c=mix(c,uFog,fog);
      c*=uExpo; c=c*(1.+c*.12)/(1.+c); o=vec4(pow(c*1.18,vec3(1./2.2)),1.);
    }`];
  // 影用。aI は置く場所 [x, z, 大きさ, 向き]
  const DEPTH = [`in vec3 aP; in vec4 aI; uniform mat4 uVP; void main(){float c=cos(aI.w),s=sin(aI.w);vec3 p=aP*aI.z;gl_Position=uVP*vec4(p.x*c+p.z*s+aI.x,p.y,-p.x*s+p.z*c+aI.y,1);}`, `out vec4 o; void main(){o=vec4(1);}`];

  // ---------- 模様 ----------
  const textures = (gl) => (unit, set, params) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); set(); for (const [k, v] of params) gl.texParameteri(gl.TEXTURE_2D, gl["TEXTURE_" + k], gl[v]); return t; };
  const makeNoise = () => {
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
  };
  const noiseTexture = (gl, texture, unit) => texture(unit, () => { for (let n = 512, d = makeNoise(), l = 0; ; l++) {
      gl.texImage2D(gl.TEXTURE_2D, l, gl.RG16F, n, n, 0, gl.RG, gl.FLOAT, d); if (n === 1) break;
      const h = n / 2, q = new Float32Array(h * h * 2);
      for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) for (let c = 0; c < 2; c++) q[(y * h + x) * 2 + c] = (d[(y * 2 * n + x * 2) * 2 + c] + d[(y * 2 * n + x * 2 + 1) * 2 + c] + d[((y * 2 + 1) * n + x * 2) * 2 + c] + d[((y * 2 + 1) * n + x * 2 + 1) * 2 + c]) / 4;
      d = q; n = h;
    } }, [["MIN_FILTER", "LINEAR_MIPMAP_LINEAR"], ["MAG_FILTER", "LINEAR"]]);

  // ---------- 行列（列優先） ----------
  const mat = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
  const axes = (yaw, pitch, roll = 0) => {
    const [cy, sy, cp, sp, cr, sr] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch), Math.cos(roll), Math.sin(roll)];
    const x = [cy, 0, sy], y = [sp * sy, cp, -sp * cy];
    return [sub(mul(x, cr), mul(y, sr)), add(mul(x, sr), mul(y, cr)), [-cp * sy, sp, cp * cy]];
  };
  const viewMat = (e, [x, y, z]) => new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]);
  const persp = (fov, asp, n = .05, f = 160) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };

  // ---------- テント1張りの、天井の高さとぶつかる所 ----------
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
  const body = (tent) => {
    const ceilFly = heights(tent.parts.fly, tent.parts.open), ceilInner = heights(tent.parts.inner);
    const ceilRaw = (x, z) => ceilFly[Math.round((z - Z0) / CELL) * NX + Math.round((x - X0) / CELL)];
    const inTent = (x, z) => tent.sd(x, z) < 0;
    const inRoom = (x, z) => { const [a, b] = tent.toModel(x, z), r = tent.room; return a > r.x0 + .05 && a < r.x1 && Math.abs(b) < r.half(a); };
    const ceilAt = (x, z, inner) => {
      if (!inTent(x, z)) return 9; const g = inner && inRoom(x, z) ? ceilInner : ceilFly; let m = 9;
      for (const [a, b] of [[0, 0], [.12, 0], [-.12, 0], [0, .12], [0, -.12]]) { const i = Math.round((x + a - X0) / CELL), j = Math.round((z + b - Z0) / CELL); if (i >= 0 && j >= 0 && i < NX && j < NZ) m = Math.min(m, g[j * NX + i]); }
      return m;
    };
    // 外の壁は床の輪郭どおり。入口のある辺だけ、入口の幅を空ける
    const door = tent.door, along = [-door.n[1], door.n[0]];
    const outer = (open) => tent.foot.flatMap((p, i) => {
      const q = tent.foot[(i + 1) % tent.foot.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], w = [door.at[0] - p[0], door.at[1] - p[1]], t = w[0] * u[0] + w[1] * u[1];
      if (!open || t < 0 || t > L || Math.abs(w[0] * u[1] - w[1] * u[0]) > .12) return [[...p, ...q]];
      const a = Math.max(0, t - door.half), b = Math.min(L, t + door.half); return [[...p, p[0] + u[0] * a, p[1] + u[1] * a], [p[0] + u[0] * b, p[1] + u[1] * b, ...q]];
    });
    const roomWalls = (() => { const [a, b, c, d] = tent.room.quad, g = tent.room.gap / tent.room.w0, m = (t) => [a[0] + (d[0] - a[0]) * t, a[1] + (d[1] - a[1]) * t]; return [[...a, ...b], [...b, ...c], [...c, ...d], [...a, ...m(.5 - g / 2)], [...m(.5 + g / 2), ...d]]; })();
    const SHUT = outer(false), OPEN = outer(true), walls = (open, inner) => [...(open ? OPEN : SHUT), ...(inner ? roomWalls : [])];
    const atDoor = (x, z) => { const a = x - door.at[0], b = z - door.at[1]; return Math.abs(a * along[0] + b * along[1]) < door.half - .06 && Math.abs(a * door.n[0] + b * door.n[1]) < .4; };
    return { ceilRaw, ceilAt, inTent, walls, atDoor };
  };
  // 中を見る立ち位置。living は食卓、bed は寝室を見渡せる所（ドーム型の living は null）
  const views = (tent) => {
    const r = tent.room, b = tent.w2([r.x0 + .37 + (r.lean ?? 0) * .9, -(r.w0 - .74)]), out = { living: null, bed: { x: b[0], z: b[1], yaw: 140 * Math.PI / 180 + tent.yaw, pitch: .42 } };
    if (!tent.dome) { const [tx, tz] = tent.set.table, x = Math.min(tx + 1.5, r.x0 - .42), z = tz + .85, p = tent.w2([x, z]); out.living = { x: p[0], z: p[1], yaw: Math.atan2(tx - x, z - tz) - .08 + tent.yaw, pitch: tent.set.two ? .32 : .20 }; }
    return out;
  };
  // 半径 R の人を、壁の線・箱・丸い物から押し出す
  const R = .20;
  const pushOut = (x, z, walls, boxes, rounds) => {
    const push = (px, pz, r) => { const dx = x - px, dz = z - pz, d = Math.hypot(dx, dz); if (d < r && d > 1e-6) { x = px + dx / d * r; z = pz + dz / d * r; } };
    for (const [a, b, c, d] of walls) { const t = clamp(((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)); push(a + (c - a) * t, b + (d - b) * t, R); }
    for (const [a, b, r] of rounds) push(a, b, r + R);
    for (const [a, b, w, h] of boxes) {
      const dx = x - a, dz = z - b;
      if (Math.abs(dx) < w && Math.abs(dz) < h) { if (w - Math.abs(dx) < h - Math.abs(dz)) x = a + Math.sign(dx || 1) * (w + R); else z = b + Math.sign(dz || 1) * (h + R); }
      else push(a + clamp(dx, -w, w), b + clamp(dz, -h, h), R);
    }
    return [x, z];
  };

  // ---------- 操作（キー、ドラッグ、スティック） ----------
  const controls = ({ canvas, stick, hint, cam, range, touch, start }) => {
    const keys = new Set(), push = { x: 0, y: 0 }, hideHint = () => hint.classList.add("is-off");
    hint.textContent = matchMedia("(pointer: coarse)").matches ? "左の丸で歩く、画面をなぞって見回す" : "W A S D か矢印キーで歩く、ドラッグで見回す";
    setTimeout(hideHint, 9000);
    const pts = new Map(); let pinch = 0;
    canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); pinch = 0; });
    canvas.addEventListener("pointermove", (e) => {
      const p = pts.get(e.pointerId); if (!p) return;
      const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); touch();
      if (pts.size === 2 && cam.orbit) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) cam.dist = clamp(cam.dist * pinch / d, ...range); pinch = d; return; }
      const k = cam.orbit ? .006 : -.0042; cam.yaw += dx * k; cam.pitch = cam.orbit ? clamp(cam.pitch + dy * k, .02, 1.0) : clamp(cam.pitch + dy * k, -1.3, 1.3);
    });
    for (const t of ["pointerup", "pointercancel"]) canvas.addEventListener(t, (e) => { pts.delete(e.pointerId); pinch = 0; });
    canvas.addEventListener("wheel", (e) => { e.preventDefault(); if (cam.orbit) { cam.dist = clamp(cam.dist * Math.exp(e.deltaY * .001), ...range); touch(); } }, { passive: false });
    const st = stick, knob = st.firstElementChild; let sid = null;
    const moveStick = (e) => { const r = st.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1; const d = Math.max(1, Math.hypot(x, y)); push.x = x / d; push.y = y / d; knob.style.transform = `translate(${push.x * 34}px,${push.y * 34}px)`; };
    st.addEventListener("pointerdown", (e) => { sid = e.pointerId; st.setPointerCapture(sid); moveStick(e); hideHint(); });
    st.addEventListener("pointermove", (e) => { if (e.pointerId === sid) moveStick(e); });
    for (const t of ["pointerup", "pointercancel"]) st.addEventListener(t, (e) => { if (e.pointerId === sid) { sid = null; push.x = push.y = 0; knob.style.transform = ""; } });
    addEventListener("keydown", (e) => { if (e.ctrlKey || e.metaKey || e.altKey || !/^(Key[WASD]|Arrow)/.test(e.code)) return; e.preventDefault(); start(); keys.add(e.code); hideHint(); });
    addEventListener("keyup", (e) => keys.delete(e.code)); addEventListener("blur", () => keys.clear());
    const has = (...k) => k.some((q) => keys.has(q)) ? 1 : 0;
    return { move: () => [has("KeyW", "ArrowUp") - has("KeyS", "ArrowDown") - push.y, has("KeyD", "ArrowRight") - has("KeyA", "ArrowLeft") + push.x] };
  };

  window.CampEngine = { programs, MAIN, DEPTH, textures, noiseTexture, mat, axes, viewMat, persp, body, views, pushOut, controls };
})();
