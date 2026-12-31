// The pump in the hold, and how people move when they're working at it or bailing beside it.
// It's a long wooden handle on a post, with somebody at each end. When you push yours down, theirs goes up.
import { Group } from '../vendor/three.min.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, soft = k => k * k * (3 - 2 * k), PI = Math.PI;
const AT = [19.5, 1331.2], R = 2.3, POST = 1.36, WHEELS = [23.4, 24.9, 26.4], GOES = [2, 0, 1], LEAN = [16.7, 1324.5], CAN = [17.3, 1330.5];
const UP = .33, LOW = .36; // how long an arm is, above the elbow and below it

// Bend at the hips, with your knees going, and put both hands on something. hand is how high it is and how far in front; w is half the width between them
export function stoop(g, a, hand, w, c = 0) {
  const hip = 1 - .02 - c * .36, S = [hip + .7 * Math.cos(a), .7 * Math.sin(a)];
  g.legs.forEach((q, i) => { const f = (i ? .1 : -.08) + c * .12 * (i ? 1 : -1), d = Math.hypot(f, hip), L = Math.min(d, .998), k = 2 * Math.acos(L); q.position.y = hip; q.rotation.x = -(Math.atan2(f, hip) + k / 2); g.knees[i].rotation.x = k; });
  g.body.position.y = hip - Math.cos(a); g.body.position.z = -Math.sin(a); g.body.rotation.set(a, 0, 0); g.head.rotation.x = -a * .45;
  const y = hand[0] - S[0], z = hand[1] - S[1], D = clamp(Math.hypot(y, z), .2, .685), e = Math.acos(clamp((D * D - UP * UP - LOW * LOW) / (2 * UP * LOW), -1, 1)), to = Math.atan2(z, -y), b = Math.atan2(LOW * Math.sin(e), UP + LOW * Math.cos(e));
  for (const i of [0, 1]) { g.arms[i].rotation.set(-(to - b + a), 0, (i ? -1 : 1) * Math.asin(clamp((.23 - w) / D, -.6, .6))); g.elbows[i].rotation.x = -e; }
  g.tails.forEach(t => { t.position.y = .98 + hip - 1; t.rotation.x = .1 + a * .25; });
}

export function pump7({ kit, view }) {
  const { mesh, box, cyl, slab, bake, K } = kit, IRON = 0x3a4044, BRASS = 0xb08a40, OAK = 0x6a4a2e, BAR = 0x9a6c40, all = new Group(), grp = (to, x = 0, y = 0, z = 0) => { const g = new Group(); g.position.set(x, y, z); to.add(g); return g; }, set = (g, to = all) => { const o = bake(g); to.add(o); return o; };
  { const g = new Group(); g.position.set(0, 0, 0); // the box it all stands in
    const b = grp(g, AT[0], 1, AT[1]); for (const s of [-1, 1]) { mesh(box(.1, .72, 1.7), 0x7a5634, K.wood, s * .62, .38, 0, b); mesh(box(1.24, .72, .1), 0x86603a, K.wood, 0, .38, s * .8, b); mesh(cyl(.2, .2, .74, 12), BRASS, K.glow, 0, .52, s * .5, b, .12); mesh(cyl(.25, .25, .07, 12), 0x8a6a28, 0, 0, .9, s * .5, b); mesh(box(.16, 1.52, .2), OAK, K.wood, s * .34, .76, 0, b); mesh(box(.1, 1.1, .1), OAK, K.wood, s * .34, .55, .4, b).rotation.x = -.62; } mesh(box(1.2, .06, 1.6), 0x24303a, 0, 0, .1, 0, b); for (const y of [.18, .6]) for (const s of [-1, 1]) { mesh(box(.03, .07, 1.74), IRON, 0, s * .68, y, 0, b); mesh(box(1.38, .07, .03), IRON, 0, 0, y, s * .86, b); }
    // a pipe along the floor, up the wall, and three ways out
    const w = 1324.36; mesh(cyl(.11, .11, 2.1, 8).rotateZ(PI / 2), IRON, 0, AT[0] + 1.65, 1.12, AT[1] - .4, g); mesh(cyl(.11, .11, AT[1] - .4 - w, 8).rotateX(PI / 2), IRON, 0, AT[0] + 2.7, 1.12, (AT[1] - .4 + w) / 2, g); mesh(cyl(.11, .11, 1.2, 8), IRON, 0, AT[0] + 2.7, 1.7, w, g); mesh(cyl(.11, .11, 4.3, 8).rotateZ(PI / 2), IRON, 0, 24.3, 2.3, w, g);
    WHEELS.forEach((x, i) => { const c = [0xa8683c, 0x5a7a6a, 0x8a9298][i], X = WHEELS[GOES[i]], d = X - x, L = Math.hypot(d, 1), z = w + .02 + i * .13; mesh(cyl(.09, .09, .95, 8), c, 0, x, 2.75, z, g); mesh(cyl(.09, .09, L, 8), c, 0, (x + X) / 2, 3.7, z, g).rotation.z = -Math.atan2(d, 1); mesh(cyl(.09, .09, .3, 8), c, 0, X, 4.3, z, g); for (const [a, b2] of [[x, 3.2], [X, 4.2]]) mesh(cyl(.13, .13, .16, 8), IRON, 0, a, b2, z, g); if (GOES[i] === 1) { mesh(cyl(.09, .09, 1.7, 8), c, 0, X, 5.2, z, g); mesh(cyl(.3, .3, .1, 14).rotateX(PI / 2), BRASS, K.glow, X, 5.9, w - .1, g, .2); mesh(cyl(.09, .09, .4, 8).rotateX(PI / 2), c, 0, X, 5.96, w + .14, g); } else { mesh(cyl(.1, .12, .42, 8).rotateX(PI / 2), c, 0, X, 4.4, z + .2, g); } mesh(cyl(.05, .05, .3, 6).rotateX(PI / 2), IRON, 0, x, 2.75, w + .24, g); }); set(g); }
  const handle = new Group(); { const g = new Group(); mesh(box(.26, .28, 4.8), BAR, K.wood, 0, .02, 0, g); mesh(box(.32, .34, .3), IRON, 0, 0, .02, 0, g); for (const s of [-1, 1]) { mesh(cyl(.045, .045, 1.9, 8).rotateZ(PI / 2), 0xb08a58, K.wood, 0, .06, s * R, g); mesh(box(.3, .06, .2), IRON, 0, 0, .18, s * R, g); } set(g, handle); } handle.position.set(AT[0], 1 + POST, AT[1]); const rods = [-1, 1].map(s => { const m = mesh(cyl(.035, .035, .8, 6), 0xc0c8cc, 0, AT[0], 1.9, AT[1] + s * .5, all); m.s = s; return m; }), pin = mesh(cyl(.07, .07, .9, 8).rotateZ(PI / 2), 0xc0c8cc, 0, 0, 1 + POST, AT[1], all); all.add(handle);
  const cover = new Group(); { const g = new Group(); mesh(slab(1.05, 1.7, 1.55, 1.2, 2.2), 0x6a7464, K.cloth, 0, .8, 0, g); for (let i = 0; i < 8; i++) mesh(slab(.08, .16, 1.5, .1, .24), i % 2 ? 0x57604f : 0x78826e, K.cloth, (i % 2 ? 1 : -1) * (.62 + (i >> 1) % 2 * .06), .78, -.9 + (i >> 1) * .6, g).rotation.z = (i % 2 ? 1 : -1) * .2; for (const z of [-.5, .5]) mesh(box(1.62, .05, .05), 0xb8a070, 0, 0, .86, z, g); set(g, cover); } cover.position.set(AT[0], 1, AT[1]); all.add(cover);
  const plank = (l => { const g = new Group(); mesh(l, BAR, K.wood, 0, 0, 0, g); return set(g); }), lean = plank(box(.26, 4.8, .28)), carry = plank(box(.26, .28, 4.8)); lean.position.set(LEAN[0], 3.35, LEAN[1]); lean.rotation.set(-.03, 0, .1);
  const bucket = c => { const g = new Group(); mesh(cyl(.2, .15, .32, 11), c, 0, 0, 0, 0, g); mesh(cyl(.212, .212, .03, 11), 0x9a948a, 0, 0, .155, 0, g); mesh(cyl(.17, .17, .02, 11), 0x2c5060, 0, 0, .165, 0, g); const o = bake(g), h = new Group(); h.add(o); return h; }, can = bucket(0xc84a38); all.add(can);
  const ham = (() => { const g = new Group(); mesh(cyl(.02, .024, .5, 6).rotateX(PI / 2), 0x9a6c40, K.wood, 0, 0, .1, g); mesh(box(.08, .22, .08), 0x4a5054, 0, 0, 0, .34, g); return set(g); })();
  const wheels = WHEELS.map(x => { const g = new Group(); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; mesh(box(.17, .06, .07), 0xc03a2a, K.glow, Math.cos(a) * .3, Math.sin(a) * .3, 0, g, .25).rotation.z = a + PI / 2; } for (let i = 0; i < 2; i++) mesh(box(.6, .06, .05), 0xa03024, K.glow, 0, 0, 0, g, .2).rotation.z = i * PI / 2; mesh(cyl(.07, .07, .1, 8).rotateX(PI / 2), IRON, 0, 0, 0, 0, g); const o = set(g); o.position.set(x, 2.75, 1324.78); return o; });
  const drop = (w, h) => { const m = mesh(slab(w, w * .7, h, w * .7, w * .5), 0x8ab8c4, K.glow, 0, -40, 0, all, .3); m.visible = false; return m; }, jets = [0, 2].map(x => [...Array(9)].map(() => { const m = drop(.16, .5); m.x = WHEELS[x]; return m; })), thrown = [...Array(30)].map((_, i) => ({ m: drop(.13 + (i % 3) * .05, .2 + (i % 4) * .06), l: 0 })); view.S.add(all); all.visible = false;
  let spare = 0; const COL = [0xc84a38, 0xd8b030, 0x8a9298, 0x3a6a9a];
  // down to the water, up, and out through the door. [when, how high the hands are, how far in front, how far bent, how far down, how the bucket's tipped]
  const SWING = l => [[0, 1.05, .4, .1, .05, 0], [.3, l, .62, .52, .85, 1.15], [.42, l - .03, .52, .5, .85, .25], [.62, 1.08, .36, .14, .06, .05], [.73, 1.52, .6, .02, 0, 1.7], [.83, 1.42, .6, .05, 0, 2.0], [1, 1.05, .4, .1, .05, 0]];
  return {
    at: AT, reach: R, wheels: WHEELS, lean: LEAN, can: CAN, block: [[18.8, 1330.35, 20.2, 1332.05]], hide() { all.visible = false; },
    // hanging on to one end of it
    haul(g, end, beam, t) { const y = POST + .06 + end * R * Math.sin(beam), low = clamp((1.42 - y) / .46, 0, 1); stoop(g, .1 + low * .5 + Math.sin(t * 1.3) * .012, [y, .5], .2, low * .5); },
    bail(g, f, t, dt, sea, fx) {
      const T = 2.5 + (f.bails * 7 % 4) * .22, was = f.bt ?? f.bails * .67; f.bt = was + dt; const u = f.bt / T % 1, q = SWING(clamp(sea - 1 + .1, .5, .9)); let i = 0; while (i < 5 && u > q[i + 1][0]) i++; const k = soft((u - q[i][0]) / (q[i + 1][0] - q[i][0])), v = q[i].map((a, j) => mix(a, q[i + 1][j], k)); stoop(g, v[3], [v[1], v[2]], .13, v[4]);
      if (!f.pail) { f.pail = bucket(COL[f.bails % 4]); g.add(f.pail); } f.pail.position.set(0, v[1] - .1 + (v[5] > 1.2 ? .08 : 0), v[2] + .04); f.pail.rotation.x = v[5];
      if ((was / T % 1) < .72 && u >= .72) { const s = Math.sin(g.rotation.y), c = Math.cos(g.rotation.y); for (let j = 0; j < 4; j++) { const p = thrown[spare++ % thrown.length], e = (Math.random() - .5) * 1.1, V = 4 + Math.random() * 1.3; p.l = 1; p.x = g.position.x + s * .8; p.y = g.position.y + 1.5; p.z = g.position.z + c * .8; p.vx = (s + c * e * .3) * V; p.vz = (c - s * e * .3) * V; p.vy = 1.6 + Math.random() * .9; } fx.play('splash', clamp((g.position.x - 19.5) * .1, -.6, .6), .1); }
    },
    pail(f) { if (f.pail) f.pail.visible = !!f.bails && !f.mv; },
    frame(dt, t, o) {
      all.visible = o.on; if (!o.on) return; const f = o.fix, H = [Math.sin(o.face), Math.cos(o.face)]; cover.visible = f < 0; lean.visible = !!o.bar; handle.visible = f > 1; handle.rotation.x = -o.beam; handle.rotation.z = f === 2 ? (3 - (o.hits || 0)) * .03 : 0; handle.position.y = 1 + POST + (f === 2 ? Math.max(0, o.jolt) * .3 : 0); pin.visible = f > 1; pin.position.x = AT[0] + (f === 2 ? (3 - (o.hits || 0)) * .24 : 0); rods.forEach(r => { r.visible = f > 1; r.position.y = 1.96 + r.s * .5 * Math.sin(o.beam); });
      carry.visible = f === 1; if (f === 1) { carry.position.set(o.P.x + H[1] * .3 + H[0] * .3, o.P.y + 1.92, o.P.z - H[0] * .3 + H[1] * .3); carry.rotation.set(.04, o.face, 0, 'YXZ'); }
      can.visible = f >= 0 && f < 6; if (f === 5) can.position.set(o.P.x + H[0] * .46, o.P.y + .98, o.P.z + H[1] * .46); else { can.position.set(CAN[0], Math.max(1.2, o.sea + .04 + Math.sin(t * 1.6) * .03), CAN[1]); can.rotation.set(Math.sin(t * 1.3) * .12, t * .1, .14); } if (f === 5) can.rotation.set(0, 0, 0);
      ham.visible = f === 2; if (f === 2) { const hit = o.jolt > .03 ? 1 : 0; ham.position.set(o.P.x + H[0] * (hit ? .75 : .4) - H[1] * .22, o.P.y + (hit ? 1.42 : 1.95), o.P.z + H[1] * (hit ? .75 : .4) + H[0] * .22); ham.rotation.set(hit ? .5 : -.9, o.face, 0, 'YXZ'); }
      wheels.forEach((w, i) => { w.a = (w.a ?? 0) + ((o.wheels?.[i] ? 2.4 : 0) - (w.a ?? 0)) * Math.min(1, dt * 5); w.rotation.z = w.a; });
      jets.forEach((j, n) => { const open = !!o.gush && f >= 6 && !!o.wheels[n ? 0 : 1]; j.forEach((m, i) => { const p = (t * 1.5 + i / j.length) % 1, y = 4.4 - p * p * 3.2 - p * .15; m.visible = open && y > o.sea - .1; m.position.set(m.x + Math.sin(i * 5 + t * 3) * .04, y, 1324.95 + p * 1.75); m.rotation.x = -.9 + p * .75; const s = .8 + p * .7; m.scale.set(s, 1, s); }); });
      for (const p of thrown) { if (p.l <= 0) { p.m.visible = false; continue; } p.vy -= 9 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < o.sea || p.z < 1323.2) p.l = 0; p.m.visible = p.l > 0; p.m.position.set(p.x, p.y, p.z); p.m.rotation.set(Math.atan2(4, p.vy), Math.atan2(p.vx, p.vz), 0, 'YXZ'); }
    },
  };
}
