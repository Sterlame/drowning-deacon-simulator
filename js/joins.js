// What joins one place to the next: the bit of corridor, stair, road or ladder you came by, so nowhere starts in the middle of nothing
import * as T from '../vendor/three.min.js';
import { cell } from './level.js?v=20261231f';

// where he walks in from, when it isn't simply the way he's facing: [x, z he ends at, x, z he starts at, how far below]
const FROM = [
  [13.4, 93, 11.9, 92.6], [45.5, 296.5, 48.8, 296.5], [11.5, 168.4, 11.5, 169.9],
  [11.5, 336.6, 11.5, 339.3, 1.1], [31.5, 168.4, 31.5, 169.9, 1.5], [50.5, 167.4, 50.5, 168.5, 1.3], [12.5, 192.6, 12.5, 193.6, 1.3], [33.5, 340.3, 33.5, 341.4, 1.3], [40, 187.6, 40, 188.8, 1.2],
  [11.5, 1609.8, 15.2, 1609.8], [27.2, 807.2, 30, 808.3], [15.8, 687.6, 15.8, 685.9], [10.5, 873.8, 11.4, 872.4], [9.4, 846.4, 8.3, 846.4], [36.6, 632.8, 36.8, 631.6], [17.6, 459.4, 17.6, 457.7], [18.7, 412.7, 18.7, 411.7], [17.4, 1544.4, 18.3, 1542.3], [49, 636, 49, 634.5], [15.9, 722.6, 15.9, 724.8],
];
export const wayIn = (x, z) => { const f = FROM.find(q => Math.abs(q[0] - x) < .06 && Math.abs(q[1] - z) < .06); return f && { x: f[2], z: f[3], down: f[4] || 0 }; };

export function joins(kit, door) {
  const { mesh, box, cyl, K, LAMPS } = kit, IRON = 0x2c3440, DARK = new T.Color(0x04060a), dim = (c, k) => new T.Color(c).lerp(DARK, Math.min(1, k)).getHex(), at = (x, z) => cell(x | 0, z | 0).h;
  const lamp = (to, x, y, z, far = 11, e = 5) => { mesh(box(.2, .28, .2), 0xffc870, K.glow, x, y, z, to, 2.2); mesh(box(.27, .05, .27), IRON, 0, x, y + .18, z, to); LAMPS.push([x, y - .1, z, far, e]); };
  // floor going away from an edge, a tile at a time, getting darker. d: which way. The wall is on the far side, where you can see it
  function run(to, x, z, d, y, L, w, { floor = 0x8a7a68, kind = K.quay, wall = 0, wk = K.brick, h = 2.5, kerb = .22, light = 2.4, wet = 0 } = {}) {
    const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = d === 'x' ? 0 : -Math.PI / 2; to.add(g); const far = d === 'x' ? -1 : 1, n = Math.round(w);
    for (let i = 0; i < L; i++) { const k = Math.pow(i / L, .8); for (let j = 0; j < n; j++) mesh(box(.985, .5, w / n - .015), dim(floor, k + ((i * 7 + j * 3) % 5) * .02), kind, i + .5, -.25 - ((i * 3 + j) % 4) * .008, -w / 2 + (j + .5) * w / n, g);
      if (wall) mesh(box(1, h, .3), dim(wall, k), wk, i + .5, h / 2 - .1, far * (w / 2 + .15), g); if (kerb) mesh(box(1, kerb, .2), dim(wall || floor, k + .1), wk, i + .5, kerb / 2, -far * (w / 2 + .1), g); }
    if (light) { const v = new T.Vector3(light, h - .6, far * (w / 2 - .12)).applyAxisAngle(new T.Vector3(0, 1, 0), g.rotation.y); lamp(to, x + v.x, y + v.y, z + v.z); }
    return g;
  }
  // steps going down from an edge, with a rail on the side you can see past
  function down(to, x, z, d, y, n, w, col, kind = K.wood) {
    const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = d === 'x' ? 0 : -Math.PI / 2; to.add(g); const far = d === 'x' ? -1 : 1;
    for (let i = 0; i < n; i++) mesh(box(.42, .16, w), dim(col, i / n), kind, .2 + i * .38, -.2 - i * .3, 0, g);
    for (const s of [-1, 1]) { const L = Math.hypot(n * .38, n * .3), a = mesh(box(L, .09, .09), dim(IRON, .1), 0, n * .19, .72 - n * .15, s * w / 2, g); a.rotation.z = -Math.atan2(.3, .38); for (let i = 0; i < n; i += 2) mesh(box(.07, .95, .07), dim(IRON, i / n), 0, .1 + i * .38, .3 - i * .3, s * w / 2, g); }
    const v = new T.Vector3(1.5, -.4, far * (w / 2 - .2)).applyAxisAngle(new T.Vector3(0, 1, 0), g.rotation.y); lamp(to, x + v.x, y + v.y, z + v.z, 9, 4); return g;
  }
  // the top of a ladder sticking up through the floor
  function hatch(to, x, z, y, col = 0x5a4030) {
    const g = new T.Group(); g.position.set(x, y, z); to.add(g); mesh(box(1.1, .03, 1), 0x07080c, 0, 0, .03, 0, g); mesh(box(.86, .02, .5), 0xd07a30, K.glow, 0, .05, .16, g, .3);
    for (const s of [-1, 1]) { mesh(box(.16, .12, 1.24), col, K.wood, s * .6, .06, 0, g); mesh(box(1.36, .12, .16), col, K.wood, 0, .06, s * .55, g); mesh(box(.08, 1.05, .08), IRON, 0, s * .3, .5, .4, g); } for (const q of [.24, .56, .88]) mesh(box(.6, .06, .06), IRON, 0, 0, q, .4, g);
  }
  function build(root) {
    // ---------- chapter one
    // the breakwater, still coming from the town: the same stones, the same lamps, and the gate he shut behind him
    { const y = 1, C = [0x7d7a78, 0x8d8068, 0x6f6c6a]; for (let i = 0; i < 24; i++) { const x = 51.5 + i, off = Math.sin(i * .5) * .3 + i * .04, up = i % 8 === 6 ? -.6 : Math.sin(i * 1.9) * .05; if (i % 9 === 8) continue; for (const s of [0, 1]) mesh(box(1.04, 3.4, 1.02), C[(i + s) % 3], K.quay, x, -.72 + up + s * .04, 296 + s + off, root); }
      for (const [x, z] of [[52.6, 295.4], [57, 297.9], [62, 295.6], [68, 298]]) { mesh(cyl(.06, .09, 1.9, 8), IRON, 0, x, 1.7, z, root); lamp(root, x, 2.8, z, 14, 5); }
      for (const z of [295, 298]) { mesh(box(.55, 2.7, .55), 0x9a8a78, K.quay, 50.5, y + 1.1, z, root); mesh(box(.7, .2, .7), 0xb0a08c, K.quay, 50.5, y + 2.5, z, root); } for (let i = 0; i < 9; i++) mesh(box(.06, 1.7, .06), IRON, 0, 50.5, y + .75, 295.4 + i * .28, root); for (const q of [.3, 1.4]) mesh(box(.06, .08, 2.5), IRON, 0, 50.5, y + q, 296.5, root); }
    // outside the lighthouse door: the rock
    run(root, 11.5, 170.1, 'z', at(11, 168) - .04, 5, 2, { floor: 0x5a6068, kind: K.rock, kerb: 0, light: 0 });
    down(root, 11.5, 339, 'z', at(11, 336), 9, 1.9, 0x7a5a40);
    { const y = at(31, 168); for (const s of [-1, 1]) mesh(box(.09, 6, .09), IRON, 0, 31.5 + s * .34, y - 2.1, 170.12, root); for (let i = 0; i < 17; i++) mesh(box(.68, .06, .06), IRON, 0, 31.5, y + .75 - i * .34, 170.12, root); }
    for (const [x, z] of [[50.5, 168.35], [12.5, 193.35], [33.5, 341.2]]) hatch(root, x, z, at(x, z - 1));
    // ---------- chapter three: the porch of the church, and the path up to it
    door(root, 15.9, 3, 724.1, 0, { open: true, w: 1.5, h: 2.5 }); run(root, 15.9, 724.2, 'z', 2.98, 8, 3, { floor: 0x6a6458, light: 0, kerb: .3 });
    // ---------- chapter four: a way in to every floor of it
    const U = { floor: 0x5a7068, wall: 0x8a7a60 };
    door(root, 15.1, at(13, 798), 798.6, Math.PI / 2, { open: true, w: 1.7, h: 2.4 }); run(root, 15.1, 798.6, 'x', at(13, 798), 9, 3, U);
    door(root, 32.6, at(27, 808), 808.5, Math.PI / 2, { open: true, w: 1.6, h: 2.3 }); run(root, 29.1, 808.5, 'x', at(27, 808), 11, 3, { floor: 0x8a6440, kind: K.wood, wall: 0x8a7a60 });
    door(root, 16.1, at(14, 1609), 1609.8, Math.PI / 2, { open: true, w: 1.5, h: 2.3 }); run(root, 16.1, 1609.8, 'x', at(14, 1609), 9, 3, U);
    // ---------- chapters five and six: the prison
    run(root, 30, 942, 'x', at(28, 942), 9, 5, { floor: 0x6a7474, wall: 0x5c6868, h: 3 });
    door(root, 8.04, at(9, 943), 943, Math.PI / 2, { w: 1.3, h: 2.2 }); door(root, 8.04, at(9, 970), 970.4, Math.PI / 2, { w: 1.3, h: 2.2 });
    // his library: the street outside
    const S = { floor: 0x6c6a70, wall: 0, light: 0, kerb: .14 }, street = (x, z, y, w = 1.4) => { door(root, x, y, z, Math.PI / 2, { open: true, w, h: 2.3 }); run(root, x, z, 'x', y - .06, 9, 4, S); mesh(cyl(.06, .09, 3, 8), IRON, 0, x + 3.6, y + 1.4, z - 1.7, root); lamp(root, x + 3.6, y + 3, z - 1.7, 12, 6); };
    street(26, 1052, at(24, 1052));
    door(root, 34.4, at(29, 1114), 1114.8, Math.PI / 2, { open: true, w: 1.5, h: 2.2 }); run(root, 31, 1114.8, 'x', at(29, 1114), 11, 3, { floor: 0x5a6a68, wall: 0x6a7674 }); // the way in at the back, for the staff: the sea's coming in at the front
    // the hut they eat in, and the one they sleep in: mud, and duckboards
    const mud = (x, z, y) => { door(root, x, y, z, 0, { open: true, w: 1.5, h: 2.2 }); run(root, x, z, 'z', y - .1, 9, 5, { floor: 0x4c4234, kind: K.rock, kerb: 0, light: 0 }); for (let i = 0; i < 9; i++) mesh(box(1.5, .07, .3), dim(0x9a7a50, i / 11), K.wood, x + Math.sin(i) * .06, y - .04, z + .5 + i * .72, root); };
    mud(27.6, 1243.1, at(27, 1241)); mud(42.5, 1239.1, at(42, 1237));
    // ---------- chapter seven: gangways, below decks
    const A = { floor: 0x8a5a34, kind: K.wood, wall: 0x7a4e30, wk: K.wood }; door(root, 28.1, at(26, 1310), 1311, Math.PI / 2, { open: true, w: 1.5, h: 2.3 }); run(root, 28.1, 1311, 'x', at(26, 1310), 8, 3, A); door(root, 32.1, at(30, 1329), 1329, Math.PI / 2, { open: true, w: 1.8, h: 2.4 }); run(root, 32.1, 1329, 'x', at(30, 1329), 8, 3, A);
  }
  return { build };
}
