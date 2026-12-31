// What's out there when the ark's door is open: rain, black water with the last of the light on it, and the tops of the tents.
// Made about the middle of the doorway, at the height of the water, going away from you towards -z. The same view is behind the door in the hold and in the pictures
import { Group } from '../vendor/three.min.js';

export function outdoors(kit) {
  const { mesh, box, cyl, slab, bake, K } = kit; let seed = 7041; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = a => a[rnd() * a.length | 0], mix = (a, b, k) => { let o = 0; for (const s of [16, 8, 0]) { const p = a >> s & 255, q = b >> s & 255; o |= Math.round(p + (q - p) * k) << s; } return o; };
  const grp = (to, x = 0, y = 0, z = 0) => { const g = new Group(); g.position.set(x, y, z); to.add(g); return g; }, set = (g, to) => { const o = bake(g); o.castShadow = false; to.add(o); return o; };
  // wide: how far to each side. Close is all you can see from above; the rest is for when you're looking straight out
  return function view(to, { x = 0, y = 0, z = 0, ramp = false, wide = 34, jamb = 0 } = {}) {
    const all = grp(to, x, y, z), close = grp(all), far = grp(all), rows = [], drops = [];
    const water = (w, z0, z1, home, k0) => { for (let i = 0, d = z0; d < z1; i++) { const t = .7 + d * .05, k = Math.min(1, d / 26), g = new Group(), n = Math.ceil(w * 2 / 5); for (let j = 0; j < n; j++) mesh(box(5.02, .34, t + .12), mix(mix(0x1c3a48, 0x244856, rnd()), 0x5c7882, k * k), K.flag, -w + 2.5 + j * 5, -.2 - rnd() * .03, 0, g);
      for (let j = 0; j < n * 2; j++) { const l = .4 + rnd() * 1.5 + d * .06; mesh(box(l, .03, .05 + d * .004), pick([0x4a7480, 0x6a929c, 0x9ab8be]), K.glow, (rnd() - .5) * w * 2, -.02, (rnd() - .5) * t, g, .16 + k * .12); } const o = set(g, home); o.position.z = -d - t / 2; o.ph = d * 1.3 + k0; rows.push(o); d += t; } };
    water(9, .2, 4.6, close, 0); water(wide, 4.6, 30, far, 2);
    if (jamb) for (const s of [-1, 1]) mesh(box(14, 14, .06), 0x0a0807, 0, s * (jamb + 7), 5, -.05, all); // behind the planks, so nothing shows between them
    if (ramp) { mesh(box(60, 12, .06), 0x050403, 0, 0, 10.9, -.05, far); for (const s of [-1, 1]) mesh(box(24, 14, .06), 0x050403, 0, s * 14.4, 5, -.05, far); } // the hold has no roof on it, so this is the dark up there
    // the sky: lighter where it meets the sea
    { const g = new Group(), B = [0x7c929a, 0x6a828c, 0x566f7b, 0x445c69, 0x344a57, 0x273a46, 0x1c2c37, 0x14212b, 0x0f1922]; B.forEach((c, i) => { for (let j = -5; j < 5; j++) mesh(box(wide / 5 + .04, 1.9, .1), mix(c, B[Math.min(8, i + 1)], rnd() * .5), K.glow, (j + .5) * wide / 5, -.2 + i * 1.8, -30.4, g, .3 - i * .016); });
      for (let i = 0; i < 46; i++) { const h = 1.2 + rnd() * 12; mesh(box(2 + rnd() * 6, .16 + rnd() * .5, .1), mix(0x5e7680, 0x0e1820, Math.min(1, h / 10 + rnd() * .3)), K.glow, (rnd() - .5) * wide * 2, h, -30.2 + rnd() * .3, g, .22).rotation.z = (rnd() - .5) * .1; } set(g, far); }
    // what's left of the hill they'd camped on, with the wire still up
    { const g = new Group(); for (let i = 0; i < 9; i++) mesh(slab(3.4, 5, .6 + rnd() * .5, 2.4, 3.6), pick([0x26302a, 0x2c342c, 0x22292a]), K.rock, -13 + i * 1.5, -.15, -17.5 - rnd() * 2, g);
      for (const [a, b, s, r, c] of [[-9.6, -15.6, 1.1, .3, 0x6a7464], [-7, -16.6, 1.3, -.2, 0x7a7a62], [-4.4, -15.4, 1, .5, 0x5a6864], [-2.2, -17.6, 1.2, .1, 0x74705c], [3.6, -13.4, .8, -.6, 0x626e64]]) { const q = grp(g, a, -.35, b); q.rotation.set(0, r, s < 1.05 ? .2 : 0); for (const e of [-1, 1]) mesh(box(1.5 * s, .07, 1.5 * s), c, K.cloth, 0, .55 * s, e * .5 * s, q).rotation.x = e * .82; mesh(box(1.4 * s, .9 * s, .06), mix(c, 0x101418, .4), K.cloth, 0, .35 * s, .1, q); }
      for (let i = 0; i < 8; i++) mesh(cyl(.05, .06, 1.5, 5), 0x1c2226, 0, -5.6 + i * 1.7, .3 - (i % 3) * .1, -10.6 - i * .22, g).rotation.z = Math.sin(i * 2.1) * .16; for (const h of [.55, .85]) mesh(box(12, .025, .025), 0x2a3236, 0, .3, h, -11.4, g).rotation.y = .13;
      mesh(cyl(.05, .07, 2.4, 6), 0x1c2226, 0, -3.4, 1, -14.2, g); mesh(box(.3, .34, .3), 0xffc070, K.glow, -3.4, 2.2, -14.2, g, 2.2); for (let i = 0; i < 5; i++) mesh(box(.5 - i * .06, .03, .06), 0xd89a50, K.glow, -3.4 + Math.sin(i * 2) * .1, .01, -13.7 + i * .5, g, .7 - i * .1); set(g, far); }
    // the ramp they all came up, and the mud at the bottom of it
    let slope = null; if (ramp) { const g = new Group(); for (let i = 0; i < 13; i++) mesh(box(3.5 - rnd() * .16, .12, .42), pick([0x7a5a3c, 0x86643f, 0x6c5034]), K.wood, (rnd() - .5) * .08, .92 - i * .085, -.3 - i * .45, g).rotation.x = -.18; for (let i = 0; i < 26; i++) mesh(slab(1.6, 2.6, .5, 1.6, 2.4), pick([0x3c342a, 0x443a2e, 0x352f28]), K.rock, -7 + (i % 9) * 1.9 + rnd(), -.02 - rnd() * .16, -.9 - (i / 9 | 0) * 2 - rnd() * .6, g); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) mesh(cyl(.05, .06, 1.1, 6), 0x3a2e24, K.wood, s * 1.9, 1.2 - i * .34, -.6 - i * 1.9, g); slope = set(g, close); }
    for (let i = 0; i < 54; i++) { const m = mesh(box(.016, .26 + rnd() * .24, .016), 0x7f98a4, K.glow, 0, 0, 0, i < 26 ? close : far, .22); m.castShadow = false; m.d = i < 26 ? .5 + rnd() * 3.6 : 4 + rnd() * 9; m.position.set((rnd() - .5) * (i < 26 ? 9 : 5 + m.d * 1.7), 0, -m.d); m.o = rnd(); m.v = 1.5 + rnd() * .5; m.top = i < 26 ? 5.3 - m.d * .93 : 9; drops.push(m); }
    const frame = (t, { on = true, out = false, mud = false, level } = {}) => { all.visible = on; if (!on) return; if (level !== undefined) all.position.y = level; far.visible = out; if (slope) { slope.visible = mud; slope.position.y = -(level || 0); } rows.forEach(o => { o.position.y = Math.sin(t * 1.1 + o.ph) * (mud ? .02 : .06); o.position.x = Math.sin(t * .37 + o.ph * 2) * .3; }); drops.forEach(m => { const h = Math.max(.6, m.top - (level || 0) + .4); m.position.y = h * (1 - (t * m.v + m.o) % 1); }); };
    frame(0, { on: !ramp, out: true }); return { all, frame };
  };
}
