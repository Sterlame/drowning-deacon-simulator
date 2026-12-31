// A real 3D world drawn very small: textured in code, lit by a carried lantern, then
// dithered, scaled up in hard pixels, and finished with glow and soft-focus edges.
import * as T from '../vendor/three.min.js';
import { W, H, cell, LEVEL, LOOSE, LIGHTS, PANS, FLOATERS, roomOf } from './level.js?v=20261231b';
import { build, smallThing, COATS, outfit } from './places.js?v=20261231b';
import { estate } from './estate.js?v=20261231b';
import { float } from './float.js?v=20261231b';
import { edges } from './edges.js?v=20261231b';
import { extras } from './extras.js?v=20261231b';
import { joins } from './joins.js?v=20261231b';
import { valley } from './valley.js?v=20261231b';
import { uni } from './uni.js?v=20261231b';
import { gaol } from './gaol.js?v=20261231b';
import { ark } from './ark.js?v=20261231b';
import { last } from './last.js?v=20261231b';
import { stages, STAGES } from './stages.js?v=20261231b';
import { oil } from './oil.js?v=20261231b';
import { faces } from './faces.js?v=20261231b';

// One tile step is exactly 16 pixels across and 12 down, so every tile edge draws the same clean stair.
const PPU = 16 * Math.SQRT2, SIN = .75, COS = Math.sqrt(1 - SIN * SIN);
const DIR = new T.Vector3(COS / Math.SQRT2, SIN, COS / Math.SQRT2), RIGHT = new T.Vector3(Math.SQRT1_2, 0, -Math.SQRT1_2), UP = new T.Vector3(-SIN / Math.SQRT2, COS, -SIN / Math.SQRT2);
const wet = { value: 0 }, time = { value: 0 }, seaY = { value: 0 }, dockY = { value: -2 }, wellY = { value: 0 }, yardY = { value: 0 }, surge = { value: 0 }, cutaway = { value: 0 }, dryBox = { value: new T.Vector4(0, 0, 0, 0) }, indoors = { value: new T.Vector4(-999, -999, 9999, 9999) }, open = { value: 0 }; /* indoors: a flooded room keeps its water inside its own walls; open: except past the windows */ // the ground behind the sandbags, which the sea has not got into yet: [x0, z0, x1, z1]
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
  s.uniforms.uWet = wet; s.uniforms.uT = time; s.uniforms.uSea = seaY; s.uniforms.uDry = dryBox; s.uniforms.uCut = cutaway;
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
    attribute vec3 aP,aN;attribute vec2 aK;varying vec3 vP,vN,vW;varying vec2 vK;`)
    .replace('#include <project_vertex>', '#include <project_vertex>\nvP=aP;vN=aN;vK=aK;vec4 vq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nvq=instanceMatrix*vq;\n#endif\nvW=(modelMatrix*vq).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
    varying vec3 vP,vN,vW;varying vec2 vK;
#define KX floor(vK.x+.5)
uniform float uT,uSea,uWet,uCut;uniform vec4 uDry;${NOISE}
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
      if(uCut>0.&&vW.y>2.6&&vW.x>33.&&vW.x<47.4&&vW.z>383.&&vW.z<388.4&&fract(dot(floor(gl_FragCoord.xy),vec2(.7548777,.5698403)))<uCut)discard; // the railway bridge gets out of the way
      if(uCut<0.&&vW.y>1.64&&vW.x>36.&&vW.x<58.&&vW.z>1495.4&&vW.z<1499.&&fract(dot(floor(gl_FragCoord.xy),vec2(.7548777,.5698403)))<-uCut)discard; // and so does the low one
      vec4 kn=vec4(0.,0.,.5,.5);if(KX<8.&&KX!=0.&&KX!=7.){float big=abs(vN.y)>.6?1.:.8;kn=slab(faceUV(vP),vec2(.74,.36)*big,abs(vN.y)>.6?.5:.15);gOff=kn.xy*.5;}vec3 sf=surf(vP);float wetR=1.;
      if(KX<8.){
        diffuseColor.rgb*=(.7+.6*sf.y)*mix(1.,.46,sf.z);
        vec2 pp=faceUV(vP);float grime=n2(vW.xz*.7+vW.y*1.3)*.6+n2(vW.xz*2.3+vW.y*3.)*.4;
        diffuseColor.rgb*=.76+.48*grime;
        // paint sits in slabs: each a little lighter or darker, a few gone cold, a few gone hot
        float tm=abs(kn.w);diffuseColor.rgb*=.8+.4*kn.z;diffuseColor.rgb*=tm>.72?vec3(.62,1.02,1.22):tm<.2?vec3(1.36,.92,.62):vec3(1.);if(kn.w<0.)diffuseColor.rgb*=1.34;
        if(KX==1.||KX==6.||KX==5.){float mo=smoothstep(.56,.7,grime+.24*sf.z);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.035)*(1.+sf.y),mo*.75);}
        float dw=vW.x>uDry.x&&vW.x<uDry.z&&vW.z>uDry.y&&vW.z<uDry.w?9.:vW.y-uSea;if(KX!=7.){float al=smoothstep(.5,.0,dw+grime*.4-.15)*step(-3.,dw);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.045,.034)*(.6+sf.y),al*.85);}
        // rain only lies where there is no roof over it
        bool roofed=vW.x<-60.?uWet<.5:(vW.z>118.&&vW.z<198.)||vW.z>312.&&vW.z<354.||vW.z>454.&&vW.z<480.||vW.z>682.;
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
const box = (w, h, d, ...n) => new T.BoxGeometry(w, h, d, ...n), cyl = (a, b, h, n = 20) => new T.CylinderGeometry(a, b, h, n), ball = (r, a = 14, b = 10) => new T.SphereGeometry(r, a, b);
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
const TOP = { slab: [0x6c706c, 1], rug: [0x6a4438, 7], shop: [0x8c8c84, 1], lino: [0x66726a, 1], desk: [0x7a5434, 4], shelf: [0x5a3a26, 4], leads: [0x54566a, 1], field: [0x2e3a2a, 5], lane: [0x7a6850, 5], bed: [0x3a342e, 5], flag2: [0x4a4038, 1], cobble: [0x6f6a72, 1], pave: [0x5a5866, 1], wall: [0x9a8a68, 6], rubble: [0x57525a, 5], dock: [0x6a5a4c, 1], pier: [0x9a8a68, 6], stair: [0x8d8068, 6], cause: [0x7d7a78, 6], refuge: [0x9a8f78, 6], part: [0x9a917e, 6], rock: [0x5f6a55, 5], nave: [0x8c8078, 1], carpet: [0x8c2c2a, 7], boards: [0x8a6240, 4], tstone: [0x8a8680, 1], roofflat: [0x565a6c, 1], ridge: [0x9a5a48, 6], tin: [0xa8342a, 0], road: [0x62626a, 1], step: [0x8d8068, 6] }, UNDRAWN = new Set(['air', 'sea', 'block', 'pan', 'floor', 'deck']);
function terrain() {
  const out = new T.Group(), c = new T.Color(), N = 16;
  for (let cz = 0; cz < H; cz += N) for (let cx = 0; cx < W; cx += N) for (const room of new Set([0, 8, 15].flatMap(a => [0, 8, 15].map(b => roomOf(cx + a, cz + b))))) { // in chunks, so far-off places cost nothing
  const pos = [], nor = [], col = [], ks = [];
  const quad = (a, b, d, e, n, k) => { for (const v of [a, b, d, a, d, e]) { pos.push(...v); nor.push(...n); col.push(c.r, c.g, c.b); ks.push(k, 0); } };
  for (let z = cz; z < Math.min(H, cz + N); z++) for (let x = cx; x < Math.min(W, cx + N); x++) {
    const { h, t } = cell(x, z); if (UNDRAWN.has(t) || roomOf(x, z) !== room) continue; const [hex, kind] = TOP[t]; c.setHex(hex);
    quad([x, h, z], [x, h, z + 1], [x + 1, h, z + 1], [x + 1, h, z], [0, 1, 0], kind);
    c.setHex(t === 'rock' ? 0x4c5148 : 0x6d6257); const sk = t === 'rock' ? 5 : 6, lo = (i, j) => { const q = cell(i, j); return q.t === 'air' ? Math.min(h, 13.1) : UNDRAWN.has(q.t) ? -3 : Math.min(h, q.h); };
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
  rail(34.6, 37, 34.6, 46.8, 1.6); rail(43.5, 44.4, 43.5, 49.8, 1.6); rail(43.5, 52.2, 43.5, 57.8, 1.6); rail(35, 44.5, 43.3, 44.5, 1.6); rail(44, 49.94, 47.9, 49.94, .8); rail(44, 52.06, 47.9, 52.06, .8); rail(35.6, 26.2, 35.6, 35.8, 1.6); rail(11, 34.6, 19.8, 34.6, 1.4);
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
const SHORT = new Set(['tiny', 'soup', 'crew0', 'crew1', 'crew2', 'jon', 'clip', 'inmate', 'pryce', 'cook', 'lad', 'matt', 'matty2', 'con0', 'con1', 'con2', 'con3', 'mary', 'porter', 'josie', 'duffel', 'ma', 'daniel', 'walter', 'suit', 'simon', 'pcb', 'joan', 'tom', 'priya', 'nurse', 'fiddle', 'drum', 'pan', 'd0', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'farmer', 'mum', 'harold', 'elsie', 'barth', 'sleeves', 't1b', 't2b', 't3b', 'boy', 't1', 't2', 't3', 'visitor', 'elder', 'nan']);
// people bend at the hip, not at the feet
const HIP = 1.0, hinge = b => { const up = new T.Matrix4().makeTranslation(0, HIP, 0), dn = new T.Matrix4().makeTranslation(0, -HIP, 0), r = new T.Matrix4(), z = new T.Vector3(); b.updateMatrix = () => { r.compose(z, b.quaternion, b.scale); b.matrix.makeTranslation(b.position.x, b.position.y, b.position.z).multiply(up).multiply(r).multiply(dn); b.matrixWorldNeedsUpdate = true; }; return b; };
// down on one knee, or on both of them. And lying down: r is which way his head is, roll is how far he's turned on to his side
export function kneel(g, y, both) { g.legs.forEach((q, i) => { const down = both || i; q.position.y = .54; q.rotation.set(down ? -.05 : -1.42, 0, 0); g.knees[i].rotation.x = down ? 1.56 : 1.42; }); g.body.position.y = -.46; g.position.y = y; g.tails.forEach(t => { t.visible = false; }); }
const flatOut = new T.Euler(), over = new T.Quaternion(), UPWARD = new T.Vector3(0, 1, 0);
export function lying(g, y, r, roll, legs) { g.position.y = y; g.quaternion.setFromEuler(flatOut.set(-Math.PI / 2, r, 0, 'YXZ')).multiply(over.setFromAxisAngle(UPWARD, roll)); g.tails.forEach(t => { t.visible = false; }); g.body.rotation.set(0, 0, 0); g.body.position.set(0, 0, 0); legs.forEach(([a, k], i) => { g.legs[i].position.y = 1; g.legs[i].rotation.set(a, 0, 0); g.knees[i].rotation.x = k; }); }
export const FOLK = []; // everybody there is, so that nobody can be walked through
export function person(k) {
  const g = new T.Group(), [coat, dark, skin, hair, leg] = { priest: [0x23242e, 0x14151d, 0xd8a07a, 0x6c6e74, 0x101118], officer: [0x3c5a70, 0x27404f, 0xc08a66, 0x1b2c3c, 0x1c2630], woman: [0x7c5a4e, 0x573c38, 0xcf9c7c, 0xa08c68, 0x332a30], man: [0x66705a, 0x474f42, 0xc8a084, 0x9a988e, 0x2c2e2e], ...COATS }[k];
  FOLK.push(g); const flat = grp => { const m = bake(grp); m.frustumCulled = true; grp.clear(); grp.add(m); return grp; }, b = g.body = hinge(new T.Group()); g.add(b); b.position.y = 0;
  g.knees = []; g.legs = [-1, 1].map(s => { const l = new T.Group(), n = new T.Group(); mesh(slab(.14, .115, .54, .16, .13), leg, 0, 0, -.25, 0, l); flat(l); mesh(slab(.115, .09, .5, .125, .1), leg, 0, 0, -.24, 0, n); mesh(box(.11, .09, .25), 0x0b0b10, 0, 0, -.455, .06, n); flat(n); n.position.y = -.5; l.add(n); g.knees.push(n); l.position.set(s * .085, 1, 0); g.add(l); return l; });
  const c = new T.Group(); mesh(slab(.36, .28, .8, .2, .2), coat, 0, 0, 1.33, 0, c); mesh(slab(.275, .3, .2, .195, .24), dark, 0, 0, .96, 0, c); mesh(slab(.3, .37, .13, .215, .3), coat, 0, 0, .985, -.005, c); mesh(slab(.305, .315, .035, .22, .235), dark, 0, 0, 1.055, -.002, c); mesh(slab(.2, .38, .1, .16, .21), coat, 0, 0, 1.75, -.01, c);
  mesh(box(.09, .16, .1), skin, 0, 0, 1.83, .03, c); mesh(slab(.19, .14, .3, .21, .17), skin, 0, 0, 2.03, .05, c); mesh(slab(.17, .215, .13, .2, .25), hair, 0, 0, 2.17, .02, c); { const q = (f, t) => new T.Color(skin).lerp(new T.Color(f), t).getHex(), F = (g, k, x, y, z, rx = 0, rz = 0) => { mesh(g, k, 0, x, y, z, c).rotation.set(rx, 0, rz); }; F(slab(.026, .044, .085, .02, .045), q(0xffd0a0, .1), 0, 2.02, .15, -.1); F(box(.07, .01, .012), q(0x401818, .7), 0, 1.945, .138); for (const e of [-1, 1]) { F(box(.058, .034, .012), q(0x3a2020, .5), e * .047, 2.052, .1465); F(box(.044, .014, .012), 0x17100f, e * .047, 2.05, .15); F(box(.066, .017, .022), new T.Color(hair).lerp(new T.Color(0x201816), .5).getHex(), e * .05, 2.083, .148, 0, e * -.05); } } mesh(box(.2, .22, .08), hair, 0, 0, 2.06, -.07, c);
  if (k === 'priest' || k === 'inmate') { const Q = new T.Color(skin).lerp(new T.Color(0x5c5e64), .46).getHex(), Q2 = new T.Color(skin).lerp(new T.Color(0x77797f), .6).getHex(); mesh(slab(.176, .148, .1, .196, .176), Q, 0, 0, 1.922, .052, c); mesh(box(.082, .016, .012), Q2, 0, 0, 1.968, .146, c); for (const s of [-1, 1]) mesh(box(.012, .1, .06), Q2, 0, s * .094, 2.0, .06, c); } // a few days' growth, the same grey as his hair
  if (k === 'priest') { mesh(box(.1, .06, .05), 0xf8ecd0, K.glow, 0, 1.81, .1, c, .9); mesh(slab(.24, .3, .13, .2, .25), 0xb8322a, 0, 0, 1.77, -.01, c); }
  if (k === 'officer') { mesh(slab(.29, .21, .1, .3, .24), hair, 0, 0, 2.25, .01, c); mesh(box(.2, .03, .1), 0x0b0b10, 0, 0, 2.18, .19, c); mesh(slab(.375, .34, .1, .215, .21), 0xe0d23c, 0, 0, 1.46, 0, c); mesh(slab(.3, .31, .08, .21, .24), 0xe0d23c, 0, 0, 1.06, 0, c); }
  if (k === 'woman') { mesh(slab(.17, .3, .42, .16, .3), 0x8e6a52, 0, 0, 2.06, -.04, c); mesh(box(.5, .42, .2), 0x9a6a40, K.wood, .46, .25, .1, c); mesh(box(.12, .05, .05), 0x3a2a24, 0, .46, .49, .1, c); }
  outfit(kit, k, c, hair);
  if (k === 'man') { mesh(new T.ConeGeometry(.66, .3, 9), 0x3f6470, 0, .12, 2.62, .28, c); mesh(cyl(.66, .6, .05, 9), 0x24343e, 0, .12, 2.46, .28, c); mesh(box(.035, 1.2, .035), 0x1c1e24, 0, .215, 2.0, .42, c); }
  const hd = g.head = new T.Group(); [...c.children].forEach(m => { if (m.position.y > 1.79 && Math.abs(m.position.x) < .15 && m.position.y < 2.4 && !(k === 'thomas' && m.position.y < 1.8)) { m.position.y -= 1.8; hd.add(m); } }); flat(hd); hd.position.y = 1.8;
  flat(c); c.add(hd); b.add(c); c.rotation.x = k === 'beggar' ? .16 : .02;
  // the coat hangs in two tails that swing with the stride
  const long = k === 'man' ? .5 : k === 'officer' ? .46 : SHORT.has(k) ? .16 : .68;
  g.tails = [-1, 1].map(s => { const t = new T.Group(); mesh(slab(.15, .2, long, .07, .06), coat, 0, s * .02, -long / 2, -.02, t); mesh(slab(.06, .06, long * .94, .2, .27), dark, 0, s * .07, -long / 2, .05, t); flat(t); t.position.set(s * .08, .98, -.07); g.add(t); return t; });
  if (k === 'priest') { g.scarf = new T.Group(); g.scarf.position.set(-.07, 1.76, -.12); let at = g.scarf; g.scarfBits = [0, 1, 2].map(i => { const q = new T.Group(); mesh(slab(.13 - i * .015, .115 - i * .015, .26, .035, .035), i % 2 ? 0x98261f : 0xb8322a, 0, 0, -.13, 0, q); flat(q); q.position.y = i ? -.25 : 0; at.add(q); at = q; return q; }); b.add(g.scarf); }
  const sleeve = new T.Color(coat).multiplyScalar(k === 'priest' || k === 'thomas' ? 1.25 : .74).getHex(); g.elbows = []; g.arms = [-1, 1].map(s => { const a = new T.Group(), e = new T.Group(); mesh(slab(.105, .095, .38, .135, .12), sleeve, 0, s * .02, -.17, 0, a); flat(a); mesh(slab(.095, .085, .34, .12, .1), sleeve, 0, s * .02, -.15, 0, e); mesh(box(.075, .1, .08), skin, 0, s * .02, -.35, 0, e); flat(e); e.position.y = -.33; a.add(e); g.elbows.push(e); a.position.set(s * .212, 1.7, 0); b.add(a); return a; });
  if (k === 'priest') { const l = g.lamp = new T.Group(), q = new T.Group(); mesh(box(.13, .19, .13), 0xffc66a, K.glow, 0, 0, 0, q, 2.6); mesh(box(.17, .05, .17), 0x7a5a2c, 0, 0, .12, 0, q); mesh(box(.17, .04, .17), 0x7a5a2c, 0, 0, -.11, 0, q); const m = bake(q); m.castShadow = false; m.frustumCulled = true; l.add(m); l.position.set(.02, -.51, .02); g.elbows[1].add(l); }
  if (k !== 'priest') [...g.legs, ...g.arms, hd].forEach(q => q.traverse(o => { o.castShadow = false; })); // the coat's shadow is enough
  if (k === 'girl' || k === 'boy' || k === 'duffel') hd.scale.setScalar(1.28); g.kind = k; g.scale.setScalar(k === 'girl' ? .76 : k === 'boy' ? .68 : k === 'duffel' ? .72 : 1.1); return g;
}
// How each kind of person holds their arms: [shoulder, elbow, turned in], left then right. Upper arms hang; only elbows fold.
export const HOLD = { tiny: [.04, -.2, .14, .04, -.2, -.14], clip: [-.7, -1.2, .4, -.8, -1, -.3], soup: [-.7, -.8, .1, -.9, -.7, -.1], john: [.02, -.2, .05, -.5, -1, 0], jon: [.03, -.2, .1, .03, -.2, -.1], crew0: [-1.1, -.7, .2, -1.5, -.6, -.2], crew1: [-.6, -.8, .3, -.6, -.8, -.3], crew2: [-1.6, -.4, .1, -.5, -.6, -.2], inmate: [.02, -.16, 0, .02, -.16, 0], matty: [.02, -.16, 0, .02, -.16, 0], mattyx: [.02, -.16, 0, .02, -.16, 0], matty2: [.02, -.2, .1, .02, -.2, -.1], matty3: [.02, -.2, 0, -.4, -.7, 0], pryce: [-.3, -1.3, .8, -.25, -1.35, -.7], cook: [-.7, -.8, .1, -.7, -.8, -.1], lad: [-.18, -1.1, 1, -.18, -1.1, -1], matt: [-.5, -.8, .35, -.5, -.8, -.35], mary: [-1.4, -.5, 0, -1.4, -.5, 0], con0: [.05, -.2, .1, .05, -.2, -.1], con1: [-.18, -1.1, 1, -.18, -1.1, -1], con2: [-.5, -.8, .3, -.5, -.8, -.3], con3: [.04, -.3, .2, -.4, -1, -.3], porter: [-.75, -.85, .3, -.75, -.85, -.3], josie: [-.5, -1.1, .3, -.5, -1.1, -.3], duffel: [-.55, -1.2, .6, -.55, -1.2, -.6], ma: [.04, -.3, 0, -.4, -1, -.3], daniel: [.02, -.2, .1, .02, -.2, -.1], walter: [-.6, -.7, .3, -.6, -.7, -.3], suit: [-.35, -1.4, .6, -.35, -1.4, -.6], simon: [.03, -.2, 0, .03, -.2, 0], fiddle: [-1.3, -1.1, .3, -1, -1.3, -.2], drum: [-.7, -.7, .2, -.7, -.7, -.2], pan: [-.6, -1.2, .5, -.7, -1.2, -.5], pc: [.05, -.2, 0, -.75, -.7, -.15], pcb: [.05, -.2, 0, -.75, -.7, -.15], barth: [.02, -.1, 0, .02, -.1, 0], b0: [-1.1, -.9, .1, -1.1, -.9, -.1], b7: [-.5, -1.1, .3, -.5, -1.1, -.3], farmer: [-.85, -.75, .25, -.85, -.75, -.25], mum: [-.85, -.75, .25, -.85, -.75, -.25], harold: [-.85, -.75, .25, -.85, -.75, -.25], elsie: [-.45, -1.1, .4, -.45, -1.1, -.4], t1b: [.04, -.2, 0, .04, -.2, 0], t2b: [.04, -.3, .2, .04, -.3, -.2], t3b: [-.2, -1.1, .7, -.2, -1.1, -.7], b6: [-.5, -.9, .3, -1.4, -.3, 0], sleeves: [-.3, -1.2, .3, -.3, -1.2, -.3], cleaner: [-.5, -.5, .1, -.55, -1.2, -.1], girl: [.04, -.9, .9, .04, -.9, -.9], boy: [-.05, -.3, 0, -.05, -.3, 0], pell: [-.35, -1.35, .55, -.3, -1.45, -.35], nan: [-.5, -.95, .5, -.5, -.95, -.5], t1: [.0, -.1, 0, -.15, -1.9, 0], t2: [.0, -.1, 0, -.15, -1.9, 0], t3: [.0, -.1, 0, -.15, -1.9, 0], elder: [-.6, -.8, .3, -.6, -.8, -.3], visitor: [.05, -.3, 0, -.9, -.12, 0], jacob: [-.62, -.72, .22, -.62, -.72, -.22], woman: [-.22, -1.62, 1.15, -.16, -1.5, -1.15], woman2: [-.22, -1.62, 1.15, -.16, -1.5, -1.15], man: [.03, -.12, 0, -.55, -1.72, 0], man2: [.12, -.5, .5, -.12, -1.25, -.55], soldier: [-.16, -1.35, .75, -.05, -1.5, -.5], shield: [.02, -.15, 0, -.2, -1.3, -.35], officer: [.05, -.14, 0, .05, -.16, 0], thomas: [.1, -.35, .5, .1, -.35, -.5], b1: [-.18, -1.1, 1.0, -.18, -1.1, -1.0], b2: [.04, -.2, 0, .04, -.2, 0], b3: [-.18, -1.1, 1.0, -.18, -1.1, -1.0], b4: [.06, -.25, .2, .06, -.25, -.2], b5: [-.18, -1.1, 1.0, -.18, -1.1, -1.0], beggar: [-.1, -1.2, .7, -.3, -1.0, -.1], protester: [.04, -.2, 0, .04, -.35, 0], sign: [-.12, -1.85, .5, -.1, -1.95, -.1], sign2: [-.2, -1.1, .4, -.2, -1.1, -.4], kid: [-.3, -1.3, .8, -.3, -1.3, -.8], bride: [-.5, -1.2, .1, -.5, -1.2, -.1], bride2: [-.12, -.85, .75, -.12, -.85, -.75], groom: [-.6, -1.1, .1, -.6, -1.1, -.1], g1: [-.4, -1.3, .3, -.9, -1.0, -.1], g2: [-.8, -.7, -.5, -.8, -.7, .5], g3: [-.3, -1.4, .7, -.2, -1.3, -.6], g4: [-.9, -.6, -.4, -.7, -.9, .5], priest: [.02, -.16, 0, -.12, -.75, 0] };
// What people do with their arms when there's nothing in them. HOLD is for hands with something in them, or for a set film
export const REST = { hang: [.05, -.15, .06, .02, -.2, -.06], hang2: [.02, -.26, .1, .07, -.12, -.04], clasp: [-.06, -.8, 1.02, -.04, -.84, -1.06], fold: [.02, -1.46, 1.24, .06, -1.36, -1.3], pocket: [.2, -.62, .3, .2, -.62, -.3], one: [.2, -.62, .3, .04, -.16, -.05], chin: [-.12, -1.42, 1.15, -.62, -2.25, -.42], wrist: [.04, -.16, .05, -.05, -.95, -1.05], lap: [-.5, -.8, .42, -.5, -.8, -.42] };
const BUSY = new Set('clip soup john man soldier shield sign t1 t2 t3 cleaner pell priest fiddle drum pan beggar visitor mary duffel bride bride2 sleeves g1 pc pcb crew0 crew1 crew2 sitter'.split(' ')), WAYS = { tiny: ['hang', 'clasp', 'hang2'], matt: ['hang', 'clasp', 'hang2', 'wrist'], lad: ['hang2', 'pocket', 'hang', 'one'], boy: ['hang', 'hang2'], girl: ['hang', 'clasp', 'hang2'], kid: ['hang', 'pocket'], jacob: ['hang', 'fold', 'hang2', 'one'], barth: ['hang'], simon: ['hang', 'hang2'], jon: ['hang'], inmate: ['hang'], matty: ['hang'], mattyx: ['hang'], matty2: ['hang'], matty3: ['hang'], thomas: ['hang', 'pocket', 'hang2'], josie: ['hang', 'clasp', 'hang2'], officer: ['hang'], pryce: ['clasp', 'hang', 'clasp', 'hang2'], porter: ['clasp', 'hang'], elder: ['clasp', 'hang'], nan: ['clasp', 'hang', 'fold'], suit: ['fold', 'hang', 'clasp'], cook: ['hang', 'clasp', 'fold', 'hang2'], walter: ['hang', 'chin', 'hang2', 'pocket'] }, ANY = ['hang', 'clasp', 'hang2', 'fold', 'hang', 'one', 'pocket', 'hang2', 'chin'];
// how somebody is standing just now. They change it every so often, and it takes them a second to do it
export function resting(g, t) { const k = g.kind; if (BUSY.has(k) && !/^crew/.test(k)) return null; const L = WAYS[k] || ANY, sd = g.sd ??= L === ANY ? rnd2() * 90 : rnd2() * 9, T = t * .1 + sd, i = Math.floor(T), u = Math.min(1, (T - i) * 8), e = u * u * (3 - 2 * u), a = REST[L[(i + L.length - 1) % L.length]], b = REST[L[i % L.length]]; return a.map((v, j) => v + (b[j] - v) * e); }
let dice2 = 911; const rnd2 = () => (dice2 = (dice2 * 16807) % 2147483647) / 2147483647;
export function pose(p, k, still) { const L = WAYS[k] || ANY, h = still && !BUSY.has(k) ? REST[still === 'lap' ? 'lap' : L[rnd2() * L.length | 0]] : HOLD[k] || HOLD.officer; for (const i of [0, 1]) { p.arms[i].rotation.set(h[i * 3], h[i * 3 + 2], (i ? 1 : -1) * -.045); p.elbows[i].rotation.x = h[i * 3 + 1]; } }
// Somebody in a crowd: the same figure with the parts that never move baked together. Head and one arm stay free.
export function extra(k, seat) { const [kk, fc] = k.split(':'); k = kk; // 'b1:matty' is one of the young priests, with Matthew's face on him
  const sit = k === 'sitter', p = person(sit ? k = 'man2' : k), g = new T.Group(), low = new T.Group(), up = new T.Group(); p.scale.setScalar(1); g.kind = k; g.fc = fc; FOLK.pop(); FOLK.push(g);
  pose(p, k, seat && !sit ? 'lap' : true); const seated = sit || seat;
  const arm = p.arms[1], head = p.head; arm.parent.remove(arm); const hang = arm.rotation.clone(); head.parent.remove(head); const at = arm.position.clone(); arm.position.set(0, 0, 0); head.position.set(0, 0, 0);
  if (seated) { p.legs.forEach((q, i) => { q.position.y = .56; q.rotation.x = -1.45; p.knees[i].rotation.x = 1.38; }); p.tails = []; } p.legs.concat(p.tails).forEach(q => low.add(q)); up.add(p.body); const fix = q => { const m = bake(q); m.frustumCulled = true; const o = new T.Group(); o.add(m); return o; };
  g.low = fix(low); /* one shadow each */ g.body = hinge(fix(up)); g.arm = fix(arm); g.hang = hang; g.head = fix(head); [g.low, g.arm, g.head].forEach(o => { o.children[0].castShadow = false; }); g.arm.position.copy(at); g.head.position.set(0, 1.8, k === 'beggar' ? .28 : .03); g.body.add(g.arm, g.head); g.add(g.low, g.body); g.scale.setScalar(1.1);
  if (seat && !sit) g.body.position.y = -.44;
  if (sit) { // a man in a lawn chair: leaning back, a rug over his knees, a flask by his foot
    const lean = new T.Group(); lean.rotation.x = -.3; lean.position.set(0, -.44, .27); lean.add(g.body); g.add(lean); const c = new T.Group(), AL = 0xb8c0c4, web = [0x3f8a78, 0xe6dcc0];
    const tilt = new T.Group(); tilt.position.set(0, .5, -.24); tilt.rotation.x = -.3; c.add(tilt); for (let i = 0; i < 6; i++) mesh(box(.56, .125, .035), web[i % 2], K.cloth, 0, .1 + i * .135, 0, tilt); for (const s of [-1, 1]) { mesh(box(.05, .98, .05), AL, 0, s * .3, .42, 0, tilt); mesh(box(.05, .05, .62), AL, 0, s * .3, .47, .06, c); mesh(box(.07, .045, .6), 0x7a5236, K.wood, s * .34, .76, .08, c); mesh(box(.045, .32, .045), AL, 0, s * .34, .6, .34, c); for (const q of [-1, 1]) mesh(box(.045, .66, .045), AL, 0, s * .3, .27, .05 + q * .02, c).rotation.x = q * .75; } for (let i = 0; i < 4; i++) mesh(box(.56, .035, .13), web[i % 2], K.cloth, 0, .49, -.16 + i * .15, c); mesh(box(.62, .05, .05), AL, 0, 0, 1.38, -.52, c);
    mesh(box(.46, .07, .5), 0xa03c32, K.cloth, 0, .72, .34, c); mesh(box(.46, .36, .06), 0xa03c32, K.cloth, 0, .53, .61, c); for (const x of [-.14, .06]) { mesh(box(.05, .075, .505), 0xe0b060, K.cloth, x, .72, .34, c); mesh(box(.05, .365, .065), 0xe0b060, K.cloth, x, .53, .61, c); } mesh(box(.47, .075, .05), 0x2c3c50, K.cloth, 0, .721, .4, c);
    mesh(cyl(.065, .065, .3, 10), 0x4a6a8c, 0, .52, .15, .3, c); mesh(cyl(.07, .07, .09, 10), 0xd8d0c0, 0, .52, .34, .3, c); const m = bake(c); m.frustumCulled = true; g.add(m); }
  return g;
}

// two beams, one to each lamp, for anything on wheels that faces +z
let beamM; const headlights = () => { beamM ||= new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying float d;void main(){d=position.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float d;void main(){float k=clamp(1.-d/7.4,0.,1.);gl_FragColor=vec4(vec3(1.,.86,.6)*k*k*.085,1.);}' }); const g = new T.Group(); for (const s of [-1, 1]) { const m = new T.Mesh(new T.ConeGeometry(1.15, 7.4, 18, 1, true).rotateX(-Math.PI / 2).translate(0, 0, 3.7), beamM); m.position.set(s * .42, .68, 1.42); m.rotation.set(.045, s * .075, 0); g.add(m); } return g; };
export const fogv = { value: new T.Vector4(0, 0, 0, 0) }, kit = { mesh, box, cyl, ball, slab, K, rnd, pick, LAMPS, house, person, FOLK, bake, extra, shatter, time, fogv, NOISE, dress, MAT, headlights };

// ---------- water, with a true mirror of the world above it
const glow = { value: new T.Vector4(0, 0, 0, 0) }, seaLift = { value: new T.Vector3() }, mirror = { value: null }, mirrorM = { value: new T.Matrix4() };
const zone = { value: new T.Vector2(-9, 9999) }; // which rows of the map the water may touch: the room next door is not there
function water(level, rect) {
  const isDock = !!rect;
  const data = new Float32Array(W * H * 4); for (let i = 0; i < W * H; i++) { const q = cell(i % W, i / W | 0); data[i * 4] = UNDRAWN.has(q.t) || q.h === -.42 ? -3 : q.h; } const tex = new T.DataTexture(data, W, H, T.RGBAFormat, T.FloatType); tex.needsUpdate = true;
  const { x0, z0, x1, z1 } = rect || LEVEL.dock, g = rect?.r ? new T.CircleGeometry(rect.r, 56).rotateX(-Math.PI / 2).translate(rect.x, 0, rect.z) : isDock ? new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2) : new T.PlaneGeometry(720, 2100).rotateX(-Math.PI / 2).translate(W / 2 - 60, 0, 740);
  const m = new T.ShaderMaterial({ transparent: true, uniforms: { t: time, y: level, map: { value: tex }, surge, mir: mirror, mm: mirrorM, dock: { value: isDock ? 1 : 0 }, dr: { value: new T.Vector4(x0, z0, x1, z1) }, lift: seaLift, zone, gw: glow, fogv, dry: dryBox, ind: indoors, opn: open },
    vertexShader: 'uniform float y;uniform mat4 mm;varying vec2 p;varying vec4 q;void main(){vec3 v=position;v.y=y;p=v.xz;q=mm*vec4(v,1.);gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}',
    fragmentShader: `uniform vec4 fogv,dry,ind;uniform float opn;uniform vec2 zone;uniform float t,y,surge,dock;uniform vec3 lift;uniform sampler2D map,mir;uniform vec4 dr,gw;varying vec2 p;varying vec4 q;${NOISE}
    float land(vec2 a){ivec2 c=ivec2(floor(a));if(a.y<zone.x||a.y>=zone.y||c.x<0||c.y<0||c.x>=${W}||c.y>=${H})return -3.;return texelFetch(map,c,0).r;}
    float near(vec2 a){float d=9.;vec2 c=floor(a);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 k=c+vec2(i,j);if(land(k+.5)>y-.02){vec2 e=max(max(k-a,a-k-1.),0.);d=min(d,length(e));}}return d;}
    void main(){
      if(dock<.5&&(p.x>ind.z||(p.x<ind.x&&opn<.5)||(p.x>ind.x&&(p.y<ind.y||p.y>ind.w))))discard;
      if(dock<.5&&p.x>dry.x&&p.x<dry.z&&p.y>dry.y&&p.y<dry.w)discard;if(dock<.5&&p.x>dr.x&&p.y>dr.y&&p.x<dr.z&&p.y<dr.w)discard;
      vec2 s=floor(vec2((p.x-p.y)*16.,(p.x+p.y)*12.)+.5); // the pixel grid, locked to the world
      float sw=n2(s*vec2(.018,.05)+vec2(t*.16,t*.3)),rp=n2(vec2(s.x*.045+t*.5,s.y*.23-t*1.1));
      vec2 uv=q.xy/q.w*.5+.5;vec2 px=1./vec2(textureSize(mir,0));
      uv+=px*vec2(floor((rp-.5)*7.+(sw-.5)*4.),floor((sw-.5)*3.));
      vec3 r=texture2D(mir,uv).rgb+texture2D(mir,uv+px*vec2(0.,3.)).rgb*.5+texture2D(mir,uv-px*vec2(0.,4.)).rgb*.35;
      vec3 c=mix(vec3(.003,.007,.013),vec3(.006,.019,.026),smoothstep(.3,.75,sw))+lift*(.5+sw);
      c+=r*vec3(.62,.72,.85)*(.45+.55*smoothstep(.25,.6,rp));
      c+=vec3(.012,.026,.030)*step(.79,rp)*smoothstep(.45,.7,sw);
      vec4 kw=slab(vec2(p.x-p.y,(p.x+p.y)*.75)*.7+vec2(t*.05,0.),vec2(1.25,.26),0.);float wt=abs(kw.w);c*=.66+.72*kw.z;c*=wt>.7?vec3(.7,1.15,1.1):wt<.14?vec3(1.35,.95,1.05):vec3(1.);c+=c*step(kw.w,0.)*.5;
      float own=land(p);float e=own>y-.03&&own<=y+.02?9.:near(p),wob=n2(p*2.4+t*.45)*.2,f=smoothstep(.17,.1,e+wob*.8)+.4*smoothstep(.045,.02,abs(e-.36-wob-.1*sin(t*1.1+p.x+p.y)));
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
  const o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 1; o.tex = tex; return o;
}

// ---------- finishing passes
const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (uniforms, fragmentShader) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VS, fragmentShader });
const grade = pass({ c: { value: null }, sz: { value: new T.Vector2() }, off: { value: new T.Vector2() }, expo: { value: 1 }, sat: { value: 1.14 } }, `uniform sampler2D c;uniform vec2 sz,off;uniform float expo,sat;varying vec2 u;
  float b2(vec2 a){a=floor(a);return fract(a.x*.5+a.y*a.y*.75);}float b4(vec2 a){return b2(a*.5)*.25+b2(a);}float b8(vec2 a){return b4(a*.5)*.25+b2(a);}
  void main(){vec3 a=texture2D(c,u).rgb*1.5*expo;a=(a*(2.51*a+.03))/(a*(2.43*a+.59)+.14);a=pow(clamp(a,0.,1.),vec3(1./2.2));
    float l=dot(a,vec3(.3,.59,.11));a=mix(vec3(l),a,sat);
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
  work7: { bg: 0x54585c, air: [0xa8b0b4, 0x504a44, 1.15], sun: [0xe0dcd0, 1, [-9, 20, 12]], lantern: 0, lamps: .5, sea: [0, 0, 0], expo: .95, sat: .78 },
  scaf7: { bg: 0x4a5258, fog: .0035, air: [0xa8b4bc, 0x584e44, 1.1], sun: [0xf0dcc0, 1.5, [-9, 18, 13]], lantern: 0, lamps: .6, sea: [0, 0, 0], expo: 1, sat: .95 },
  cabin7: { bg: 0x070a0a, air: [0x90a898, 0x3a3028, .8], sun: [0xb0c0b8, .5, [-9, 22, 12]], lantern: 1.4, lamps: .95, sea: [0, 0, 0], expo: 1.06, sat: 1 },
  cabin8: { bg: 0x040708, air: [0x5a7478, 0x2a2422, .6], sun: [0x708890, .35, [-9, 22, 12]], lantern: 2, lamps: .7, sea: [0, 0, 0], expo: 1.06, sat: .95 },
  tents7: { bg: 0x060a10, air: [0x546a88, 0x2a2826, .62], sun: [0x7490b8, .5, [-9, 22, 12]], lantern: 3, lamps: 1, sea: [.003, .008, .012], expo: 1.07, sat: .92 , t: { kneel7: 0 } },
  day7: { bg: 0x4c5458, air: [0xa4b0b4, 0x4e4a44, 1.25], sun: [0xd4d8d0, 1, [-9, 20, 12]], lantern: 0, lamps: .5, sea: [.022, .030, .033], expo: .95, sat: .74, t: { kneel7: 0, door7: .4 } },
  day8: { bg: 0x343c44, air: [0x8c9ca8, 0x44403c, 1.05], sun: [0xbcc8cc, .9, [-9, 20, 12]], lantern: 1.4, lamps: .8, sea: [.014, .022, .026], expo: 1, sat: .82, t: { kneel7: 0, tent7: 0 } },
  after7: { bg: 0x141a22, air: [0x64788c, 0x302e2e, .85], sun: [0x90a4b4, .7, [-9, 22, 12]], lantern: 3, lamps: 1.05, sea: [.006, .014, .018], expo: 1.05, sat: .86, t: { tent7: 0 } },
  hold7: { bg: 0x070504, air: [0x7a6448, 0x36261c, .66], sun: [0x8a8878, .3, [-9, 22, 12]], lantern: 2.4, lamps: 1, sea: [.005, .013, .017], expo: 1.06, sat: .92 },
  rain7: { bg: 0x10161e, air: [0x647c94, 0x2c2e32, .9], sun: [0x8ca4bc, .8, [-9, 22, 12]], lantern: 5, lamps: 1.2, sea: [.005, .013, .018], expo: 1.08, sat: .92, t: { kneel7: 0, tent7: 0, flood7: 0 } },
  oil_day: { bg: 0x4a4236, air: [0x8a8478, 0x34302a, .5], sun: [0xffe2b0, 2.1, [-7, 8, 7]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1.04, sat: 1.08, fog: .004 },
  oil_storm: { bg: 0x0c1018, air: [0x5a6a88, 0x24201e, .42], sun: [0xffdca8, 1.9, [7, 7, 7]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1.08, sat: 1.08, fog: .004 },
  oil_gold: { bg: 0x080605, air: [0x5a6078, 0x2a1c14, .34], sun: [0xffcf90, .8, [-6, 7, 7]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1.08, sat: 1.06, fog: .004 },
  oil_dark: { bg: 0x050403, air: [0x4a5268, 0x20160f, .26], sun: [0xffd49a, .75, [-8, 7, 6]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1.1, sat: 1.06, fog: .004 },
  oil_door: { bg: 0x060708, air: [0x54647c, 0x20180f, .3], sun: [0xffcc90, .8, [-8, 7, 7]], lantern: 0, lamps: 1, sea: [.006, .014, .018], expo: 1.08, sat: 1.06, fog: .004 },
  oil_deep: { bg: 0x04161c, air: [0x4a98a4, 0x0c2a34, .62], sun: [0x9ae0dc, 1.5, [-3, 12, 5]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1.08, sat: 1.02, fog: .034 },
  oil_sun: { bg: 0x1c1610, air: [0xb0a894, 0x4a3828, .62], sun: [0xffdc9c, 1.7, [-5, 7, 3]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1.04, sat: 1.08, fog: .003 },
  oil_sea: { bg: 0x1c2630, air: [0x6e8298, 0x1a2028, .72], sun: [0xffcf90, 1.15, [7, 4, -4]], lantern: 0, lamps: 1, sea: [.016, .03, .04], expo: 1.06, sat: 1.06, fog: .008 },
  oil_night: { bg: 0x060a12, air: [0x486088, 0x14161c, .5], sun: [0x7494cc, .75, [-7, 9, 6]], lantern: 0, lamps: 1, sea: [.004, .011, .017], expo: 1.1, sat: 1.05, fog: .004 },
  oil_candle: { bg: 0x030202, air: [0x44506c, 0x1c120a, .2], sun: [0x7890c0, .16, [-8, 9, 5]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1.14, sat: 1.06, fog: .004 },
  deck7: { bg: 0x3c4650, air: [0x94a4ac, 0x44423e, 1.1], sun: [0xc0ccd0, .9, [-10, 16, 10]], lantern: 0, lamps: .8, sea: [.016, .024, .028], expo: 1, sat: .8, fog: .008 },
  bus6: { bg: 0x080c16, air: [0x5870a0, 0x24242e, .62], sun: [0x7890c4, .55, [-10, 18, 12]], lantern: 0, lamps: 1.1, sea: [.004, .010, .015], expo: 1.06, sat: .92, fog: .018 },
  block6: { bg: 0x04070a, air: [0x5c7a80, 0x242a28, .6], sun: [0x7c98a4, .3, [-9, 22, 12]], lantern: 5, lamps: 1, sea: [.004, .010, .012], expo: 1.08, sat: .86 },
  wing6: { bg: 0x030608, air: [0x40586c, 0x1a1e22, .52], sun: [0x688898, .36, [-9, 22, 12]], lantern: 3, lamps: .7, sea: [.005, .012, .015], expo: 1.08, sat: .85, t: { hall5: 0, land5: 0 } },
  track6: { bg: 0x070b12, air: [0x5a7090, 0x2a2824, .62], sun: [0x7a94c0, .5, [-9, 22, 12]], lantern: 1.6, lamps: 1.05, sea: [0, 0, 0], expo: 1.06, sat: .95 },
  ribs6: { bg: 0x0a1220, air: [0x7890b8, 0x3a3630, 1], sun: [0xa8bce0, 1.1, [-4, 12, 16]], lantern: 0, lamps: 1.7, sea: [0, 0, 0], expo: 1.12, sat: .95, fog: .006 },
  stores6: { bg: 0x04070a, air: [0x6a8488, 0x2a2e2a, .7], sun: [0x7c98a4, .4, [-9, 22, 12]], lantern: 4, lamps: 1.05, sea: [.004, .011, .013], expo: 1.1, sat: .9, t: { hatch6: 0 } },
  dusk6: { bg: 0x3a2c38, fog: .006, air: [0x9a88a0, 0x4a3a38, 1], sun: [0xff9a60, 1.5, [-14, 8, 6]], lantern: 1.2, lamps: 1, sea: [0, 0, 0], expo: 1, sat: .92 },
  morn6: { bg: 0x8a7060, fog: .006, air: [0xc8b8a4, 0x5a4e44, 1.2], sun: [0xffc890, 1.9, [-13, 11, 10]], lantern: 0, lamps: .5, sea: [0, 0, 0], expo: .92, sat: .9 },
  mess6: { bg: 0x0a0705, air: [0xa48c70, 0x4a3426, .72], sun: [0xa89878, .4, [-9, 22, 12]], lantern: 1.4, lamps: .84, sea: [0, 0, 0], expo: 1.06, sat: .84 },
  bed6: { bg: 0x040509, air: [0x5a6e94, 0x24242c, .72], sun: [0x6c84b0, .4, [-9, 22, 12]], lantern: 0, lamps: .8, sea: [0, 0, 0], expo: 1.05, sat: .88 },
  road61: { bg: 0x6a4418, air: [0xffa048, 0xa05a28, 2], sun: [0xffc070, 2.6, [-16, 12, 4]], lantern: 5, lamps: 1.2, sea: [0, 0, 0], expo: 1.42, sat: 1.02, t: { true6: 0, other6: 0, box6: 0, car6: 0 } },
  road62: { bg: 0x05080e, air: [0x5a7098, 0x22242a, .8], sun: [0x7890bc, .75, [-9, 22, 12]], lantern: 2.4, lamps: 1, sea: [0, 0, 0], expo: 1.06, sat: .8, t: { gold6: 0 } },
  wing1: { bg: 0x070a0c, air: [0x94a4a4, 0x3a3e36, .95], sun: [0xb4c4c8, .7, [-9, 22, 12]], lantern: 1.6, lamps: .9, sea: [.004, .008, .009], expo: 1.05, sat: .72 },
  wing2: { bg: 0x06090b, air: [0x7c9094, 0x32362e, .78], sun: [0xa0b4bc, .55, [-9, 22, 12]], lantern: 2, lamps: .9, sea: [.004, .009, .010], expo: 1.05, sat: .74, t: { hall5: .7 } },
  wing3: { bg: 0x05080b, air: [0x5c7484, 0x282c2a, .62], sun: [0x88a0b0, .4, [-9, 22, 12]], lantern: 2.6, lamps: .9, sea: [.004, .010, .012], expo: 1.05, sat: .78, t: { hall5: .28, land5: .8 } },
  wing4: { bg: 0x04070a, air: [0x486478, 0x20242a, .55], sun: [0x7898b0, .45, [-9, 22, 12]], lantern: 2.6, lamps: .8, sea: [.005, .012, .015], expo: 1.06, sat: .85, t: { hall5: 0, land5: 0 } },
  wingnight: { bg: 0x030507, air: [0x34465c, 0x181a20, .5], sun: [0x5c7898, .3, [-9, 22, 12]], lantern: 2.4, lamps: .9, sea: [.003, .007, .010], expo: 1.05, sat: .85, t: { hall5: 0, land5: 0 } },
  yard6: { bg: 0x05080d, air: [0x5c7490, 0x2a2c30, .72], sun: [0x7890b8, .7, [-7, 24, 12]], lantern: 5, lamps: 1.6, sea: [.004, .010, .014], expo: 1.08, sat: .82 },
  yard5: { bg: 0x40464a, air: [0xb4bcbc, 0x504c46, 1.8], sun: [0xc4ccc8, .7, [-7, 24, 12]], lantern: .8, lamps: .5, sea: [.028, .035, .037], expo: .88, sat: .5 },
  dream: { bg: 0x03171b, air: [0x4ca0a4, 0x14363c, .85], sun: [0x8ae0d8, .7, [-5, 26, 7]], lantern: 6, lamps: 1, sea: [0, 0, 0], expo: 1.06, sat: 1.12 },
  mlib: { bg: 0x0a0807, air: [0x988c78, 0x40342a, .8], sun: [0xa8b8c4, .5, [-9, 22, 12]], lantern: 1.2, lamps: .72, sea: [0, 0, 0], expo: 1.06, sat: .86 },
  grey5: { bg: 0x0a0b0c, air: [0xa4a8a4, 0x4a463e, 1.05], sun: [0xc4ccd0, .8, [-6, 20, 14]], lantern: .8, lamps: .9, sea: [0, 0, 0], expo: 1, sat: .66, t: { dusk5: 0, next5: 0 } },
  dusk5: { bg: 0x060507, air: [0x5c5a78, 0x2e2420, .55], sun: [0x7a88a8, .3, [-6, 20, 14]], lantern: 1.4, lamps: 1.05, sea: [0, 0, 0], expo: 1.05, sat: .95, t: { grey5: 0 } },
  mshop: { bg: 0x04080a, air: [0x6c9496, 0x24302e, .62], sun: [0x8ab4b8, .4, [-9, 22, 12]], lantern: 2.6, lamps: 1, sea: [.004, .011, .012], expo: 1.08, sat: .98 },
  bars: { bg: 0x0b1220, air: [0x7088b0, 0x2a2838, .8], sun: [0x90a8d4, .7, [-14, 18, 10]], lantern: 0, lamps: 1.1, sea: [.004, .011, .017], expo: 1.04, sat: .95, fog: .0075 },
  gaolnight: { bg: 0x0a101c, air: [0x6a80a8, 0x2a2838, .75], sun: [0x8aa0cc, .7, [-14, 18, 10]], lantern: 0, lamps: 1.1, sea: [.003, .009, .014], expo: 1.04, sat: .85, fog: .008 },
  desk5: { bg: 0x060708, air: [0x6a7478, 0x2e2a26, .6], sun: [0x8a98a0, .4, [-5, 14, 9]], lantern: 0, lamps: 1.05, sea: [0, 0, 0], expo: 1.02, sat: .92 },
  cell5: { bg: 0x040608, air: [0x485c70, 0x22201e, .5], sun: [0x6c88a4, .35, [-6, 14, 9]], lantern: 0, lamps: 1.05, sea: [.003, .007, .010], expo: 1.04, sat: .92 },
  uhall: { bg: 0x05090c, air: [0x64888c, 0x24302e, .72], sun: [0x8ab4c4, .8, [-12, 14, 5]], lantern: 8, lamps: 1, street: 0, sea: [.004, .010, .012], expo: 1.08, sat: .84 },
  ulib: { bg: 0x05080a, air: [0x567080, 0x2a2620, .62], sun: [0x7a9cb4, .6, [-10, 18, 6]], lantern: 9, lamps: 1.1, street: 0, sea: [.004, .009, .011], expo: 1.08, sat: .88 },
  ulift: { bg: 0x05080a, air: [0x5c7484, 0x2a2826, .66], sun: [0x86a4b8, .55, [-10, 20, 7]], lantern: 9, lamps: 1.1, street: 0, sea: [.005, .011, .013], expo: 1.1, sat: .9 },
  ulab: { bg: 0x04080a, air: [0x5c8088, 0x24302e, .5], sun: [0x7a9cb4, .35, [-10, 18, 6]], lantern: 9, lamps: 1.2, street: 0, sea: [.005, .012, .015], expo: 1.1, sat: .9 },
  uflat: { bg: 0x07070a, air: [0x7c7484, 0x3e302a, .6], sun: [0x9a92a8, .4, [-9, 20, 8]], lantern: 7, lamps: 1.15, street: 0, sea: [.004, .008, .010], expo: 1.08, sat: 1.02 },
  pane: { bg: 0x141c30, air: [0x7a8cc0, 0x3a3044, .8], sun: [0x9aaad8, .75, [-9, 20, 9]], lantern: 0, lamps: 1.3, sea: [.004, .012, .019], expo: 1.05, fog: .0068 },
  ustair: { bg: 0x06070a, air: [0x6c7480, 0x3a2e2a, .6], sun: [0x8a94a8, .4, [-8, 20, 10]], lantern: 6, lamps: 1.1, street: 0, sea: [.004, .008, .010], expo: 1.05, sat: .98 },
  uroof: { bg: 0x0a0814, air: [0x8a7ac0, 0x5a3a4c, .85], sun: [0xa08ad0, .5, [-9, 24, 12]], lantern: 5, lamps: 1.25, street: 0, sea: [.004, .007, .014], expo: 1.08, sat: 1.22 },
  dash: { bg: 0x04060a, air: [0x3c4c60, 0x1a1c22, .5], sun: [0x5a7090, .3, [-4, 9, -12]], lantern: 0, lamps: 1.1, sea: [0, 0, 0], expo: 1.05, sat: .9, fog: .02 },
  campus: { bg: 0x0a0e1a, air: [0x6a80a8, 0x2a2838, .8], sun: [0x8aa0cc, .7, [-14, 18, 10]], lantern: 0, lamps: 1.2, sea: [.003, .009, .014], expo: 1.04, sat: 1.1, fog: .008 },
  yard: { bg: 0xb8a078, air: [0xe8d8b0, 0x8a6a44, 1.4], sun: [0xffe0a0, 2, [10, 18, 9]], lantern: 0, lamps: .5, sea: [0, 0, 0], expo: .8, sat: .9, fog: .009 },
  above: { bg: 0x7484a4, air: [0xb8c4dc, 0x6a6a7a, 1.1], sun: [0xffe8c8, 1.5, [14, 9, 6]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: .72, sat: .8, fog: .0045 },
  after: { bg: 0x08070c, air: [0x5c5a78, 0x2a2430, .6], sun: [0x7a7aa0, .4, [-9, 24, 12]], lantern: 5, lamps: .55, street: 0, sea: [.003, .006, .010], expo: 1.02, sat: .7 },
  valley: { bg: 0x05070a, air: [0x5c7288, 0x20241c, .72], sun: [0x7a94b4, .42, [-9, 24, 12]], lantern: 1.4, lamps: .9, street: 0, sea: [.014, .022, .026], expo: 1.08, sat: .72 },
  village: { bg: 0x05070a, air: [0x4c6078, 0x241c18, .62], sun: [0x6a84a4, .36, [-9, 24, 12]], lantern: 7, lamps: 1.1, street: 0, sea: [.004, .006, .007], expo: 1.06, sat: .8 },
  cottage: { bg: 0x05060a, air: [0x687888, 0x3a3028, .5], sun: [0x8898a8, .3, [-6, 22, 14]], lantern: 6, lamps: .9, street: 0, sea: [0, 0, 0], expo: 1.04, sat: .85 },
  gold: { bg: 0x030304, air: [0x4a4038, 0x201814, .16], sun: [0x6a6a78, .03, [-6, 22, 14]], lantern: 5, lamps: .8, street: 0, sea: [0, 0, 0], expo: 1.04, sat: 1 },
  walls: { bg: 0x020202, air: [0x4a4038, 0x201814, .1], sun: [0x6a6a78, .02, [-6, 22, 14]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1.02, sat: .96 },
  window: { bg: 0x05070b, air: [0x54687e, 0x2a2420, .55], sun: [0x7a90ac, .4, [-9, 18, 9]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: 1.04, sat: .9, fog: .02 },
  supper: { bg: 0x0c0a0a, air: [0x7a7468, 0x3a2c20, .6], sun: [0x8a98a8, .3, [-14, 10, 4]], lantern: 0, lamps: 1.1, sea: [0, 0, 0], expo: 1 },
  still: { bg: 0x9aa4a8, air: [0xd0d6d6, 0x6a6a64, 1.5], sun: [0xe8e4d8, .9, [10, 14, -10]], lantern: 0, lamps: 1, sea: [.10, .115, .118], expo: .84, sat: .5, fog: .0042 },
  parlour: { bg: 0x0c0e14, air: [0x8a98a8, 0x5a4634, .95], sun: [0xc0ccd4, .8, [-6, 22, 14]], lantern: 2.6, lamps: .8, street: 0, sea: [0, 0, 0], expo: 1, sat: .82 },
  greyday: { bg: 0x565b5f, air: [0xc4c4c0, 0x5c5650, 2.3], sun: [0xdcdcd6, .9, [-7, 24, 12]], lantern: 1.6, lamps: .6, street: 0, sea: [.036, .042, .043], expo: .86, sat: .55 },
  sodium: { bg: 0x0a0c0c, air: [0x54687a, 0x3a2c18, .62], sun: [0x7a90a8, .42, [-9, 24, 12]], lantern: 7, lamps: 1.25, street: 1.5, sea: [.004, .005, .004], expo: 1.05 },
  greylate: { bg: 0x34393f, air: [0xa0a8b0, 0x4a443e, 1.55], sun: [0xb4bcc4, .7, [-7, 24, 12]], lantern: 3, lamps: .8, street: 0, sea: [.02, .025, .027], expo: .9, sat: .66 },
  lampson: { bg: 0x1a1f24, air: [0x788898, 0x40362a, 1], sun: [0x8c9cac, .55, [-8, 24, 12]], lantern: 5, lamps: 1.05, street: 1.1, sea: [.010, .013, .013], expo: .98, sat: .85 },
  stars: { bg: 0x04060c, air: [0x34445c, 0x1a1a22, .7], sun: [0x8ca4c8, .5, [-20, 18, -80]], lantern: 0, lamps: 1, sea: [.002, .004, .007], expo: 1 },
  comma: { bg: 0x1a1c1e, air: [0x9a9c98, 0x4a3c30, .85], sun: [0xb8ccd8, .7, [-14, 10, 4]], lantern: 0, lamps: 1, sea: [0, 0, 0], expo: .95 },
  island: { bg: 0xb0a890, air: [0xe8e0c8, 0x8a7a5c, 1.35], sun: [0xffe4b0, 1.7, [14, 20, 12]], lantern: 0, lamps: .5, sea: [.05, .10, .10], expo: .8, fog: .0046 },
  dawn: { bg: 0x8a5a4c, air: [0xc8a090, 0x4a3a3c, 1.05], sun: [0xffb070, 1.9, [18, 9, 8]], lantern: 0, lamps: .6, sea: [0, 0, 0], expo: .84, fog: .0068 },
  shore: { bg: 0x9a8c80, air: [0xd8ccc0, 0x5c5048, 1.2], sun: [0xffd8a8, 1.4, [16, 12, -6]], lantern: 0, lamps: .5, sea: [.03, .055, .062], expo: .82, fog: .0052 },
  bruise: { bg: 0x39422c, air: [0xa4b47c, 0x3c3a34, 1.9], sun: [0xd8e08a, 1.7, [-13, 15, 8]], lantern: 4, lamps: .9, street: .25, sea: [.026, .038, .020], expo: .95 },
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
export const AREAS = { scaf: { sea: false, rain: false, mood: 'scaf7' }, float: { sea: true, rain: true, mood: 'greyday' }, cabin: { sea: false, rain: false, mood: 'cabin7' }, hold: { sea: false, rain: false, mood: 'hold7' }, front: { sea: true, rain: true, mood: 'day7' }, block: { sea: true, rain: false, mood: 'block6', box: [7.5, 1123.4, 46, 1133] }, stores: { sea: true, rain: false, mood: 'stores6', box: [9.7, 1667.7, 24, 1680] }, track: { sea: false, rain: true, mood: 'track6' }, mess: { sea: false, rain: false, mood: 'mess6' }, jroad: { sea: false, rain: true, mood: 'road62' }, wing: { sea: true, rain: false, mood: 'wing1', box: [7.5, 924.6, 34, 946] }, yard: { sea: true, rain: true, mood: 'yard5' }, dream: { sea: false, rain: false, mood: 'dream' }, mlib: { sea: false, rain: false, mood: 'mlib' }, mhouse: { sea: false, rain: false, mood: 'grey5' }, mshop: { sea: true, rain: false, mood: 'mshop', box: [8, 1092, 31, 1117] }, uhall: { sea: true, rain: false, mood: 'uhall', box: [7.3, 745.4, 15, 801], open: 1 }, ulib: { sea: true, rain: false, mood: 'ulib', box: [7.4, 805.4, 30, 833] }, ustair: { sea: false, rain: false, mood: 'ustair' }, ulift: { sea: true, rain: false, mood: 'ulift', box: [7.4, 1539.4, 29, 1552] }, ulab: { sea: true, rain: false, mood: 'ulab', box: [7.4, 1563.4, 16, 1612] }, uflat: { sea: false, rain: false, mood: 'uflat' }, uroof: { sea: false, rain: false, mood: 'uroof' }, mole: { sea: true, rain: true, mood: 'mole' }, out: { sea: true, rain: true, mood: 'night' }, church: { sea: false, rain: false, mood: 'church' }, tower: { sea: false, rain: false, mood: 'tower' }, lens: { sea: false, rain: false, mood: 'lens' }, shaft: { sea: false, rain: false, mood: 'tower' }, shade: { sea: false, rain: false, mood: 'lens' }, gallery: { sea: true, rain: true, mood: 'gallery' }, lamp: { sea: true, rain: true, mood: 'lamp' }, estate: { sea: true, rain: true, mood: 'greyday' }, flat: { sea: false, rain: false, mood: 'parlour' }, valley: { sea: true, rain: true, mood: 'valley' }, village: { sea: true, rain: true, mood: 'village' }, cottage: { sea: false, rain: false, mood: 'cottage' }, gold: { sea: false, rain: false, mood: 'gold' } };
for (const n in STAGES) AREAS['@' + n] = STAGES[n];
export function createScene(canvas) {
  const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.outputColorSpace = T.LinearSRGBColorSpace;
  const clip = new T.Plane(new T.Vector3(0, 1, 0), 100); R.clippingPlanes = [clip];
  const S = new T.Scene(); S.background = new T.Color(); S.fog = new T.FogExp2(0, 0);
  const air = new T.HemisphereLight(0xffffff, 0xffffff, 1); S.add(air); let mood = MOODS.night;
  const moon = new T.DirectionalLight(0x8fb4e0, .62); moon.castShadow = true; moon.shadow.mapSize.set(1024, 1024); Object.assign(moon.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 60 }); moon.shadow.bias = -.002; moon.shadow.normalBias = .05; S.add(moon, moon.target);
  const lantern = new T.PointLight(0xff9a3c, 17, 11, 1.35); lantern.castShadow = true; lantern.shadow.mapSize.set(256, 256); lantern.shadow.camera.near = .12; lantern.shadow.bias = -.006; lantern.shadow.normalBias = .06; S.add(lantern);
  const fixed = new T.Group(), live = new T.Group(), tall = new T.Group(); S.add(live); let watcher; // somebody up on the lighthouse
  fixed.add(terrain()); LEVEL.buildings.forEach(b => house(fixed, ...b, null, .24)); LEVEL.drowned.forEach(b => house(fixed, ...b, -3, .12)); LEVEL.fronts.forEach(b => house(fixed, ...b, -1.45, .5)); church(fixed); { const o = new T.Group(); lighthouse(o, live, LEVEL.lighthouse); const m = bake(o); m.frustumCulled = true; m.position.set(-LEVEL.lighthouse.x, -1, -LEVEL.lighthouse.z); tall.add(m); tall.position.set(LEVEL.lighthouse.x, 1, LEVEL.lighthouse.z); live.add(tall); { const w = extra('thomas'); w.scale.setScalar(.7); w.position.set(.92, 10.5, 1.12); w.rotation.y = .62; tall.add(w); watcher = w; } } lighthouse(fixed, null, LEVEL.light2); const sets = build(kit); sets.church(fixed, live); sets.tower(fixed, live); sets.city(fixed, live); sets.films(live); const two = estate(kit), three = valley(kit), four = uni(kit), five = gaol(kit), six = ark(kit), seven = last(kit), afloat = float(kit); afloat.build(fixed, live); const stops = edges(kit); stops.build(fixed, live); const more = extras(kit); more.build(fixed); more.hill(fixed); joins(kit, more.door).build(fixed); four.build(fixed, live); five.build(fixed, live); six.build(fixed, live); seven.build(fixed, live); two.build(fixed, live), three.build(fixed, live); const horn = mesh(new T.ConeGeometry(.2, .6, 14).rotateZ(1.57), 0xe8dcc0, 0, 13.6, 1.3, 24.4, live); horn.visible = false; LEVEL.props.forEach(p => prop(fixed, live, p)); dressing(fixed);
  { const g = new T.Group(); g.position.set(26.5, 1, 30.5); live.add(g); mesh(box(.6, .5, .6), 0x8a7a5e, K.quay, 0, .25, 0, g); mesh(cyl(.09, .12, .8, 10), 0x2c3440, 0, 0, .8, 0, g); wheel = new T.Group(); wheel.position.set(0, 1.2, 0); g.add(wheel); wheel.rotation.x = .35; mesh(new T.TorusGeometry(.5, .07, 8, 24).rotateX(Math.PI / 2), 0xd0382c, 0, 0, 0, 0, wheel); for (let i = 0; i < 3; i++) mesh(box(.95, .07, .07), 0xd0382c, 0, 0, 0, 0, wheel).rotation.y = i * Math.PI / 3; }
  const parts = chunks(fixed); parts.forEach(m => S.add(m)); let room = '';
  let area = 'out', fallT = -1, lastSeen = '', turn = 0;
  // many lamps, eight real lights: the nearest are lit, and fade as they are handed over
  LAMPS.push([12.9, 6.8, 92.9, 11, 8], [13.8, 2.8, 5.8, 8, 6]);
  LAMPS.push([0, -90, 0, 14, 9]); let wicks = 1; const src = LAMPS.map(([x, y, z, i = 24, d = 10, c = 0xffa04a, tag]) => ({ tag, p: new T.Vector3(x, y, z), i, d, c: new T.Color(c), k: 0 })), lights = Array.from({ length: 8 }, () => { const l = new T.PointLight(0xffa04a, 0, 10, 1.5); S.add(l); return l; });
  // Whoever they are, the head on their shoulders is the one they talk to you with
  const FC = faces(kit), eyeP = new T.Vector3(); let closeUp = 0; const give = g => { g.far = [...g.head.children]; g.near = FC.near(g.fc || g.kind) || 0; if (g.near) { g.near.visible = false; g.head.add(g.near); } }, always = g => { const n = g.head && FC.near(g.fc || g.kind); if (n) { g.head.clear(); g.head.add(n); g.near = 0; g.face = n; } return g; }, seen = g => { for (let o = g; o; o = o.parent) if (!o.visible) return false; return true; };
  function near(cine, t) { closeUp = cine ? 1 : 0; let n = 0; for (const g of FOLK) { if (!g.head) continue; n++; if (!cine) { if (g.near === undefined && !g.face) give(g); if (g.near && !g.near.visible) { g.near.visible = true; g.far.forEach(o => { o.visible = false; }); } if (g.near && (g.near.rotation.x || g.near.rotation.y)) g.near.rotation.set(0, 0, 0); continue; } if (g.face) { g.face.rotation.y = Math.sin(t * .37 + n * 2) * .07; g.face.rotation.x = Math.sin(t * .51 + n) * .025; if (cine) g.body.scale.y = 1 + Math.sin(t * 1.5 + n * 1.7) * .009; continue; } const on = true; if (on && g.near === undefined) give(g); if (!g.near) continue; if (g.near.visible !== on) { g.near.visible = on; g.far.forEach(o => { o.visible = !on; }); } if (on) { g.near.rotation.y = Math.sin(t * .37 + n * 2) * .07; g.near.rotation.x = Math.sin(t * .51 + n) * .025; } } }
  const film = stages(Object.assign(Object.create(kit), { raw: kit, laughing: g => { g.laugh = FC.near(g.fc || g.kind, 1); g.laugh.visible = false; g.head.add(g.laugh); return g; }, person: k => always(person(k)), extra: (k, seat) => always(extra(k, seat)) }), S, ([x, y, z, i, d, c, on]) => { const q = { on, p: new T.Vector3(x, y, z), i, d, c: new T.Color(c), k: 0 }; src.push(q); return q; });
  const key = src[src.length - 1]; spot = new T.SpotLight(0xffc070, 1.1, 0, .13, .7, 0); spot.position.set(LEVEL.lighthouse.x, 12.15, LEVEL.lighthouse.z); S.add(spot, spot.target);
  const sea = water(seaY), dock = water(dockY, LEVEL.dock), well = water(wellY, LEVEL.well), yard = water(yardY, { x0: 4.8, z0: 424, x1: 33, z1: 437.2 }); yard.visible = false; S.add(sea, dock, well, yard); // yard: what has come over the sandbags
  const side = new T.Mesh(new T.CylinderGeometry(LEVEL.well.r + .02, LEVEL.well.r + .02, 1, 56, 1, true), new T.MeshBasicMaterial({ color: 0x06202a, transparent: true, opacity: .62, depthWrite: false })); side.position.set(LEVEL.well.x, 0, LEVEL.well.z); side.renderOrder = 2; S.add(side); // the cut edge of the water, on the side the wall is missing

  const lines = (n, colour, a) => { const p = new Float32Array(n * 6), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); const o = new T.LineSegments(g, new T.LineBasicMaterial({ color: colour, transparent: true, opacity: a, depthWrite: false })); o.frustumCulled = false; o.renderOrder = 3; S.add(o); return [o, p]; };
  const N = 260, rs = Array.from({ length: N }, () => [rnd() * 30 - 15, rnd() * 18, rnd() * 30 - 15, 15 + rnd() * 7]), [rain, rp] = lines(N, 0x5f88b0, .3);
  const M = 46, ms = Array.from({ length: M }, () => [rnd() * 9 - 4.5, rnd() * 3, rnd() * 9 - 4.5, rnd() * 9]), mp = new Float32Array(M * 3), mc = new Float32Array(M * 3), mg = new T.BufferGeometry(); mg.setAttribute('position', new T.BufferAttribute(mp, 3)); mg.setAttribute('color', new T.BufferAttribute(mc, 3));
  const motes = new T.Points(mg, new T.PointsMaterial({ size: 1, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); motes.frustumCulled = false; motes.renderOrder = 4; S.add(motes);

  // one long wave, coming down the screen at you
  const cg = new T.PlaneGeometry(64, 5, 96, 14).rotateX(-Math.PI / 2), crestU = { t: time, a: { value: 0 }, y: seaY };
  // the cut edge of the water in a flooded room, along the two sides where the wall is missing
  const cut = new T.Group(); for (const s of [0, 1]) { const m = new T.Mesh(new T.PlaneGeometry(1, 1).translate(.5, .5, 0), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { map: { value: sea.tex }, y: seaY, t: time, s: { value: s } }, vertexShader: 'varying vec3 p;void main(){vec4 a=modelMatrix*vec4(position,1.);p=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}',
    fragmentShader: `uniform sampler2D map;uniform float y,t,s;varying vec3 p;${NOISE}void main(){vec2 c=floor(p.xz-(s<.5?vec2(.5,0.):vec2(0.,.5)));float l=texelFetch(map,ivec2(c),0).r;if(p.y>y||p.y<l)discard;float a=s<.5?p.z:p.x;vec4 k=slab(vec2(a*.8+t*.04,p.y*1.6),vec2(1.1,.3),0.);vec3 q=mix(vec3(.004,.016,.024),vec3(.014,.045,.055),smoothstep(-1.2,0.,p.y-y))*(.4+.4*k.z);q+=vec3(.03,.05,.055)*step(y-p.y,.05);gl_FragColor=vec4(q,.78);}` })); if (!s) m.rotation.y = -Math.PI / 2; m.frustumCulled = false; m.renderOrder = 2; cut.add(m); } cut.visible = false; S.add(cut);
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

  // the two pans in the weight room, on their chains. There's paint on the one that wants the crates
  const pans = PANS.map(([x0, z0, x1, z1]) => { const o = new T.Group(); for (let i = 0; i < 9; i++) mesh(box(3, .14, .33), pick([0x8a6240, 0x7a5236]), K.wood, 0, -.07, -1.32 + i * .33, o); for (const a of [-1, 1]) { mesh(box(.14, .2, 3), 0x2c3440, 0, a * 1.43, -.12, 0, o); for (const b of [-1, 1]) { const c = mesh(cyl(.035, .035, 3.9, 6), 0x2c3440, 0, a * .72, 1.8, b * .72, o); c.rotation.set(-b * .37, 0, a * .37); } } mesh(cyl(.05, .05, 9, 6), 0x2c3440, 0, 0, 8, 0, o); if (x0 < 10) for (const [a, b] of [[-.5, 1], [.5, 1]]) more.bay(o, a * 1.1, b * .86, 0); const m = bake(o); m.frustumCulled = true; const g = new T.Group(); g.add(m); g.position.set((x0 + x1 + 1) / 2, 8, (z0 + z1 + 1) / 2); live.add(g); return g; });

  const cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 141), cam2o = new T.OrthographicCamera(-1, 1, 1, -1, 1, 141), pcam = new T.PerspectiveCamera(50, 1, .3, 420), pcam2 = new T.PerspectiveCamera(50, 1, .3, 420); // the second pair is for filming: st.cine = { p, t, fov }
  const rt = (o = {}) => new T.WebGLRenderTarget(4, 4, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, ...o }), lin = { minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false };
  const world = rt({ type: T.HalfFloatType, depthTexture: new T.DepthTexture(4, 4) }), refl = rt({ type: T.HalfFloatType }), low = rt({ depthBuffer: false }), s1 = rt(lin), s2 = rt(lin), b1 = rt(lin), b2 = rt(lin); mirror.value = refl.texture;
  const ps = new T.Scene(), pc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), fs = new T.Mesh(new T.PlaneGeometry(2, 2), final); fs.frustumCulled = false; ps.add(fs); const run = (m, to) => { fs.material = m; R.setRenderTarget(to); R.render(ps, pc); };
  let lw = 1, lh = 1, px = 2, quality = 1; const paint = oil(R, world.depthTexture); let wall = null;
  function size(q = quality) {
    quality = q; { const on = q > .75; lantern.shadow.intensity = on ? 1 : 0; lantern.shadow.autoUpdate = on; } /* not castShadow: that would rebuild every material in the middle of a walk */ const w = innerWidth, h = innerHeight; px = Math.max(2, Math.round(Math.min(w, h) / 230)); lw = Math.ceil(w / px / 2) * 2 + 2; lh = Math.ceil(h / px / 2) * 2 + 2;
    lastSeen = ''; R.setPixelRatio(q > .55 ? Math.min(devicePixelRatio || 1, 2) : 1); R.setSize(w, h, false); for (const t of [world, refl, low]) t.setSize(lw, lh); for (const t of [s1, s2, b1, b2]) t.setSize(lw >> 1, lh >> 1);
    grade.uniforms.sz.value.set(lw, lh); final.uniforms.sz.value.set(lw, lh); final.uniforms.win.value.z = w / px / lw; final.uniforms.win.value.w = h / px / lh;
  }
  size(); addEventListener('resize', () => size()); const focus = new T.Vector3(), v = new T.Vector3(), m4 = new T.Matrix4(), aim = new T.Vector3(), yq = new T.Quaternion(), yx = new T.Vector3(0, 1, 0);
  let goldness = 0;
  let over = null; function setMood(id, o) { over = o || null; const m = mood = MOODS[id] || MOODS.night; S.background.setHex(m.bg); air.color.setHex(m.air[0]); air.groundColor.setHex(m.air[1]); air.intensity = m.air[2]; moon.color.setHex(m.sun[0]); moon.intensity = m.sun[1]; seaLift.value.set(...m.sea); grade.uniforms.expo.value = m.expo; grade.uniforms.sat.value = m.sat ?? 1.14; S.fog.density = m.fog || 0; S.fog.color.copy(S.background); fogv.value.set(S.background.r, S.background.g, S.background.b, m.fog || 0); }
  // part of the way from one light to another, for time going by
  const midC = (a, b, k) => { const o = new T.Color(a).lerp(new T.Color(b), k); return o.getHex(); }, midN = (a, b, k) => a + (b - a) * k;
  function mixMood(a, b, k, o) { const A = MOODS[a], B = MOODS[b], t = {}; for (const q of new Set([...Object.keys(A.t || {}), ...Object.keys(B.t || {})])) t[q] = midN(A.t?.[q] ?? 1, B.t?.[q] ?? 1, k); MOODS.between = { bg: midC(A.bg, B.bg, k), air: [midC(A.air[0], B.air[0], k), midC(A.air[1], B.air[1], k), midN(A.air[2], B.air[2], k)], sun: [midC(A.sun[0], B.sun[0], k), midN(A.sun[1], B.sun[1], k), A.sun[2]], lantern: midN(A.lantern, B.lantern, k), lamps: midN(A.lamps, B.lamps, k), sea: A.sea.map((v, i) => midN(v, B.sea[i], k)), expo: midN(A.expo, B.expo, k), sat: midN(A.sat ?? 1.14, B.sat ?? 1.14, k), fog: midN(A.fog || 0, B.fog || 0, k), t }; setMood('between', o); }
  function setArea(a) { area = a; const B = AREAS[a].box; indoors.value.set(...(B || [-999, -999, 9999, 9999])); open.value = AREAS[a].open ? 1 : 0; cut.visible = !!B; if (B) { const [x0, z0, x1, z1] = B, [p, q] = cut.children; p.position.set(x1, -3, z0); p.scale.set(z1 - z0, 30, 1); q.position.set(x0, -3, z1); q.scale.set(x1 - x0, 30, 1); } wet.value = AREAS[a].rain ? 1 : 0; setMood(AREAS[a].mood); }
  const IN = [[sets.arm, 'gear'], [sets.valve, 'foot'], [sets.lever, 'shaft'], [pans[0], 'shaft'], [pans[1], 'shaft'], [sets.town, 'gallery'], [tall, 'out'], ...floats.map(g => [g, 'mole']), [sets.bell, 'mole'], [sets.hatch, 'lamp'], [sets.candles, 'church']];
  function show(r) { if (r === room) return; room = r; parts.forEach(m => { m.visible = m.userData.room === r; }); IN.forEach(([o, q]) => { o.visible = q === r; }); }
  setArea('church');
  return {
    S, estate: two, afloat, stops, valley: three, uni: four, gaol: five, ark: six, last: seven, setGold(v) { goldness = v; }, paint, setWall(o) { wall = o; }, wheel, barriers, size, setMood, mixMood, setArea, horn, loose, floats, pans, burst, bell: sets.bell, hatch: sets.hatch, setCandles(n) { sets.candles.children.forEach((c, i) => { c.visible = i < n; }); wicks = n / 10; }, lever: sets.lever, room: () => room, info: R.info, falling: () => fallT, area: () => area, people: sets.people, valve: sets.valve, arm: sets.arm, get thomas() { return sets.thomas; }, fall(done) { fallT = done === false ? -1 : done ? 9 : 0; const [whole, bits] = sets.cliff.children; whole.visible = done === false; bits.visible = !done && done !== false; foam.visible = false; if (bits.visible) crumble(bits); },
    // where a point on the glass is in the world, and the other way about. For the mouse
    ray(x, y) { const w = final.uniforms.win.value; v.set((w.x + x / innerWidth * w.z) * 2 - 1, (w.y + (1 - y / innerHeight) * w.w) * 2 - 1, -1).unproject(cam); return { o: [v.x, v.y, v.z], d: [-DIR.x, -DIR.y, -DIR.z] }; },
    screen(x, y, z) { const w = final.uniforms.win.value; v.set(x, y, z).project(cam); return [((v.x + 1) / 2 - w.x) / w.z * innerWidth, (1 - ((v.y + 1) / 2 - w.y) / w.w) * innerHeight]; },
    unit: () => PPU * px,
    frame(dt, st) {
      time.value += dt; const t = time.value, stage = st.set?.stage || ''; show(stage ? 'stage' : st.room); room === 'uhall' ? zone.value.set(742, 804) : room === 'wing' ? zone.value.set(918, 950) : room === 'block' ? zone.value.set(1121, 1140) : room === 'front' ? zone.value.set(1341, 1415) : room === 'float' ? zone.value.set(1415, 1536) : room === 'yard' ? zone.value.set(950, 980) : room === 'mshop' ? zone.value.set(1088, 9999) : room === 'stores' ? zone.value.set(1664, 9999) : zone.value.set(-9, 9999); seaY.value = st.sea; dryBox.value.set(...(st.keep || [0, 0, 0, 0])); cutaway.value += ((room === 'estate' && !st.cine && st.player.z > 376 && st.player.z < 389.5 && st.player.x > 34 ? 1.02 : room === 'float' && !st.cine && st.player.z > 1486 && st.player.z < 1501.5 ? -.66 : 0) - cutaway.value) * Math.min(1, dt * 4); if (Math.abs(cutaway.value) < .01) cutaway.value = 0; dockY.value = st.dock; surge.value = st.surge; final.uniforms.fade.value = st.fade; final.uniforms.dof.value = st.cine ? 0 : 1;
      // snap the camera to whole pixels, then slide the finished picture by the remainder
      const fx = st.focus.dot(RIGHT) * PPU, fy = st.focus.dot(UP) * PPU, rx = Math.round(fx), ry = Math.round(fy); focus.copy(st.focus).addScaledVector(RIGHT, (rx - fx) / PPU).addScaledVector(UP, (ry - fy) / PPU);
      const wn = final.uniforms.win.value; wn.x = (1 - wn.z) / 2 + (fx - rx) / lw; wn.y = (1 - wn.w) / 2 + (fy - ry) / lh; grade.uniforms.off.value.set(((rx % 8) + 8) % 8, ((ry % 8) + 8) % 8);
      for (const c of [cam, cam2o]) { c.left = -lw / 2 / PPU; c.right = lw / 2 / PPU; c.top = lh / 2 / PPU; c.bottom = -lh / 2 / PPU; c.updateProjectionMatrix(); }
      cam.up.set(0, 1, 0); cam.position.copy(focus).addScaledVector(DIR, 60); cam.lookAt(focus); cam.updateMatrixWorld();
      moon.target.position.copy(focus); moon.position.copy(focus).add(v.set(...mood.sun[2]));
      const fl = Math.sin(t * 9) * .04 + Math.sin(t * 23) * .03 + Math.sin(t * 3.1) * .04; st.lamp.getWorldPosition(v); lantern.position.set(v.x + (v.x - st.player.x) * .5, v.y + .45, v.z + (v.z - st.player.z) * .5); lantern.intensity = st.set?.hide ? 0 : mood.lantern * (st.set?.dim ?? 1) * (1 + fl); { const q = st.set?.key; key.p.set(...(q || [0, -90, 0])); key.i = q?.[3] ?? 14; key.d = q?.[4] ?? 9; key.c.setHex(q?.[5] ?? 0xffa04a); } const lean = st.set?.lean || 0, sink = st.set?.sink || 0; tall.rotation.set(0, 0, 0); tall.rotation.z = lean; tall.rotation.x = -lean * .35; tall.position.y = 1 - sink; watcher.visible = !st.set?.alone; watcher.body.rotation.z = Math.sin(t * .5) * .02; sets.staging(t, st, area); sets.front.visible = !!st.set?.front; two.heads.visible = room === 'estate' && (mood.street ?? 1) > .2; two.live.visible = room === 'estate'; four.live.visible = /^u/.test(room); five.live.visible = /^(wing|yard|dream|m(lib|house|shop))$/.test(room); six.live.visible = /^(block|stores|track|mess|jroad)$/.test(room); seven.live.visible = /^(cabin|hold|front|scaf)$/.test(room); three.live.visible = room === 'valley' || room === 'village' || room === 'gold';
      near(st.cine, t);
      for (const q of src) q.k = q.on && q.on !== stage ? 999 : q.p.distanceTo(focus) - q.d * .35; src.sort((a, b) => a.k - b.k);
      lights.forEach((l, i) => { const q = src[i], n = src[8].k, w = Math.min(1, Math.max(0, (n - q.k) / 2.5)) * Math.min(1, Math.max(0, (17 - q.k) / 4)); l.position.copy(q.p); l.color.copy(q.c); l.distance = q.d; l.intensity = (q.tag === 'candles' ? wicks : q.tag === 'street' ? mood.street ?? 1 : q.tag?.startsWith('gold') ? goldness?.[+q.tag[4]] ?? 0 : over?.[q.tag] ?? mood.t?.[q.tag] ?? 1) * q.i * w * mood.lamps * (1 + fl * .5) * (q.p.z === 33.5 && Math.sin(t * 2.3) + Math.sin(t * 7.1) > 1.35 ? .2 : 1); });
      const lit = LIGHTS[area], a = lit ? st.sweep : -t * .42; beam.rotation.set(0, -a, 0); aim.set(Math.cos(a), 0, Math.sin(a));
      const top = area === 'lamp' || area === 'gallery'; const lh0 = area === 'mole' ? LEVEL.light2 : LEVEL.lighthouse; beam.position.set(area === 'gallery' ? 53.5 : top ? 36.5 : lh0.x, top ? 18.2 : 12.15, area === 'gallery' ? 331.5 : top ? 186.5 : lh0.z); beam.visible = (top || area === 'out' || area === 'mole') && sink < 11; if (lean && area === 'out') { v.set(0, 11.15, 0).applyEuler(tall.rotation); beam.position.copy(tall.position).add(v); beam.quaternion.setFromEuler(tall.rotation).multiply(yq.setFromAxisAngle(yx, -a)); } glow.value.set(st.set?.gx ?? lh0.x, st.set?.gz ?? lh0.z, a, area === 'out' || stage ? st.set?.glow || 0 : 0);
      sets.sweeps.forEach((w, i) => { w.visible = !!lit && i < lit.beams; if (w.visible) { w.position.set(lit.x, 13.05, lit.z); w.scale.set(lit.r / 7.4, 1, lit.r / 7.4 * (lit.beams > 1 ? .8 : 1)); w.rotation.y = -a + i * Math.PI; } });
      if (lit) { spot.position.set(lit.x, 15.2, lit.z); spot.angle = .2; spot.intensity = 5; spot.target.position.copy(spot.position).addScaledVector(aim, 7); spot.target.position.y = 13.2; } else { spot.position.copy(beam.position); spot.angle = .13; spot.intensity = 1.1; spot.target.position.copy(spot.position).addScaledVector(aim, 30); spot.target.position.y = .5; } if (st.beam) { const q = st.beam; spot.position.set(...q.p); spot.target.position.set(...q.t); spot.intensity = q.i; spot.angle = q.a; spot.distance = q.d || 0; } else spot.distance = 0; if (stage) { const q = st.set.spot; spot.intensity = q ? q[6] : 0; if (q) { spot.angle = q[7]; spot.position.set(q[0], q[1], q[2]); spot.target.position.set(q[3], q[4], q[5]); } }
      wellY.value = st.well; side.visible = room === 'foot' && st.well > 4.02; side.scale.y = Math.max(.01, st.well - 4); side.position.y = (st.well + 4) / 2; if (sets.tick) sets.tick(t, dt, focus, st, area);
      if (fallT >= 0) collapse(dt);
      for (let i = 0; i < N; i++) { const q = rs[i]; q[1] -= q[3] * dt; if (q[1] < 0) q[1] += 18; const x = focus.x + q[0] + q[1] * .12, z = focus.z + q[2], j = i * 6, y = area === 'lamp' && Math.hypot(x - 36.5, z - 186.5) < 6.8 ? -99 : q[1]; rp[j] = x; rp[j + 1] = y; rp[j + 2] = z; rp[j + 3] = x + .05; rp[j + 4] = y + .42; rp[j + 5] = z; } rain.geometry.attributes.position.needsUpdate = true;
      for (let i = 0; i < M; i++) { const q = ms[i], k = q[3] + t * .5, who = stage ? focus : st.player; let X = q[0] + Math.sin(k) * .5 + t * .15, Z = q[2] + Math.cos(k * .7) * .5; X = ((X - who.x + 4.5) % 9 + 9) % 9 - 4.5; Z = ((Z - who.z + 4.5) % 9 + 9) % 9 - 4.5; mp[i * 3] = who.x + X; mp[i * 3 + 1] = who.y + .2 + (q[1] + t * .1 + Math.sin(k * 1.3) * .2) % 3; mp[i * 3 + 2] = who.z + Z; const b = Math.max(0, 1 - Math.hypot(X, Z) / 4.5) * (.5 + .5 * Math.sin(k * 3)); mc[i * 3] = b * 1.1; mc[i * 3 + 1] = b * .62; mc[i * 3 + 2] = b * .22; } mg.attributes.position.needsUpdate = mg.attributes.color.needsUpdate = true;
      crest.visible = !!st.wave; if (st.wave) { const q = st.wave.s / Math.SQRT2; crest.position.set(st.wave.x + q, 0, st.wave.z + q); crestU.a.value = st.wave.a; }
      sq.forEach((o, i) => { const j = i * 6; if (o.l > 0) { o.l -= dt * .95; o.vy -= 11 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; sp[j] = o.x; sp[j + 1] = o.y; sp[j + 2] = o.z; sp[j + 3] = o.x + .02; sp[j + 4] = o.y + .07; sp[j + 5] = o.z; } else sp[j + 1] = sp[j + 4] = -50; }); spray.geometry.attributes.position.needsUpdate = true;
      if ((area === 'mole' || area === 'gallery') && !calm && (nextBolt -= dt) < 0) { nextBolt = 15 + rnd() * 16; bolt = 1; st.thunder?.(); } bolt = Math.max(0, bolt - dt * 1.7, film.tick(stage, st.set?.t || 0, calm, st.set)); moon.intensity = mood.sun[1] * (1 + bolt * bolt * 1.7); air.intensity = mood.air[2] * (1 + bolt * bolt * .8);
      // the world upside down, for the water
      R.shadowMap.autoUpdate = true;
      yardY.value = st.inner || 0; sea.visible = dock.visible = AREAS[area].sea; well.visible = room === 'foot'; rain.visible = AREAS[area].rain; yard.visible = false;
      const seen = area + stage + !!st.cine + room; if ((AREAS[area].sea || room === 'foot') && (quality > .6 || seen !== lastSeen || ++turn % 3 === 0)) { lastSeen = seen;
        const L = room === 'foot' ? st.well : st.sea; const Q = st.cine, cam2 = Q ? pcam2 : cam2o; if (Q) { cam2.fov = Q.fov; cam2.aspect = lw / lh; cam2.updateProjectionMatrix(); cam2.projectionMatrix.elements[9] -= Q.up || 0; cam2.projectionMatrixInverse.copy(cam2.projectionMatrix).invert(); cam2.position.set(Q.p[0], 2 * L - Q.p[1], Q.p[2]); v.set(Q.t[0], 2 * L - Q.t[1], Q.t[2]); } else { cam2.position.copy(cam.position); cam2.position.y = 2 * L - cam.position.y; v.copy(focus); v.y = 2 * L - focus.y; } cam2.up.set(0, -1, 0); cam2.lookAt(v); cam2.updateMatrixWorld(); mirrorM.value.multiplyMatrices(cam2.projectionMatrix, m4.copy(cam2.matrixWorld).invert());
        clip.constant = -L - .02; crest.visible = spray.visible = false; const dry = sets.people.filter(p => p.g.visible && p.g.position.x < 41.5).map(p => p.g).concat((st.dry || []).filter(g => g.visible)); dry.forEach(g => { g.visible = false; }); sea.visible = dock.visible = well.visible = rain.visible = motes.visible = false; R.setRenderTarget(refl); R.render(S, cam2); crest.visible = !!st.wave; spray.visible = true; dry.forEach(g => { g.visible = true; }); sea.visible = dock.visible = AREAS[area].sea; motes.visible = true; well.visible = room === 'foot'; rain.visible = AREAS[area].rain; R.shadowMap.autoUpdate = false;
      }
      yard.visible = !!st.inner; clip.constant = 100; R.setRenderTarget(world); if (st.cine) { const Q = st.cine; pcam.fov = Q.fov; pcam.aspect = lw / lh; pcam.updateProjectionMatrix(); pcam.projectionMatrix.elements[9] -= Q.up || 0; pcam.projectionMatrixInverse.copy(pcam.projectionMatrix).invert(); pcam.position.set(...Q.p); pcam.up.set(0, 1, 0); pcam.lookAt(...Q.t); pcam.updateMatrixWorld(); } R.render(S, st.cine ? pcam : cam);
      grade.uniforms.c.value = world.texture; run(grade, low);
      blur.uniforms.cut.value = 0; blur.uniforms.c.value = low.texture; blur.uniforms.d.value.set(2 / lw, 0); run(blur, s1); blur.uniforms.c.value = s1.texture; blur.uniforms.d.value.set(0, 2 / lh); run(blur, s2);
      blur.uniforms.cut.value = .62; blur.uniforms.c.value = s2.texture; blur.uniforms.d.value.set(3 / lw, 0); run(blur, b1); blur.uniforms.cut.value = 0; blur.uniforms.c.value = b1.texture; blur.uniforms.d.value.set(0, 3 / lh); run(blur, b2); blur.uniforms.c.value = b2.texture; blur.uniforms.d.value.set(5 / lw, 0); run(blur, b1); blur.uniforms.c.value = b1.texture; blur.uniforms.d.value.set(0, 5 / lh); run(blur, b2);
      final.uniforms.c.value = low.texture; final.uniforms.s.value = s2.texture; final.uniforms.b.value = b2.texture; run(final, null);
      if (wall) paint.draw(st.cine ? pcam : cam, !!st.cine, t, wall.lantern ? { ...wall, lamps: [[lantern.position.x, lantern.position.y + .25, lantern.position.z, wall.lantern * (1 + fl * 2)], ...wall.lamps] } : wall, wn, final.uniforms.sz.value, st.fade);
    },
  };
}
