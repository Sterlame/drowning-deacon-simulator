// takes the portraits: the people of the game, seen close to. The people themselves are in js/faces.js
import { faces } from './faces.js';
export async function run(S, T, src, list, size) {
  const { person, pose, kit } = S, { bust } = faces(kit), PI = Math.PI;
  const R = new T.WebGLRenderer({ antialias: false, alpha: true }); R.outputColorSpace = T.LinearSRGBColorSpace; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; const out = {};
  for (const id of list) { const [k, mode, side, sh = 0, op = 0] = id.split(':'), s = side === 'l' ? 1 : -1, W = new T.Scene(), g = mode === 'fine' ? bust(k, +sh, +op) : person(k === 'woman' ? 'woman' : k); W.fog = new T.FogExp2(0, 0);
    if (mode !== 'fine') { pose(g, k); g.scale.setScalar(1); if (g.lamp) g.lamp.visible = false; } const y0 = 40, eye = mode === 'fine' ? 0 : 2.05; g.position.set(0, y0 - eye, 0); g.rotation.y = k === 'old' ? Math.PI - .35 : k === 'mary' ? Math.PI + .3 : s * .5; W.add(g);
    if (mode === 'fine' && k !== 'beggar') g.children[0].rotation.y = -s * .06;
    W.add(new T.HemisphereLight(0x7a98cc, 0x3a2e38, .66)); const key = new T.DirectionalLight(0xffc890, 1.42); key.position.set(s * .9, y0 + .75, 1.15); key.target.position.set(0, y0 - .1, 0); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -.8, right: .8, top: .8, bottom: -.8, near: .1, far: 4 }); key.shadow.bias = -.004; key.shadow.normalBias = .006; W.add(key, key.target);
    const rim = new T.DirectionalLight(0x7ab0e8, 1.05); rim.position.set(-s * 1.2, y0 + .7, -.9); rim.target.position.set(0, y0, 0); W.add(rim, rim.target);
    const N = size, cam = new T.PerspectiveCamera(16, 1, .1, 20); cam.position.set(0, y0 + .02, 2.72); cam.lookAt(0, y0 - .115, 0); const rt = new T.WebGLRenderTarget(N, N, { type: T.FloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); R.setClearColor(0, 0); R.setRenderTarget(rt); R.clear(); R.render(W, cam); const b = new Float32Array(N * N * 4); R.readRenderTargetPixels(rt, 0, 0, N, N, b); out[id] = Array.from(b, v => Math.round(v * 1e4) / 1e4); rt.dispose(); }
  return out;
}
