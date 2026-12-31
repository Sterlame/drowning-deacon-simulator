// Bartholomew's wall. Everything else in this game is small square pixels; this is paint, at the full sharpness of the screen,
// laid over the finished picture and lit only by what is burning. It is made of real pictures, four or five hundred years old:
// van Eyck's singers, Fouquet's red angels and his Virgin, Grünewald's angel in feathers and his hands, and Bruegel's fallen ones.
import * as T from '../vendor/three.min.js';
import { loadHand, scrawl, panel } from './ink.js?v=20261231d';

const WIDE = 32.8, HIGH = 9, FLOOR = 3, DOOR = 724.5, WX = 7.98, WZ = 705.98, LEFT = DOOR - WZ, N = 34; // the two walls, end to end, start at the door
export const along = (x, z) => x < WX + .3 ? DOOR - z : LEFT + x - WX; // how far along it something is
const VERT = `varying vec3 w;varying vec4 q;uniform vec4 win;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;q=projectionMatrix*viewMatrix*p;gl_Position=q;
  gl_Position.xy=((q.xy/q.w*.5+.5-win.xy)/win.zw*2.-1.)*q.w;}`;
const FRAG = `precision highp float;uniform sampler2D a,b,m,dp,scr,ink0,ink1,eye;uniform vec3 ip0,ip1;uniform vec4 lamp[8],win,facing;uniform float open,gone,wr;uniform vec2 sz;uniform float turn[${N}],t,sing,spill,fade,persp,drum,still;varying vec3 w;varying vec4 q;
  float lin(float z){return persp>.5?.3*420./(420.-z*419.7):1.+z*140.;}
  float h1(float x){return fract(sin(x*127.1)*43758.5);}
  vec3 pic(vec2 u,float k,vec2 gx,vec2 gy){return mix(textureGrad(a,u,gx,gy).rgb,textureGrad(b,u,gx,gy).rgb,k);}
  // a stretch of his handwriting, and the wall darkened behind it so that it can be read
  vec3 hand(vec3 c,sampler2D k,vec3 p,float ang,float y){if(p.z<.01)return c;float da=atan(sin(ang-p.x),cos(ang-p.x));vec2 u=vec2(.5-da*5.38/3.,(y-p.y)/3.+.5);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return c;vec3 q=texture2D(k,u).rgb,z=textureLod(k,u,4.5).rgb;float e=smoothstep(0.,.1,u.x)*smoothstep(0.,.1,1.-u.x)*smoothstep(0.,.08,u.y)*smoothstep(0.,.08,1.-u.y)*p.z;
    c*=1.-clamp(max(z.r,z.b*.4)*3.4,0.,.86)*e;float l=dot(c,vec3(.33));c=mix(c,mix(vec3(.62,.47,.26),vec3(.05,.015,.01),smoothstep(.1,.24,l)),smoothstep(.12,.5,q.g)*.7*e);c=mix(c,vec3(1.,.83,.5),smoothstep(.25,.6,q.r)*(1.-smoothstep(.25,.6,q.b))*e);return mix(c,vec3(.66,.03,.02),smoothstep(.25,.6,q.b)*e);}
  void main(){
    float s,g0=0.,ang=0.,y=w.y-${FLOOR}.,in1=1.;vec2 dir;vec3 n;
    if(drum>.5){y=w.y;}
    if(drum>.5){float g=atan(w.x-win_c.x,w.z-win_c.y);ang=g;g0=g/6.28318*${WIDE}+4.+floor(y/9.)*13.;s=mod(g0,${WIDE});n=normalize(vec3(win_c.x-w.x,0.,win_c.y-w.z));}
    else if(abs(w.x-${WX})<.02){s=${DOOR}-w.z;n=vec3(1.,0.,0.);}else{s=${LEFT.toFixed(2)}+w.x-${WX};n=vec3(0.,0.,1.);}
    if(drum<.5)in1=step(0.,s)*step(s,${WIDE}+.02)*step(0.,y)*step(y,${HIGH}.);
    vec2 sc=(q.xy/q.w)*.5+.5;float d=texelFetch(dp,ivec2(clamp(sc*sz,vec2(0.),sz-1.)),0).r;if(drum<.5&&lin(gl_FragCoord.z)>lin(d)+(persp>.5?.45:.32))discard;
    vec2 u=vec2(s/${WIDE},y/${HIGH}.);if(drum>.5)u.y=fract(u.y);vec2 gx=clamp(vec2(dFdx(s),dFdx(y)),-.2,.2)*vec2(1./${WIDE},1./${HIGH}.),gy=clamp(vec2(dFdy(s),dFdy(y)),-.2,.2)*vec2(1./${WIDE},1./${HIGH}.);
    // it breathes, and the mouths go
    vec2 v=u;v.x+=(sin(y*1.7+t*.31)+sin(y*.6-t*.23))*.00035*still;v.y+=sin(s*1.1+t*.27)*.0009*still;
    float c=clamp(s,0.,32.8),i=floor(c),k=smoothstep(.2,.8,mix(turn[int(i)],turn[int(min(i+1.,33.))],fract(c)));
    vec4 g=texture2D(m,vec2(v.x,v.y));float ph=h1(floor(s*.9)+floor(y*1.3)*7.),op=(.35+.65*sin(t*(1.1+ph*.9)+ph*6.3))*sing;v.y+=(mix(g.r,g.g,k)-.5)*36./1080.*op*.62;
    vec3 col=pic(v,k,gx,gy);if(drum>.5){col=mix(col,pic(vec2(v.x-1.,v.y),k,gx,gy),smoothstep(30.4,${WIDE},s));float yy=fract(y/9.);if(yy>.8){float s2=mod(g0+13.,${WIDE});vec3 c2=mix(pic(vec2(s2/${WIDE},yy-1.),k,gx,gy),pic(vec2(s2/${WIDE}-1.,yy-1.),k,gx,gy),smoothstep(30.4,${WIDE},s2));col=mix(col,c2,smoothstep(.8,1.,yy));}}
    if(drum<.5){float r=smoothstep(14.,14.9,s)*(1.-smoothstep(19.8,21.4,s));col*=1.-gone*r*.93;} // where the one in feathers was
    if(drum<.5&&open>.01){vec2 ev=vec2((s-23.733)/3.2,(y-4.9)/3.733);vec2 ee=smoothstep(vec2(0.),vec2(.05),ev)*smoothstep(vec2(0.),vec2(.05),1.-ev);col=mix(col,texture2D(eye,ev).rgb,open*ee.x*ee.y);}
    vec3 L=vec3(0.),L0=vec3(0.);float e=.0011;float h=dot(pic(v+vec2(e*.3,0.),k,gx,gy)-pic(v-vec2(e*.3,0.),k,gx,gy),vec3(.33)),hh=dot(pic(v+vec2(0.,e),k,gx,gy)-pic(v-vec2(0.,e),k,gx,gy),vec3(.33));
    for(int j=0;j<8;j++){vec4 l=lamp[j];if(l.w<=0.)continue;vec3 r=l.xyz-w;float D=length(r);r/=D;float f=max(0.,dot(r,n))*.75+.25;L+=l.w*f/(1.+D*D*.34+(drum>.5?0.:D*D*D*D*(j==0?.03:.011)+(j==0?0.:D*D*D*D*D*D*.0009)))*(1.+(h*r.x-hh*r.y)*3.2);if(j==0)L0=L;}
    {float k1=texture2D(scr,drum>.5?vec2(-ang*5.38/5.63,y/2.82):vec2(s/5.4,y/2.7)).r,q=smoothstep(.12,.5,k1)*wr*(drum>.5?.62:smoothstep(.05,.3,L0.r)*(1.-smoothstep(3.6,5.2,y)));col=mix(col,mix(vec3(.7,.54,.3),vec3(.05,.015,.01),smoothstep(.1,.24,dot(col,vec3(.33)))),q);}
    if(drum>.5){col=hand(col,ink0,ip0,ang,y);col=hand(col,ink1,ip1,ang,y);
      if(facing.w>.01){float da=atan(sin(ang-facing.x),cos(ang-facing.x));vec2 f=vec2(da*5.38/facing.z,(y-facing.y)/(facing.z*1.1667));float rr=length(f*vec2(1.,1.1));col*=1.-facing.w;if(rr<.5)col=mix(col,texture2D(eye,f+.5).rgb*1.15,facing.w*(1.-smoothstep(.34,.43,rr)));}}
    if(in1<.5)L+=vec3(.5+.12*sin(t*.5+s*.3));vec3 o=col*L*vec3(1.12,.9,.62);o+=pow(max(dot(col,vec3(.34))-.3,0.),1.5)*L*vec3(.5,.36,.16);o=1.-exp(-o*2.35);o=pow(o,vec3(.93));
    float al=(drum>.5?1.:mix(1.,smoothstep(.35,.65,g.b),1.));if(in1<.5){al=spill;o*=spill*.62;}
    vec2 vv=gl_FragCoord.xy/sr-.5;o*=1.-dot(vv,vv)*vec3(1.05,.95,.75);gl_FragColor=vec4(o*fade,al);}`;

export function oil(R, depth) {
  const S = new T.Scene(), U = { a: { value: null }, b: { value: null }, m: { value: null }, dp: { value: depth }, lamp: { value: Array.from({ length: 8 }, () => new T.Vector4()) }, win: { value: null }, sz: { value: null }, sr: { value: new T.Vector2() }, win_c: { value: new T.Vector2() }, turn: { value: new Array(N).fill(0) }, t: { value: 0 }, sing: { value: 0 }, spill: { value: 0 }, fade: { value: 1 }, persp: { value: 0 }, drum: { value: 0 }, still: { value: 1 }, scr: { value: null }, ink0: { value: null }, ink1: { value: null }, eye: { value: null }, ip0: { value: new T.Vector3() }, ip1: { value: new T.Vector3() }, facing: { value: new T.Vector4() }, open: { value: 0 }, gone: { value: 0 }, wr: { value: 0 } };
  const mat = new T.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG.replace('uniform vec2 sz;', 'uniform vec2 sz,sr,win_c;'), transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide });
  const walls = new T.Group(), A = new T.Mesh(new T.PlaneGeometry(60, 80), mat), B = new T.Mesh(new T.PlaneGeometry(60, 80), mat); A.position.set(WX + 30, 0, WZ); B.position.set(WX, 0, WZ + 30); B.rotation.y = Math.PI / 2; walls.add(A, B); const tube = new T.Mesh(new T.CylinderGeometry(5.38, 5.38, 18, 96, 6, true), mat); tube.position.y = 9; S.add(walls, tube); for (const o of [A, B, tube]) o.frustumCulled = false;
  let got = 0, pages = []; const load = () => { if (got) return; got = 1; loadHand().then(() => { U.scr.value = scrawl(); pages = [panel(), panel()]; U.ink0.value = pages[0].t; U.ink1.value = pages[1].t; got++; }); for (const k of ['a', 'b', 'm', 'eye']) new T.TextureLoader().load(`img/wall/${{ m: 'map', eye: 'eyes' }[k] || k}.webp`, x => { x.wrapS = x.wrapT = T.MirroredRepeatWrapping; x.colorSpace = T.NoColorSpace; x.anisotropy = 4; if (k === 'm') { x.generateMipmaps = false; x.minFilter = T.LinearFilter; } R.initTexture(x); U[k].value = x; got++; }, undefined, () => { got = 0; }); };
  const seen = new Array(N).fill(0), at = [];
  // whichever part of it is in the dark is free to change. It is only ever the ones that you have already looked at
  function watch(look) { const L = U.lamp.value, q = U.turn.value; for (let i = 0; i < N; i++) { let v = 0; const x = i < LEFT ? WX : WX + i - LEFT, z = i < LEFT ? DOOR - i : WZ; for (const l of L) if (l.w > 0) { const D = (l.x - x) ** 2 + (l.y - 6.5) ** 2 + (l.z - z) ** 2; v += l.w / (1 + D * .34 + D * D * .011 + D * D * D * .0009); } if (v > .32) seen[i] = 1; else if (v < .055 && seen[i]) { seen[i] = 0; q[i] = 1 - q[i]; } } }
  return {
    load, ready: () => got > 5, page: (i, text, o) => pages[i]?.draw(text, o), uniforms: U, reset() { seen.fill(0); U.turn.value.fill(0); },
    // o: { lamps: [[x, y, z, how bright]], sing, spill, drum: [x, y, z] | null }
    draw(cam, persp, t, o, win, sz, fade) {
      if (got < 6) return; U.open.value = o.open || 0; U.gone.value = o.gone || 0; U.wr.value = o.wr ?? 1; [U.ip0, U.ip1].forEach((q, i) => { const v = o.ink?.[i]; v ? q.value.set(...v) : q.value.set(0, 0, 0); }); o.facing ? U.facing.value.set(...o.facing) : U.facing.value.set(0, 0, 1, 0); U.win.value = win; U.sz.value = sz; U.t.value = t; U.persp.value = persp ? 1 : 0; U.fade.value = fade; U.sing.value = o.sing || 0; U.spill.value = o.spill || 0; U.still.value = o.still ?? 1; R.getDrawingBufferSize(U.sr.value); walls.visible = !o.drum; tube.visible = !!o.drum; U.drum.value = o.drum ? 1 : 0; if (o.drum) { tube.position.set(o.drum[0], o.drum[1] + 9, o.drum[2]); U.win_c.value.set(o.drum[0], o.drum[2]); }
      U.lamp.value.forEach((l, i) => { const q = o.lamps[i]; q ? l.set(...q) : l.set(0, 0, 0, 0); }); if (!o.drum) watch(); R.autoClear = false; R.setRenderTarget(null); R.render(S, cam); R.autoClear = true;
    },
  };
}
