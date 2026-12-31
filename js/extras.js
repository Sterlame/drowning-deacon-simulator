// Chapter one, the things that tell you where to go: paint on the ground where a crate belongs, a way through the gate, doors at the tops of the stairs
import * as T from '../vendor/three.min.js';

export function extras(kit) {
  const { mesh, box, cyl, ball, slab, K, LAMPS } = kit, PI = Math.PI, IRON = 0x2c3440, STONE = 0x9a9094, TRIM = 0xb8a070, YELLOW = 0xe0a828;
  // four painted corners, the size of a crate. l is longer one way when it has to reach over a gap
  function bay(to, x, z, y, w = 1, l = 1) {
    const g = new T.Group(); g.position.set(x, y + .014, z); to.add(g); for (const a of [-1, 1]) for (const b of [-1, 1]) { mesh(box(.36, .012, .085), YELLOW, K.glow, a * (w / 2 - .2), 0, b * (l / 2 - .06), g, .42).castShadow = false; mesh(box(.085, .012, .36), YELLOW, K.glow, a * (w / 2 - .06), 0, b * (l / 2 - .2), g, .42).castShadow = false; } return g;
  }
  // a doorway with a light on behind it. It faces +z. open: you can see through it, for the ones that have their backs to us
  function door(to, x, y, z, rot = 0, { w = 1.3, h = 2.3, open = false, lamp = true } = {}) {
    const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = rot; to.add(g);
    for (const s of [-1, 1]) mesh(box(.32, h, .46), TRIM, K.quay, s * (w / 2 + .14), h / 2, 0, g); mesh(box(w + .74, .36, .56), TRIM, K.quay, 0, h + .16, 0, g); mesh(box(w + .3, .14, .7), STONE, K.quay, 0, .02, .1, g); mesh(box(.34, .3, .6), STONE, K.quay, 0, h + .26, 0, g);
    if (!open) { mesh(box(w, h, .04), 0x1a0f0a, 0, 0, h / 2, -.06, g); mesh(box(w * .98, h * .96, .03), 0x8a4418, K.glow, 0, h / 2, -.03, g, .34); for (let i = 0; i < 4; i++) mesh(box(w * .96, .1, .03), 0xffb458, K.glow, 0, .12 + i * .3, .0 - i * .004, g, .55 - i * .12); }
    if (lamp) { mesh(box(.06, .06, .34), IRON, 0, w / 2 + .14, h - .2, .3, g); mesh(box(.2, .28, .2), 0xffc870, K.glow, w / 2 + .14, h - .42, .44, g, 2.4); mesh(box(.26, .05, .26), IRON, 0, w / 2 + .14, h - .25, .44, g); const v = new T.Vector3(w * .3, h - .5, open ? -.6 : 1.1).applyAxisAngle(new T.Vector3(0, 1, 0), rot); LAMPS.push([x + v.x, y + v.y, z + v.z, 11, 6]); }
    return g;
  }
  const rail = (to, x0, z0, x1, z1, y, h = .8) => { const L = Math.hypot(x1 - x0, z1 - z0), g = new T.Group(); g.position.set(x0, y, z0); g.rotation.y = -Math.atan2(z1 - z0, x1 - x0); to.add(g); const n = Math.max(1, Math.round(L / 1)); for (let i = 0; i <= n; i++) mesh(box(.09, h, .09), IRON, 0, i * L / n, h / 2, 0, g); for (const q of [h * .5, h]) mesh(box(L, .06, .06), IRON, 0, L / 2, q, 0, g); };

  function build(root) {
    // the towpath: up against the wall. The gap in the street: right across it
    bay(root, 39.5, 95.5, 1); for (const x of [38.86, 40.14]) mesh(box(.1, 1.2, .3), TRIM, K.quay, x, 2.9, 94.86, root); mesh(box(1.1, .02, .12), YELLOW, K.glow, 39.5, 2.515, 94.9, root, .4); mesh(cyl(.06, .08, 1.6, 8), IRON, 0, 40.4, 4.3, 94.5, root); mesh(box(.22, .3, .22), 0xffb050, K.glow, 40.4, 5.2, 94.5, root, 2.3); mesh(box(.3, .06, .3), IRON, 0, 40.4, 5.4, 94.5, root); LAMPS.push([39.8, 4, 95.4, 14, 6]); bay(root, 32.5, 36.5, 1, 1, 1.7); bay(root, 7.5, 164.5, 4);
    // the dock. Steps down into it, with a rail round them and the edges painted; three places on the floor for three crates; and a wall on the sea side that nobody could walk on
    for (const x of [24.5, 22.5, 20.5]) bay(root, x, 31.5, -.75);
    for (const [x, y] of [[27.94, 1], [26.94, .5], [25.94, 0], [24.94, -.5]]) mesh(box(.12, .02, 1.94), YELLOW, K.glow, x, y + .012, 28, root, .4).castShadow = false; rail(root, 25.1, 29.06, 28, 29.06, 1); rail(root, 25.1, 26.94, 28, 26.94, 1);
    for (const z of [26.94, 29.06]) { mesh(cyl(.07, .09, 1.5, 8), IRON, 0, 28.05, 1.75, z, root); mesh(box(.2, .28, .2), 0xffc060, K.glow, 28.05, 2.6, z, root, 2.2); mesh(box(.27, .06, .27), IRON, 0, 28.05, 2.78, z, root); } LAMPS.push([27.6, 2.6, 28, 13, 7], [23, 1.6, 29.4, 6, 6]);
    { const s = new T.Shape(); s.moveTo(-.34, -3); s.lineTo(.34, -3); s.lineTo(.3, .35); s.lineTo(0, .85); s.lineTo(-.3, .35); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: 5.2, bevelEnabled: false }).rotateY(PI / 2).translate(19.9, 0, 33.4); mesh(g, 0x9a8a68, K.quay, 0, 0, 0, root); for (let i = 0; i < 11; i++) mesh(box(.05, .42, .05), IRON, 0, 20.1 + i * .48, 1, 33.4, root).rotation.x = i % 2 ? .22 : -.22; mesh(box(5, .035, .035), IRON, 0, 22.5, 1.02, 33.4, root); }
    // through the gate: the old breakwater, going off into the dark, with a lamp on it every so often as far as you can see
    const C = [0x7d7a78, 0x8d8068, 0x6f6c6a]; for (let i = 0; i < 26; i++) { const x = -.5 - i, off = Math.sin(i * .5) * .3 - i * .05, up = i % 7 === 5 ? -.7 : Math.sin(i * 1.9) * .06; if (i % 9 === 7) continue; for (const s of [0, 1]) mesh(box(1.04, 3.4, 1.02), C[(i + s) % 3], K.quay, x, -1.2 + up + s * .04, 30.5 + s + off, root); }
    for (const [x, z] of [[8.6, 29.86], [4.4, 32.14], [.2, 29.8], [-5, 32], [-10, 29.4], [-16, 31.6]]) { mesh(cyl(.06, .09, 1.9, 8), IRON, 0, x, 1.4, z, root); mesh(box(.24, .32, .24), 0xffb050, K.glow, x, 2.5, z, root, 2.4); mesh(box(.32, .06, .32), IRON, 0, x, 2.7, z, root); } LAMPS.push([8, 2.6, 30.8, 17, 7], [4.2, 2.6, 31, 15, 7], [.2, 2.6, 30.8, 15, 7]);
    for (const [x, z, r] of [[7.2, 32.3, .4], [5.4, 29.5, 1.1], [2.6, 32.4, .2], [1.4, 29.4, .8], [9.4, 32.5, 1.3]]) for (let i = 0; i < 3; i++) mesh(box(.9 - i * .2, .6, .7), C[i], K.rock, x + (i - 1) * .4, .05 + i * .06, z + (i % 2) * .24, root).rotation.set(.2 * i, r + i, .15);
    { const g = new T.Group(); g.position.set(11.9, 1, 32.72); g.rotation.y = .42; root.add(g); mesh(box(.12, 2.1, .12), 0x5a3a26, K.wood, 0, 1.05, 0, g); mesh(box(1.25, .42, .08), 0xe8dcc0, 0, -.18, 1.86, .08, g); mesh(new T.ConeGeometry(.3, .34, 3).rotateX(PI / 2).rotateZ(PI / 2), 0xe8dcc0, 0, -.94, 1.86, .08, g); mesh(box(.1, .27, .05), 0xb8302a, 0, .22, 1.85, .125, g); mesh(box(.15, .07, .05), 0x20242c, 0, .22, 2, .125, g); mesh(box(.09, .09, .05), 0xffb050, K.glow, .22, 1.96, .13, g, 1.2); mesh(box(.5, .06, .05), 0x20242c, 0, -.28, 1.92, .125, g); mesh(box(.36, .06, .05), 0x20242c, 0, -.35, 1.8, .125, g); } // a board with a lighthouse on it, pointing that way
    // the tower. Every stair goes to a door
    door(root, 5.16, 9.05, 162.4, PI / 2, { w: 1.15, h: 2 }); door(root, 15.5, 11.2, 324.98, 0); door(root, 31.5, 9.04, 155.5, 0); door(root, 53.05, 12.04, 158.05, -.437); door(root, 21, 14.7, 187.6, -PI / 2, { open: true }); door(root, 45.5, 14.7, 334, -PI / 2, { open: true });
  }
  // chapter three: the other side of the bridge. The road he came down, going back up the hill in the dark
  function hill(root) {
    let seed = 4177; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = a => a[rnd() * a.length | 0], LEAF = [0x26341f, 0x2e3e26, 0x1e2a1c, 0x34442a], up = x => 1.15 + Math.max(0, -x - 3) * .085;
    for (let i = 0; i < 34; i++) { const x = -.5 - i, y = up(x); mesh(box(1.03, 5, 6), i % 2 ? 0x7a6850 : 0x72614a, K.rock, x, y - 2.5, 635, root); mesh(box(1.03, 5, 17), i % 2 ? 0x2e3a2a : 0x324030, K.rock, x, y + .2 - 2.5, 623.5, root); mesh(box(1.03, 5, 15), i % 2 ? 0x324030 : 0x2c3828, K.rock, x, y + .12 - 2.5, 645.5, root); }
    for (const z of [633.7, 636.2]) for (let i = 0; i < 26; i++) mesh(box(1.1, .02, .3), 0x4e4234, K.rock, 2.4 - i * 1.25, up(2.4 - i * 1.25) + .02, z + Math.sin(i) * .06, root); // where cars have been
    for (const [z0, h] of [[631.4, .95], [638.7, .55]]) for (let i = 0; i < 62; i++) { const x = 3.4 - i * .6; mesh(slab(.5, .78, h + rnd() * .35, .5, .74), pick(LEAF), K.cloth, x, up(x) + .15 + h / 2, z0 + rnd() * .2, root).rotation.y = rnd() * 3; }
    for (const [x, z, h] of [[1.2, 628.6, 5.4], [-4, 627.4, 6.6], [-9.5, 629, 5.2], [-15, 627, 7], [-6.6, 642.6, 3.6], [-21, 629, 6]]) { const y = up(x); mesh(cyl(.1, .2, h * .6, 7), 0x3a2e24, K.wood, x, y + h * .3, z, root); for (let i = 0; i < 9; i++) mesh(slab(.7, 1.3, .8 + rnd() * .4, .7, 1.2), pick(LEAF), K.cloth, x + (rnd() - .5) * 1.5, y + h * (.52 + rnd() * .42), z + (rnd() - .5) * 1.5, root).rotation.y = rnd() * 3; }
    for (const [x, z] of [[2.9, 631.95], [2.9, 638.05]]) { mesh(box(.3, 1.2, .3), 0x9a9484, K.quay, x, 1.7, z, root); mesh(box(.34, .2, .34), 0xd8d0b8, 0, x, 2.2, z, root); } // the posts at the end of the bridge
    { const g = new T.Group(); g.position.set(-.6, up(-.6), 638); g.rotation.y = .5; root.add(g); mesh(box(.09, 1.9, .09), 0x4a3226, K.wood, 0, .95, 0, g); mesh(box(1.2, .3, .06), 0xd8d0b8, 0, -.4, 1.7, 0, g).rotation.z = .1; mesh(box(.8, .06, .07), 0x26221c, 0, -.4, 1.7, .01, g).rotation.z = .1; }
    LAMPS.push([-2.6, 3, 635, 6, 6, 0x7a94b8]);
  }
  return { build, bay, door, hill };
}
