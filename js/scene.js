// A real 3D world drawn very small: textured in code, lit by a carried lantern, then
// dithered, scaled up in hard pixels, and finished with glow and soft-focus edges.
import * as T from '../vendor/three.min.js';
import { W, H, cell, LEVEL, LOOSE, LIGHTS, PANS, FLOATERS, roomOf } from './level.js';
import { build, smallThing, COATS, outfit } from './places.js';
import { stages, STAGES } from './stages.js';

// One tile step is exactly 16 pixels across and 12 down, so every tile edge draws the same clean stair.
const PPU = 16 * Math.SQRT2, SIN = .75, COS = Math.sqrt(1 - SIN * SIN);
const DIR = new T.Vector3(COS / Math.SQRT2, SIN, COS / Math.SQRT2), RIGHT = new T.Vector3(Math.SQRT1_2, 0, -Math.SQRT1_2), UP = new T.Vector3(-SIN / Math.SQRT2, COS, -SIN / Math.SQRT2);
const wet = { value: 0 }, time = { value: 0 }, seaY = { value: 0 }, dockY = { value: -2 }, wellY = { value: 0 }, surge = { value: 0 };
// surface kinds, read by the shader
const K = { plain: 0, flag: 1, brick: 2, tile: 3, wood: 4, rock: 5, quay: 6, cloth: 7, glow: 8, glass: 9 };

const NOISE = `float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
// One scrape of a palette knife: which slab of paint is on top here? xy: towards its middle, z: its value, w: its temperature. Negative w marks the raised lip.
vec4 slab(vec2 p,vec2 s,float lean){vec2 c=floor(p/s);float best=-1.;vec4 o=vec4(0.,0.,.5,.5);
  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 k=c+vec2(i,j);float a=h2(k+.7),b=h2(k+17.3),e=h2(k+41.9);if(e<best)continue;vec2 m=(k+.5+(vec2(a,b)-.5)*.9)*s,d=p-m;float t=lean+(h2(k+5.1)-.5)*1.1,x=cos(t)*d.x+sin(t)*d.y,y=cos(t)*d.y-sin(t)*d.x;
    if(abs(x)<s.x*(.72+.3*a)&&abs(y)<s.y*.72){best=e;o=vec4(-d,a,abs(y-s.y*.66)<.045?-b-.01:b);}}return o;}`;
const MAT = new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, metalness: 0 });
MAT.onBeforeCompile = s => {
  s.uniforms.uWet = wet; s.uniforms.uT = time; s.uniforms.uSea = seaY;
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
    attribute vec3 aP,aN;attribute vec2 aK;varying vec3 vP,vN,vW;varying vec2 vK;`)
    .replace('#include <project_vertex>', '#include <project_vertex>\nvP=aP;vN=aN;vK=aK;vW=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
    varying vec3 vP,vN,vW;varying vec2 vK;
#define KX floor(vK.x+.5)
uniform float uT,uSea,uWet;${NOISE}
    vec2 faceUV(vec3 p){vec3 a=abs(vN);if(KX==3.)return a.x>a.z?vec2(p.z,p.y):vec2(p.x,p.y);if(a.y>.6)return p.xz;return a.x>a.z?p.zy:p.xy;}
    // x: height, y: tone, z: 1 in a joint
    vec3 bond(vec2 p,vec2 s,float g){p/=s;float r=floor(p.y);p.x+=.5*mod(r,2.)+.13*h2(vec2(r,3.));vec2 c=floor(p),f=fract(p),e=min(f,1.-f)*s;float j=1.-smoothstep(g*.4,g,min(e.x,e.y));return vec3((1.-j)*(.6+.4*h2(c+9.)),h2(c),j);}
    vec2 gOff=vec2(0.);
    vec3 surf(vec3 q){float k=KX;vec2 p=faceUV(q)+gOff;float gr=n2(p*9.);
      if(k==1.){vec3 b=bond(p,vec2(1.,.5),.055);b.x+=gr*.25;return b;}
      if(k==2.){vec3 b=bond(p,vec2(.5,.25),.05);b.x+=gr*.2;return b;}
      if(k==3.){float r=floor(p.y/.26),x=p.x/.36+.5*mod(r,2.);float f=fract(p.y/.26),c=abs(fract(x)-.5);return vec3((1.-f)*.9*(1.-c*.7),h2(vec2(floor(x),r)),step(.86,f+c*.35));}
      if(k==4.){vec2 u=p.yx;float r=floor(u.x/.24),f=fract(u.x/.24);float g=n2(vec2(u.x*22.,u.y*2.6+r*7.));return vec3((min(f,1.-f)>.1?.7:0.)+g*.3,h2(vec2(r,2.))*.6+g*.4,min(f,1.-f)>.1?0.:1.);}
      if(k==5.){float a=n2(p*1.7+q.y)+.5*n2(p*4.3)+.25*gr;return vec3(a*.9,a*.55,step(a,.42));}
      if(k==6.){vec3 b=bond(p,vec2(1.,.5),.07);b.x+=n2(p*5.)*.45;return b;}
      if(k==7.){return vec3(n2(vec2(p.x*7.,p.y*1.5))*.7,n2(p*vec2(9.,3.)),0.);}
      return vec3(gr*.3,.5+gr*.3,0.);}`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      vec4 kn=vec4(0.,0.,.5,.5);if(KX<8.&&KX!=0.&&KX!=7.){float big=abs(vN.y)>.6?1.:.8;kn=slab(faceUV(vP),vec2(.74,.36)*big,abs(vN.y)>.6?.5:.15);gOff=kn.xy*.5;}vec3 sf=surf(vP);float wetR=1.;
      if(KX<8.){
        diffuseColor.rgb*=(.7+.6*sf.y)*mix(1.,.46,sf.z);
        vec2 pp=faceUV(vP);float grime=n2(vW.xz*.7+vW.y*1.3)*.6+n2(vW.xz*2.3+vW.y*3.)*.4;
        diffuseColor.rgb*=.76+.48*grime;
        // paint sits in slabs: each a little lighter or darker, a few gone cold, a few gone hot
        float tm=abs(kn.w);diffuseColor.rgb*=.8+.4*kn.z;diffuseColor.rgb*=tm>.72?vec3(.62,1.02,1.22):tm<.2?vec3(1.36,.92,.62):vec3(1.);if(kn.w<0.)diffuseColor.rgb*=1.34;
        if(KX==1.||KX==6.||KX==5.){float mo=smoothstep(.56,.7,grime+.24*sf.z);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.035)*(1.+sf.y),mo*.75);}
        float dw=vW.y-uSea;if(KX!=7.){float al=smoothstep(.5,.0,dw+grime*.4-.15)*step(-3.,dw);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.045,.034)*(.6+sf.y),al*.85);}
        // rain only lies where there is no roof over it
        bool roofed=vW.x<-60.?uWet<.5:(vW.z>118.&&vW.z<198.)||vW.z>312.;
        if(KX==4.&&vN.y>.6&&vW.y>15.5&&(vW.z>312.||distance(vW.xz,vec2(36.5,186.5))>6.6)){float pw=smoothstep(.45,.62,n2(vW.xz*.8+2.));wetR=.75-pw*.55;diffuseColor.rgb*=1.-pw*.3;}
        if(KX==1.&&vN.y>.6&&!roofed){float pd=smoothstep(.56,.62,n2(vW.xz*.55+4.)*.75+n2(vW.xz*1.9)*.25);wetR=1.-pd*.9;diffuseColor.rgb*=1.-pd*.55;sf.x*=1.-pd*.95;
          vec2 c=floor(vW.xz*2.3);float ph=fract(uT*1.3+h2(c)*9.),rr=length(fract(vW.xz*2.3)-.5);diffuseColor.rgb+=vec3(.10,.15,.17)*step(.62,h2(c+floor(uT*1.3+h2(c)*9.)))*step(abs(rr-ph*.35),.05)*(1.-ph);}
      }`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.13,KX==7.?.95:.72,wetR*(.6+.4*sf.x));')
    .replace('#include <normal_fragment_maps>', `if(KX<8.){vec3 sx=dFdx(vP),sy=dFdy(vP);float h0=sf.x,hx=surf(vP+sx*.7).x-h0,hy=surf(vP+sy*.7).x-h0;
      vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition),R1=cross(Y,normal),R2=cross(normal,X);float dt=dot(X,R1);
      vec3 gd=sign(dt)*(hx*R1+hy*R2);float fp=max(length(sx),length(sy));normal=normalize(abs(dt)*normal-gd*.055*wetR*min(1.,.075/max(fp,.001)));}`)
    .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(.16));')
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(KX>=8.)totalEmissiveRadiance+=diffuseColor.rgb*vK.y;');
};

// ---------- building blocks. Static pieces are baked into a single mesh.
const box = (w, h, d) => new T.BoxGeometry(w, h, d), cyl = (a, b, h, n = 20) => new T.CylinderGeometry(a, b, h, n), ball = (r, a = 14, b = 10) => new T.SphereGeometry(r, a, b);
function dress(g, colour, kind = 0, em = 0) {
  if (g.index) g = g.toNonIndexed(); if (!g.attributes.normal) g.computeVertexNormals();
  const n = g.attributes.position.count, p = g.attributes.position, N = g.attributes.normal, c = new T.Color(colour), aP = p.array.slice(), aN = N.array.slice(), col = new Float32Array(n * 3), k = new Float32Array(n * 2);
  const round = /Cylinder|Cone/.test(g.type) && kind;
  for (let i = 0; i < n; i++) { col.set([c.r, c.g, c.b], i * 3); k.set([kind, em], i * 2); if (round && Math.abs(aN[i * 3 + 1]) < .9) { let a = Math.atan2(aP[i * 3 + 2], aP[i * 3]); const r = 1.4; aP[i * 3] = a * r; aP[i * 3 + 2] = 0; aN.set([0, 0, 1], i * 3); } }
  const o = new T.BufferGeometry(); o.setAttribute('position', p); o.setAttribute('normal', N); o.setAttribute('color', new T.BufferAttribute(col, 3)); o.setAttribute('aP', new T.BufferAttribute(aP, 3)); o.setAttribute('aN', new T.BufferAttribute(aN, 3)); o.setAttribute('aK', new T.BufferAttribute(k, 2)); return o;
}
function mesh(geo, colour, kind, x = 0, y = 0, z = 0, parent, em) { const o = new T.Mesh(dress(geo, colour, kind, em), MAT); o.position.set(x, y, z); o.castShadow = kind !== K.glow; o.receiveShadow = true; parent?.add(o); return o; }
function bake(group) {
  group.updateMatrixWorld(true); const parts = []; let n = 0; group.traverse(o => { if (o.isMesh) { const g = o.geometry.clone().applyMatrix4(o.matrixWorld); parts.push(g); n += g.attributes.position.count; } });
  const out = new T.BufferGeometry(); for (const [k, s] of [['position', 3], ['normal', 3], ['color', 3], ['aP', 3], ['aN', 3], ['aK', 2]]) { const a = new Float32Array(n * s); let i = 0; for (const p of parts) { a.set(p.attributes[k].array, i); i += p.attributes[k].array.length; } out.setAttribute(k, new T.BufferAttribute(a, s)); }
  const m = new T.Mesh(out, MAT); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m;
}
// a baked model broken into lumps, each turning about its own middle: hidden until the thing comes down
function chop(geo, max) { // long faces cut in half until none is longer than this, so nothing breaks into splinters
  const A = geo.attributes, names = Object.keys(A), size = names.map(k => A[k].itemSize), at = names.map((_, i) => size.slice(0, i).reduce((a, b) => a + b, 0)), W = size.reduce((a, b) => a + b, 0), po = at[names.indexOf('position')], todo = [], done = [];
  const row = i => { const r = new Float32Array(W); names.forEach((k, j) => { for (let q = 0; q < size[j]; q++) r[at[j] + q] = A[k].array[i * size[j] + q]; }); return r; }, len = (a, b) => Math.hypot(a[po] - b[po], a[po + 1] - b[po + 1], a[po + 2] - b[po + 2]), mid = (a, b) => a.map((v, i) => (v + b[i]) / 2);
  for (let i = 0; i < A.position.count; i += 3) todo.push([row(i), row(i + 1), row(i + 2)]);
  while (todo.length) { const [a, b, c] = todo.pop(), x = len(a, b), y = len(b, c), z = len(c, a), l = Math.max(x, y, z); if (l < max * 1.5) done.push(a, b, c); else if (l === x) { const m = mid(a, b); todo.push([a, m, c], [m, b, c]); } else if (l === y) { const m = mid(b, c); todo.push([a, b, m], [a, m, c]); } else { const m = mid(c, a); todo.push([a, b, m], [m, b, c]); } }
  const g = new T.BufferGeometry(); names.forEach((k, j) => { const n = size[j], a = new Float32Array(done.length * n); done.forEach((r, i) => { for (let q = 0; q < n; q++) a[i * n + q] = r[at[j] + q]; }); g.setAttribute(k, new T.BufferAttribute(a, n)); }); return g;
}
function shatter(m, size) {
  m = { geometry: chop(m.geometry, size * .9) }; const A = m.geometry.attributes, P = A.position.array, bins = new Map(), out = new T.Group(); out.visible = false;
  for (let i = 0; i < P.length; i += 9) { const c = [0, 1, 2].map(k => (P[i + k] + P[i + 3 + k] + P[i + 6 + k]) / 3), id = c.map((v, k) => Math.floor(v / size + (k ? .3 : .1) + .22 * Math.sin(c[(k + 1) % 3] * 2.7))).join(); if (!bins.has(id)) bins.set(id, []); bins.get(id).push(i / 3); }
  for (const list of bins.values()) {
    const g = new T.BufferGeometry(); for (const k in A) { const n = A[k].itemSize, a = new Float32Array(list.length * 3 * n); list.forEach((v, j) => a.set(A[k].array.subarray(v * n, (v + 3) * n), j * 3 * n)); g.setAttribute(k, new T.BufferAttribute(a, n)); }
    g.computeBoundingBox(); const c = g.boundingBox.getCenter(new T.Vector3()); g.translate(-c.x, -c.y, -c.z); const q = new T.Mesh(g, MAT); q.castShadow = q.receiveShadow = true; q.position.copy(c); q.at = c; out.add(q);
  }
  return out;
}
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = a => a[rnd() * a.length | 0];

// ---------- terrain
const TOP = { cobble: [0x6f6a72, 1], pave: [0x5a5866, 1], wall: [0x9a8a68, 6], rubble: [0x57525a, 5], dock: [0x6a5a4c, 1], pier: [0x9a8a68, 6], stair: [0x8d8068, 6], cause: [0x7d7a78, 6], refuge: [0x9a8f78, 6], rock: [0x5f6a55, 5], nave: [0x8c8078, 1], carpet: [0x8c2c2a, 7], boards: [0x8a6240, 4], tstone: [0x8a8680, 1], roofflat: [0x565a6c, 1], ridge: [0x9a5a48, 6], tin: [0xa8342a, 0], road: [0x62626a, 1], step: [0x8d8068, 6] }, UNDRAWN = new Set(['sea', 'block', 'pan', 'floor', 'deck']);
function terrain() {
  const out = new T.Group(), c = new T.Color(), N = 16;
  for (let cz = 0; cz < H; cz += N) for (let cx = 0; cx < W; cx += N) for (const room of new Set([0, 8, 15].flatMap(a => [0, 8, 15].map(b => roomOf(cx + a, cz + b))))) { // in chunks, so far-off places cost nothing
  const pos = [], nor = [], col = [], ks = [];
  const quad = (a, b, d, e, n, k) => { for (const v of [a, b, d, a, d, e]) { pos.push(...v); nor.push(...n); col.push(c.r, c.g, c.b); ks.push(k, 0); } };
  for (let z = cz; z < Math.min(H, cz + N); z++) for (let x = cx; x < Math.min(W, cx + N); x++) {
    const { h, t } = cell(x, z); if (UNDRAWN.has(t) || roomOf(x, z) !== room) continue; const [hex, kind] = TOP[t]; c.setHex(hex);
    quad([x, h, z], [x, h, z + 1], [x + 1, h, z + 1], [x + 1, h, z], [0, 1, 0], kind);
    c.setHex(t === 'rock' ? 0x4c5148 : 0x6d6257); const sk = t === 'rock' ? 5 : 6, lo = (i, j) => { const q = cell(i, j); return UNDRAWN.has(q.t) ? -3 : Math.min(h, q.h); };
    let l = lo(x + 1, z); if (l < h) quad([x + 1, h, z + 1], [x + 1, l, z + 1], [x + 1, l, z], [x + 1, h, z], [1, 0, 0], sk);
    l = lo(x, z + 1); if (l < h) quad([x, h, z + 1], [x, l, z + 1], [x + 1, l, z + 1], [x + 1, h, z + 1], [0, 0, 1], sk);
    l = lo(x - 1, z); if (l < h) quad([x, h, z], [x, l, z], [x, l, z + 1], [x, h, z + 1], [-1, 0, 0], sk);
    l = lo(x, z - 1); if (l < h) quad([x + 1, h, z], [x + 1, l, z], [x, l, z], [x, h, z], [0, 0, -1], sk);
  }
  if (!pos.length) continue;
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setAttribute('aP', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('aN', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('aK', new T.Float32BufferAttribute(ks, 2));
  const m = new T.Mesh(g, MAT); m.castShadow = m.receiveShadow = true; m.userData.room = room; out.add(m); }
  return out;
}
function chunks(group) { // bake everything that stands still, neighbourhood by neighbourhood
  group.updateMatrixWorld(true); const by = {}, v = new T.Vector3(), out = [];
  group.traverse(o => { if (!o.isMesh) return; o.geometry.computeBoundingBox(); o.geometry.boundingBox.getCenter(v).applyMatrix4(o.matrixWorld); const k = (o.userData.room || roomOf(v.x, v.z)) + ',' + Math.floor(v.x / 16) + ',' + Math.floor(v.z / 16); (by[k] ||= []).push(o); });
  for (const k in by) { const m = bake({ updateMatrixWorld() { }, traverse: f => by[k].forEach(f) }); m.frustumCulled = true; m.userData.room = k.split(',')[0]; out.push(m); }
  return out;
}

// ---------- buildings
function gable(w, h, d) { const along = w >= d, a = along ? d : w, b = along ? w : d, s = new T.Shape(); s.moveTo(-a / 2, 0); s.lineTo(a / 2, 0); s.lineTo(0, h); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: b, bevelEnabled: false }); g.translate(0, 0, -b / 2); if (along) g.rotateY(Math.PI / 2); return g; }
const WARM = 0xff8a2a;
function house(root, x, z, w, d, top, colour, roof, base, lit) {
  if (base === null) base = cell(x + 1, z + 1).h;
  const g = new T.Group(); g.position.set(x + w / 2, 0, z + d / 2); root.add(g); const bh = top - base, dry = base > 0;
  mesh(box(w, bh, d), colour, K.brick, 0, base + bh / 2, 0, g);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(box(.3, bh, .3), 0x8a7a5e, K.quay, sx * (w / 2 - .08), base + bh / 2, sz * (d / 2 - .08), g);
  mesh(box(w + .22, .18, d + .22), 0xa08a5c, K.quay, 0, top - .06, 0, g); if (dry) mesh(box(w + .16, .4, d + .16), 0x57525a, K.quay, 0, base + .2, 0, g);
  if (roof === 'gable') { const rh = Math.min(w, d) * .55; mesh(gable(w + .6, rh, d + .6), pick([0x5e3a3c, 0x3d4660, 0x54404f]), K.tile, 0, top + .03, 0, g); mesh(w >= d ? box(w + .66, .14, .2) : box(.2, .14, d + .66), 0x8a7452, K.quay, 0, top + rh + .02, 0, g); mesh(box(.5, 1.3, .5), 0x7a4a3c, K.brick, w * .24, top + rh * .8, -d * .22, g); mesh(cyl(.12, .14, .3, 8), 0x9a5a40, 0, w * .24, top + rh * .8 + .78, -d * .22, g); }
  else { mesh(box(w + .3, .34, d + .3), 0x8a7a5e, K.quay, 0, top + .1, 0, g); mesh(box(w - .1, .3, d - .1), 0x3a3a48, K.flag, 0, top + .14, 0, g); mesh(box(w * .3, .8, d * .3), 0x57525a, K.brick, -w * .2, top + .6, -d * .1, g); mesh(cyl(.5, .5, .8, 14), 0x6a4a34, K.wood, w * .22, top + .75, d * .05, g); }
  const win = (n, face) => { for (let r = top - 1; r > base + .7; r -= 1.6) for (let i = 0; i < n; i++) {
    const u = (i + .5) / n - .5, on = rnd() < lit, o = new T.Group(); mesh(box(.68, .95, .1), 0xa08a68, K.quay, 0, 0, 0, o); mesh(box(.8, .1, .24), 0xa08a68, K.quay, 0, -.5, .06, o);
    mesh(box(.46, .72, .13), on ? WARM : 0x0a1420, on ? K.glow : K.glass, 0, 0, .02, o, on ? 1.15 : .3); mesh(box(.05, .72, .16), 0x2a1c1c, 0, 0, 0, .02, o); mesh(box(.46, .05, .16), 0x2a1c1c, 0, 0, .06, .02, o);
    if (rnd() < .4) for (const s of [-1, 1]) mesh(box(.24, .8, .07), 0x3a5a52, K.wood, s * .46, 0, .06, o);
    if (face) { o.position.set(w / 2, r, u * d); o.rotation.y = Math.PI / 2; } else o.position.set(u * w, r, d / 2); g.add(o); } };
  win(Math.max(1, Math.round(d / 1.5)), true); win(Math.max(1, Math.round(w / 1.5)), false);
  mesh(cyl(.06, .06, bh, 6), 0x2c3440, 0, w / 2 + .08, base + bh / 2, d / 2 - .4, g);
}
function church(root) {
  const g = new T.Group(); g.position.set(LEVEL.church.x, LEVEL.church.y, LEVEL.church.z); root.add(g), 1; const S = 0x7d7580, C = 0xa8926a;
  mesh(box(8, 4, 5), S, K.quay, 0, 2, 0, g); mesh(gable(8.5, 3.2, 5.7), 0x3f4866, K.tile, 0, 4, 0, g); mesh(box(8.6, .16, .22), C, K.quay, 0, 7.2, 0, g); mesh(box(8.2, .2, 5.2), C, K.quay, 0, 3.95, 0, g);
  mesh(box(2.6, 7.8, 2.6), S, K.quay, 3.4, 3.9, -2.6, g); for (const y of [3.2, 6, 7.8]) mesh(box(2.85, .2, 2.85), C, K.quay, 3.4, y, -2.6, g);
  mesh(new T.ConeGeometry(2, 4.4, 4).rotateY(Math.PI / 4), 0x3f4866, K.tile, 3.4, 10, -2.6, g); mesh(box(.12, 1.5, .12), 0xffb84a, K.glow, 3.4, 12.8, -2.6, g, .9); mesh(box(.12, .12, .8), 0xffb84a, K.glow, 3.4, 13, -2.6, g, .9);
  for (const [px, pz, r] of [[4.72, -2.6, 0], [3.4, -1.28, 1]]) { const o = mesh(box(.12, 1.3, .7), 0x05070f, K.glass, px, 6.9, pz, g); if (r) o.rotation.y = Math.PI / 2; }
  for (const x of [-3.6, -1.3, 1.1]) { mesh(box(.45, 3.6, .6), C, K.quay, x, 1.8, 2.7, g); } for (const z of [-.4, 2.3]) mesh(box(.5, 3, .4), C, K.quay, 4.15, 1.5, z - .0, g);
  mesh(box(.16, 2.3, 1.7), C, K.quay, 4.05, 1.15, .95, g); mesh(cyl(.85, .85, .16, 20).rotateZ(Math.PI / 2), C, 0, 4.05, 2.3, .95, g); mesh(box(.2, 2.3, 1.3), 0x4a2a20, K.wood, 4.07, 1.15, .95, g); mesh(cyl(.65, .65, .2, 20).rotateZ(Math.PI / 2), 0x4a2a20, 0, 4.07, 2.1, .95, g); mesh(box(.5, .2, 1.9), C, K.quay, 4.3, .1, .95, g);
  const rose = new T.Group(); rose.position.set(4.06, 4.7, 0); g.add(rose); mesh(cyl(.95, .95, .12, 24).rotateZ(Math.PI / 2), C, 0, 0, 0, 0, rose); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; mesh(box(.16, .3, .3), i % 2 ? 0xff3a2a : 0xffa23a, K.glow, 0, Math.sin(a) * .56, Math.cos(a) * .56, rose, 1.1).rotation.x = -a; } mesh(box(.18, .3, .3), 0xffd27a, K.glow, 0, 0, 0, rose, 1.4);
  for (const x of [-2.45, -.1, 2.3]) { mesh(box(.9, 2.2, .12), C, K.quay, x, 2.2, 2.5, g); for (let j = 0; j < 5; j++) mesh(box(.55, .3, .18), [0xff3a2a, 0xffa23a, 0x2a7ac0, 0xff3a2a, 0xffd27a][j], K.glow, x, 1.4 + j * .38, 2.5, g, .75); }
}
const beam = new T.Group(); let spot;
function lighthouse(root, live, { x, z }) {
  const g = new T.Group(); g.position.set(x, 1, z); root.add(g); const r = y => 1.65 - y * .075;
  mesh(cyl(1.95, 2.15, .6, 40), 0x8a7a5e, K.quay, 0, .3, 0, g); for (let i = 0; i < 6; i++) mesh(cyl(r(i * 1.6 + 1.6), r(i * 1.6), 1.6, 40), i % 2 ? 0xa8302a : 0xcabfa4, K.brick, 0, .6 + i * 1.6 + .8, 0, g);
  mesh(cyl(1.85, 1.22, .42, 40), 0x5a5560, K.quay, 0, 10.2, 0, g); mesh(cyl(1.95, 1.95, .1, 40), 0x4a505c, K.wood, 0, 10.45, 0, g); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; mesh(box(.05, .56, .05), 0x2c3440, 0, Math.cos(a) * 1.88, 10.76, Math.sin(a) * 1.88, g); } for (const h of [10.78, 11.05]) mesh(new T.TorusGeometry(1.88, .035, 6, 40).rotateX(Math.PI / 2), 0x2c3440, 0, 0, h, 0, g); mesh(cyl(.82, .82, .3, 24), 0xa8302a, K.wood, 0, 10.6, 0, g);
  mesh(cyl(.75, .75, 1.7, 24), 0xffd080, K.glow, 0, 11.5, 0, g, 3); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; mesh(box(.07, 1.7, .07), 0x2c3440, 0, Math.cos(a) * .78, 11.5, Math.sin(a) * .78, g); } mesh(new T.ConeGeometry(1.15, 1.1, 24), 0xa8302a, K.tile, 0, 12.85, 0, g); mesh(ball(.14), 0xffb84a, K.glow, 0, 13.45, 0, g, .8);
  mesh(box(1.2, 2.5, .6), 0xa08a68, K.quay, 0, 1.5, 1.62, g); mesh(box(.8, 2.15, .64), 0x4a2a20, K.wood, 0, 1.4, 1.64, g); mesh(box(.2, .26, .2), 0xffc060, K.glow, .8, 2.3, 1.72, g, 2.2);
  for (const y of [4, 7]) mesh(box(.4, .7, .3), WARM, K.glow, 0, y, r(y - .6) - .04, g, 1.3);
  if (!live) return; const cone = new T.ConeGeometry(3.6, 40, 32, 1, true).rotateZ(Math.PI / 2).translate(20, 0, 0), bm = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying float d;varying vec3 n;void main(){d=position.x/40.;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float d;varying vec3 n;void main(){gl_FragColor=vec4(vec3(1.,.66,.26)*.085*pow(1.-d,1.5)*pow(abs(n.z),1.5),1.);}' });
  beam.add(new T.Mesh(cone, bm)); beam.position.set(x, 12.15, z); live.add(beam);
}

// ---------- small things
const barriers = [], LAMPS = []; let wheel;
function prop(root, live, [x, z, k]) {
  const y = cell(x, z).h, g = new T.Group(); g.position.set(x + .5, y, z + .5); (k === 'barrier' ? live : root).add(g);
  if (k === 'rubble') for (let i = 0; i < 15; i++) { const s = .14 + rnd() * .3, m = mesh(box(s * 1.6, s, s), pick([0x7a4a3c, 0x7a7078, 0x8a5644]), rnd() > .5 ? K.brick : K.rock, rnd() * .8 - .4, s / 2 + (i > 6 ? .3 : 0), rnd() * .8 - .4, g); m.rotation.set(rnd(), rnd() * 3, rnd() * .8); if (i === 9) { const b = mesh(box(.12, .12, 1.3), 0x6a4a34, K.wood, 0, .5, 0, g); b.rotation.set(.6, rnd() * 3, .2); } }
  if (k === 'barrier') { mesh(box(1, .17, .08), 0xd8c8a0, 0, 0, .78, 0, g); mesh(box(1, .17, .08), 0xd8c8a0, 0, 0, .45, 0, g); for (let i = -1; i < 2; i++) for (const y of [.78, .45]) mesh(box(.17, .18, .1), 0xb0302a, 0, i * .34, y, 0, g); for (const s of [-.42, .42]) mesh(box(.09, .95, .45), 0x3a3040, 0, s, .46, 0, g); if (x % 2) mesh(box(.16, .2, .16), 0xff7a2a, K.glow, 0, 1, 0, g, 1.8); barriers.push(g); }
  if (k === 'lamp') { const I = 0x2c3440; mesh(cyl(.16, .22, .3, 10), I, 0, 0, .15, 0, g); mesh(cyl(.05, .08, 2.7, 8), I, 0, 0, 1.5, 0, g); mesh(box(.5, .05, .05), I, 0, 0, 2.55, 0, g); mesh(box(.3, .42, .3), 0xff9a30, K.glow, 0, 3, 0, g, 2.4); for (const a of [-1, 1]) for (const b of [-1, 1]) mesh(box(.05, .46, .05), I, 0, a * .17, 3, b * .17, g); mesh(new T.ConeGeometry(.34, .28, 4).rotateY(Math.PI / 4), I, 0, 0, 3.36, 0, g); LAMPS.push([x + .5, y + 2.75, z + .5, 24, 10]); }
  if (k === 'bench') { for (const i of [-.18, 0, .18]) mesh(box(.14, .07, 1.7), 0x8a5a38, K.wood, i, .45, 0, g); for (const y of [.65, .85]) mesh(box(.07, .14, 1.7), 0x8a5a38, K.wood, .27, y, 0, g); for (const s of [-.65, .65]) mesh(box(.5, .45, .08), 0x2c3440, 0, 0, .22, s, g); mesh(box(.2, .12, .11), 0xc0382e, 0, -.05, .55, .3, g); }
  if (k === 'boat' && x === 33) { const o = new T.Group(); o.position.set(.5, .42, 0); o.rotation.set(.5, .15, 0); g.add(o); for (let i = 0; i < 7; i++) { const t = i / 6 * 2 - 1, w = .72 * (1 - t * t * .75); mesh(box(.36, .5, w * 2), 0x2f6470, K.wood, t * 1.05, .1 + t * t * .16, 0, o); mesh(box(.38, .08, w * 2 + .08), 0xb09a70, K.wood, t * 1.05, .37 + t * t * .16, 0, o); mesh(box(.37, .1, w * 1.6), 0x1a1220, 0, t * 1.05, .4 + t * t * .16, 0, o); } }
  if (k === 'nets') { for (let i = 0; i < 6; i++) mesh(ball(.3 + rnd() * .15), 0x5a6a48, K.cloth, rnd() * .5 - .25, .12, rnd() * .5 - .25, g); for (let i = 0; i < 6; i++) mesh(ball(.1, 8, 6), 0xd0702a, 0, Math.cos(i * 1.1) * .42, .3, Math.sin(i * 1.1) * .42, g); mesh(cyl(.26, .28, .6, 14), 0x7a5236, K.wood, .34, .3, -.3, g); }
  if (k === 'post') { const h = .9 + rnd() * .7; mesh(box(.62, h, .62), 0x9a8f78, K.quay, 0, h / 2, 0, g); mesh(box(.78, .18, .78), 0xb0a07c, K.quay, 0, h, 0, g); mesh(box(.12, .5, .12), 0x9a8f78, K.quay, 0, h + .3, 0, g); mesh(box(.36, .12, .12), 0x9a8f78, K.quay, 0, h + .36, 0, g); }
  smallThing(kit, k, x, y, z, g);
  if (k === 'stone') { for (let i = 0; i < 3; i++) { const m = mesh(new T.IcosahedronGeometry(.55 - i * .12, 2), 0x6a7060, K.rock, i * .35, .15, i * .22 - .2, g); m.scale.y = .8; } }
}
function dressing(root) { // rails, chains, moorings, wires: no effect on play
  const I = 0x2c3440, rail = (x0, z0, x1, z1, y) => { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 1.5); for (let i = 0; i <= n; i++) { mesh(box(.09, .55, .09), I, 0, x0 + (x1 - x0) * i / n, y + .27, z0 + (z1 - z0) * i / n, root); } const L = Math.hypot(x1 - x0, z1 - z0); for (const h of [.28, .52]) mesh(x0 === x1 ? box(.05, .05, L) : box(L, .05, .05), I, 0, (x0 + x1) / 2, y + h, (z0 + z1) / 2, root); };
  rail(34.6, 37, 34.6, 46.8, 1.6); rail(43.5, 44.4, 43.5, 49.8, 1.6); rail(43.5, 52.2, 43.5, 57.8, 1.6); rail(35, 44.5, 43.3, 44.5, 1.6); rail(44, 49.94, 47.9, 49.94, .8); rail(44, 52.06, 47.9, 52.06, .8); rail(35.6, 26.2, 35.6, 35.8, 1.6); rail(20, 33.5, 24.9, 33.5, .6); rail(11, 34.6, 19.8, 34.6, 1.4);
  for (const [x, z, y] of [[26.4, 35.6, 1], [33.5, 37.4, 1], [19.5, 24.4, 1], [13.3, 13.3, 1], [16.7, 19.7, 1], [18.5, 6.6, 1]]) { mesh(cyl(.13, .17, .34, 12), I, 0, x, y + .17, z, root); mesh(cyl(.2, .16, .1, 12), I, 0, x, y + .36, z, root); }
  for (let i = 0; i < 26; i++) { const x = 5 + rnd() * 36, z = 5 + rnd() * 52; if (cell(x | 0, z | 0).t !== 'sea') continue; const m = mesh(rnd() > .5 ? box(.9 + rnd(), .1, .2) : box(.5, .3, .5), 0x6a4a34, K.wood, x, -.03, z, root); m.rotation.y = rnd() * 3; m.rotation.z = rnd() * .2; }
  const wire = (a, b) => { let p = null; for (let i = 0; i <= 12; i++) { const t = i / 12, q = new T.Vector3().lerpVectors(a, b, t); q.y -= Math.sin(t * Math.PI) * .9; if (p) { const m = mesh(box(.045, .045, p.distanceTo(q)), 0x10131f, 0, 0, 0, 0, root); m.position.copy(p).add(q).multiplyScalar(.5); m.lookAt(q); } p = q; } };
  wire(new T.Vector3(27.1, 5.2, 42), new T.Vector3(33.5, 4, 49.5)); wire(new T.Vector3(27, 4.4, 38), new T.Vector3(33.5, 4, 33.5)); wire(new T.Vector3(24.9, 3.4, 24), new T.Vector3(33.5, 4, 33.5));
}

export function crateMesh() {
  const g = new T.Group(), D = 0x8a5628; mesh(box(.9, .94, .9), 0xd08a48, K.wood, 0, .5, 0, g);
  for (const y of [.09, .91]) for (const s of [-1, 1]) { mesh(box(1, .17, .1), D, K.wood, 0, y, s * .45, g); mesh(box(.1, .17, 1), D, K.wood, s * .45, y, 0, g); } for (const a of [-1, 1]) for (const b of [-1, 1]) mesh(box(.15, 1, .15), D, K.wood, a * .43, .5, b * .43, g);
  mesh(box(1.02, .13, .06), D, K.wood, 0, .5, .46, g).rotation.z = .72; mesh(box(.06, .13, 1.02), D, K.wood, .46, .5, 0, g).rotation.x = .72;
  const m = bake(g); m.frustumCulled = true; const o = new T.Group(); o.add(m); return o;
}
// Figures: drawn tall, because looking down at an angle squashes anything upright.
function slab(wt, wb, h, dt, db) { const g = box(1, h, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const up = p.getY(i) > 0; p.setX(i, p.getX(i) * (up ? wt : wb)); p.setZ(i, p.getZ(i) * (up ? dt : db)); } g.computeVertexNormals(); return g; }
export function person(k) {
  const g = new T.Group(), [coat, dark, skin, hair, leg] = { priest: [0x23242e, 0x14151d, 0xd8a07a, 0x6c6e74, 0x101118], officer: [0x3c5a70, 0x27404f, 0xc08a66, 0x1b2c3c, 0x1c2630], woman: [0x7c5a4e, 0x573c38, 0xcf9c7c, 0xa08c68, 0x332a30], man: [0x66705a, 0x474f42, 0xc8a084, 0x9a988e, 0x2c2e2e], ...COATS }[k];
  const flat = grp => { const m = bake(grp); m.frustumCulled = true; grp.clear(); grp.add(m); return grp; }, b = g.body = new T.Group(); g.add(b); b.position.y = 0;
  g.knees = []; g.legs = [-1, 1].map(s => { const l = new T.Group(), n = new T.Group(); mesh(slab(.14, .115, .54, .16, .13), leg, 0, 0, -.25, 0, l); flat(l); mesh(slab(.115, .09, .5, .125, .1), leg, 0, 0, -.24, 0, n); mesh(box(.11, .09, .25), 0x0b0b10, 0, 0, -.455, .06, n); flat(n); n.position.y = -.5; l.add(n); g.knees.push(n); l.position.set(s * .085, 1, 0); g.add(l); return l; });
  const c = new T.Group(); mesh(slab(.36, .28, .8, .2, .2), coat, 0, 0, 1.33, 0, c); mesh(slab(.275, .3, .2, .195, .24), dark, 0, 0, .96, 0, c); mesh(slab(.3, .37, .13, .215, .3), coat, 0, 0, .985, -.005, c); mesh(slab(.305, .315, .035, .22, .235), dark, 0, 0, 1.055, -.002, c); mesh(slab(.2, .38, .1, .16, .21), coat, 0, 0, 1.75, -.01, c);
  mesh(box(.09, .16, .1), skin, 0, 0, 1.83, .03, c); mesh(slab(.19, .14, .3, .21, .17), skin, 0, 0, 2.03, .05, c); mesh(slab(.17, .215, .13, .2, .25), hair, 0, 0, 2.17, .02, c); { const q = (f, t) => new T.Color(skin).lerp(new T.Color(f), t).getHex(), F = (g, k, x, y, z, rx = 0, rz = 0) => { mesh(g, k, 0, x, y, z, c).rotation.set(rx, 0, rz); }; F(slab(.026, .044, .085, .02, .045), q(0xffd0a0, .1), 0, 2.02, .15, -.1); F(box(.07, .01, .012), q(0x401818, .7), 0, 1.945, .138); for (const e of [-1, 1]) { F(box(.058, .034, .012), q(0x3a2020, .5), e * .047, 2.052, .1465); F(box(.044, .014, .012), 0x17100f, e * .047, 2.05, .15); F(box(.066, .017, .022), new T.Color(hair).lerp(new T.Color(0x201816), .5).getHex(), e * .05, 2.083, .148, 0, e * -.05); } } mesh(box(.2, .22, .08), hair, 0, 0, 2.06, -.07, c);
  if (k === 'priest') { mesh(slab(.2, .15, .17, .13, .09), 0x4a3a34, K.cloth, 0, 1.93, .125, c); mesh(slab(.13, .09, .1, .07, .06), 0x9a948a, K.cloth, 0, 1.86, .165, c); mesh(box(.1, .06, .05), 0xf8ecd0, K.glow, 0, 1.81, .1, c, .9); mesh(slab(.24, .3, .13, .2, .25), 0xb8322a, 0, 0, 1.77, -.01, c); }
  if (k === 'officer') { mesh(slab(.29, .21, .1, .3, .24), hair, 0, 0, 2.25, .01, c); mesh(box(.2, .03, .1), 0x0b0b10, 0, 0, 2.18, .19, c); mesh(slab(.375, .34, .1, .215, .21), 0xe0d23c, 0, 0, 1.46, 0, c); mesh(slab(.3, .31, .08, .21, .24), 0xe0d23c, 0, 0, 1.06, 0, c); }
  if (k === 'woman') { mesh(slab(.17, .3, .42, .16, .3), 0x8e6a52, 0, 0, 2.06, -.04, c); mesh(box(.5, .42, .2), 0x9a6a40, K.wood, .46, .25, .1, c); mesh(box(.12, .05, .05), 0x3a2a24, 0, .46, .49, .1, c); }
  outfit(kit, k, c, hair);
  if (k === 'man') { mesh(new T.ConeGeometry(.66, .3, 9), 0x3f6470, 0, .12, 2.62, .28, c); mesh(cyl(.66, .6, .05, 9), 0x24343e, 0, .12, 2.46, .28, c); mesh(box(.035, 1.2, .035), 0x1c1e24, 0, .215, 2.0, .42, c); }
  const hd = g.head = new T.Group(); [...c.children].forEach(m => { if (m.position.y > 1.79 && Math.abs(m.position.x) < .15 && m.position.y < 2.4 && !(k === 'thomas' && m.position.y < 1.8)) { m.position.y -= 1.8; hd.add(m); } }); flat(hd); hd.position.y = 1.8;
  flat(c); c.add(hd); b.add(c); c.rotation.x = k === 'beggar' ? .16 : .02;
  // the coat hangs in two tails that swing with the stride
  const long = k === 'man' ? .5 : k === 'officer' ? .46 : .68;
  g.tails = [-1, 1].map(s => { const t = new T.Group(); mesh(slab(.15, .2, long, .07, .06), coat, 0, s * .02, -long / 2, -.02, t); mesh(slab(.06, .06, long * .94, .2, .27), dark, 0, s * .07, -long / 2, .05, t); flat(t); t.position.set(s * .08, .98, -.07); g.add(t); return t; });
  if (k === 'priest') { g.scarf = new T.Group(); g.scarf.position.set(-.07, 1.76, -.12); let at = g.scarf; g.scarfBits = [0, 1, 2].map(i => { const q = new T.Group(); mesh(slab(.13 - i * .015, .115 - i * .015, .26, .035, .035), i % 2 ? 0x98261f : 0xb8322a, 0, 0, -.13, 0, q); flat(q); q.position.y = i ? -.25 : 0; at.add(q); at = q; return q; }); g.add(g.scarf); }
  const sleeve = new T.Color(coat).multiplyScalar(k === 'priest' || k === 'thomas' ? 1.25 : .74).getHex(); g.elbows = []; g.arms = [-1, 1].map(s => { const a = new T.Group(), e = new T.Group(); mesh(slab(.105, .095, .38, .135, .12), sleeve, 0, s * .02, -.17, 0, a); flat(a); mesh(slab(.095, .085, .34, .12, .1), sleeve, 0, s * .02, -.15, 0, e); mesh(box(.075, .1, .08), skin, 0, s * .02, -.35, 0, e); flat(e); e.position.y = -.33; a.add(e); g.elbows.push(e); a.position.set(s * .212, 1.7, 0); b.add(a); return a; });
  if (k === 'priest') { const l = g.lamp = new T.Group(), q = new T.Group(); mesh(box(.13, .19, .13), 0xffc66a, K.glow, 0, 0, 0, q, 2.6); mesh(box(.17, .05, .17), 0x7a5a2c, 0, 0, .12, 0, q); mesh(box(.17, .04, .17), 0x7a5a2c, 0, 0, -.11, 0, q); const m = bake(q); m.castShadow = false; m.frustumCulled = true; l.add(m); l.position.set(.02, -.51, .02); g.elbows[1].add(l); }
  if (k !== 'priest') [...g.legs, ...g.arms, hd].forEach(q => q.traverse(o => { o.castShadow = false; })); // the coat's shadow is enough
  g.kind = k; g.scale.setScalar(1.1); return g;
}
// How each kind of person holds their arms: [shoulder, elbow, turned in], left then right. Upper arms hang; only elbows fold.
export const HOLD = { woman: [-.22, -1.62, 1.15, -.16, -1.5, -1.15], woman2: [-.22, -1.62, 1.15, -.16, -1.5, -1.15], man: [.03, -.12, 0, -.55, -1.72, 0], man2: [.12, -.5, .5, -.12, -1.25, -.55], soldier: [-.16, -1.35, .75, -.05, -1.5, -.5], shield: [.02, -.15, 0, -.2, -1.3, -.35], officer: [.05, -.14, 0, .05, -.16, 0], thomas: [.1, -.35, .5, .1, -.35, -.5], b1: [-.18, -1.1, 1.0, -.18, -1.1, -1.0], b2: [.04, -.2, 0, .04, -.2, 0], b3: [-.18, -1.1, 1.0, -.18, -1.1, -1.0], b4: [.06, -.25, .2, .06, -.25, -.2], b5: [-.18, -1.1, 1.0, -.18, -1.1, -1.0], beggar: [-.1, -1.2, .7, -.3, -1.0, -.1], protester: [.04, -.2, 0, .04, -.35, 0], sign: [-.12, -1.85, .5, -.1, -1.95, -.1], sign2: [-.2, -1.1, .4, -.2, -1.1, -.4], kid: [-.3, -1.3, .8, -.3, -1.3, -.8], bride: [-.5, -1.2, .1, -.5, -1.2, -.1], bride2: [-.12, -.85, .75, -.12, -.85, -.75], groom: [-.6, -1.1, .1, -.6, -1.1, -.1], g1: [-.4, -1.3, .3, -.9, -1.0, -.1], g2: [-.8, -.7, -.5, -.8, -.7, .5], g3: [-.3, -1.4, .7, -.2, -1.3, -.6], g4: [-.9, -.6, -.4, -.7, -.9, .5], priest: [.02, -.16, 0, -.12, -.75, 0] };
export function pose(p, k) { const h = HOLD[k] || HOLD.officer; for (const i of [0, 1]) { p.arms[i].rotation.set(h[i * 3], h[i * 3 + 2], (i ? 1 : -1) * -.045); p.elbows[i].rotation.x = h[i * 3 + 1]; } }
// Somebody in a crowd: the same figure with the parts that never move baked together. Head and one arm stay free.
export function extra(k, seat) {
  const sit = k === 'sitter', p = person(sit ? k = 'man2' : k), g = new T.Group(), low = new T.Group(), up = new T.Group(); p.scale.setScalar(1); g.kind = k;
  pose(p, k, true); const seated = sit || seat;
  const arm = p.arms[1], head = p.head; arm.parent.remove(arm); const hang = arm.rotation.clone(); head.parent.remove(head); const at = arm.position.clone(); arm.position.set(0, 0, 0); head.position.set(0, 0, 0);
  if (seated) { p.legs.forEach((q, i) => { q.position.y = .56; q.rotation.x = -1.45; p.knees[i].rotation.x = 1.38; }); p.tails = []; } p.legs.concat(p.tails).forEach(q => low.add(q)); up.add(p.body); const fix = q => { const m = bake(q); m.frustumCulled = true; const o = new T.Group(); o.add(m); return o; };
  g.low = fix(low); /* one shadow each */ g.body = fix(up); g.arm = fix(arm); g.hang = hang; g.head = fix(head); [g.low, g.arm, g.head].forEach(o => { o.children[0].castShadow = false; }); g.arm.position.copy(at); g.head.position.set(0, 1.8, k === 'beggar' ? .28 : .03); g.body.add(g.arm, g.head); g.add(g.low, g.body); g.scale.setScalar(1.1);
  if (seat && !sit) g.body.position.y = -.44;
  if (sit) { // a man in a lawn chair: leaning back, a rug over his knees, a flask by his foot
    const lean = new T.Group(); lean.rotation.x = -.3; lean.position.set(0, -.44, .27); lean.add(g.body); g.add(lean); const c = new T.Group(), AL = 0xb8c0c4, web = [0x3f8a78, 0xe6dcc0];
    const tilt = new T.Group(); tilt.position.set(0, .5, -.24); tilt.rotation.x = -.3; c.add(tilt); for (let i = 0; i < 6; i++) mesh(box(.56, .125, .035), web[i % 2], K.cloth, 0, .1 + i * .135, 0, tilt); for (const s of [-1, 1]) { mesh(box(.05, .98, .05), AL, 0, s * .3, .42, 0, tilt); mesh(box(.05, .05, .62), AL, 0, s * .3, .47, .06, c); mesh(box(.07, .045, .6), 0x7a5236, K.wood, s * .34, .76, .08, c); mesh(box(.045, .32, .045), AL, 0, s * .34, .6, .34, c); for (const q of [-1, 1]) mesh(box(.045, .66, .045), AL, 0, s * .3, .27, .05 + q * .02, c).rotation.x = q * .75; } for (let i = 0; i < 4; i++) mesh(box(.56, .035, .13), web[i % 2], K.cloth, 0, .49, -.16 + i * .15, c); mesh(box(.62, .05, .05), AL, 0, 0, 1.38, -.52, c);
    mesh(box(.46, .07, .5), 0xa03c32, K.cloth, 0, .72, .34, c); mesh(box(.46, .36, .06), 0xa03c32, K.cloth, 0, .53, .61, c); for (const x of [-.14, .06]) { mesh(box(.05, .075, .505), 0xe0b060, K.cloth, x, .72, .34, c); mesh(box(.05, .365, .065), 0xe0b060, K.cloth, x, .53, .61, c); } mesh(box(.47, .075, .05), 0x2c3c50, K.cloth, 0, .721, .4, c);
    mesh(cyl(.065, .065, .3, 10), 0x4a6a8c, 0, .52, .15, .3, c); mesh(cyl(.07, .07, .09, 10), 0xd8d0c0, 0, .52, .34, .3, c); const m = bake(c); m.frustumCulled = true; g.add(m); }
  return g;
}

export const fogv = { value: new T.Vector4(0, 0, 0, 0) }, kit = { mesh, box, cyl, ball, slab, K, rnd, pick, LAMPS, house, person, bake, extra, shatter, time, fogv, NOISE };

// ---------- water, with a true mirror of the world above it
const glow = { value: new T.Vector4(0, 0, 0, 0) }, seaLift = { value: new T.Vector3() }, mirror = { value: null }, mirrorM = { value: new T.Matrix4() };
function water(level, rect) {
  const isDock = !!rect;
  const data = new Float32Array(W * H * 4); for (let i = 0; i < W * H; i++) { const q = cell(i % W, i / W | 0); data[i * 4] = UNDRAWN.has(q.t) ? -3 : q.h; } const tex = new T.DataTexture(data, W, H, T.RGBAFormat, T.FloatType); tex.needsUpdate = true;
  const { x0, z0, x1, z1 } = rect || LEVEL.dock, g = rect?.r ? new T.CircleGeometry(rect.r, 56).rotateX(-Math.PI / 2).translate(rect.x, 0, rect.z) : isDock ? new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2) : new T.PlaneGeometry(720, 640).rotateX(-Math.PI / 2).translate(W / 2 - 60, 0, H / 2);
  const m = new T.ShaderMaterial({ transparent: true, uniforms: { t: time, y: level, map: { value: tex }, surge, mir: mirror, mm: mirrorM, dock: { value: isDock ? 1 : 0 }, dr: { value: new T.Vector4(x0, z0, x1, z1) }, lift: seaLift, gw: glow, fogv },
    vertexShader: 'uniform float y;uniform mat4 mm;varying vec2 p;varying vec4 q;void main(){vec3 v=position;v.y=y;p=v.xz;q=mm*vec4(v,1.);gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}',
    fragmentShader: `uniform vec4 fogv;uniform float t,y,surge,dock;uniform vec3 lift;uniform sampler2D map,mir;uniform vec4 dr,gw;varying vec2 p;varying vec4 q;${NOISE}
    float land(vec2 a){ivec2 c=ivec2(floor(a));if(c.x<0||c.y<0||c.x>=${W}||c.y>=${H})return -3.;return texelFetch(map,c,0).r;}
    float near(vec2 a){float d=9.;vec2 c=floor(a);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 k=c+vec2(i,j);if(land(k+.5)>y-.02){vec2 e=max(max(k-a,a-k-1.),0.);d=min(d,length(e));}}return d;}
    void main(){
      if(dock<.5&&p.x>dr.x&&p.y>dr.y&&p.x<dr.z&&p.y<dr.w)discard;
      vec2 s=floor(vec2((p.x-p.y)*16.,(p.x+p.y)*12.)+.5); // the pixel grid, locked to the world
      float sw=n2(s*vec2(.018,.05)+vec2(t*.16,t*.3)),rp=n2(vec2(s.x*.045+t*.5,s.y*.23-t*1.1));
      vec2 uv=q.xy/q.w*.5+.5;vec2 px=1./vec2(textureSize(mir,0));
      uv+=px*vec2(floor((rp-.5)*7.+(sw-.5)*4.),floor((sw-.5)*3.));
      vec3 r=texture2D(mir,uv).rgb+texture2D(mir,uv+px*vec2(0.,3.)).rgb*.5+texture2D(mir,uv-px*vec2(0.,4.)).rgb*.35;
      vec3 c=mix(vec3(.003,.007,.013),vec3(.006,.019,.026),smoothstep(.3,.75,sw))+lift*(.5+sw);
      c+=r*vec3(.62,.72,.85)*(.45+.55*smoothstep(.25,.6,rp));
      c+=vec3(.012,.026,.030)*step(.79,rp)*smoothstep(.45,.7,sw);
      vec4 kw=slab(vec2(p.x-p.y,(p.x+p.y)*.75)*.7+vec2(t*.05,0.),vec2(1.25,.26),0.);float wt=abs(kw.w);c*=.66+.72*kw.z;c*=wt>.7?vec3(.7,1.15,1.1):wt<.14?vec3(1.35,.95,1.05):vec3(1.);c+=c*step(kw.w,0.)*.5;
      float e=near(p),wob=n2(p*2.4+t*.45)*.2,f=smoothstep(.17,.1,e+wob*.8)+.4*smoothstep(.045,.02,abs(e-.36-wob-.1*sin(t*1.1+p.x+p.y)));
      f+=surge*smoothstep(.56,.62,n2(vec2((p.x+p.y)*1.1-t*4.,(p.x-p.y)*.4))*.7+rp*.35);
      vec2 rc=floor(p*1.5),rf=fract(p*1.5)-.5;float ph=fract(t*.9+h2(rc)*7.);f+=step(.5,h2(rc+floor(t*.9+h2(rc)*7.)))*step(abs(length(rf)-ph*.4),.04)*(1.-ph)*.35;
      c+=vec3(.042,.062,.066)*min(f,1.);
      float fog=smoothstep(.45,.95,n2(p*.16+vec2(t*.05,-t*.03))*.7+n2(p*.42-t*.04)*.3)*smoothstep(0.,2.,e);c=mix(c,vec3(.012,.018,.038),fog*.55);
      float al=mix(.62,.97,clamp((y-land(p))*.8+f,0.,1.));
      if(gw.w>.001){vec2 d=floor((p-gw.xy)*8.+.5)/8.;d+=vec2(sw-.5,rp-.5)*.9;float l=length(d),an=atan(d.y,d.x)-gw.z,b=pow(abs(cos(an)),34.)*step(0.,cos(an))+.55*pow(abs(cos(an)),34.)*step(cos(an),0.);
        float g=exp(-l*l*.16)*2.1+exp(-l*.24)*.34+b*exp(-l*.085)*(1.-exp(-l*.6))*.95;g*=.62+.62*rp+.35*step(.72,rp);c+=gw.w*g*mix(vec3(1.,.62,.24),vec3(.16,.62,.52),smoothstep(1.,13.,l))*.5;al=mix(al,1.,min(1.,g*gw.w*2.));}
      if(fogv.w>0.){float dd=distance(cameraPosition.xz,p);c=mix(c,fogv.rgb,1.-exp(-fogv.w*fogv.w*dd*dd));}
      gl_FragColor=vec4(c,al);
    }` });
  const o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 1; return o;
}

// ---------- finishing passes
const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (uniforms, fragmentShader) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VS, fragmentShader });
const grade = pass({ c: { value: null }, sz: { value: new T.Vector2() }, off: { value: new T.Vector2() }, expo: { value: 1 } }, `uniform sampler2D c;uniform vec2 sz,off;uniform float expo;varying vec2 u;
  float b2(vec2 a){a=floor(a);return fract(a.x*.5+a.y*a.y*.75);}float b4(vec2 a){return b2(a*.5)*.25+b2(a);}float b8(vec2 a){return b4(a*.5)*.25+b2(a);}
  void main(){vec3 a=texture2D(c,u).rgb*1.5*expo;a=(a*(2.51*a+.03))/(a*(2.43*a+.59)+.14);a=pow(clamp(a,0.,1.),vec3(1./2.2));
    float l=dot(a,vec3(.3,.59,.11));a=mix(vec3(l),a,1.14);
    a+=vec3(.014,.030,.058)*(1.-smoothstep(0.,.5,l));a=mix(a,a*vec3(1.06,.99,.88),smoothstep(.35,.8,l));
    float d=b8(u*sz+off)-.5;a=floor(a*22.+.5+d*.95)/22.;gl_FragColor=vec4(a,1.);}`);
const blur = pass({ c: { value: null }, d: { value: new T.Vector2() }, cut: { value: 0 } }, `uniform sampler2D c;uniform vec2 d;uniform float cut;varying vec2 u;vec3 g(vec2 q){vec3 a=texture2D(c,q).rgb;return cut>0.?max(a-cut,0.)*1.6:a;}
  void main(){gl_FragColor=vec4(g(u)*.227+(g(u+d*1.385)+g(u-d*1.385))*.316+(g(u+d*3.231)+g(u-d*3.231))*.07,1.);}`);
const final = pass({ c: { value: null }, s: { value: null }, b: { value: null }, sz: { value: new T.Vector2() }, win: { value: new T.Vector4() }, t: time, fade: { value: 1 }, dof: { value: 1 } }, `uniform sampler2D c,s,b;uniform vec2 sz;uniform vec4 win;uniform float t,fade,dof;varying vec2 u;
  void main(){vec2 q=win.xy+u*win.zw;vec3 hard=texture2D(c,(floor(q*sz)+.5)/sz).rgb,soft=texture2D(s,q).rgb;
    float k=smoothstep(.25,.5,abs(u.y-.5))*dof;vec3 a=mix(hard,soft,k);
    vec3 bl=texture2D(b,q).rgb;a+=bl*vec3(1.,.82,.62)*.85;
    vec2 v=u-.5;a*=1.-dot(v,v)*vec3(1.05,.95,.75);
    gl_FragColor=vec4(a*fade,1.);}`);

// Same world, different weather. Night is the default; every mood keeps the lamps and windows lit.
export const MOODS = {
  night: { bg: 0x0a1420, air: [0x6a94cc, 0x3a2a48, .95], sun: [0x9cc0ec, 1.05, [-9, 26, 13]], lantern: 9, lamps: 1.1, sea: [.0, .0, .0], expo: 1 },
  church: { bg: 0x04060d, air: [0x6484b8, 0x3a2a3a, .8], sun: [0x7ea0d4, .7, [10, 20, 13]], lantern: 9, lamps: 1, sea: [0, 0, 0], expo: 1.08 },
  tower: { bg: 0x060b14, air: [0x6484b0, 0x40303a, .85], sun: [0x88a8d8, .7, [9, 22, 14]], lantern: 9, lamps: 1, sea: [0, 0, 0], expo: 1.05 },
  lens: { bg: 0x070910, air: [0x5870a0, 0x4a3030, .6], sun: [0x88a0d0, .35, [9, 22, 14]], lantern: 5, lamps: .8, sea: [0, 0, 0], expo: 1.05 },
  lamp: { bg: 0x16242e, air: [0x88a4b4, 0x6a4430, .9], sun: [0xa8c0cc, .7, [-9, 18, -4]], lantern: 4, lamps: 1.2, sea: [.006, .016, .018], expo: 1 },
  mole: { bg: 0x060c17, air: [0x5478b0, 0x2a2440, .8], sun: [0x86aadc, .95, [-9, 24, 11]], lantern: 9, lamps: 1.1, sea: [.002, .007, .012], expo: 1.02 },
  gallery: { bg: 0x0a1622, air: [0x7090b8, 0x3a3040, .95], sun: [0x9cb8e0, .95, [-9, 20, 9]], lantern: 7, lamps: 1.2, sea: [.003, .010, .014], expo: 1.05 },
  // the filmed sets. fog: how soon the distance goes
  parted: { bg: 0x2c3a40, air: [0x6a98a8, 0x3a3430, .8], sun: [0xc8d4d0, .9, [3, 14, -16]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1, fog: .0125 },
  wedding: { bg: 0x120d14, air: [0x7a78a8, 0x5a3a2c, .8], sun: [0x8a98d0, .5, [-7, 20, 9]], lantern: 0, lamps: 1.15, sea: [0, 0, 0], expo: 1, fog: .004 },
  ash: { bg: 0x2a211d, air: [0x8a8a94, 0x4a3428, .75], sun: [0xb0a8a4, .8, [-8, 14, 9]], lantern: 0, lamps: 1.1, sea: [0, 0, 0], expo: 1, fog: .034 },
  squall: { bg: 0x101a26, air: [0x7090b8, 0x2a3040, .9], sun: [0x9cb8e0, .9, [-9, 20, 14]], lantern: 0, lamps: 1, sea: [.003, .010, .014], expo: 1.05, fog: .011 },
  hall: { bg: 0x0c131e, air: [0x86a0c0, 0x3a3c48, .85], sun: [0xa8c0e0, .4, [5, 18, 12]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1, fog: .003 },
  road: { bg: 0x0a0f18, air: [0x587098, 0x20222c, .75], sun: [0x86a0cc, .6, [-9, 20, 6]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1.05, fog: .017 },
  verge: { bg: 0x2c3a48, air: [0x8aa4bc, 0x3a3a38, 1.05], sun: [0xb0c4d8, .7, [-9, 18, 9]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1, fog: .026 },
  hill: { bg: 0x22303c, air: [0x8aa6c0, 0x3a3c40, 1.05], sun: [0xb4c8dc, 1, [-8, 18, 12]], lantern: 0, lamps: 1, sea: [.005, .016, .020], expo: 1, fog: .010 },
  flock: { bg: 0x2e3b47, air: [0x9ab0c4, 0x4a4a4c, 1.1], sun: [0xd8c8a8, .8, [6, 9, -16]], lantern: 0, lamps: 1, sea: [.008, .018, .022], expo: 1, fog: .0085 },
  lookout: { bg: 0x1a2938, air: [0x86a4c4, 0x3a3844, 1], sun: [0xa4bcd8, .9, [-9, 20, 9]], lantern: 0, lamps: 1.3, sea: [.004, .013, .018], expo: 1.04, fog: .0062 },
  dusk: { bg: 0x241626, air: [0x9a80b4, 0x5a3444, 1.15], sun: [0xff9a58, 2.1, [-15, 13, 7]], lantern: 7, lamps: .9, sea: [.035, .014, .03], expo: 1 },
  storm: { bg: 0x1c2c30, air: [0xa4c4c4, 0x4a4c50, 2.1], sun: [0xe8ecd8, 1.7, [-9, 22, 13]], lantern: 4, lamps: .55, sea: [.012, .035, .036], expo: .95 },
};
// what each place shows
export const AREAS = { mole: { sea: true, rain: true, mood: 'mole' }, out: { sea: true, rain: true, mood: 'night' }, church: { sea: false, rain: false, mood: 'church' }, tower: { sea: false, rain: false, mood: 'tower' }, lens: { sea: false, rain: false, mood: 'lens' }, shaft: { sea: false, rain: false, mood: 'tower' }, shade: { sea: false, rain: false, mood: 'lens' }, gallery: { sea: true, rain: true, mood: 'gallery' }, lamp: { sea: true, rain: true, mood: 'lamp' } };
for (const n in STAGES) AREAS['@' + n] = STAGES[n];
export function createScene(canvas) {
  const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.outputColorSpace = T.LinearSRGBColorSpace;
  const clip = new T.Plane(new T.Vector3(0, 1, 0), 100); R.clippingPlanes = [clip];
  const S = new T.Scene(); S.background = new T.Color(); S.fog = new T.FogExp2(0, 0);
  const air = new T.HemisphereLight(0xffffff, 0xffffff, 1); S.add(air); let mood = MOODS.night;
  const moon = new T.DirectionalLight(0x8fb4e0, .62); moon.castShadow = true; moon.shadow.mapSize.set(1024, 1024); Object.assign(moon.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 60 }); moon.shadow.bias = -.002; moon.shadow.normalBias = .05; S.add(moon, moon.target);
  const lantern = new T.PointLight(0xff9a3c, 17, 11, 1.35); lantern.castShadow = true; lantern.shadow.mapSize.set(256, 256); lantern.shadow.camera.near = .12; lantern.shadow.bias = -.006; lantern.shadow.normalBias = .06; S.add(lantern);
  const fixed = new T.Group(), live = new T.Group(), tall = new T.Group(); S.add(live); let watcher; // somebody up on the lighthouse
  fixed.add(terrain()); LEVEL.buildings.forEach(b => house(fixed, ...b, null, .24)); LEVEL.drowned.forEach(b => house(fixed, ...b, -3, .12)); LEVEL.fronts.forEach(b => house(fixed, ...b, -1.45, .5)); church(fixed); { const o = new T.Group(); lighthouse(o, live, LEVEL.lighthouse); const m = bake(o); m.frustumCulled = true; m.position.set(-LEVEL.lighthouse.x, -1, -LEVEL.lighthouse.z); tall.add(m); tall.position.set(LEVEL.lighthouse.x, 1, LEVEL.lighthouse.z); live.add(tall); { const w = extra('thomas'); w.scale.setScalar(.7); w.position.set(.92, 10.5, 1.12); w.rotation.y = .62; tall.add(w); watcher = w; } } lighthouse(fixed, null, LEVEL.light2); const sets = build(kit); sets.church(fixed, live); sets.tower(fixed, live); sets.city(fixed, live); sets.films(live); const horn = mesh(new T.ConeGeometry(.2, .6, 14).rotateZ(1.57), 0xe8dcc0, 0, 13.6, 1.3, 24.4, live); horn.visible = false; LEVEL.props.forEach(p => prop(fixed, live, p)); dressing(fixed);
  { const g = new T.Group(); g.position.set(26.5, 1, 28.5); live.add(g); mesh(box(.6, .5, .6), 0x8a7a5e, K.quay, 0, .25, 0, g); mesh(cyl(.09, .12, .8, 10), 0x2c3440, 0, 0, .8, 0, g); wheel = new T.Group(); wheel.position.set(0, 1.2, 0); g.add(wheel); wheel.rotation.x = .35; mesh(new T.TorusGeometry(.5, .07, 8, 24).rotateX(Math.PI / 2), 0xd0382c, 0, 0, 0, 0, wheel); for (let i = 0; i < 3; i++) mesh(box(.95, .07, .07), 0xd0382c, 0, 0, 0, 0, wheel).rotation.y = i * Math.PI / 3; }
  const parts = chunks(fixed); parts.forEach(m => S.add(m)); let room = '';
  let area = 'out', fallT = -1, lastSeen = '', turn = 0;
  // many lamps, eight real lights: the nearest are lit, and fade as they are handed over
  LAMPS.push([12.9, 6.8, 92.9, 11, 8], [13.8, 2.8, 5.8, 8, 6]);
  LAMPS.push([0, -90, 0, 14, 9]); let wicks = 1; const src = LAMPS.map(([x, y, z, i = 24, d = 10, c = 0xffa04a, tag]) => ({ tag, p: new T.Vector3(x, y, z), i, d, c: new T.Color(c), k: 0 })), lights = Array.from({ length: 8 }, () => { const l = new T.PointLight(0xffa04a, 0, 10, 1.5); S.add(l); return l; });
  const film = stages(kit, S, ([x, y, z, i, d, c, on]) => src.push({ on, p: new T.Vector3(x, y, z), i, d, c: new T.Color(c), k: 0 }));
  const key = src[src.length - 1]; spot = new T.SpotLight(0xffc070, 1.1, 0, .13, .7, 0); spot.position.set(LEVEL.lighthouse.x, 12.15, LEVEL.lighthouse.z); S.add(spot, spot.target);
  const sea = water(seaY), dock = water(dockY, LEVEL.dock), well = water(wellY, LEVEL.well); S.add(sea, dock, well);
  const side = new T.Mesh(new T.CylinderGeometry(LEVEL.well.r + .02, LEVEL.well.r + .02, 1, 56, 1, true), new T.MeshBasicMaterial({ color: 0x06202a, transparent: true, opacity: .62, depthWrite: false })); side.position.set(LEVEL.well.x, 0, LEVEL.well.z); side.renderOrder = 2; S.add(side); // the cut edge of the water, on the side the wall is missing

  const lines = (n, colour, a) => { const p = new Float32Array(n * 6), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); const o = new T.LineSegments(g, new T.LineBasicMaterial({ color: colour, transparent: true, opacity: a, depthWrite: false })); o.frustumCulled = false; o.renderOrder = 3; S.add(o); return [o, p]; };
  const N = 260, rs = Array.from({ length: N }, () => [rnd() * 30 - 15, rnd() * 18, rnd() * 30 - 15, 15 + rnd() * 7]), [rain, rp] = lines(N, 0x5f88b0, .3);
  const M = 46, ms = Array.from({ length: M }, () => [rnd() * 9 - 4.5, rnd() * 3, rnd() * 9 - 4.5, rnd() * 9]), mp = new Float32Array(M * 3), mc = new Float32Array(M * 3), mg = new T.BufferGeometry(); mg.setAttribute('position', new T.BufferAttribute(mp, 3)); mg.setAttribute('color', new T.BufferAttribute(mc, 3));
  const motes = new T.Points(mg, new T.PointsMaterial({ size: 1, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); motes.frustumCulled = false; motes.renderOrder = 4; S.add(motes);

  // one long wave, coming down the screen at you
  const cg = new T.PlaneGeometry(64, 5, 96, 14).rotateX(-Math.PI / 2), crestU = { t: time, a: { value: 0 }, y: seaY };
  const crest = new T.Mesh(cg, new T.ShaderMaterial({ transparent: true, side: T.DoubleSide, uniforms: crestU,
    vertexShader: `uniform float t,a,y;varying float h,z;varying vec2 p;${NOISE}void main(){vec3 v=position;z=v.z;float n=.72+.55*n2(vec2(v.x*.22+t*.35,t*.4));float f=v.z>0.?exp(-v.z*v.z*1.9):exp(-v.z*v.z*.42);h=f*n;v.y=h*a;v.z+=h*a*.35;v.x+=0.;vec4 w=modelMatrix*vec4(v,1.);w.y+=max(y,0.)*.12-.08;p=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `uniform float t,a;varying float h,z;varying vec2 p;${NOISE}void main(){if(h*a<.1)discard;vec2 s=floor(vec2((p.x-p.y)*16.,(p.x+p.y)*12.)+.5);vec4 k=slab(vec2(p.x-p.y,(p.x+p.y)*.75)*.8+vec2(0.,t*.6),vec2(1.1,.22),0.);float n=n2(s*vec2(.09,.16)+vec2(t*.7,-t*3.));
      vec3 c=mix(vec3(.004,.014,.022),vec3(.02,.075,.085),h)*(.6+.9*k.z);float f=smoothstep(.78,.96,h+n*.42-.1)+step(.72,n)*smoothstep(.3,.8,h)*step(0.,z)*.7;c+=vec3(.16,.22,.25)*min(f,1.);gl_FragColor=vec4(c,smoothstep(.1,.24,h*a));}` }));
  crest.frustumCulled = false; crest.renderOrder = 2; crest.rotation.y = Math.PI / 4; crest.visible = false; S.add(crest);
  const SN = 320, sq = Array.from({ length: SN }, () => ({ l: 0 })), [spray, sp] = lines(SN, 0xb8ccd4, .75); let sprayAt = 0; const burst = (x, y, z, n, w = 3, up = 1) => { for (let i = 0; i < n; i++) { const o = sq[sprayAt = (sprayAt + 1) % SN], u = (rnd() - .5) * w; Object.assign(o, { x: x + u, y, z: z - u + rnd() * .5, vx: rnd() * 1.6 + .2, vy: (2.5 + rnd() * 4.5) * up, vz: rnd() * 1.6 + .2, l: 1 }); } };
  // The house comes apart: loose stones first, then the front of it, and the whole weight reaches the water at SEA seconds, with the sound
  const foam = new T.Group(); foam.visible = false; S.add(foam); const UP = new T.Vector3(0, 1, 0), way = new T.Vector3(); for (let i = 0; i < 280; i++) { const q = mesh(box(1, 1, 1), [0x9ab8c4, 0xc4d6da, 0xeef4f2][i % 3], 0, 0, 0, 0, foam); q.castShadow = false; }
  const plume = () => { foam.visible = true; foam.children.forEach((q, i) => { const a = rnd() * 6.28, r = .2 + 2.9 * Math.sqrt(rnd()), back = i > 200; Object.assign(q, { x0: 42 + Math.cos(a) * r, z0: 26.5 + Math.sin(a) * r * 1.25, vx: Math.cos(a) * (.5 + r * .7), vz: Math.sin(a) * (.5 + r * .7), vy: (10.5 - r * 2.2) * (.25 + rnd() * .85), lag: back ? .45 + rnd() * .5 : rnd() * .16, big: .05 + rnd() * rnd() * .13 }); if (back) q.vy *= .6; }); };
  const spume = t => { let on = 0; for (const q of foam.children) { const u = t - q.lag, y = q.vy * u - 6.2 * u * u; q.visible = u > 0 && y > -.5; if (u < 0) on++; if (!q.visible) continue; on++; q.position.set(q.x0 + q.vx * u, y, q.z0 + q.vz * u); way.set(q.vx, q.vy - 12.4 * u, q.vz); const v = way.length(); q.quaternion.setFromUnitVectors(UP, way.divideScalar(v || 1)); q.scale.set(q.big, .12 + v * .1, q.big); } if (!on) foam.visible = false; };
  const SEA = 2.95, G = 11; const crumble = bits => bits.children.forEach(q => { const c = q.at, drop = Math.sqrt(2 * Math.max(.4, c.y) / G), early = c.y > 1 && rnd() < .2; q.position.copy(c); q.rotation.set(0, 0, 0); q.visible = true; Object.assign(q, { wet: 0, go: early ? .75 + rnd() * 1.2 : Math.max(.9, SEA - drop + (rnd() - .6) * .34), vx: -(.3 + rnd() * 1.5) * (early ? 1.5 : 1), vz: .2 + rnd() * 1.1, rx: (rnd() - .5) * 3, rz: .4 + rnd() * 2.2 }); });
  const collapse = dt => { const was = fallT; fallT += dt; const [, bits] = sets.cliff.children; if (foam.visible) spume(fallT - SEA); if (!bits.visible) return; if (was < SEA && fallT >= SEA) plume(); if (was < SEA && fallT >= SEA) for (let k = 0; k < 7; k++) { burst(39.8 + k * .9, .2, 29.8 - k * .1, 20, 1.6, 1.75); burst(40.4 - k * .1, .2, 23.4 + k, 18, 1.6, 1.6); } let left = 0;
    for (const q of bits.children) { if (!q.visible) continue; left++; const u = fallT - q.go, c = q.at, give = Math.min(1, fallT / 2); if (u < 0) { q.position.set(c.x - give * give * .02 * c.y + Math.sin(fallT * 37 + c.y) * .02 * give, c.y - give * give * .08, c.z); continue; } q.position.set(c.x - .02 * c.y + q.vx * u, c.y - .08 - G / 2 * u * u, c.z + q.vz * u); q.rotation.x = q.rx * u; q.rotation.z = q.rz * u; if (!q.wet && q.position.y < .2) { q.wet = 1; burst(q.position.x, .2, q.position.z, 2, 1.2); } if (q.position.y < -3.4) q.visible = false; } if (!left) bits.visible = false; };
  let bolt = 0, nextBolt = 9; const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // boards and blocks that give way, and the two pieces of jetty that drift
  const loose = LOOSE.map(([, k, cs]) => { const g = new T.Group(), o = new T.Group(), xs = cs.map(c => c[0]), zs = cs.map(c => c[1]), x0 = Math.min(...xs), x1 = Math.max(...xs) + 1, z0 = Math.min(...zs), z1 = Math.max(...zs) + 1, w = x1 - x0, d = z1 - z0;
    { for (const [cx, cz] of cs) mesh(box(.97, 3.4, .97), pick([0x7d7a78, 0x8a8478, 0x6e6c72]), K.quay, cx + .5 - (x0 + x1) / 2, -1.7, cz + .5 - (z0 + z1) / 2, o); }
    const m = bake(o); m.frustumCulled = true; g.add(m); g.position.set((x0 + x1) / 2, 1.02, (z0 + z1) / 2); live.add(g); return g; });
  const floats = FLOATERS.map(({ k, c }) => { const o = new T.Group();
    if (k === 'deck') { for (let j = 0; j < 9; j++) mesh(box(3.1, .12, .33), pick([0x8a6240, 0x7a5236, 0x94704a]), K.wood, 0, .4, -1.38 + j * .345, o); for (const a of [-1, 1]) { mesh(box(.16, .2, 3.1), 0x4a3226, K.wood, a * 1.25, .26, 0, o); for (const b of [-1, 1]) { mesh(cyl(.32, .32, .9, 14).rotateX(Math.PI / 2), 0x6a3a2c, 0, a * .8, .05, b * .8, o); mesh(cyl(.07, .08, 1, 8), 0x3a2a24, K.wood, a * 1.4, .6, b * 1.4, o); } } }
    if (k === 'boat') { for (let j = 0; j < 8; j++) mesh(box(2.7, .1, .36), pick([0x8a6240, 0x7a5236]), K.wood, 0, .41, -1.28 + j * .366, o); mesh(slab(3, 2.5, .62, 3, 2.6), 0x2f5a6a, K.wood, 0, .06, 0, o); for (const a of [-1, 1]) { mesh(box(.14, .16, 3), 0xd8c8a0, K.wood, a * 1.46, .42, 0, o); for (const b of [-1, 1]) mesh(cyl(.13, .13, .12, 10).rotateZ(Math.PI / 2), 0x1a1a1e, 0, a * 1.58, .2, b * .8, o); } }
    if (k === 'crate') { const D = 0x8a5628; mesh(box(1.5, .5, 1.5), 0xc88444, K.wood, 0, .25, 0, o); for (const a of [-1, 1]) for (const b of [-1, 1]) mesh(box(.18, .54, .18), D, K.wood, a * .7, .26, b * .7, o); for (const a of [-1, 1]) { mesh(box(1.6, .1, .14), D, K.wood, 0, .47, a * .72, o); mesh(box(.14, .1, 1.6), D, K.wood, a * .72, .47, 0, o); } }
    if (k === 'car') { mesh(box(2.7, .34, 1.34), c, 0, 0, .33, 0, o); mesh(box(1.5, .42, 1.2), 0x101a24, K.glass, 0, .72, 0, o, .3); mesh(box(1.46, .1, 1.3), c, 0, 0, .95, 0, o); for (const a of [-1, 1]) { for (const b of [-1, 1]) { mesh(cyl(.25, .25, .2, 14).rotateX(Math.PI / 2), 0x14161c, 0, a * .82, .24, b * .6, o); mesh(box(.08, .42, .08), c, 0, a * .7, .72, b * .6, o); mesh(box(.06, .12, .24), a > 0 ? 0xffd890 : 0xb02820, K.glow, a * 1.36, .38, b * .44, o, a > 0 ? .9 : .7); } mesh(box(.1, .1, 1.3), 0x8a8e94, 0, a * 1.38, .2, 0, o); } }
    const m = bake(o); m.frustumCulled = true; const g = new T.Group(); g.add(m); live.add(g); return g; });

  // the two pans in the weight room, on their chains
  const pans = PANS.map(([x0, z0, x1, z1]) => { const o = new T.Group(); for (let i = 0; i < 9; i++) mesh(box(3, .14, .33), pick([0x8a6240, 0x7a5236]), K.wood, 0, -.07, -1.32 + i * .33, o); for (const a of [-1, 1]) { mesh(box(.14, .2, 3), 0x2c3440, 0, a * 1.43, -.12, 0, o); for (const b of [-1, 1]) { const c = mesh(cyl(.035, .035, 3.9, 6), 0x2c3440, 0, a * .72, 1.8, b * .72, o); c.rotation.set(-b * .37, 0, a * .37); } } mesh(cyl(.05, .05, 9, 6), 0x2c3440, 0, 0, 8, 0, o); const m = bake(o); m.frustumCulled = true; const g = new T.Group(); g.add(m); g.position.set((x0 + x1 + 1) / 2, 8, (z0 + z1 + 1) / 2); live.add(g); return g; });

  const cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 141), cam2o = new T.OrthographicCamera(-1, 1, 1, -1, 1, 141), pcam = new T.PerspectiveCamera(50, 1, .3, 420), pcam2 = new T.PerspectiveCamera(50, 1, .3, 420); // the second pair is for filming: st.cine = { p, t, fov }
  const rt = (o = {}) => new T.WebGLRenderTarget(4, 4, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, ...o }), lin = { minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false };
  const world = rt({ type: T.HalfFloatType }), refl = rt({ type: T.HalfFloatType }), low = rt({ depthBuffer: false }), s1 = rt(lin), s2 = rt(lin), b1 = rt(lin), b2 = rt(lin); mirror.value = refl.texture;
  const ps = new T.Scene(), pc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), fs = new T.Mesh(new T.PlaneGeometry(2, 2), final); fs.frustumCulled = false; ps.add(fs); const run = (m, to) => { fs.material = m; R.setRenderTarget(to); R.render(ps, pc); };
  let lw = 1, lh = 1, px = 2, quality = 1;
  function size(q = quality) {
    quality = q; { const on = q > .75; lantern.shadow.intensity = on ? 1 : 0; lantern.shadow.autoUpdate = on; } /* not castShadow: that would rebuild every material in the middle of a walk */ const w = innerWidth, h = innerHeight; px = Math.max(2, Math.round(Math.min(w, h) / 230)); lw = Math.ceil(w / px / 2) * 2 + 2; lh = Math.ceil(h / px / 2) * 2 + 2;
    lastSeen = ''; R.setPixelRatio(q > .55 ? Math.min(devicePixelRatio || 1, 2) : 1); R.setSize(w, h, false); for (const t of [world, refl, low]) t.setSize(lw, lh); for (const t of [s1, s2, b1, b2]) t.setSize(lw >> 1, lh >> 1);
    grade.uniforms.sz.value.set(lw, lh); final.uniforms.sz.value.set(lw, lh); final.uniforms.win.value.z = w / px / lw; final.uniforms.win.value.w = h / px / lh;
  }
  size(); addEventListener('resize', () => size()); const focus = new T.Vector3(), v = new T.Vector3(), m4 = new T.Matrix4(), aim = new T.Vector3(), yq = new T.Quaternion(), yx = new T.Vector3(0, 1, 0);
  function setMood(id) { const m = mood = MOODS[id] || MOODS.night; S.background.setHex(m.bg); air.color.setHex(m.air[0]); air.groundColor.setHex(m.air[1]); air.intensity = m.air[2]; moon.color.setHex(m.sun[0]); moon.intensity = m.sun[1]; seaLift.value.set(...m.sea); grade.uniforms.expo.value = m.expo; S.fog.density = m.fog || 0; S.fog.color.copy(S.background); fogv.value.set(S.background.r, S.background.g, S.background.b, m.fog || 0); }
  function setArea(a) { area = a; wet.value = AREAS[a].rain ? 1 : 0; setMood(AREAS[a].mood); }
  const IN = [[sets.arm, 'gear'], [sets.valve, 'foot'], [sets.lever, 'shaft'], [pans[0], 'shaft'], [pans[1], 'shaft'], [sets.town, 'gallery'], [tall, 'out'], ...floats.map(g => [g, 'mole']), [sets.bell, 'mole'], [sets.hatch, 'lamp'], [sets.candles, 'church']];
  function show(r) { if (r === room) return; room = r; parts.forEach(m => { m.visible = m.userData.room === r; }); IN.forEach(([o, q]) => { o.visible = q === r; }); }
  setArea('church');
  return {
    S, wheel, barriers, size, setMood, setArea, horn, loose, floats, pans, burst, bell: sets.bell, hatch: sets.hatch, setCandles(n) { sets.candles.children.forEach((c, i) => { c.visible = i < n; }); wicks = n / 10; }, lever: sets.lever, room: () => room, info: R.info, falling: () => fallT, area: () => area, people: sets.people, valve: sets.valve, arm: sets.arm, get thomas() { return sets.thomas; }, fall(done) { fallT = done === false ? -1 : done ? 9 : 0; const [whole, bits] = sets.cliff.children; whole.visible = done === false; bits.visible = !done && done !== false; foam.visible = false; if (bits.visible) crumble(bits); },
    frame(dt, st) {
      time.value += dt; const t = time.value, stage = st.set?.stage || ''; show(stage ? 'stage' : st.room); seaY.value = st.sea; dockY.value = st.dock; surge.value = st.surge; final.uniforms.fade.value = st.fade; final.uniforms.dof.value = st.cine ? 0 : 1;
      // snap the camera to whole pixels, then slide the finished picture by the remainder
      const fx = st.focus.dot(RIGHT) * PPU, fy = st.focus.dot(UP) * PPU, rx = Math.round(fx), ry = Math.round(fy); focus.copy(st.focus).addScaledVector(RIGHT, (rx - fx) / PPU).addScaledVector(UP, (ry - fy) / PPU);
      const wn = final.uniforms.win.value; wn.x = (1 - wn.z) / 2 + (fx - rx) / lw; wn.y = (1 - wn.w) / 2 + (fy - ry) / lh; grade.uniforms.off.value.set(((rx % 8) + 8) % 8, ((ry % 8) + 8) % 8);
      for (const c of [cam, cam2o]) { c.left = -lw / 2 / PPU; c.right = lw / 2 / PPU; c.top = lh / 2 / PPU; c.bottom = -lh / 2 / PPU; c.updateProjectionMatrix(); }
      cam.up.set(0, 1, 0); cam.position.copy(focus).addScaledVector(DIR, 60); cam.lookAt(focus); cam.updateMatrixWorld();
      moon.target.position.copy(focus); moon.position.copy(focus).add(v.set(...mood.sun[2]));
      const fl = Math.sin(t * 9) * .04 + Math.sin(t * 23) * .03 + Math.sin(t * 3.1) * .04; st.lamp.getWorldPosition(v); lantern.position.set(v.x + (v.x - st.player.x) * .5, v.y + .45, v.z + (v.z - st.player.z) * .5); lantern.intensity = st.set?.hide ? 0 : mood.lantern * (st.set?.dim ?? 1) * (1 + fl); { const q = st.set?.key; key.p.set(...(q || [0, -90, 0])); key.i = q?.[3] ?? 14; key.d = q?.[4] ?? 9; key.c.setHex(q?.[5] ?? 0xffa04a); } const lean = st.set?.lean || 0, sink = st.set?.sink || 0; tall.rotation.set(0, 0, 0); tall.rotation.z = lean; tall.rotation.x = -lean * .35; tall.position.y = 1 - sink; watcher.visible = !st.set?.alone; watcher.body.rotation.z = Math.sin(t * .5) * .02; sets.staging(t, st, area); sets.front.visible = !!st.set?.front;
      for (const q of src) q.k = q.on && q.on !== stage ? 999 : q.p.distanceTo(focus) - q.d * .35; src.sort((a, b) => a.k - b.k);
      lights.forEach((l, i) => { const q = src[i], n = src[8].k, w = Math.min(1, Math.max(0, (n - q.k) / 2.5)) * Math.min(1, Math.max(0, (17 - q.k) / 4)); l.position.copy(q.p); l.color.copy(q.c); l.distance = q.d; l.intensity = (q.tag === 'candles' ? wicks : 1) * q.i * w * mood.lamps * (1 + fl * .5) * (q.p.z === 33.5 && Math.sin(t * 2.3) + Math.sin(t * 7.1) > 1.35 ? .2 : 1); });
      const lit = LIGHTS[area], a = lit ? st.sweep : -t * .42; beam.rotation.set(0, -a, 0); aim.set(Math.cos(a), 0, Math.sin(a));
      const top = area === 'lamp' || area === 'gallery'; const lh0 = area === 'mole' ? LEVEL.light2 : LEVEL.lighthouse; beam.position.set(area === 'gallery' ? 53.5 : top ? 36.5 : lh0.x, top ? 18.2 : 12.15, area === 'gallery' ? 331.5 : top ? 186.5 : lh0.z); beam.visible = (top || area === 'out' || area === 'mole') && sink < 11; if (lean && area === 'out') { v.set(0, 11.15, 0).applyEuler(tall.rotation); beam.position.copy(tall.position).add(v); beam.quaternion.setFromEuler(tall.rotation).multiply(yq.setFromAxisAngle(yx, -a)); } glow.value.set(st.set?.gx ?? lh0.x, st.set?.gz ?? lh0.z, a, area === 'out' ? st.set?.glow || 0 : 0);
      sets.sweeps.forEach((w, i) => { w.visible = !!lit && i < lit.beams; if (w.visible) { w.position.set(lit.x, 13.05, lit.z); w.scale.set(lit.r / 7.4, 1, lit.r / 7.4 * (lit.beams > 1 ? .8 : 1)); w.rotation.y = -a + i * Math.PI; } });
      if (lit) { spot.position.set(lit.x, 15.2, lit.z); spot.angle = .2; spot.intensity = 5; spot.target.position.copy(spot.position).addScaledVector(aim, 7); spot.target.position.y = 13.2; } else { spot.position.copy(beam.position); spot.angle = .13; spot.intensity = 1.1; spot.target.position.copy(spot.position).addScaledVector(aim, 30); spot.target.position.y = .5; } if (stage) { const q = st.set.spot; spot.intensity = q ? q[6] : 0; if (q) { spot.angle = q[7]; spot.position.set(q[0], q[1], q[2]); spot.target.position.set(q[3], q[4], q[5]); } }
      wellY.value = st.well; side.visible = room === 'foot' && st.well > 4.02; side.scale.y = Math.max(.01, st.well - 4); side.position.y = (st.well + 4) / 2; if (sets.tick) sets.tick(t, dt, focus, st, area);
      if (fallT >= 0) collapse(dt);
      for (let i = 0; i < N; i++) { const q = rs[i]; q[1] -= q[3] * dt; if (q[1] < 0) q[1] += 18; const x = focus.x + q[0] + q[1] * .12, z = focus.z + q[2], j = i * 6, y = area === 'lamp' && Math.hypot(x - 36.5, z - 186.5) < 6.8 ? -99 : q[1]; rp[j] = x; rp[j + 1] = y; rp[j + 2] = z; rp[j + 3] = x + .05; rp[j + 4] = y + .42; rp[j + 5] = z; } rain.geometry.attributes.position.needsUpdate = true;
      for (let i = 0; i < M; i++) { const q = ms[i], k = q[3] + t * .5, who = stage ? focus : st.player; let X = q[0] + Math.sin(k) * .5 + t * .15, Z = q[2] + Math.cos(k * .7) * .5; X = ((X - who.x + 4.5) % 9 + 9) % 9 - 4.5; Z = ((Z - who.z + 4.5) % 9 + 9) % 9 - 4.5; mp[i * 3] = who.x + X; mp[i * 3 + 1] = who.y + .2 + (q[1] + t * .1 + Math.sin(k * 1.3) * .2) % 3; mp[i * 3 + 2] = who.z + Z; const b = Math.max(0, 1 - Math.hypot(X, Z) / 4.5) * (.5 + .5 * Math.sin(k * 3)); mc[i * 3] = b * 1.1; mc[i * 3 + 1] = b * .62; mc[i * 3 + 2] = b * .22; } mg.attributes.position.needsUpdate = mg.attributes.color.needsUpdate = true;
      crest.visible = !!st.wave; if (st.wave) { const q = st.wave.s / Math.SQRT2; crest.position.set(st.wave.x + q, 0, st.wave.z + q); crestU.a.value = st.wave.a; }
      sq.forEach((o, i) => { const j = i * 6; if (o.l > 0) { o.l -= dt * .95; o.vy -= 11 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; sp[j] = o.x; sp[j + 1] = o.y; sp[j + 2] = o.z; sp[j + 3] = o.x + .02; sp[j + 4] = o.y + .07; sp[j + 5] = o.z; } else sp[j + 1] = sp[j + 4] = -50; }); spray.geometry.attributes.position.needsUpdate = true;
      if ((area === 'mole' || area === 'gallery') && !calm && (nextBolt -= dt) < 0) { nextBolt = 15 + rnd() * 16; bolt = 1; st.thunder?.(); } bolt = Math.max(0, bolt - dt * 1.7, film.tick(stage, st.set?.t || 0, calm, st.set)); moon.intensity = mood.sun[1] * (1 + bolt * bolt * 1.7); air.intensity = mood.air[2] * (1 + bolt * bolt * .8);
      // the world upside down, for the water
      R.shadowMap.autoUpdate = true;
      sea.visible = dock.visible = AREAS[area].sea; well.visible = room === 'foot'; rain.visible = AREAS[area].rain;
      const seen = area + stage + !!st.cine + room; if ((AREAS[area].sea || room === 'foot') && (quality > .6 || seen !== lastSeen || ++turn % 3 === 0)) { lastSeen = seen;
        const L = room === 'foot' ? st.well : st.sea; const Q = st.cine, cam2 = Q ? pcam2 : cam2o; if (Q) { cam2.fov = Q.fov; cam2.aspect = lw / lh; cam2.updateProjectionMatrix(); cam2.projectionMatrix.elements[9] -= Q.up || 0; cam2.projectionMatrixInverse.copy(cam2.projectionMatrix).invert(); cam2.position.set(Q.p[0], 2 * L - Q.p[1], Q.p[2]); v.set(Q.t[0], 2 * L - Q.t[1], Q.t[2]); } else { cam2.position.copy(cam.position); cam2.position.y = 2 * L - cam.position.y; v.copy(focus); v.y = 2 * L - focus.y; } cam2.up.set(0, -1, 0); cam2.lookAt(v); cam2.updateMatrixWorld(); mirrorM.value.multiplyMatrices(cam2.projectionMatrix, m4.copy(cam2.matrixWorld).invert());
        clip.constant = -L - .02; crest.visible = spray.visible = false; const dry = sets.people.filter(p => p.g.visible && p.g.position.x < 41.5).map(p => p.g).concat((st.dry || []).filter(g => g.visible)); dry.forEach(g => { g.visible = false; }); sea.visible = dock.visible = well.visible = rain.visible = motes.visible = false; R.setRenderTarget(refl); R.render(S, cam2); crest.visible = !!st.wave; spray.visible = true; dry.forEach(g => { g.visible = true; }); sea.visible = dock.visible = AREAS[area].sea; motes.visible = true; well.visible = room === 'foot'; rain.visible = AREAS[area].rain; R.shadowMap.autoUpdate = false;
      }
      clip.constant = 100; R.setRenderTarget(world); if (st.cine) { const Q = st.cine; pcam.fov = Q.fov; pcam.aspect = lw / lh; pcam.updateProjectionMatrix(); pcam.projectionMatrix.elements[9] -= Q.up || 0; pcam.projectionMatrixInverse.copy(pcam.projectionMatrix).invert(); pcam.position.set(...Q.p); pcam.up.set(0, 1, 0); pcam.lookAt(...Q.t); pcam.updateMatrixWorld(); } R.render(S, st.cine ? pcam : cam);
      grade.uniforms.c.value = world.texture; run(grade, low);
      blur.uniforms.cut.value = 0; blur.uniforms.c.value = low.texture; blur.uniforms.d.value.set(2 / lw, 0); run(blur, s1); blur.uniforms.c.value = s1.texture; blur.uniforms.d.value.set(0, 2 / lh); run(blur, s2);
      blur.uniforms.cut.value = .62; blur.uniforms.c.value = s2.texture; blur.uniforms.d.value.set(3 / lw, 0); run(blur, b1); blur.uniforms.cut.value = 0; blur.uniforms.c.value = b1.texture; blur.uniforms.d.value.set(0, 3 / lh); run(blur, b2); blur.uniforms.c.value = b2.texture; blur.uniforms.d.value.set(5 / lw, 0); run(blur, b1); blur.uniforms.c.value = b1.texture; blur.uniforms.d.value.set(0, 5 / lh); run(blur, b2);
      final.uniforms.c.value = low.texture; final.uniforms.s.value = s2.texture; final.uniforms.b.value = b2.texture; run(final, null);
    },
  };
}
