// Sets built only to be filmed: places somebody talks about, and nobody can walk to.
// Each stands on its own far out past the edge of the map, and is built the first time it is wanted.
// Measurements in films.js are from the middle of the set; ORIGIN is where that is in the world.
import * as T from '../vendor/three.min.js';

export const ORIGIN = [-150, 0, 176];
// what each one shows, and the mood it is lit with (moods are in scene.js)
export const STAGES = {
  parted: { sea: false, rain: false, mood: 'parted' }, street: { sea: false, rain: false, mood: 'parted' },
  wedding: { sea: false, rain: false, mood: 'wedding' }, bride: { sea: false, rain: false, mood: 'ash' },
  plane: { sea: true, rain: true, mood: 'squall' }, hall: { sea: false, rain: false, mood: 'hall' },
  road: { sea: false, rain: true, mood: 'road' }, verge: { sea: false, rain: false, mood: 'verge' },
  hill: { sea: true, rain: true, mood: 'hill' }, lookout: { sea: true, rain: true, mood: 'lookout' }, flock: { sea: true, rain: false, mood: 'flock' },
};

export function stages(kit, S, light) {
  const { mesh, box, cyl, ball, slab, K, rnd, pick, house, bake, extra, time, fogv, NOISE } = kit, PI = Math.PI, IRON = 0x2c3440, OAK = 0x5a3626, STONE = 0x9a9094, TRIM = 0xb8a070;
  let making = ''; const [OX, , OZ] = ORIGIN, built = {}, flash = { value: 0 };
  const lamp = (x, y, z, i, d, c = 0xffa04a) => light([OX + x, y, OZ + z, i, d, c, making]);
  const solid = (g, to, far) => { const m = bake(g); m.frustumCulled = !far; to.add(m); return m; };
  const FOG = 'float fg=1.-exp(-fogv.w*fogv.w*dd*dd);c=mix(c,fogv.rgb,fg);';

  // ---------- water standing on end. x runs along it, y up it, and it leans over whoever is underneath
  function wall(len, high) {
    const g = new T.PlaneGeometry(len, high, Math.round(len * 1.6), 18).translate(0, high / 2, 0);
    return new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { t: time, fogv, hi: { value: high } },
      vertexShader: `uniform float t,hi;varying vec2 p;varying vec3 w;varying float v;${NOISE}void main(){vec3 q=position;v=q.y/hi;float n=n2(vec2(q.x*.22,q.y*.3-t*.35)),m=n2(vec2(q.x*.8+3.,q.y*.7-t*.8));q.z+=n*1.5+m*.45+v*v*v*2.6;q.y+=smoothstep(.8,1.,v)*(n2(vec2(q.x*.7,t*.7))*1.7-.3+n2(vec2(q.x*2.3,t*1.3))*.6);p=q.xy;vec4 a=modelMatrix*vec4(q,1.);w=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}`,
      fragmentShader: `uniform float t,hi;uniform vec4 fogv;varying vec2 p;varying vec3 w;varying float v;${NOISE}void main(){vec2 s=floor(p*13.+.5)/13.;float dd=distance(cameraPosition,w);
        vec4 k=slab(vec2(s.x,s.y-t*1.1),vec2(.42,1.5),.0),b=slab(vec2(s.x+9.,s.y*.8-t*.5),vec2(1.3,2.4),.35);float n=n2(vec2(s.x*3.1,s.y*.55-t*1.9)),l=n2(vec2(s.x*.5,s.y*.32-t*.25));
        vec3 c=mix(vec3(.004,.020,.027),vec3(.016,.082,.088),smoothstep(.15,1.,v*.65+l*.5))*(.45+1.*k.z)*(.7+.6*b.z);float tm=abs(k.w);c*=tm>.74?vec3(.7,1.1,1.25):tm<.13?vec3(1.3,1.05,.9):vec3(1.);
        float f=smoothstep(.80,.96,v+n*.2-.05)+step(.8,n)*smoothstep(.25,.95,v)*.5+smoothstep(.09,.0,v)*(.35+.5*n);c+=vec3(.10,.17,.18)*min(f,1.);${FOG}gl_FragColor=vec4(c,1.);}` }));
  }
  // cloud, in the same strokes as everything else
  function cloud(w, h, x, y, z, seed, o = {}) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: time, fogv, flash, sd: { value: seed }, sz: { value: new T.Vector2(w, h) }, lo: { value: new T.Color(o.lo ?? 0x0d1520) }, up: { value: new T.Color(o.up ?? 0x34465a) }, cut: { value: o.cut ?? .5 }, a: { value: o.a ?? 1 }, sp: { value: o.speed ?? .25 } },
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform float t,sd,cut,flash,a,sp;uniform vec2 sz;uniform vec3 lo,up;varying vec2 u;${NOISE}void main(){vec2 p=(u-.5)*sz;p=floor(p*7.+.5)/7.;vec2 q=p*.16+vec2(sd+t*sp*.16,sd*1.7);float n=n2(q)*.55+n2(q*2.3)*.28+n2(q*5.1)*.17,e=smoothstep(0.,.3,u.x)*smoothstep(1.,.7,u.x)*smoothstep(0.,.35,u.y)*smoothstep(1.,.6,u.y);
        float d=n*e*1.25-cut*.62;if(d<0.)discard;vec4 k=slab(p*.55+vec2(t*sp*.3,sd),vec2(1.2,.4),.2);float top=smoothstep(.2,.9,u.y+(k.z-.5)*.5);vec3 c=mix(lo,up,top*top)*(.65+.7*k.z);c+=vec3(.20,.26,.38)*flash*(.2+.8*n);gl_FragColor=vec4(c,a*smoothstep(0.,.10,d));}` }));
    m.position.set(x, y, z); m.renderOrder = o.order ?? 1; return m;
  }
  const halo = (r, c, i = 1) => { const m = new T.Mesh(new T.PlaneGeometry(r * 2, r * 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { c: { value: new T.Color(c) }, i: { value: i } }, vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 c;uniform float i;varying vec2 u;void main(){float d=length(u);if(d>1.)discard;gl_FragColor=vec4(c*i*pow(1.-d,2.6),1.);}' })); m.renderOrder = 5; return m; };
  // a flock: two wings each, moved by hand
  function flock(n, colour, where) {
    const p = new Float32Array(n * 18), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: colour, side: T.DoubleSide })); m.frustumCulled = false;
    const b = Array.from({ length: n }, () => [rnd(), rnd(), rnd(), rnd() * 6, .8 + rnd() * .5]);
    m.fly = t => { b.forEach((q, i) => { const [x, y, z, a, s] = where(q, t), f = Math.sin(t * 9 * q[4] + q[3]) * (Math.sin(t * .6 + q[3]) > -.55 ? .75 : .12) + .12, c = Math.cos(a), d = Math.sin(a), w = s * .62, j = i * 18; // a: heading
      const put = (o, u, v, h) => { p[j + o] = x + u * c + v * d; p[j + o + 1] = y + h; p[j + o + 2] = z - u * d + v * c; };
      put(0, 0, .26 * s, 0); put(3, 0, -.24 * s, 0); put(6, w, -.16 * s, f * w); put(9, 0, .26 * s, 0); put(12, -w, -.16 * s, f * w); put(15, 0, -.24 * s, 0); }); g.attributes.position.needsUpdate = true; };
    return m;
  }

  // ---------- people and creatures
  const CLOTH = [0x6a4a3a, 0x4c4a3c, 0x7a3a30, 0x3e4a52, 0x8a7450, 0x54404a, 0x5e5a4c];
  function robe(root, x, z, s, face, c = pick(CLOTH)) { // somebody from a very old story
    const g = new T.Group(), d = new T.Color(c).multiplyScalar(.6).getHex(); g.position.set(x, 0, z); g.rotation.y = face; g.scale.setScalar(s); root.add(g);
    mesh(slab(.4, .62, 1.5, .28, .46), c, K.cloth, 0, .78, 0, g); mesh(slab(.24, .46, .26, .22, .3), d, K.cloth, 0, 1.6, 0, g); mesh(slab(.17, .25, .36, .2, .28), pick([c, 0xa09474, 0x8a8068, 0x7a4a3a]), K.cloth, 0, 1.92, -.02, g); mesh(box(.14, .18, .06), 0xb08060, 0, 0, 1.84, .15, g);
    const k = rnd(); if (k < .3) { mesh(box(.05, 2.2, .05), OAK, K.wood, .36, 1.1, .16, g); } else if (k < .5) { const m = mesh(box(.5, .4, .4), 0x8a7450, K.cloth, 0, 1.4, -.34, g); m.rotation.z = .2; } else if (k < .62) mesh(slab(.18, .26, .5, .2, .24), 0x9a8a70, K.cloth, 0, 1.3, .28, g);
    return g;
  }
  function beast(root, x, y, z, a, o) { // l long, h to the back, w wide; hd = [size, forward, up]
    const g = new T.Group(), { l, h, w, c, d = c, hd = [.26, .2, .3], legs = d, wool, horn, ear = .1, tail = .3 } = o; g.position.set(x, y, z); g.rotation.y = a; root.add(g); const b = h * .42;
    mesh(slab(l, l * .94, b, w, w * .84), c, wool ? K.cloth : 0, 0, h - b / 2, 0, g); if (wool) mesh(slab(l * .8, l, b * .5, w * .7, w), c, K.cloth, 0, h + b * .12, 0, g);
    for (const s of [-1, 1]) for (const f of [-1, 1]) mesh(slab(.075 * (1 + w), .055 * (1 + w), h - b + .06, .1, .07), legs, 0, f * l * .38, (h - b) / 2, s * w * .3, g);
    const n = mesh(slab(hd[0] * .8, hd[0] * 1.1, hd[2] + b * .6, w * .4, w * .55), c, wool ? K.cloth : 0, l / 2 + hd[1] * .35, h + hd[2] * .3, 0, g); n.rotation.z = -.45;
    const X = l / 2 + hd[1], Y = h + hd[2]; mesh(slab(hd[0], hd[0] * .8, hd[0] * .8, hd[0] * .75, hd[0] * .6), wool ? legs : c, 0, X, Y, 0, g); mesh(slab(hd[0] * .7, hd[0] * .6, hd[0] * .5, hd[0] * .45, hd[0] * .4), d, 0, X + hd[0] * .7, Y - hd[0] * .12, 0, g);
    for (const s of [-1, 1]) { const e = mesh(box(.05, ear, .06), d, 0, X - hd[0] * .3, Y + hd[0] * .4 + ear * .3, s * hd[0] * .36, g); e.rotation.x = s * .4; if (horn) { const q = mesh(box(.045, .62, .045), 0x9a8a68, 0, X - .1, Y + .42, s * .2, g); q.rotation.set(s * .5, 0, .25); for (const u of [.3, .55]) { const r = mesh(box(.035, .26, .035), 0x9a8a68, 0, X + .02, Y + .1 + u, s * (.12 + u * .32), g); r.rotation.set(s * .2, 0, -.6); } } }
    const q = mesh(slab(.05, .04, tail, .06, .05), d, 0, -l / 2 - .03, h - tail / 2, 0, g); q.rotation.z = -.2; return g;
  }
  const perch = (root, x, y, z, a, c = 0x14161c, s = 1) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = a; g.scale.setScalar(s); root.add(g); mesh(slab(.13, .1, .2, .17, .12), c, 0, 0, .13, 0, g); mesh(box(.1, .1, .11), c, 0, 0, .27, .05, g); mesh(box(.03, .03, .08), 0x8a7a50, 0, 0, .27, .13, g); const t = mesh(box(.08, .03, .2), c, 0, 0, .08, -.13, g); t.rotation.x = .4; };
  function tree(root, x, z, h, r, o = {}) { // crown in slabs of dark leaf
    const g = new T.Group(); g.position.set(x, o.y || 0, z); root.add(g); const B = o.bark ?? 0x4a382c; mesh(cyl(h * .025 + .07, h * .04 + .13, h, 9), B, K.wood, 0, h / 2, 0, g);
    for (let i = 0; i < (o.arms ?? 4); i++) { const a = i * 2.4 + x, m = mesh(cyl(.035, .08, h * .42, 6), B, K.wood, 0, 0, 0, g); m.position.set(Math.cos(a) * h * .11, h * (.72 + i * .07), Math.sin(a) * h * .11); m.rotation.set(Math.sin(a) * .8, 0, -Math.cos(a) * .8); }
    if (!o.bare) for (let i = 0; i < (o.n ?? 9); i++) { const a = i * 2.4, q = r * (.35 + rnd() * .5) * (i ? 1 : 0), s = r * (.5 + rnd() * .3), m = mesh(box(s * 1.3, s * .8, s * 1.2), pick(o.leaf || [0x2c3a26, 0x36442a, 0x24301f]), K.rock, Math.cos(a) * q, h + r * (rnd() * .8 - .1), Math.sin(a) * q, g); m.rotation.set(rnd() * .7, rnd() * 3, rnd() * .7); }
    return g;
  }
  function rope(root, a, b, n, sag, on = 1) { // bulbs on a wire
    const A = new T.Vector3(...a), B = new T.Vector3(...b); let p = null;
    for (let i = 0; i <= n; i++) { const t = i / n, q = new T.Vector3().lerpVectors(A, B, t); q.y = Math.max(.08, q.y - Math.sin(t * PI) * sag); if (p) { const m = mesh(box(.03, .03, p.distanceTo(q) + .02), 0x15130f, 0, 0, 0, 0, root); m.position.copy(p).add(q).multiplyScalar(.5); m.lookAt(root.localToWorld(q.clone())); } const lit = rnd() < on; mesh(box(.12, .15, .12), lit ? 0xffb850 : 0x2a2620, lit ? K.glow : 0, q.x, q.y - .1, q.z, root, 2.2); p = q; }
  }

  // ---------- the sets
  const make = {
    // that He once told a sea to stand up, and it stood
    parted(g, live) {
      const o = new T.Group(); mesh(box(15, .4, 110), 0x6c5e48, K.rock, 0, -.2, -40, o); for (let i = 0; i < 190; i++) { const x = rnd() * 12 - 6, w = .7 + rnd() * 1.8, h = .06 + rnd() * .1 + Math.max(0, Math.abs(x) - 2.8) * .12, m = mesh(box(w, h * 2, w * (.6 + rnd() * .5)), pick([0x7a6a50, 0x5e5240, 0x867458, 0x54503e]), K.rock, x, 0, 15 - rnd() * rnd() * 80, o); m.rotation.y = rnd() * 3; }
      for (let i = 0; i < 46; i++) { const s = rnd() < .5 ? -1 : 1, x = s * (3 + rnd() * 2.2), z = 14 - rnd() * 60, k = i % 4; if (k < 2) mesh(ball(.2 + rnd() * .4, 7, 5), 0x4c5148, K.rock, x, .3, z, o); else if (k === 2) for (let j = 0; j < 3; j++) { const m = mesh(box(.09, .7 + rnd() * .7, .16), 0x2c4030, K.cloth, x + j * .14, .5, z + rnd() * .3, o); m.rotation.set(rnd() * .8 - .4, 0, rnd() - .5); } else { const m = mesh(slab(.1, .07, .1, .5, .3), 0x9aa8b0, 0, x * .8, .36, z, o); m.rotation.set(0, rnd() * 3, 1.3); } }
      for (let i = 0; i < 7; i++) { const s = i < 4 ? -1 : 1, m = mesh(cyl(.07, .13, 2.6 - (i % 4) * .3, 6), OAK, K.wood, -4 + (i % 4) * .14 + (s > 0 ? 1.5 : 0), 1.1, -3 - (i % 4) * .9, o); m.rotation.z = s * -.34; } mesh(box(.24, .24, 4.4), OAK, K.wood, -3.3, .28, -4.3, o); // ribs of something that had already sunk
      solid(o, g);
      for (const s of [-1, 1]) { const w = wall(104, 13); w.position.set(s * 6.4, 0, -34); w.rotation.y = -s * PI / 2; g.add(w); }
      const end = mesh(box(8.4, 15, .4), 0xf4e6c8, K.glow, 0, 7, -84, null, 2.6); g.add(end); const h = halo(24, 0xd8c8a0, .42); h.position.set(0, 5, -70); g.add(h);
      const packs = [0, 1, 2, 3].map(i => { const q = new T.Group(); for (let j = 0; j < 13; j++) { const r = (j / 3 | 0) + rnd() * .7; robe(q, (j % 3 - 1) * 1.55 + rnd() * 1.1 - .55 + (i % 2) * .3, -i * 10.5 - r * 2.3 - (i ? 0 : .6), j % 6 === 4 ? .62 : .9 + rnd() * .16, PI + rnd() * .7 - .35); } const m = solid(q, g); return m; });
      { const q = new T.Group(); beast(q, 1.9, 0, 1.4, PI / 2 + .1, { l: 1.05, h: 1, w: .42, c: 0x6a5a4a, hd: [.26, .26, .3], ear: .26 }); mesh(box(.5, .5, .9), 0x8a6a44, K.cloth, 1.9, 1.1, 1.4, q); packs.push(solid(q, g)); }
      lamp(0, 5, -12, 15, 14, 0xe8d8b0); lamp(0, 3.4, 5, 7, 9, 0x7ab8c8); lamp(-3.6, 5, -3, 8, 8, 0x5ab0b8); lamp(3.6, 5, -6, 8, 8, 0x5ab0b8);
      return t => packs.forEach((m, i) => { m.position.z = -t * .42; m.position.y = .22 + Math.abs(Math.sin(t * 2.3 + i * 1.3)) * .06; m.rotation.z = Math.sin(t * 2.3 + i) * .006; });
    },
    // ...by Friday. On your street
    street(g) {
      const o = new T.Group(); mesh(box(5.6, .4, 90), 0x4e4e58, K.flag, 0, -.2, -30, o); for (const s of [-1, 1]) { mesh(box(1.9, .5, 90), 0x6a6670, K.flag, s * 3.6, -.12, -30, o); mesh(box(.2, .56, 90), 0x8a8478, K.quay, s * 2.7, -.12, -30, o); } for (let i = 0; i < 22; i++) mesh(box(.14, .02, 1.5), 0xb8b098, 0, 0, .01, 12 - i * 3.4, o);
      const row = new T.Group(), row2 = new T.Group(); row2.rotation.y = PI; o.add(row, row2); const C = [0x6b5148, 0x51605c, 0x5a4a45, 0x4b5a5c];
      for (let i = 0; i < 9; i++) for (const q of [row, row2]) { const z = q === row ? 6 - i * 6.4 : -12 + i * 6.4, top = 5 + (i * 7 % 3) * .5; house(q, -8, z, 3.5, 5.6, top, C[(i + (q === row ? 0 : 2)) % 4], 'gable', 0, .34); mesh(box(.12, 1.9, 1), pick([0x2c4a44, 0x7a2a26, 0x2a3a5a]), K.wood, -4.42, 1.15, z + 1.5, q); mesh(box(.5, .24, 1.3), TRIM, K.quay, -4.2, .2, z + 1.5, q); mesh(box(.08, .16, .7), 0xffb050, K.glow, -4.38, 2.3, z + 1.5, q, i % 3 ? .4 : 1.6); }
      for (const [x, z] of [[-3.1, 3], [3.1, -6], [-3.1, -15], [3.1, -25]]) { mesh(cyl(.06, .1, 3.4, 8), IRON, 0, x, 1.7, z, o); mesh(box(.3, .42, .3), 0xffa040, K.glow, x, 3.5, z, o, 2.4); mesh(new T.ConeGeometry(.34, .28, 4), IRON, 0, x, 3.84, z, o); }
      for (const [x, z, c] of [[1.9, -1.4, 0x3a5a6a], [-1.9, -9.6, 0x8a6a34], [1.9, -18, 0x7a2a26]]) { mesh(box(1.3, .5, 2.9), c, 0, x, .56, z, o); mesh(slab(.95, 1.2, .5, 1.4, 1.9), c, 0, x, 1.04, z, o); mesh(box(1.12, .32, 1.6), 0x101a24, K.glass, x, 1.02, z, o, .3); for (const a of [-1, 1]) for (const b of [-1, 1]) mesh(cyl(.28, .28, .2, 12).rotateZ(PI / 2), 0x14161c, 0, x + a * .6, .3, z + b * .9, o); for (const a of [-.44, .44]) mesh(box(.26, .14, .06), 0x8a2420, K.glow, x + a, .62, z + 1.46, o, .5); }
      mesh(cyl(.26, .28, .9, 14), 0x4a5058, 0, -3.4, .55, -2.6, o); mesh(cyl(.3, .3, .1, 14), 0x5a6068, 0, -3.4, 1.03, -2.6, o); solid(o, g);
      for (const s of [-1, 1]) { const w = wall(100, 15); w.position.set(s * 8.6, 0, -32); w.rotation.y = -s * PI / 2; g.add(w); } const h = halo(17, 0x9ab4b8, .34); h.position.set(0, 6, -58); g.add(h);
      const a = extra('woman2'), b = extra('protester'); a.position.set(-.5, 0, .6); a.rotation.y = PI - .1; b.position.set(.22, 0, .5); b.scale.setScalar(.66); b.rotation.y = PI + .2; g.add(a, b); const c = new T.Group(); mesh(box(.26, .62, .8), 0x6a4430, K.wood, -1.12, .36, .6, c); mesh(box(.07, .1, .3), IRON, 0, -1.12, .72, .6, c); solid(c, g);
      lamp(-2.6, 3.7, 3.2, 13, 8); lamp(2.6, 3.7, -6, 13, 8); lamp(-2.6, 3.7, -15, 13, 8); lamp(0, 7, -9, 10, 12, 0x5ab0b8); lamp(.3, 4, 4, 6, 8, 0x8ac0d0);
      return t => { a.head.rotation.x = b.head.rotation.x = -.34; a.head.rotation.y = Math.sin(t * .5) * .3 + .2; b.head.rotation.y = -.5 + Math.sin(t * .7) * .2; a.body.scale.y = 1 + Math.sin(t * 1.7) * .01; };
    },
    wedding(g, live) { return yard(g, false); },
    bride(g, live) { return yard(g, true); },
    // the aeroplane
    plane(g) {
      const o = liner(); g.add(o);
      g.add(cloud(260, 34, -6, 25, -62, 3.1, { cut: .34, up: 0x4a6078, order: 1 }), cloud(220, 24, 16, 14, -50, 8.4, { cut: .5, order: 1 }), cloud(70, 16, -18, 9, -44, 5.7, { cut: .52, order: 1, speed: .4 }), cloud(46, 7, 12, 9.6, -16, 1.3, { cut: .7, a: .6, order: 4, speed: 1.3 }));
      const fork = new T.Group(), mat = new T.MeshBasicMaterial({ color: 0xffffff, fog: false }); mat.color.setRGB(2.2, 2.5, 3.2); g.add(fork);
      const strike = (x, y, z, tx, ty, w, deep) => { const n = Math.max(3, Math.round(Math.abs(y - ty) / 1.3)); let a = [x, y]; for (let i = 1; i <= n; i++) { const t = i / n, b = [x + (tx - x) * t + (i < n ? (rnd() - .5) * 1.7 : 0), y + (ty - y) * t], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = new T.Mesh(box(w, L + w * .6, w), mat); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z); m.rotation.z = -Math.atan2(b[0] - a[0], b[1] - a[1]); fork.add(m); if (deep && rnd() < .55) strike(b[0], b[1], z, b[0] + (rnd() - .5) * 9, b[1] - 2 - rnd() * 4, w * .5, 0); a = b; } };
      strike(3.5, 34, -26, -.6, 15.2, .17, 1); strike(-.8, 14.6, -26, -4, 0, .13, 1);
      const bits = [0, 1, 2, 3, 4, 5].map(i => { const m = mesh(box(.2, .2, .2), i % 2 ? 0xff8a3a : 0xffb060, K.glow, 0, 0, 0, null, 2.6 - i * .2); g.add(m); return m; }), HIT = 3.1; let tr = null;
      lamp(-1, 17, -20, 5, 12, 0x8ab0e0);
      return (t, quiet) => {
        const s = t - HIT, on = s < 0, x = -9 + t * 2.5; o.position.set(on ? x : -9 + HIT * 2.5 + s * 1.7, 15 + Math.sin(t * .8) * .14 - (on ? 0 : s * s * .75), -26); o.rotation.set(on ? Math.sin(t * 1.1) * .03 : -s * .16, .16, on ? .05 : -s * .13); o.lit.visible = on || s < .9 && Math.sin(s * 60) > .2; o.visible = s < 3.2;
        fork.visible = s > 0 && s < .5 && (s < .16 || s > .25 && s < .4); const f = s > 0 ? Math.max(Math.exp(-s * 5), s > .25 ? .7 * Math.exp(-(s - .25) * 4) : 0) : t < .5 ? .25 * Math.exp(-t * 7) : 0, g2 = s > 5 ? .22 * Math.exp(-((s - 5) % 6) * 5) : 0; flash.value = Math.max(f, g2) * (quiet ? .25 : 1);
        bits.forEach((m, i) => { const q = s - 1.5 - i * .22; m.visible = q > 0 && q < 5.6; if (m.visible) { m.position.set(2.6 + i * .8 + q * (1.1 - i * .34), Math.max(.1, 12.4 - q * (.7 + i * .06) - q * q * .33), -27 - i * .5); m.scale.setScalar(Math.max(.1, 1 - q * .15)); if (m.position.y <= .11) m.visible = false; } });
        return flash.value;
      };
    },
    hall(g) {
      const o = new T.Group(), M = 0x5a6470, DK = 0x22262e; for (let x = -12; x < 12; x++) for (let z = -4; z < 6; z++) mesh(box(1.98, .3, 1.98), (x + z) % 2 ? 0x4c535c : 0x565e68, 0, x * 2 + 1, -.15, z * 2 + 1, o);
      mesh(box(48, .7, .5), DK, K.quay, 0, .35, -8, o); mesh(box(48, 1.2, .6), DK, K.quay, 0, 8.4, -8, o); for (let i = -11; i <= 11; i++) mesh(box(.16, 8, .3), M, 0, i * 2.2, 4, -8, o); for (const y of [3.1, 5.6]) mesh(box(48, .1, .24), M, 0, 0, y, -8, o); for (const x of [-9.4, 9.4]) mesh(cyl(.5, .55, 9, 18), 0x767a80, K.quay, x, 4.5, -5.4, o);
      // outside: the apron, wet, with its lights
      mesh(box(120, .3, 90), 0x2a303a, K.flag, 0, -1.6, -54, o); for (let i = 0; i < 30; i++) for (const [z, c, e] of [[-34, 0x5a8aff, 2], [-44, 0xffd890, 2.4]]) mesh(box(.2, .2, .2), c, K.glow, -58 + i * 4, -1.2, z, o, e); for (let i = 0; i < 9; i++) mesh(box(6 + rnd() * 9, 2 + rnd() * 3, 3), 0x161c26, 0, -46 + i * 12, .2, -84, o); for (let i = 0; i < 26; i++) mesh(box(.3, .24, .1), pick([0xffb860, 0xff8a40, 0x8ab0e8]), K.glow, -46 + rnd() * 96, -.4 + rnd() * 2.6, -82.4, o, 1.3);
      // seats, in their rows; nobody else on them
      const seat = (x, z, a) => { const q = new T.Group(); q.position.set(x, 0, z); q.rotation.y = a; o.add(q); mesh(box(.66, .09, .62), 0x2c3a4c, K.cloth, 0, .56, .02, q); const b = mesh(box(.66, .74, .09), 0x2c3a4c, K.cloth, 0, .98, -.33, q); b.rotation.x = -.14; mesh(box(.06, .06, .6), M, 0, .38, .8, 0, q); };
      const bench = (x0, n, z, a) => { for (let i = 0; i < n; i++) seat(x0 + i * .78, z, a); mesh(box(n * .78, .08, .1), M, 0, x0 + (n - 1) * .39, .46, z, o); for (const i of [0, n - 1]) mesh(box(.08, .46, .6), M, 0, x0 + i * .78, .23, z, o); }; bench(-2.34, 7, -2.4, 0); bench(4.7, 7, -2.4, 0); bench(-9.4, 7, -2.4, 0); bench(-7, 5, 2.6, PI); bench(3.6, 6, 2.6, PI);
      // the board: rows of places
      mesh(box(6.2, 2.3, .3), 0x0c0e12, 0, 0, 4.85, -4.6, o); for (const x of [-2.4, 2.4]) mesh(box(.07, 2.6, .07), M, 0, x, 7.6, -4.6, o); for (let r = 0; r < 6; r++) { let x = -2.8; for (const [w, c] of [[.5, 0xffb040], [1.5 + rnd() * .9, 0xffb040], [.5, 0xffb040], [.9, r === 2 ? 0xff4a30 : 0x9ab8a0]]) { let u = 0; while (u < w) { const q = .1 + rnd() * .18; mesh(box(q, .13, .05), c, K.glow, x + u + q / 2, 5.71 - r * .33, -4.44, o, 1.1); u += q + .06; } x += w + .35 + (w > 1 ? 2.4 - w : 0); } }
      for (let i = -3; i <= 3; i++) mesh(box(3, .08, .24), 0xb8d0e8, K.glow, i * 5, 8.7, -1, o, i % 2 ? .5 : 1.3);
      const bag = (x, z, a, w, h, c) => { const q = new T.Group(); q.position.set(x, 0, z); q.rotation.y = a; o.add(q); mesh(box(w, h, .32), c, K.cloth, 0, h / 2 + .08, 0, q); mesh(box(w * .4, .05, .06), IRON, 0, 0, h + .2, 0, q); for (const s of [-1, 1]) { mesh(box(.04, .16, .04), IRON, 0, s * w * .19, h + .13, 0, q); mesh(box(.05, h, .34), 0x6a5a48, 0, s * w * .28, h / 2 + .08, 0, q); } }; bag(-1.9, -1.1, .3, .78, .95, 0x5a3430); bag(2.7, -1.5, -.2, .66, .8, 0x3a4a44); bag(3.1, -.75, .5, .44, .5, 0xa8843c);
      solid(o, g);
      const sit = (k, x, z, a, s = 1, y = 0) => { const p = extra(k, true); p.position.set(x, .05 + y, z); p.rotation.y = a; p.scale.setScalar(1.1 * s); g.add(p); return p; };
      const ma = sit('woman2', .02, -2.3, .12), pa = sit('man2', 1.58, -2.3, -.16), big = sit('sign2', .82, -2.36, .05, .72, .19); // the younger one is lying down, head in her lap
      const kid = extra('kid'); kid.scale.setScalar(.6); kid.rotation.set(0, 0, PI / 2 - .06); kid.position.set(-.1, .92, -2.12); g.add(kid);
      const rug = new T.Group(); { const r = mesh(box(1.05, .2, .5), 0x7a3a36, K.cloth, -.72, .86, -2.12, rug); r.rotation.z = .04; for (const x of [-.4, .1]) mesh(box(.08, .21, .51), 0xb89a60, K.cloth, -.75 + x, .862, -2.12, rug); } solid(rug, g);
      const p = liner(); p.scale.setScalar(1.7); g.add(p);
      lamp(.4, 4, .8, 21, 9, 0xb4cce4); lamp(-5, 5, -2, 9, 9, 0x88a8d0); lamp(6, 5, -2, 9, 9, 0x88a8d0); lamp(0, 4.2, -2.6, 4, 6, 0xffb050); lamp(-10, 5, 0, 7, 9, 0x88a8d0); lamp(11, 5, 0, 7, 9, 0x88a8d0);
      return t => { const k = Math.max(0, t - 1); p.position.set(18 - k * 3.4 - k * k * .16, .6 + Math.max(0, k - 2.2) ** 2 * .16, -40); p.rotation.set(0, PI, Math.min(.24, Math.max(0, k - 2) * .07)); p.visible = k < 14;
        pa.body.rotation.x = .3 + Math.sin(t * 1.2) * .01; pa.head.rotation.set(.3, .5, 0); ma.head.rotation.set(.45, -.35 + Math.sin(t * .4) * .06, 0); ma.body.rotation.x = .1; ma.body.scale.y = 1 + Math.sin(t * 1.6) * .008; big.body.rotation.z = -.2; big.head.rotation.set(.3, 0, -.24); kid.body.scale.y = 1 + Math.sin(t * 2) * .012; };
    },
    road(g) {
      const { roll, car, rows } = lane(g, true), eyes = new T.Group(), hl = [-.62, .62].map(x => { const m = mesh(box(.34, .26, .1), 0xfff0d0, K.glow, x, .72, 0, null, 3.4); const h = halo(5, 0xffe0b0, 1); h.position.set(x, .72, .2); eyes.add(m, h); return h; }), big = halo(16, 0xffc890, .8); big.position.set(0, .9, .3); eyes.add(big); g.add(eyes);
      lamp(0, 2.2, 6.6, 1.6, 5, 0xd03020); lamp(-3, 4, 2, 4, 9, 0x6a8ab8);
      return t => { roll.position.z = (t * 9) % 6; rows.position.z = (t * 9) % 12; car.position.y = Math.sin(t * 13) * .008 + Math.sin(t * 4) * .012; const d = 100 * Math.exp(-t / 4.2) + 15; eyes.position.set(.55 - Math.exp(-t / 5) * 1.5, 0, 1.5 - d); const k = 30 / d; hl.forEach(h => { h.material.uniforms.i.value = .35 + k * .8; h.scale.setScalar(.45 + d * .012); }); big.material.uniforms.i.value = k * k * .34; big.scale.setScalar(.5 + k * .5); };
    },
    verge(g) {
      lane(g, false); const o = new T.Group(), X = -4.15, Z = -.66; mesh(cyl(.17, .07, .42, 8), 0xccd0d0, K.cloth, X + .42, .98, Z + .36, o).rotation.z = -.2; for (let i = 0; i < 13; i++) mesh(box(.1, .1, .1), pick([0xd8d0c0, 0xc88a8a, 0xb84a50, 0xd8b060]), K.cloth, X + .47 + (rnd() - .5) * .3, 1.3 + rnd() * .2, Z + .38 + (rnd() - .5) * .26, o).rotation.y = rnd() * 3; for (let i = 0; i < 6; i++) mesh(box(.04, .16, .04), 0x3a5a34, 0, X + .46 + (rnd() - .5) * .2, 1.18, Z + .38 + (rnd() - .5) * .2, o); mesh(cyl(.35, .36, .07, 12), 0x8a3a34, 0, X, 1.0, Z, o);
      for (const [x, z, c] of [[.75, .7, 0xd8d0c0], [1.05, .35, 0xd8b060]]) { const m = mesh(cyl(.16, .03, .6, 7), 0xb8b09c, K.cloth, X + x, .2, Z + z, o); m.rotation.set(1.35, x, .4); for (let i = 0; i < 6; i++) mesh(box(.1, .1, .1), c, K.cloth, X + x + (rnd() - .5) * .28 - .1, .26, Z + z + .3 + (rnd() - .5) * .2, o); }
      for (const [x, z, h] of [[.32, .95, .24], [.56, 1.06, .18]]) { mesh(cyl(.09, .08, h, 9), 0x8a3a2a, K.glow, X + x, h / 2 + .08, Z + z, o, .5); mesh(box(.05, .09, .05), 0xffc060, K.glow, X + x, h + .13, Z + z, o, 3); } solid(o, g);
      lamp(X + 1.1, .9, Z + 1.4, 3, 4.4, 0xffb468); lamp(X + 2.2, 3, Z + 3, 5, 6, 0xa8bccc); lamp(2, 5, 4, 5, 10, 0x6a8ab8); return () => { };
    },
    // the whole city, from the rail at the top of the light. Built small, so that it is a long way off. The sea is wherever films.js or main.js puts it
    lookout(g) {
      const o = new T.Group(), f = new T.Group(), up = z => { const d = -z - 17; return d < 0 ? -1 : .24 + d * .052 + Math.max(0, d - 22) ** 1.35 * .075; }, C = [0x5a4a45, 0x4b5a5c, 0x6b5148, 0x51605c, 0x5c5660, 0x7a6450], RF = [0x5e3a3c, 0x3d4660, 0x54404f, 0x4a3a3a];
      // the land it stands on, in long steps going up from the front
      for (let i = 0; i < 30; i++) for (let j = -9; j < 10; j++) { const z = -17.5 - i * 2.6 - Math.max(0, Math.abs(j + .5) - 5) ** 1.5 * 1.6, h = up(-17.5 - i * 2.6) * (1 + .16 * Math.sin(j * 1.7 + i * .35)) - Math.max(0, Math.abs(j) - 5) * .1 * (i / 9); if (i < 19) mesh(box(14.4, h + 3, 2.9), pick([0x3c4038, 0x44443e, 0x383e3c]), K.rock, j * 14, h / 2 - 1.5, z - 1.3, o); else for (let q = -2; q < 3; q++) { const X = j * 14 + q * 2.8, H = h + (i - 18) * .22 * (Math.sin(X * .11 + 1) * 1.6 + Math.sin(X * .37 + i) * .7 + Math.sin(X * 1.3) * .3); mesh(box(2.9, H + 3, 2.9), pick([0x363c34, 0x3c4038, 0x343a38]), K.rock, X, H / 2 - 1.5, z - 1.3, o); } } mesh(box(118, 1.1, .5), 0x8a8070, K.quay, -2, -.2, -17.2, o); // the harbour wall
      // houses along the contours, thinning out as the hill gets steeper
      const win = (x, y, z, c = 0xffa048, e = 1.5, w = .11, h = .16) => mesh(box(w, h, .03), c, K.glow, x, y, z, o, e);
      for (let row = 0; row < 19; row++) { const z = -18.6 - row * 2.35, y = up(z), far = row / 19; for (let x = -66 - row; x < 66 + row;) { const w = 1.1 + rnd() * 1.5, d = 1.2 + rnd() * .5, h = (1.1 + rnd() * 1.1 + (row > 2 && row < 9 && rnd() < .16 ? 1.6 : 0)) * (1 - far * .15); if (rnd() < .1 + far * .4 + Math.max(0, Math.abs(x) - 44) * .03 || Math.abs(x + 9.6 - row * .34) < 1.1 || Math.hypot(x - 8, z + 39) < 6.4) { x += w * .7; continue; }
        const c = pick(C), X = x + w / 2; mesh(box(w, h, d), c, K.brick, X, y + h / 2, z, o); if (rnd() < .8) { const rh = .42 + rnd() * .3, s = new T.Shape(); s.moveTo(-d / 2 - .06, 0); s.lineTo(d / 2 + .06, 0); s.lineTo(0, rh); s.closePath(); const q = new T.ExtrudeGeometry(s, { depth: w + .08, bevelEnabled: false }); q.translate(0, 0, -(w + .08) / 2); q.rotateY(PI / 2); mesh(q, pick(RF), K.tile, X, y + h, z, o); } else mesh(box(w + .08, .12, d + .08), 0x6a6458, 0, X, y + h + .04, z, o);
        for (let a = .28; a < h - .15; a += .46) for (let b = .28; b < w - .12; b += .42) if (rnd() < (row < 2 ? .16 : .36 - far * .12)) win(x + b, y + a + .1, z + d / 2 + .02, rnd() < .86 ? pick([0xff9a40, 0xffb458, 0xffc878]) : 0x9ac4f0, .9 + rnd() * .9); x += w + (rnd() < .2 ? .7 : .06); } }
      // his church, up on its hill, with the door still lit
      { const c = new T.Group(); c.position.set(8, up(-39) + .5, -39); c.scale.setScalar(1.6); o.add(c); mesh(box(6.4, 1.6, 5), 0x44443e, K.rock, 0, -.6, 0, c); mesh(box(4, 2, 2.4), 0x958c92, K.quay, 0, 1.4, 0, c); const s = new T.Shape(); s.moveTo(-1.4, 0); s.lineTo(1.4, 0); s.lineTo(0, 1.6); s.closePath(); const q = new T.ExtrudeGeometry(s, { depth: 4.2, bevelEnabled: false }); q.translate(0, 0, -2.1); q.rotateY(PI / 2); mesh(q, 0x3f4866, K.tile, 0, 2.4, 0, c); mesh(box(1.3, 4.2, 1.3), 0x958c92, K.quay, -1.6, 2.5, 1, c); mesh(new T.ConeGeometry(1.02, 2.4, 4).rotateY(PI / 4), 0x3f4866, K.tile, -1.6, 5.8, 1, c); mesh(box(.07, .8, .07), 0xffc060, K.glow, -1.6, 7.3, 1, c, 1.3); mesh(box(.42, .07, .07), 0xffc060, K.glow, -1.6, 7.4, 1, c, 1.3); for (const x of [-.4, .5, 1.4]) mesh(box(.34, .9, .06), pick([0xff5a3a, 0xffa23a, 0x5a9ad8]), K.glow, x, 1.6, 1.24, c, 1.1); mesh(box(.4, .7, .06), 0xffb050, K.glow, -1.6, .9, 1.68, c, 1.8); }
      // street lamps, and the road out: everybody who has a car, going up it nose to tail
      for (let i = 0; i < 60; i++) { const z = -18 - (i / 60) ** 1.2 * 42, x = -9.6 + (-z - 18.6) / 2.35 * .34; if (i % 3 === 0) mesh(box(.07, .1, .07), 0xffc070, K.glow, x - .7, up(z) + .8, z, o, 2.4); } const road = []; for (let i = 0; i < 74; i++) { const u = i / 74, z = -30 - u * 62, x = -9 + Math.sin(u * 7.2) * (5 + u * 16) + u * 9; road.push([x, up(z) + .22, z]); mesh(box(.9, .1, 1.2), 0x2c3036, 0, x, up(z) + .1, z, o).rotation.y = Math.cos(u * 7.2) * .9; } const tail = new T.Group(); road.forEach(([x, y, z], i) => { if (i % 7 === 3 || i < 16) return; for (const s of [-.13, .13]) mesh(box(.13, .12, .05), 0xff2a18, K.glow, x + s, y + .12, z + .5, tail, 3.4); }); const T1 = solid(tail, g, 1);
      // the front: boats, sheds, a crane that has stopped, and water at the bottom step
      for (let i = 0; i < 16; i++) { const x = -40 + i * 5.2 + rnd() * 3; mesh(box(1.1, .22, .42), pick([0x7c2c24, 0x2f5a6a, 0x4a5a7c]), K.wood, x, .08, -15.6 + rnd() * 1.6, f).rotation.y = rnd(); mesh(cyl(.02, .03, 1.1, 5), OAK, 0, x, .6, -15.6, f); } const boats = solid(f, g, 1);
      { const q = new T.Group(); q.position.set(27, 0, -18); o.add(q); for (const s of [-.6, .6]) mesh(box(.16, 6, .16), 0x8a4a34, 0, s, 3, 0, q); for (let i = 0; i < 6; i++) mesh(box(1.3, .08, .08), 0x8a4a34, 0, 0, .8 + i, 0, q).rotation.z = i % 2 ? .6 : -.6; const a = mesh(box(6.4, .2, .3), 0x8a4a34, 0, -1.8, 6, 0, q); a.rotation.z = -.12; mesh(box(.12, .12, .12), 0xff3020, K.glow, -4.9, 6.6, 0, q, 3); } for (let i = 0; i < 7; i++) mesh(box(3, .9, 1.6), pick([0x4c4a4a, 0x5a4038]), K.wood, -46 + i * 5.4, .5, -18, o); for (const x of [-30, -6, 12, 34]) { mesh(box(.6, .5, 7), 0x7a7264, K.quay, x, -.05, -14, o); mesh(box(.09, .16, .09), 0x60ff90, K.glow, x, .5, -10.8, o, 1.8); }
      // smoke over the middle of the town, where they were shouting
      const smoke = [cloud(13, 15, -17, 9.5, -33, 5.2, { cut: .5, lo: 0x1a1512, up: 0x4a3a30, a: .75, order: 3, speed: .7 }), cloud(9, 11, 30, 8.6, -38, 8.8, { cut: .54, lo: 0x15151a, up: 0x3a3a40, a: .6, order: 3, speed: .6 })]; for (const [x, z] of [[-17.6, -29.2], [-16.8, -29.4], [30, -34]]) mesh(box(.5, .3, .4), 0xff7a28, K.glow, x, up(z) + .5, z, o, 2.4);
      solid(o, g, 1);
      // and behind everything, in the haze, high ground
      const ridge = (pts, z, c, seed) => { const s = new T.Shape(); s.moveTo(pts[0][0], -6); for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c1, d] = pts[i + 1]; for (let k = 0; k < 7; k++) { const t = k / 7; s.lineTo(a + (c1 - a) * t, b + (d - b) * t + (k ? (Math.sin(seed + i * 5.1 + k * 2.3) + Math.sin(seed * 2 + k * 5.7 + i)) * .7 : 0)); } } s.lineTo(...pts.at(-1)); s.lineTo(pts.at(-1)[0], -6); const m = new T.Mesh(new T.ShapeGeometry(s), new T.ShaderMaterial({ uniforms: { c: { value: new T.Color(c) }, fogv }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform vec3 c;uniform vec4 fogv;varying vec2 p;${NOISE}void main(){vec2 s=floor(p*3.+.5)/3.;vec4 k=slab(s*.22+${seed.toFixed(1)},vec2(1.3,.42),.9);float snow=smoothstep(33.,44.,p.y+k.z*9.);vec3 q=c*(.72+.5*k.z)+vec3(.020,.027,.036)*snow*(.5+k.z);gl_FragColor=vec4(mix(q,fogv.rgb,.34+.5*smoothstep(26.,6.,p.y)),1.);}` })); m.position.z = z; g.add(m); };
      ridge([[-230, 14], [-150, 24], [-96, 40], [-60, 33], [-26, 52], [-7, 63], [16, 49], [44, 38], [78, 46], [130, 26], [230, 16]], -176, 0x1f3040, 1.7); ridge([[-170, 9], [-96, 17], [-50, 13], [-6, 21], [40, 15], [84, 23], [170, 10]], -132, 0x182734, 4.2);
      g.add(cloud(330, 34, 0, 62, -170, 3.6, { cut: .34, up: 0x3c5064, lo: 0x131d28 }), cloud(210, 12, 30, 31, -150, 7.3, { cut: .5, up: 0x4a6074, lo: 0x22313e, a: .7, speed: .5 }));
      // the rail, and the wet plates under his feet
      { const q = new T.Group(); for (let i = 0; i < 25; i++) { const a = -2.7 + i * .225, x = Math.sin(a) * 1.5, z = -Math.cos(a) * 1.5; mesh(box(.045, 1.05, .045), IRON, 0, x, 9.42, z, q); } for (const y of [9.95, 9.5]) { const m = mesh(new T.TorusGeometry(1.5, .032, 6, 90, 5.6).rotateX(PI / 2), 0x3a4450, 0, 0, y, 0, q); m.rotation.y = PI / 2 + 2.8; } solid(q, g, 1); }
      lamp(0, 11.4, .6, 5, 5, 0xffc070); lamp(8, 8.5, -33, 30, 12); lamp(-9, 3.4, -20, 15, 14); lamp(12, 3, -20, 13, 13); lamp(-30, 3, -21, 12, 13); lamp(34, 3, -21, 12, 13); lamp(-17, 5, -28, 16, 9, 0xff7a30);
      const surf = [0, 1, 2, 3].map(i => { const m = new T.Mesh(new T.PlaneGeometry(170, 2.6).rotateX(-PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: time, k: { value: 0 }, sd: { value: i * 7.3 } }, vertexShader: 'varying vec2 u;void main(){u=vec2(position.x,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform float t,k,sd;varying vec2 u;${NOISE}void main(){float x=floor(u.x*15.)/15.,y=floor(u.y*36.)/36.,n=n2(vec2(x*.3+sd,t*.35))*.7+n2(vec2(x*1.4+sd,t*.6))*.3,f=n2(vec2(x*4.2+sd,y*5.-t*1.6)),d=y-.25-n*.55;float l=(smoothstep(.10,.0,abs(d))+.55*smoothstep(-.32,.0,d)*step(d,0.)*step(.52,f))*step(.3,f)*smoothstep(.12,.4,n2(vec2(x*.12+sd*3.,t*.1)));if(l*k<.1)discard;gl_FragColor=vec4(vec3(.085,.125,.145)*(.6+f),l*k*.85);}` })); m.renderOrder = 2; g.add(m); return m; }), spr = Array.from({ length: 46 }, () => { const m = mesh(box(.16, .16, .16), 0x8a9aa4, K.glow, 0, -9, -16.6, null, .16); g.add(m); return { m, x: 0, l: 9, v: 0, w: 0 }; }); let hit = 0, q0 = 0;
      const gulls = flock(16, 0x9aa8b2, (q, t) => { const a = q[0] * 6.28 + t * (.12 + q[1] * .1), R = 6 + q[2] * 12; return [Math.cos(a) * R, 5 + q[1] * 5, -17 + Math.sin(a) * R * .5, -a, .42]; }); g.add(gulls);
      return t => { boats.position.y = Math.sin(t * .9) * .05; T1.position.y = Math.sin(t * 1.7) > .97 ? -.05 : 0; gulls.fly(t);
        const L = .3; surf.forEach((m, i) => { const u = (t * .085 + i / 4) % 1; m.position.set(Math.sin(i * 3 + Math.floor(t * .085 + i / 4) * 2) * 9, L + .09, -2 - u * 15.6); m.material.uniforms.k.value = Math.min(1, u * 3) * (u > .93 ? (1 - u) / .07 : 1); });
        const n = Math.floor(t * .34); if (n !== hit) { hit = n; const X = Math.sin(n * 2.4) * 22; let k = 0; spr.forEach((q, i) => { if (q.l > 1.1 && k++ < 26) { q.x = X + (rnd() - .5) * 7; q.l = -rnd() * .3; q.v = 1.6 + rnd() * 2.6; q.w = -.4 - rnd() * .8; } }); q0 = t; } const dt = Math.min(.1, t - q0); q0 = t; spr.forEach(q => { q.l += dt; const a = Math.max(0, q.l); q.m.position.set(q.x, a > 1.15 ? -9 : L + q.v * a - 2.6 * a * a, -16.9 + q.w * a); }); };
    },
    // everything that had anywhere to go
    hill(g) {
      const o = new T.Group(), top = 2.1; for (let i = 0; i < 6; i++) { const r = 6.4 - i * .62 - (i > 3 ? (i - 3) * .5 : 0), n = 9 + i; for (let j = 0; j < n; j++) { const a = j / n * 6.283 + i, w = r * 1.25; const m = mesh(box(w, .56, w * .8), pick(i > 2 ? [0x4a5a34, 0x54633a, 0x42502f] : [0x5a564a, 0x4c5148, 0x5f5a4c]), K.rock, Math.cos(a) * r * .5, -.95 + i * .52 + rnd() * .06, Math.sin(a) * r * .5, o); m.rotation.y = -a; } }
      for (let i = 0; i < 50; i++) { const a = rnd() * 6.28, r = rnd() * 3.1; const m = mesh(box(.05, .3, .05), 0x65743f, 0, Math.cos(a) * r, top + .05, Math.sin(a) * r, o); m.rotation.set(rnd() * .5 - .25, 0, rnd() * .5 - .25); }
      const oak = new T.Group(); tree(oak, -.7, -1.7, 5.4, 1.9, { y: 1.6, n: 0, arms: 7, bark: 0x3a2e28 }); for (let i = 0; i < 5; i++) { const m = mesh(cyl(.03, .07, 2.2, 6), 0x3a2e28, K.wood, -.7 + Math.cos(i * 1.9) * 1.1, 6.6 + (i % 3) * .5, -1.7 + Math.sin(i * 1.9) * .9, oak); m.rotation.set(Math.sin(i * 1.9) * .9, 0, -Math.cos(i * 1.9) * .9); } solid(o, g); solid(oak, g);
      const birds = new T.Group(); for (let i = 0; i < 15; i++) { const k = i % 5, u = .2 + rnd() * .75; perch(birds, -.7 + Math.cos(k * 1.9) * (.5 + u * 1.4), 6 + (k % 3) * .5 + u * 1.1, -1.7 + Math.sin(k * 1.9) * (.4 + u * 1.1), rnd() * 6, pick([0x23272f, 0x5a626c, 0x7c858f]), 1.25); } solid(birds, g);
      const zoo = new T.Group(), y = top - .02, SH = { l: .95, h: .82, w: .5, c: 0xb8b09c, d: 0x2a2624, wool: 1, hd: [.24, .16, .14], tail: .16 };
      beast(zoo, 1.15, y, 1.25, -.5, SH); beast(zoo, 2.2, y - .08, .2, -1.2, SH); beast(zoo, .35, y, 2.05, -2.5, { ...SH, l: .6, h: .5, w: .32, hd: [.18, .12, .1] }); beast(zoo, -2, y - .02, .1, -2.4, { l: 1.3, h: 1.35, w: .42, c: 0x7a5638, d: 0x5a3e2a, hd: [.26, .24, .62], horn: 1, ear: .2, tail: .14 }); beast(zoo, -1.1, y, .75, -1.35, { l: 1.1, h: 1.15, w: .36, c: 0x8a6442, d: 0x6a4a32, hd: [.22, .2, .52], ear: .22, tail: .12 });
      beast(zoo, 1, y, -.55, .5, { l: 1.75, h: 1.45, w: .72, c: 0x3a2c26, d: 0xc0b49c, legs: 0x3a2c26, hd: [.38, .34, .12], ear: .12, tail: .7 }); beast(zoo, -.35, y, 2.5, -1.2, { l: .62, h: .42, w: .2, c: 0xa04a24, d: 0x2a1c18, hd: [.17, .13, .13], ear: .12, tail: .42 }); beast(zoo, -1.75, y, 1.95, -.95, { l: .78, h: .66, w: .26, c: 0x2a2628, d: 0x4a3a30, hd: [.21, .16, .2], ear: .1, tail: .34 });
      for (const [x, z, a] of [[.9, 2.55, -1.8], [1.5, 2.2, -.8]]) beast(zoo, x, y, z, a, { l: .32, h: .24, w: .16, c: 0x7a6248, d: 0x9a8264, hd: [.12, .06, .09], ear: .2, tail: .05 }); perch(zoo, 1.05, y + 1.5, -.5, 1, 0xa8b0b8, 1.1); perch(zoo, 1.2, y + .92, 1.2, 2, 0x14161c); const herd = solid(zoo, g);
      const few = flock(30, 0x9aa6b0, (q, t) => { const a = q[0] * 6.28 + t * (.28 + q[1] * .16), r = 4 + q[2] * 6; return [Math.cos(a) * r - .7, 8.6 + q[1] * 4 + Math.sin(t * .7 + q[3]) * .4, Math.sin(a) * r * .8 - 1.7, -a, .8]; }); g.add(few); g.add(cloud(280, 30, 0, 20, -66, 12.2, { cut: .36, up: 0x42586a, lo: 0x101a24 }), cloud(200, 16, 34, 8, -58, 6.1, { cut: .46, up: 0x546a78, lo: 0x15202a }));
      lamp(1.6, 5.4, 4.6, 10, 9, 0xa8c0d8); lamp(-4, 5, 3, 7, 9, 0x88a8c8); lamp(1.8, 7.4, 1.6, 13, 9, 0x9ab4cc);
      return (t, quiet, q) => { few.fly(t); herd.visible = !q.empty; };
    },
    flock(g) {
      const f = flock(340, 0xc4ccd2, (q, t) => { const u = (q[2] + t * .034 * q[4]) % 1, z = -100 + u * 92, w = 4 + (1 - u) * 17; return [(q[0] - .5) * 2 * w + Math.sin(t * .5 + q[3]) * 1.2 + 3, 4.4 + q[1] * (6 + (1 - u) * 9) + Math.sin(t * .8 + q[3] * 2) * .5, z, Math.sin(t * .4 + q[3]) * .25, 1.25 - u * .55]; }); g.add(f);
      g.add(cloud(400, 46, 0, 22, -112, 2.7, { cut: .3, up: 0x3c4c5a, lo: 0x18222c }), cloud(320, 18, -20, 7, -104, 9.2, { cut: .42, up: 0x5a646c, lo: 0x1e2832 })); const s = halo(44, 0xc8b490, .3); s.position.set(6, 4, -120); s.renderOrder = 0; g.add(s); lamp(0, 6, -4, 6, 12, 0x9ab4c8);
      return t => f.fly(t);
    },
  };

  // an airliner, nose towards +x
  function liner() {
    const o = new T.Group(), W = 0x707a88, D = 0x2c3a50, g = new T.Group(); mesh(cyl(.56, .56, 6, 14).rotateZ(PI / 2), W, 0, 0, 0, 0, o); mesh(new T.ConeGeometry(.56, 1.1, 14).rotateZ(-PI / 2), W, 0, 3.55, -.04, 0, o); mesh(new T.ConeGeometry(.56, 2.3, 14).rotateZ(PI / 2), W, 0, -4.1, .12, 0, o); mesh(box(6, .1, 1.14), D, 0, 0, -.02, 0, o);
    for (const s of [-1, 1]) { const w = mesh(slab(.8, 1.6, 4.6, .06, .16), W, 0, -.7, -.12, s * 2.6, o); w.rotation.set(s * PI / 2, 0, 0); w.position.x = -.9; const q = mesh(slab(.4, .8, 1.7, .05, .1), W, 0, -4.4, .2, s * .95, o); q.rotation.x = s * PI / 2; mesh(cyl(.24, .2, .9, 10).rotateZ(PI / 2), D, 0, -.4, -.42, s * 1.7, o); } const f = mesh(slab(.6, 1.2, 1.7, .06, .12), 0x8a3a34, 0, -4.5, 1.1, 0, o); f.rotation.z = .3; solid(o, g);
    const l = new T.Group(); for (const s of [-1, 1]) for (let i = 0; i < 17; i++) mesh(box(.12, .15, .06), 0xffd890, K.glow, -2.7 + i * .34, .16, s * .55, l, 1.7); mesh(box(.3, .14, .5), 0xffd890, K.glow, 3.3, .24, 0, l, .8); mesh(box(.12, .12, .12), 0xff3020, K.glow, -1.2, -.1, 4.9, l, 3); mesh(box(.12, .12, .12), 0x30ff80, K.glow, -1.2, -.1, -4.9, l, 2); g.lit = solid(l, g); g.lit.castShadow = false; return g;
  }

  // an avenue at night. While it is driven down, the trees come past and the car stays where it is
  function lane(g, driving) {
    const o = new T.Group(), roll = new T.Group(), rows = new T.Group(); mesh(box(6.4, .3, 120), 0x3e4046, K.flag, 0, -.15, -44, o); for (const s of [-1, 1]) { mesh(box(14, .4, 120), 0x34402a, K.rock, s * 10.2, -.12, -44, o); mesh(box(.12, .02, 120), 0x9a968a, 0, s * 2.85, .01, -44, o); } solid(o, g, 1);
    const d = new T.Group(); for (let i = 0; i < 22; i++) mesh(box(.14, .02, 2.4), 0xb8b4a4, 0, 0, .012, 16 - i * 6, d); roll.add(solid(d, g, 1)); g.add(roll);
    const w = new T.Group(); for (let i = 0; i < 11; i++) for (const s of [-1, 1]) for (const j of [0, 1]) tree(w, s * (4.15 + j * .1), 11.4 - i * 12 - j * 6 - (s > 0 ? 3 : 0), 5.6 + j * .5, 2.3, { n: 7, arms: 3, bark: 0x5a4c40 }); for (let i = 0; i < 22; i++) for (const s of [-1, 1]) { mesh(box(.12, .8, .12), 0xc8c0ac, 0, s * 3.35, .4, 14 - i * 6, w); mesh(box(.13, .12, .13), 0xb83020, K.glow, s * 3.35, .7, 14 - i * 6, w, .4); } rows.add(solid(w, g, 1)); g.add(rows);
    const car = new T.Group(); if (driving) { const c = new T.Group(), C = 0x3c5468; mesh(box(1.72, .56, 3.9), C, 0, 0, .66, 1.6, c); mesh(slab(1.26, 1.56, .62, 1.5, 2.3), C, 0, 0, 1.24, 1.8, c); mesh(box(1.7, .16, .2), 0x20242c, 0, 0, .46, 3.56, c); for (const s of [-1, 1]) { mesh(box(.4, .2, .08), 0xff3020, K.glow, s * .62, .78, 3.56, c, 2.6); for (const z of [.3, 2.9]) mesh(cyl(.33, .33, .22, 14).rotateZ(PI / 2), 0x101218, 0, s * .8, .34, z, c); } mesh(box(.5, .14, .04), 0xd8c860, 0, 0, .66, 3.57, c);
      const gl = mesh(slab(1.06, 1.3, .44, .04, .04), 0xa8a088, K.glow, 0, 1.27, 2.78, c, .22); gl.rotation.x = -.62; gl.position.z = 2.76; for (const [x, h, r] of [[-.38, 1.32, .15], [.38, 1.36, .15], [-.22, 1.2, .11], [.2, 1.17, .1]]) { mesh(ball(r, 9, 7), 0x0c0e12, 0, x, h, 2.86, c); mesh(slab(r * 1.6, r * 2.6, .16, .08, .08), 0x0c0e12, 0, x, h - r - .05, 2.86, c); } solid(c, car); g.add(car); }
    return { roll, car, rows };
  }

  // one courtyard, twice
  function yard(g, after) {
    const o = new T.Group(), dust = c => after ? new T.Color(c).lerp(new T.Color(0x5a5248), .55).getHex() : c; for (let x = -8; x < 8; x++) for (let z = -8; z < 8; z++) mesh(box(1.48, .3, 1.48), dust(pick([0x9a8464, 0x8e7a5e, 0xa48e6c])), K.flag, x * 1.5 + .75, -.15 + (after ? rnd() * .1 - .05 : 0), z * 1.5 + .75, o);
    const wallAt = (x, z, w, d, h) => { mesh(box(w, h, d), dust(0xa8906c), K.brick, x, h / 2, z, o); if (!after || h > 3) mesh(box(w + .12, .16, d + .12), dust(TRIM), K.quay, x, h, z, o); };
    for (let i = -6; i < 6; i++) { const h = u => after ? .5 + ((i * 7 + u * 5 + 40) % 5) * .62 : 3.2; wallAt(i * 2 + 1, -12.2, 2.02, .5, i === -1 || i === 0 ? after ? 1.1 : 4.4 : h(1)); wallAt(-12.2, i * 2 + 1, .5, 2.02, h(2)); wallAt(12.2, i * 2 + 1, .5, 2.02, h(3)); if (!after) wallAt(i * 2 + 1, 12.2, 2.02, .5, 3.2); } mesh(box(2.2, 3.2, .3), after ? 0x14110f : OAK, K.wood, 0, after ? .3 : 1.6, -12, o);
    for (const [x, z] of [[-9.6, -9.4], [9.8, -9], [-9.9, 8.8], [9.6, 9.6]]) tree(o, x, z, 3.2, 1.7, after ? { bare: 1, arms: 5, bark: 0x1c1816 } : { leaf: [0x56663a, 0x64744a, 0x4a5a34], n: 8 });
    const table = (x, z, a, tip) => { const q = new T.Group(); q.position.set(x, tip ? .5 : 0, z); q.rotation.set(0, a, tip || 0, 'YXZ'); o.add(q); mesh(box(1.1, .1, 4), OAK, K.wood, 0, .92, 0, q); mesh(slab(1.24, 1.3, .42, 4.1, 4.16), dust(0xd8cdb4), K.cloth, 0, .8, 0, q); for (const s of [-1, 1]) for (const t of [-1, 1]) mesh(box(.1, .9, .1), OAK, K.wood, s * .4, .45, t * 1.7, q); if (!tip) for (let i = 0; i < 7; i++) { mesh(cyl(.16, .16, .03, 10), dust(0xe8e0d0), 0, (i % 2 - .5) * .6, 1.03, -1.6 + i * .53, q); if (i % 2) mesh(box(.07, .2, .07), 0xffc060, K.glow, 0, 1.13, -1.6 + i * .53, q, 2.6); } };
    mesh(cyl(.09, .13, after ? 3 : 6.4, 9), OAK, K.wood, 0, after ? 1.2 : 3.2, -3.4, o).rotation.z = after ? .7 : 0;
    if (!after) {
      for (const [x, z, a] of [[-6.8, -3, 0], [-6.8, 2.6, 0], [6.8, -3, 0], [6.8, 2.6, 0], [-2.6, -9.2, PI / 2], [2.6, -9.2, PI / 2]]) table(x, z, a);
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .39; rope(o, [0, 6.3, -3.4], [Math.max(-12, Math.min(12, Math.cos(a) * 16)), 3.3, Math.max(-12, Math.min(12, Math.sin(a) * 16))], 13, 1.3); }
      const FOLK = ['g1', 'g2', 'g3', 'g4', 'woman2', 'man2', 'sign2'], put = (to, k, x, z, a, s = 1, seat) => { const p = extra(k, seat); p.scale.setScalar(1.1 * s); p.position.set(x, seat ? .08 : 0, z); p.rotation.y = a; to.add(p); };
      for (const [x, s] of [[-7.8, 1], [7.8, -1]]) for (let i = 0; i < 8; i++) { if (i === 5 && s > 0) continue; put(o, FOLK[(i * 3 + (s > 0 ? 0 : 2)) % 7], x, -4.6 + i * 1.3, s * PI / 2 + rnd() * .5 - .25, i % 5 === 3 ? .7 : 1, true); mesh(box(.6, .56, .5), OAK, K.wood, x - s * .06, .3, -4.6 + i * 1.3, o); } for (let i = 0; i < 5; i++) put(o, FOLK[(i * 2 + 1) % 7], -3.6 + i * 1.7, -10.4, rnd() * .6 - .3);
      for (const [x, z, a] of [[-4.4, 8.4, 2.7], [-3.2, 9, 3], [3.6, 8.8, -2.8]]) put(o, pick(FOLK), x, z, a); solid(o, g);
      const ring = new T.Group(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; put(ring, FOLK[(i * 5) % 7], Math.cos(a) * 3.5, Math.sin(a) * 3.5, -a - PI / 2 + .25, i % 5 === 2 ? .68 : 1); } const two = new T.Group(); put(two, 'bride', -.3, 0, PI / 2); put(two, 'groom', .34, .05, -PI / 2); const R = solid(ring, g), P2 = solid(two, g); R.position.z = P2.position.z = 1.4;
      lamp(0, 5, -2, 16, 12); lamp(-6.8, 2.6, 0, 9, 8); lamp(6.8, 2.6, 0, 9, 8); lamp(0, 3.4, 2, 12, 8); lamp(0, 2.8, -8.6, 9, 7); lamp(0, 3.6, 8, 8, 8);
      return t => { R.rotation.y = t * .3; R.position.y = Math.abs(Math.sin(t * 2.6)) * .09; P2.rotation.y = -t * .42; };
    }
    for (const [x, z, a, r] of [[-5.6, -2, .4, 1.5], [6.2, -4.4, -.3, -1.2], [-7.4, 4, .1, .24], [4.8, 3.6, 1, 1.9]]) table(x, z, a, r); rope(o, [1.7, 2.3, -3.6], [-7, .15, 3.4], 16, .9, .24); rope(o, [1.7, 2.3, -3.6], [8.6, .15, -1], 13, .8, .14); rope(o, [-12, 1.6, -7], [-3, .1, -5.2], 12, .5, 0);
    for (let i = 0; i < 90; i++) { const a = rnd() * 4.4 + 2.5, r = 3 + rnd() * 8.6, s = .16 + rnd() * .5, m = mesh(box(s * 1.5, s, s), pick([0x6a5a48, 0x5a5048, 0x4a4440, 0x7a6850]), rnd() < .5 ? K.brick : K.rock, Math.cos(a) * r, s * .3, Math.sin(a) * r - 1, o); m.rotation.set(rnd(), rnd() * 3, rnd()); } for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 3 + rnd() * 7; mesh(box(.08, .05, .08), 0xff6a20, K.glow, Math.cos(a) * r, .1 + rnd() * .15, Math.sin(a) * r - 2, o, 1.8); }
    for (const [x, z] of [[-1.7, 1.2], [2.1, -.6], [-3, -2.2]]) { mesh(box(.5, .07, .5), 0x3a2a20, K.wood, x, .3, z, o).rotation.z = .9; mesh(box(.5, .7, .07), 0x3a2a20, K.wood, x + .3, .3, z - .1, o).rotation.set(.8, .4, 1.2); } // chairs
    solid(o, g); const b = extra('bride2'); b.position.set(.2, 0, 1.3); b.rotation.y = -.75; g.add(b);
    const smoke = [cloud(26, 15, -7, 7.5, -10, 4.4, { cut: .4, lo: 0x100d0c, up: 0x4a3c34, a: .8, order: 3, speed: .5 }), cloud(24, 16, 8, 8, -8, 7.9, { cut: .44, lo: 0x100d0c, up: 0x54443a, a: .75, order: 3, speed: .6 }), cloud(18, 8, -2, 2.6, -4.4, 2.2, { cut: .52, lo: 0x1c1714, up: 0x4a3e36, a: .5, order: 4, speed: .8 })]; g.add(...smoke);
    lamp(-4.4, 1.4, -4.6, 14, 8, 0xff6a28); lamp(5.6, 1.4, -6, 12, 8, 0xff6a28); lamp(-1.6, 3.6, 4.2, 17, 8, 0xc0c4cc); lamp(-2.6, .9, 1.4, 4, 4, 0xffa850);
    return t => { b.head.rotation.x = .34; b.head.rotation.y = Math.sin(t * .3) * .1; b.body.scale.y = 1 + Math.sin(t * 1.5) * .01; b.body.rotation.z = Math.sin(t * .6) * .012; };
  }

  let now = '';
  return { // put one out, take the last one in, and move what moves. Gives back how bright the lightning is
    tick(name, t, quiet, q) {
      if (now !== name) { if (built[now]) built[now].g.visible = false; now = name; flash.value = 0; if (name) { if (!built[name]) { const g = new T.Group(); g.position.set(...ORIGIN); making = name; const move = make[name](g); S.add(g); built[name] = { g, move }; } built[name].g.visible = true; } }
      return name ? built[name].move(t, quiet, q) || 0 : 0;
    },
  };
}
