// Chapter two: Jacob. The people on the walk, the raft, the three tides, and the wall. The words are in story2.js, the place is in estate.js.
import * as Y from './story2.js?v=20261231b';
import { cell } from './level.js?v=20261231b';
import { WATERS, JETSAM, BRIDGE, RUSH, WEIR, SCHOOL, SLIDE, LAND, ONWARD } from './float.js?v=20261231b';
import { person, extra, pose, kit } from './scene.js?v=20261231b';
import { Group, Mesh, Vector3, Matrix4 } from '../vendor/three.min.js';

// where a save puts you back
const AT = [[53.2, 362.6], [39.4, 367.6], [39.5, 394.7], [18.7, 412.7], [20.6, 434], [20.6, 434], [20.6, 434]];
const HEAP = [28.4, 431.4], PILE = [19, 431.9], FLOOR = 1.02, COURSE = .27, top = n => FLOOR + n * COURSE, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), R0 = [39.5, 382.4];
// the state of the wall as each tide begins: how high it stands, and where it does not
const TIDES = [null,
  { base: 2, low: .35, peak: 1.5, len: 56, gaps: { f9: 1, f10: 0, f11: 1, f18: 1, f19: 1, f26: 1, f27: 0, s3: 1 } },
  { base: 4, low: .75, peak: 2.03, len: 66, gaps: { f5: 3, f10: 2, f11: 3, f16: 3, f17: 2, f22: 3, f25: 3, f30: 2, s1: 3, s5: 2 } },
  { base: 5, low: 1.2, peak: 2.08, len: 60, gaps: { f9: 3, f15: 4, f16: 3, f21: 4, f29: 3, s2: 3, c2: 4, c4: 0, c5: 0, c7: 4 }, goes: 21 }];
const END = 23; // the last sack of the front wall that is still worth having once the far end has gone

export function chapter2({ S, P, view, audio, fx, hero, say, talk, filmed, gaze, scene, wait, quest, place, snap, save, gait, finish, input, shake, black }) {
  const { mesh, box, cyl, K } = kit, wall = view.estate.sacks, near = (x, z) => Math.hypot(P.x - x, P.z - z);
  const cols = []; for (let i = 0; i < wall.N; i++) cols.push({ k: 'f' + i, l: 'front', i }); for (let i = 0; i < wall.RN; i++) cols.push({ k: 's' + i, l: 'side', i }); for (let i = 0; i < wall.CN; i++) cols.push({ k: 'c' + i, l: 'corner', i });
  for (const c of cols) { [c.x, c.z, c.r] = wall.at[c.l](c.i); c.n = 0; c.loose = 0; c.leak = 0; c.wash = 0; }
  const C = { check: 0, tide: null, base: 1, broke: 0, edge: 33.1, act: null, pile: 0, mood: 'greyday', film: '', t: 0, flood: 0, riding: 0, sit: 0, over: null };
  const drawWall = () => { const n = l => cols.filter(c => c.l === l).map(c => c.n - (c.loose ? 1 : 0)); wall.show({ front: n('front'), side: n('side'), corner: n('corner'), pile: C.pile, loose: cols.filter(c => c.loose).map(c => [c.x + (c.r ? 0 : .05), c.z + (c.r ? .05 : 0), c.r + .08, .2 + (c.n - 1) * COURSE]) }); };
  function setWall(base, gaps = {}, corner = 0) { C.base = base; for (const c of cols) { c.n = gaps[c.k] ?? (c.l === 'corner' ? corner : base); c.loose = c.leak = c.wash = 0; if (C.broke) c.n = gone(c) ? ruin(c) : Math.max(gaps[c.k] ?? base, C.kept?.[c.k] || 0); } drawWall(); }
  // once the far end has gone, it stays gone; and nothing they've built is ever lower than you left it
  const gone = c => c.l === 'side' || c.l === 'front' && c.i > END + 1, ruin = c => c.i % 4 === 1 ? 2 : c.i % 3 === 0 ? 1 : 0, second = on => { C.broke = on; C.edge = on ? 25.35 : 33.1; C.pile = on ? 12 : 0; };

  // ---------- the people
  let folk = null, raft = null, pole, flask, lit, open2; const R = { x: R0[0], z: R0[1], vx: 0, vz: 0, t: 0, a: 0 };
  function make() {
    if (folk) return; folk = {}; const add = (id, k, x, y, z, r, o = {}) => { const g = o.seat ? extra(k, true) : person(k); if (!o.seat) pose(g, k); g.position.set(x, y, z); g.rotation.y = r; g.visible = false; view.S.add(g); folk[id] = { g, k, x, y, z, r, ph: 0, mv: 0, look: 0, area: 'estate', ...o }; return folk[id]; };
    add('cleaner', 'cleaner', 41.3, -.1, 372.4, .5); add('pell', 'pell', 29.1, 1, 394.95, Math.PI); add('nan', 'nan', 15.2, 7.1, 464.4, .55, { seat: 1, area: 'flat' }); add('jacob', 'jacob', 24, 1, 436.3, 0); add('rail', 'nan', 25.5, 7.2, 409.3, 1.3, { film: 1 }); add('sleeves', 'sleeves', 22.8, 1, 436.3, .2, { film: 1 }); add('mother', 'cleaner2', 17.4, 1, 430.6, 0, { film: 1 }); add('girl2', 'girl', 18, 1, 431, 0, { film: 1 }); add('boy2', 'boy', 18.5, 1, 431, 0, { film: 1 });
    raft = new Group(); const deck = new Group(); mesh(box(1.75, .1, 2.9), 0x4a6a6c, K.wood, 0, .3, 0, deck); for (const [x, z] of [[-.42, -.75], [.42, -.75], [-.42, .7], [.42, .7]]) mesh(box(.62, .03, 1.1), 0x3a5658, K.wood, x, .355, z, deck); mesh(cyl(.06, .06, .08, 8), 0xc8a050, 0, .72, .38, .05, deck); for (const x of [-.6, .6]) for (const z of [-.8, .8]) mesh(cyl(.3, .3, 1.15, 12).rotateX(Math.PI / 2), 0x8a5a2c, K.wood, x, .02, z, deck); mesh(box(1.7, .05, .05), 0xb8b0a0, K.cloth, 0, .37, .1, deck); raft.add(kit.bake(deck)); view.S.add(raft);
    for (const [id, x, z] of [['girl', -.48, .98], ['boy', .5, .86]]) { const f = add(id, id, 0, 0, 0, Math.PI); view.S.remove(f.g); f.g.position.set(x, .36, z); raft.add(f.g); f.on = 1; f.lx = x; f.lz = z; } pole = new Group(); mesh(cyl(.032, .032, 3.5, 6), 0x9a7448, K.wood, 0, 0, 0, pole); raft.add(pole); const bow = new Group(); mesh(cyl(.025, .025, 1.1, 5), 0x7a5236, K.wood, 0, .55, 0, bow); mesh(box(.15, .2, .15), 0xffc66a, K.glow, 0, 1.12, 0, bow, 2.4); mesh(box(.19, .05, .19), 0x7a5a2c, 0, 0, 1.25, 0, bow); bow.position.set(.72, .3, 1.28); raft.add(kit.bake(bow));
    { open2 = new Group(); mesh(cyl(.2, .17, .52, 12), 0x988860, K.cloth, 0, .26, 0, open2); mesh(cyl(.17, .17, .03, 12), 0x2a2418, 0, 0, .52, 0, open2); mesh(cyl(.22, .21, .06, 12), 0xa6946a, K.cloth, 0, .49, 0, open2); view.S.add(open2); open2.visible = false; }
    flask = new Group(); mesh(cyl(.08, .08, .34, 10), 0x4a6a8c, 0, 0, .17, 0, flask); mesh(cyl(.07, .07, .09, 10), 0xd8d0c0, 0, 0, .38, 0, flask); flask.position.set(17.45, 1.46, 429.5); view.S.add(flask); lit = mesh(box(.1, .74, 1.24), 0xffb060, K.glow, 25.07, 8.16, 409.33, view.S, 1.1);
    { const o = folk.sleeves.g, b = new Group(); mesh(box(.34, .42, .05), 0x4a2420, K.wood, 0, 0, 0, b); mesh(box(.3, .38, .06), 0xe0d8c0, 0, 0, 0, .005, b); b.position.set(-.02, 1.32, .33); b.rotation.x = -.9; o.body.add(b); o.book = b; }
    for (const g of [folk.jacob.g, hero]) { const q = new Group(), o = new Group(); mesh(cyl(.028, .028, 1.25, 6), 0x9a7448, K.wood, 0, 0, 0, o); mesh(box(.24, .05, .05), 0x9a7448, K.wood, 0, .63, 0, o); mesh(kit.slab(.22, .19, .34, .03, .02), 0x8a9298, 0, 0, -.76, .02, o); q.add(kit.bake(o)); q.visible = false; g.body.add(q); g.spade = q; } { const m = folk.mother.g, q = new Group(); mesh(cyl(.075, .075, .3, 10), 0x4a6a8c, 0, 0, 0, 0, q); mesh(cyl(.065, .065, .09, 10), 0xd8d0c0, 0, 0, .19, 0, q); q.position.set(0, -.44, .05); m.elbows[1].add(q); m.flask = q; }
    for (const g of [folk.jacob.g, folk.sleeves.g, hero]) { const s = view.estate.sack(); s.position.set(0, 1.3, .44); s.visible = false; g.body.add(s); g.sack = s; } const c = mesh(box(.16, .07, .12), 0xd8b878, K.cloth, 0, -.4, .06, folk.jacob.g.elbows[1]); c.visible = false; folk.jacob.g.lunch = c; const c2 = mesh(box(.16, .07, .12), 0xd8b878, K.cloth, 0, -.4, .06, hero.elbows[0]); c2.visible = false; hero.lunch = c2;
  }
  const J = { s: 'go', t: 0, to: null, sack: 0 }; // what Jacob is doing. He does it whether or not you are
  const JX = () => folk.jacob;

  // ---------- where you can stand, and what you are standing on
  const SOLID = [[56.9, 361.4, 58.7, 363.1], [45.5, 360.8, 46.3, 361.2], [37.9, 360.9, 38.4, 361.1], [36.4, 372.2, 36.6, 372.6], [32.6, 398.4, 33, 411.4], [29.7, 432.2, 30.1, 432.8], [10.3, 427.3, 11.4, 427.7], [30.9, 428.4, 31.1, 428.6], [50.05, 360.2, 51.15, 361.3], [39, 370.85, 42.7, 371.5], [30.7, 404.7, 32.1, 407.4], [26.6, 414.3, 28, 416.9],
    [24.6, 430.8, 25.6, 431.6], [12.4, 432.9, 14.4, 434], [13.8, 430.7, 15.4, 431.1], [10.3, 430.2, 11.8, 431.2], [7.4, 427, 9.4, 428.2], [9.6, 431.7, 11.8, 433], [30.1, 427, 31.3, 428.2], [32.8, 424.4, 33.6, 425.4], [13.4, 419, 24.7, 428.7],
    [8, 458, 12, 459], [11.4, 460.8, 12.4, 461.6], [12.3, 464.1, 13.7, 465.5], [14.6, 463.8, 15.9, 465], [14.8, 460.7, 15.5, 461.4], [8.7, 465.6, 9.3, 466.4]];
  // lamp-posts and the like: you slide round them
  const POSTS = [[44.6, 360.6], [36.4, 366.6], [36.6, 377.6], [33.2, 396.4], [42.6, 396.8], [25.4, 404], [25.6, 421], [22.9, 435.4], [9.4, 434.6], [17.05, 430.1], [19.95, 430.1]];
  const slide = () => { for (const [x, z] of POSTS) { const dx = P.x - x, dz = P.z - z, d = Math.hypot(dx, dz) || .01; if (d < .36) { const k = (.36 - d) / d, t = Math.sin(P.face) * -dz + Math.cos(P.face) * dx >= 0 ? .06 : -.06; P.x += dx * k - dz * t; P.z += dz * k + dx * t; } } };
  const hit = (x, z, r) => SOLID.some(([a, b, c, d]) => Math.hypot(x - clamp(x, a, c), z - clamp(z, b, d)) < r);
  function block(x, z) {
    if (hit(x, z, .24) && !hit(P.x, P.z, .24)) return true; { const d = Math.hypot(x - HEAP[0], z - HEAP[1]); if (d < 1.75 && d < near(...HEAP)) return true; }
    for (const id of ['cleaner', 'pell', 'jacob']) { const f = folk[id]; if (f.g.visible && Math.hypot(x - f.x, z - f.z) < .62 && Math.hypot(x - f.x, z - f.z) < Math.hypot(P.x - f.x, P.z - f.z)) return true; }
    if (z > 424 && z < 445) { for (const c of cols) if (c.n > 0 && Math.abs(x - c.x) < (c.r ? .52 : .56) && Math.abs(z - c.z) < (c.r ? .56 : .5) && Math.hypot(x - c.x, z - c.z) < Math.hypot(P.x - c.x, P.z - c.z)) return true; if (z > 437.1 || x > 32.6 && z > 429) return true; if (C.broke && x > 24.9 && z > 428) return true; if (C.check >= 4 && z < 429.3 && x > 24.4) return true; }
    if (C.check < 3 && z > 420.4 && z < 424 && x > 24.4) { if (!C.said && !S.busy) { C.said = 6; say([Y.GOAL[3]]); } return true; } // somebody has been left behind
    if (z > 380.8 && z < 392 && x > 33 && x < 46.5) return true; return false;
  }
  const ground = (x, z) => C.riding || view.area() === 'float' ? .36 : undefined;
  const inside = (x, z) => z > 424 && z < 437.5 && x > 4.9 && x < C.edge;
  const wetAt = (x, z) => inside(x, z) ? 1 + C.flood * .42 : S.sea > .95 && z > 398 && z < 424 && !C.broke ? -1 : S.sea;

  // ---------- talking
  const once = (id, x, z, r, then, after) => ({ x, z, r, label: 'Talk', go: () => { if (S.met[id]) say([{ t: Y.AGAIN[after || id], who: after || id }]); else talk(id, () => { S.met[id] = 1; then?.(); quest(); save(); }); } });
  const look = (id, x, z, label = 'Look', r = 1.5) => ({ x, z, r, label, go: () => say(Y.LOOK[id]) });
  function spots() {
    if (beside() && !C.tap) return [{ get x() { return P.x; }, get z() { return P.z; }, r: 3, label: 'Knock', go: knock }];
    if (C.riding || P.glide || view.area() === 'float') return [];
    if (view.area() === 'flat') return [once('nan', 15.2, 464.4, 2.1), { x: 14, z: 469.6, r: 2.6, label: 'The rail', go: rail }, { x: 17.6, z: 458.4, r: 1.7, label: 'Go down', when: () => S.met.rail, go: down }];
    if (C.check >= 4) return work();
    const f = folk; return [once('cleaner', f.cleaner.x, f.cleaner.z, 1.9), once('pell', f.pell.x, f.pell.z, 1.9),
      ...S.met.over ? [] : [S.met.kids ? { x: R.x, z: R.z - 1.4, r: 2.6, label: 'Get on', go: board } : { x: R.x, z: R.z - 1.4, r: 2.7, label: 'Talk', go: () => talk('kids', () => { S.met.kids = 1; quest(); save(); }) }],
      look('timetable', 38.7, 371.7, 'The timetable', 1.4), look('phone', 50.6, 361.4, 'The phone box', 1.4), look('washing', 39.4, 367.4, 'Look', 1.1), look('garages', 32.4, 404.4, 'Look', 1.7), look('swings', 32.9, 418.5, 'Look over', 1.8),
      { x: 18.75, z: 411.2, r: 1.9, label: 'Go up', when: () => !S.met.rail, go: () => through(() => { enter('flat', [17.6, 459.4], 0); fx.play('kettle', -.4, 1); }) },
      look('board', 14.6, 431.4, 'The board', 1.6), look('hall', 18.5, 429.6, 'Look in', 1.3), look('lunch', 16.6, 430.4, 'Look', 1)];
  }
  function through(f) { say([]); S.mode = 'fade'; S.dark = 1; audio.steps('stone'); wait(950, () => { f(); S.dark = 0; S.mode = 'play'; quest(); save(); }); }
  function enter(a, at, face) { view.setArea(a); audio.place(a); place(at, face); S.sea = 0; snap(); }
  function rail() { gaze({ area: 'estate', eye: [28.9, 9.4, 409.2], at: [27.3, 1.3, 434.9], fov: 42, wide: 1.2, lines: S.met.nan && !S.met.rail ? Y.RAIL : null, before: () => { C.film = 'rail'; S.sea = .55; }, back: () => { C.film = ''; if (S.met.nan) S.met.rail = 1; quest(); save(); } }); }
  function down() { say([]); S.mode = 'fade'; S.dark = 1; audio.steps('stone'); wait(950, () => { enter('estate', AT[3], .9); C.check = 3; S.dark = 0; S.mode = 'play'; filmed(Y.CLASS, () => { quest(); save(); }); }); }

  // ---------- the raft. The water has its own opinion
  const BACK = [0, -1.02], turned = (x, z) => [R.x + x * Math.cos(R.a) + z * Math.sin(R.a), R.z - x * Math.sin(R.a) + z * Math.cos(R.a)], aboard = () => { [P.x, P.z] = turned(...BACK); P.y = .36; };
  function board() { C.tries = C.knocks = 0; S.met.on = 1; fx.play('wood', 0, .8); fx.play('oar', 0, 1); say([]); S.mode = 'fade'; S.dark = 1; wait(950, () => { afloat(); S.dark = 0; S.mode = 'play'; say(Y.RIDE.off); }); }
  function afloat(at = [21, 1425.6, 0]) { view.setArea('float'); audio.place('float'); C.riding = 1; C.said3 = {}; C.knocks = C.tap = C.glee = C.rest = 0; [R.x, R.z, R.a] = at; R.vx = 0; R.vz = at[2] ? 0 : 1.2; R.t = 2; S.sea = 0; aboard(); P.face = R.a; snap(); quest(); }
  const open = (x, z) => WATERS.some(([a, b, c, d]) => x >= a && x <= c && z >= b && z <= d);
  function sail(dt) {
    let [dx, dz, m] = input(); const q = C.said3, calm = R.x > 43.9 && (!S.met.school ? R.z > SCHOOL - 1.8 : !S.met.bus && R.z > SLIDE[1] + .6); R.t += dt;
    // somewhere worth stopping for: the raft runs out of way first, and only then does anybody say so
    if (calm) { m = 0; const k = Math.exp(-dt * 2.4); R.vx *= k; R.vz *= k; C.rest = Math.hypot(R.vx, R.vz) < .34 ? (C.rest || 0) + dt : 0; if (C.rest > .7) { C.rest = 0; const id = S.met.school ? 'bus' : 'school'; S.met[id] = 1; R.vx = R.vz = 0; say([]); talk(id, () => quest()); return; } }
    S.sea = -.05 + .25 * Math.sin(R.t * .62); const wind = Math.sin(R.t * .55) * .2, a = 1.62, rush = R.z > 1452.6 ? clamp(Math.min(R.x - RUSH[0], RUSH[1] - R.x) + .8, 0, 1) : 0; R.vx += (dx * m * a + wind - R.vx * 1.15) * dt; R.vz += (dz * m * a + rush * .92 * .66 ** (C.tries || 0) - R.vz * 1.15) * dt;
    if (m > .2 && (C.oar = (C.oar || 0) - dt) < 0) { C.oar = 1.15; fx.play('oar', clamp(dx, -.4, .4), .9); }
    const knockd = v => { if (Math.abs(v) > .45) { fx.play('bump', 0, clamp(Math.abs(v), .3, 1)); shake(.1); const n = q.bumps || 0; if (n < Y.RIDE.bumps.length && !say.going() && R.t - (q.last || 0) > 1.6 && R.x < 26) { q.bumps = n + 1; say([Y.RIDE.bumps[n]]); } q.last = R.t; } }, nx = R.x + R.vx * dt, nz = R.z + R.vz * dt; if (open(nx, R.z)) R.x = nx; else { knockd(R.vx); R.vx *= -.35; } if (open(R.x, nz)) R.z = nz; else { knockd(R.vz); R.vz *= -.35; }
    for (const [x, z, r] of JETSAM) { const d = Math.hypot(R.x - x, R.z - z), w = r + 1.02; if (d < w) { const ux = (R.x - x) / d, uz = (R.z - z) / d, v = R.vx * ux + R.vz * uz; R.x = x + ux * w; R.z = z + uz * w; if (v < 0) { R.vx -= v * 1.4 * ux; R.vz -= v * 1.4 * uz; knockd(v); } if (m > .2) { const [ox, oz] = ONWARD(R.x, R.z), g = ((ox - R.x) * -uz + (oz - R.z) * ux) >= 0 ? 1 : -1; R.vx += -uz * g * m * 3 * dt; R.vz += ux * g * m * 3 * dt; } } }
    // pushing, and getting nowhere: the water finds the way round for him
    { const [ox, oz] = ONWARD(R.x, R.z), l = Math.hypot(ox - R.x, oz - R.z) || 1, ax = (ox - R.x) / l, az = (oz - R.z) / l; C.stuck = m > .3 && Math.hypot(R.vx, R.vz) < .42 && dx * ax + dz * az > -.2 ? Math.min(2.2, (C.stuck || 0) + dt) : Math.max(0, (C.stuck || 0) - dt * .7); if (C.stuck > .7) { const k = Math.min(1, (C.stuck - .7) * 1.6) * 2.6; R.vx += ax * k * dt; R.vz += az * k * dt; } }
    const run = R.x > 43.9 && S.met.school && !S.met.bus ? clamp(Math.min(R.z - SLIDE[0], SLIDE[1] - R.z) + .6, 0, 1) : 0; if (run) { R.vz += run * 5.6 * dt; R.vx += (47.6 - R.x) * run * .5 * dt; if (!q.slide) { q.slide = 1; say(Y.RIDE.slide); C.glee = .6; } if (Math.random() < dt * 14) view.burst(R.x + (Math.random() - .5) * 1.6, S.sea, R.z + 1.4, 2, .7, .5); } C.glee = Math.max(0, (C.glee || 0) - dt); C.whee = clamp((C.whee || 0) + (run || C.glee ? dt * 5 : -dt * 2.5), 0, 1);
    if (R.z > 1492 && !q.bridge) { q.bridge = 1; say(C.knocks ? Y.RIDE.bridge : Y.RIDE.forgot); quest(); } if (beside()) R.vx += (47 - R.x) * .5 * dt; if (C.tap) { C.tap = Math.max(0, C.tap - dt); } if (R.z > BRIDGE - .9 && !q.under) { q.under = 1; say(Y.RIDE.duck); }
    const v = Math.hypot(R.vx, R.vz); if (v > .25) { const w = Math.atan2(R.vx, R.vz) - R.a; R.a += Math.atan2(Math.sin(w), Math.cos(w)) * Math.min(1, dt * 1.6 * Math.min(1, v)); } aboard(); P.face = R.a; C.push = (C.push || 0) + ((m > .2 ? 1 : .12) - (C.push || 0)) * Math.min(1, dt * 5); C.stroke = (C.stroke || 0) + dt * (m > .2 ? 5.4 : 1.2);
    if (rush > .5 && Math.random() < dt * 9) view.burst(R.x - .8, S.sea, R.z - .6, 2, .8, .5);
    const tell = (k, at) => { if (at && !q[k]) { q[k] = 1; say.more(Y.RIDE[k]); } }; tell('window', R.z > 1434.5 && R.z < 1453); tell('shop', R.z > 1452 && R.x < 30); if (R.x > 25.6 && R.x < 40 && !q.rush) { q.rush = 1; say.more(Y.RIDE.rush); }
    if (rush > .3 && R.z > WEIR - .35 && R.x < RUSH[1] && !S.god && !S.fast) { swept(); return; }
    if (R.z > LAND) { S.met.over = 1; R.vx = R.vz = 0; C.riding = 0; say([]); fx.play('bump', 0, .6); talk('land', ashore); }
    if (S.fast) { const g = ONWARD(R.x, R.z); R.vx += Math.sign(g[0] - R.x) * dt * 2; R.vz += Math.sign(g[1] - R.z) * dt * 2; }
  }
  // near enough to the forty-one to reach it with the pole
  const beside = () => C.riding && S.met.bus && R.z > 1480.6 && R.z < 1491.8 && R.x < 48.7;
  function knock() { if (C.tap) return; C.tap = .9; const n = C.knocks = (C.knocks || 0) + 1; wait(170, () => fx.play('knock', -.35, 1)); wait(420, () => { C.glee = 1.5; if (n === 2 || n > 3) fx.play('metal', -.35, .9, 1180); if (Y.RIDE.knock[n - 1] && R.z < 1491.9 && S.mode === 'play') say(Y.RIDE.knock[n - 1]); }); R.vz *= .5; }
  function swept() { C.tries = (C.tries || 0) + 1; R.vx = R.vz = 0; C.riding = 0; say([]); fx.play('crash', 0, .5); S.mode = 'fade'; S.dark = 1; wait(1100, () => { const q = C.said3; afloat([26.4, 1455.6, 1.57]); C.said3 = q; S.dark = 0; S.mode = 'play'; say(Y.RIDE.swept); }); }
  function ashore() { S.mode = 'fade'; S.dark = 1; wait(1000, () => { S.met.over = 1; C.riding = 0; view.setArea('estate'); audio.place('estate'); S.sea = 0; C.check = Math.max(C.check, 2); place(AT[2], 0); snap(); S.dark = 0; S.mode = 'play'; quest(); save(); }); }

  // ---------- the wall
  const live = c => C.broke ? c.l === 'corner' || c.l === 'front' && c.i <= END : c.l !== 'corner' || C.tide?.k === 3;
  const nearest = (f, r) => { let b = r, k = null; for (const c of cols) if (live(c) && f(c)) { const d = near(c.x, c.z); if (d < b) { b = d; k = c; } } return k; };
  function act(kind, d, then) { C.act = { kind, t: 0, d, then }; }
  function work() {
    if (C.act || C.sit) return C.sit ? [{ x: P.x, z: P.z, label: 'Stand up', go: () => { C.sit = 0; place([18.5, 431], 0); } }] : [];
    const L = [], out = [], here = (label, go) => ({ get x() { return P.x + Math.sin(P.face) * .01; }, get z() { return P.z; }, r: 3, label, go }), loose = !P.sack && nearest(c => c.loose, 1.7), lay = P.sack && nearest(c => c.n < C.base + 2 && !c.loose, 1.75), heap = C.broke ? near(...PILE) < 1.9 : near(...HEAP) < 2.9;
    if (lay) return [{ ...here('Lay it'), go: () => { P.face = Math.atan2(lay.x - P.x, lay.z - P.z); act('lay', .6, () => { P.sack = 0; lay.n++; lay.loose = 1; lay.leak = 0; C.laid = (C.laid || 0) + 1; fx.play('sack', 0, 1); drawWall(); }); C.act.to = [lay.x, top(lay.n) + .13, lay.z]; } }];
    if (loose) return [{ ...here('Pack it down'), go: () => { P.face = Math.atan2(loose.x - P.x, loose.z - P.z); act('pat', .75, () => { loose.loose = 0; drawWall(); }); fx.play('pat', 0, 1); } }];
    if (heap && !P.sack) { const at = C.broke ? PILE : HEAP; return [P.full || C.broke ? { ...here('Lift'), go: () => { P.face = Math.atan2(at[0] - P.x, at[1] - P.z); P.sack = 1; act('lift', .5, () => { P.full = 0; }); C.act.to = P.full && C.full ? C.full : [at[0] - Math.sin(P.face) * .5, 1.5, at[1] - Math.cos(P.face) * .5]; fx.play('cloth', 0, 2); } } : { ...here('Fill'), go: () => { P.face = Math.atan2(at[0] - P.x, at[1] - P.z); { const x = P.x + Math.sin(P.face) * .74, z = P.z + Math.cos(P.face) * .74; C.full = [x, 1.12 + Math.max(0, 1.75 - Math.hypot(x - HEAP[0], z - HEAP[1])) * .6, z]; } act('fill', 1.2, () => { P.full = 1; }); fx.play('shovel', 0, 1); wait(600, () => { if (C.act?.kind === 'fill') fx.play('shovel', 0, .9); }); } }]; }
    if (C.check === 6 && !P.sack) out.push({ x: 18.5, z: 430.3, r: 2, label: 'Sit down', go: () => { C.sit = 1; C.sat = 0; place([17.7, 429.75], 0); P.y = 1; } }); if (!P.sack && !C.tide) out.push(look('board', 14.6, 431.4, 'The board', 1.6)); return out;
  }
  function begin(k, again = 0) {
    const T = TIDES[k]; C.check = 4; S.met.k = k; C.kept = null; C.broke = 0; C.edge = 33.1; C.flood = 0; C.pile = k === 3 ? 12 : 0; const gaps = { ...T.gaps }; Object.keys(gaps).forEach((g, i) => { if (again && i % 3 < Math.min(2, again) && g[0] !== 'c') delete gaps[g]; });
    setWall(T.base, gaps, k === 3 ? T.base : 0); C.tide = { k, t: 0, again, still: 0 }; S.sea = T.low; J.s = 'go'; J.t = 0; J.sack = 0; P.sack = P.full = 0; C.act = null; C.mood = k === 3 ? 'greylate' : 'greyday'; quest();
  }
  const pass = f => { S.mode = 'fade'; S.dark = 1; audio.hush(); wait(1500, () => { f(); snap(); S.dark = 0; S.mode = 'play'; save(); }); };
  function next() { const k = C.tide.k; C.tide = null; if (k < 3) pass(() => { place([21, 434.4], .3); begin(k + 1); if (k === 1) say([Y.TIDE.two]); }); else { S.mode = 'fade'; S.dark = 1; wait(1500, () => { S.dark = 0; hours(); }); } }
  function sea(dt) {
    const Q = C.tide, T = TIDES[Q.k]; Q.t += dt; const t = Q.t, u = clamp(t / T.len, 0, 1), swell = Math.sin(t * 1.1) * .018 + Math.sin(t * .47) * .014;
    S.sea = t < T.len + 6 ? T.low + (T.peak - .03 - T.low) * (u * .75 + .25 * Math.sin(u * Math.PI / 2)) + swell : T.peak - (T.peak - .5) * clamp((t - T.len - 6) / 5, 0, 1);
    if (t > T.len + 9.5) { next(); return; }
    if (T.goes && !C.broke && t > T.goes) { goes(); return; }
    let leaks = 0; Q.spit = (Q.spit || 0) - dt; const spit = Q.spit < 0; if (spit) Q.spit = .09;
    for (const c of cols) if (live(c) && !(c.l === 'corner' && !C.broke)) {
      const over = S.sea - top(c.n - (c.loose ? .4 : 0));
      if (over > 0) { leaks++; c.leak += dt; Q.in = 1; C.flood = Math.min(1.05, C.flood + dt * (.009 + over * .02)); if (spit) view.burst(c.x - (c.r ? .5 : 0), S.sea - .05, c.z - (c.r ? 0 : .5), 2, .5); if (c.leak > 7) { c.leak = 0; const m = cols.find(o => o.l === c.l && Math.abs(o.i - c.i) === 1 && o.n >= c.n && o.n > 0) || c; if (m.n > 0) { m.n--; m.loose = 0; fx.play('splash', 0, 1.4); fx.play('sack', 0, .6); view.burst(m.x, S.sea, m.z, 12, 1); shake(.12); drawWall(); } } } else c.leak = Math.max(0, c.leak - dt);
      if (c.loose && S.sea > top(c.n - 1) - .06) { c.wash += dt; if (c.wash > 5) { c.wash = c.loose = 0; c.n--; fx.play('splash', 0, 1); view.burst(c.x, S.sea, c.z, 8, .8); drawWall(); } }
    }
    C.leaks = leaks; if (!leaks) C.flood = Math.max(0, C.flood - dt * .03);
    if (C.flood >= 1) { C.tide = null; const n = Q.again + 1; fx.play('crash', 0, .8); shake(.4); for (let i = 0; i < 12; i++) view.burst(P.x - 4 + i * .7, 1.3, 436.6, 5, 1.2); pass(() => { place([21, 434.4], .3); begin(Q.k, n); }); }
  }
  // the far corner goes. There is a second line behind it, not finished
  function goes() {
    C.broke = .01; C.act = null; P.sack = 0; fx.play('rumble', .4, .5); const j = JX(); if (j.x > 24.4 || j.z < 429.5) { j.x = 23.4; j.z = 434.6; } J.s = 'watch'; J.sack = 0;
    scene([{ cam: [28.6, 1, 435.4], pause: 2.7, lines: [], do: () => { wait(500, () => { fx.play('crash', .5, 1); fx.play('stone', .4, 2); shake(.5); for (const c of cols) if (gone(c)) { c.n = ruin(c); c.loose = 0; } const h = [5, 5, 4, 4, 1, 1, 4, 4, 5, 5]; cols.filter(c => c.l === 'corner').forEach((c, i) => { c.n = h[i]; c.loose = 0; }); drawWall(); C.sweep = 1; for (let i = 0; i < 14; i++) view.burst(26 + i * .5, 1.8, 437, 8, 1.4); if (P.x > 24.4) place([23.4, clamp(P.z, 431, 435.6)], 1.57); }); } }, { cam: [24, 1, 433.8], pause: 1.2, lines: [`“${Y.TIDE.three}”`] }], () => { C.broke = 1; C.edge = 25.35; C.sweep = 0; J.s = 'go'; });
  }

  // Jacob: he fills one, carries it to wherever it is lowest, lays it, packs it, and goes back
  function jacob(dt, now) {
    const f = JX(), g = f.g; let speed = 0; const slow = C.check === 6 ? .8 : 1, go = (x, z, v) => { const dx = x - f.x, dz = z - f.z, L = Math.hypot(dx, dz), m = Math.min(L, dt * v); if (L < .07) return true; f.x += dx / L * m; f.z += dz / L * m; speed = v / 3; { const px = f.x - P.x, pz = f.z - P.z, D = Math.hypot(px, pz) || .01; if (D < .66) { const k = (.66 - D) / D, t = dz * px - dx * pz >= 0 ? 1 : -1; f.x += px * k * .6 + dz / L * t * dt * 1.6; f.z += pz * k * .6 - dx / L * t * dt * 1.6; } } let a = Math.atan2(dx, dz) - f.r; f.r += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * 7); return false; }, turn = (x, z) => { const a = Math.atan2(x - f.x, z - f.z) - f.r; f.r += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * 7); };
    J.bend = 0; const at = C.broke ? [PILE[0] + 1.5, PILE[1] + 1.1] : [HEAP[0] - 1.15, HEAP[1] + 1.75], src = C.broke ? PILE : HEAP, far = clamp(1 - near(f.x, f.z) / 14, 0, 1), pan = clamp((f.x - P.x - f.z + P.z) * .06, -.8, .8);
    if (J.s === 'go') { if (go(at[0], at[1], 2.5 * slow)) { J.s = 'fill'; J.t = C.broke ? .5 : 1.5 / slow; if (!C.broke) fx.play('shovel', pan, .8 * far); } }
    else if (J.s === 'fill') { turn(...src); J.bend = .5 + Math.sin(now * 7) * .12; if ((J.t -= dt) <= 0) { J.sack = 1; J.up = 0; J.from = [f.x + Math.sin(f.r) * .8, 1.25, f.z + Math.cos(f.r) * .8]; J.to = pick(); J.s = 'bring'; } }
    else if (J.s === 'bring') { const c = J.to; if (!c || !live(c) || c.n > C.base + 1) { J.to = pick(); if (!J.to) J.s = 'go'; } else if (go(c.x - (c.r ? .82 : 0), c.z - (c.r ? 0 : .85), 2 * slow)) { J.s = 'lay'; J.t = 1.15 / slow; J.put = 0; } }
    else if (J.s === 'lay') { const c = J.to; turn(c.x, c.z); J.bend = .55; J.t -= dt; if (!J.put && J.t < .6) { J.put = 1; J.sack = 0; c.n++; c.leak = 0; if (c.loose) c.loose = 0; drawWall(); fx.play('sack', pan, .85 * far); } if (J.t < .5 && !J.pat) { J.pat = 1; fx.play('pat', pan, .7 * far); } if (J.t <= 0) { J.pat = 0; J.s = 'go'; } }
    f.mv += (speed - f.mv) * Math.min(1, dt * 8); f.ph += dt * 9 * Math.max(speed, f.mv * .4); g.position.set(f.x, 1, f.z); g.rotation.y = f.r; gait(g, f.ph, f.mv, now, 0, 0, 0); carry(g, J.sack, J.bend, now, J.s === 'lay' && J.sack ? { to: [J.to.x, top(J.to.n) + .13, J.to.z], u: (1.15 / slow - J.t) / (1.15 / slow - .6) } : J.s === 'bring' && J.up < 1 ? { to: J.from, u: J.up += dt * 2.2, up: 1 } : J.s === 'fill' && !C.broke ? { dig: 1 } : null);
  }
  function pick() { const f = JX(), busy = P.sack ? nearest(c => c.n < C.base, 3) : null; let b = null, v = 1e9; for (const c of cols) if (live(c) && c !== busy && (c.n < C.base || C.check === 6)) { const k = (c.l === 'corner' && !C.broke ? 6 : 0) + c.n * 2.2 - (S.sea > top(c.n) ? 4 : 0) + Math.hypot(c.x - f.x, c.z - f.z) * .22 + (C.check === 6 ? ((c.i * 7) % 5) * .5 + (c.n > C.base ? 9 : 0) : 0); if (k < v) { v = k; b = c; } } if (!b && C.tide) { const L = cols.filter(c => live(c) && c.n === C.base && c.l === 'front'); b = L[(now0 * 7 | 0) % L.length]; } return b; }
  let now0 = 0;
  // bending down takes the knees as well as the back
  const stoop = (g, b) => { if (b) g.body.rotation.x = b; const k = Math.max(0, b - .12) * .62, drop = 1 - Math.cos(k); if (k) { g.legs.forEach((q, n) => { q.rotation.x -= k; g.knees[n].rotation.x += k * 2; q.position.y -= drop; }); g.body.position.y -= drop; g.tails.forEach(q => { q.position.y -= drop; q.rotation.x -= k * .5; }); } };
  // Holding a full one: it lies across the chest and both arms go under it. The hands go where the sack is, never the other way about.
  // how: { from | to: a place in the world, u: how far along } while it is being picked up or put down; { lie: a place } when it is on the ground
  const UP = .33, FORE = .35, va = new Vector3(), vb = new Vector3(), mi = new Matrix4(), HELD = new Vector3(0, 1.33, .35);
  function reach(g, i, x, y, z) { va.set(x - (i ? .212 : -.212), y - 1.7, z); const L = clamp(va.length(), .12, .672), k = Math.PI - Math.acos(clamp((UP * UP + FORE * FORE - L * L) / (2 * UP * FORE), -1, 1)); vb.set(0, -UP - FORE * Math.cos(k), FORE * Math.sin(k)).normalize(); g.arms[i].quaternion.setFromUnitVectors(vb, va.normalize()); g.elbows[i].rotation.set(-k, 0, 0); }
  const intoBody = (g, [x, y, z], out) => { const s = g.scale.x, a = g.rotation.y, dx = (x - g.position.x) / s, dz = (z - g.position.z) / s; out.set(dx * Math.cos(a) - dz * Math.sin(a), (y - g.position.y) / s, dx * Math.sin(a) + dz * Math.cos(a)); g.body.updateMatrix(); return out.applyMatrix4(mi.copy(g.body.matrix).invert()); };
  function carry(g, on, bend, now, how) {
    const dt = clamp(now - (g.bent || now), 0, .1); g.bent = now; g.bn = (g.bn || 0) + (bend - (g.bn || 0)) * Math.min(1, dt * 15); const b = Math.abs(g.bn) > .02 ? g.bn : 0; stoop(g, on && !b ? -.07 : b); const s = g.sack, lie = how?.lie;
    if (s) { s.visible = !!(on || lie); s.scale.set(.86, .3 * (how?.full ?? 1), .52); } if (s && (on || lie)) { s.rotation.set(0, 0, 0); s.position.copy(HELD); if (lie) { intoBody(g, lie, s.position); s.rotation.x = -g.body.rotation.x; } else if (how?.to) { const u = clamp(how.u, 0, 1), e = u * u * (3 - 2 * u), q = intoBody(g, how.to, new Vector3()); s.position.lerp(q, how.up ? 1 - e : e); s.position.y += Math.sin(e * Math.PI) * .1; s.rotation.x = -g.body.rotation.x * (how.up ? 1 - e : e); } }
    if (g.spade) g.spade.visible = !!how?.dig && !on; if (how?.dig && !on) { const q = g.spade, u = Math.sin(now * 5.2); q.position.set(.02, 1.08 + u * .07, .5 - u * .05); q.rotation.set(-.72 + u * .16, 0, -.22); for (const i of [0, 1]) { va.set(0, i ? .24 : -.2, 0).applyEuler(q.rotation).add(q.position); reach(g, i, va.x, va.y, va.z); } return; }
    if (on) { const p = s ? s.position : HELD; for (const i of [0, 1]) reach(g, i, p.x + (i ? .3 : -.3), p.y - .12, p.z + .05); } else if (b > .06) for (const i of [0, 1]) { g.arms[i].rotation.set(-1.1 - b * .3, 0, 0); g.elbows[i].rotation.x = -.35; }
  }
  function sitting(g, y, a = 0) { g.body.position.z = 0; g.legs.forEach((q, i) => { q.position.y = .5; q.rotation.x = -1.36; g.knees[i].rotation.x = 1.34; }); g.body.position.y = -.5; g.body.rotation.set(.12, 0, 0); g.tails.forEach(t => { t.visible = false; }); g.position.y = y; if (a) for (const i of [0, 1]) { g.arms[i].rotation.set(-.5, (i ? -1 : 1) * -.35, 0); g.elbows[i].rotation.x = -1.35 - a * (i === (g === hero ? 0 : 1) ? .45 : 0); } }

  // ---------- the hours, the steps, and the end that isn't one
  function hours() { C.check = 5; C.tide = null; C.kept = null; if (C.broke) { C.kept = {}; for (const c of cols) if (!gone(c)) C.kept[c.k] = Math.max(5, c.n); } second(1); C.flood = 0; P.sack = P.full = 0; S.met.lamps = 1; save(); filmed(Y.HOURS, steps, true); }
  function steps() { { black(0); C.film = 'steps'; C.mood = 'sodium'; second(1); setWall(6); place([17.7, 429.75], 0); S.sea = 2.3; S.fade = 0; snap(); talk('steps', last); } }
  function last() { // no answer, and the water exactly level with the top of it
    C.film = ''; C.check = 6; C.mood = 'sodium'; second(1); setWall(6); C.sit = 1; C.sat = -6; C.laid = 0; C.t = 0; C.over = null; S.met.flask = 1; place([17.7, 429.75], 0); const f = JX(); f.x = 20.2; f.z = 431.2; f.r = .6; J.s = 'go'; S.sea = top(6) - .035; S.mode = 'play'; quest(); snap(); save();
  }
  function ending(dt) {
    C.t += dt; S.sea = top(6) - .035 + Math.sin(C.t * .8) * .012; if (C.sit) C.sat += dt; if (C.over === null && (C.sat > 17 || C.laid >= 5 && !P.sack || C.t > 150)) C.over = 0;
    if (C.over !== null) { C.over += dt; black(clamp(C.over / 10, 0, 1) ** 1.4); if (C.over > 10.4) { C.check = 7; S.mode = 'end'; let n = 0; const go = () => { if (n > 5) { finish(); return; } fx.play(['shovel', 'sack', 'pat'][n % 3], n % 2 ? .25 : -.15, .85 - n * .06); n++; wait(1150, go); }; go(); } }
  }

  // ---------- every frame
  function step(dt) { // while the player has the controls
    if (C.said > 0) C.said = Math.max(0, C.said - dt); if (C.riding) sail(dt); if (C.act) { const a = C.act; a.t += dt * (S.fast ? 2 : 1); if (a.t >= a.d) { C.act = null; a.then(); } }
    if (view.area() !== 'estate') return; if (!S.met.cleaner && C.check < 2 && S.mode === 'play' && !S.busy && (P.z > 371.8 || near(folk.cleaner.x, folk.cleaner.z) < 2.6)) { P.face = Math.atan2(folk.cleaner.x - P.x, folk.cleaner.z - P.z); talk('cleaner', () => { S.met.cleaner = 1; quest(); save(); }); return; } if (!C.riding && !C.sit && !P.glide) slide(); if (C.check < 1 && P.z > 368) { C.check = 1; save(); } const g = goal(); if (g !== C.goal) { C.goal = g; quest(); }
    if (C.check === 3 && P.z > 428.6 && P.x > 5) { met(); return; }
    if (C.tide) sea(dt); else if (C.check === 6) ending(dt); else { S.sea += (.03 + Math.sin(now0 * .7) * .025 - S.sea) * Math.min(1, dt * 2); if (C.check === 3) S.sea = .35; }
  }
  function met() { C.check = 4; const j = JX(); scene([{ cam: [j.x + .6, 1, j.z - .8], pause: 2.2, lines: [], do: () => { place([j.x + 1.9, j.z - 1.5], -1); P.face = Math.atan2(j.x - P.x, j.z - P.z); } }], () => talk('meet', () => { begin(1); S.dark = 0; say([Y.TIDE.one]); save(); })); }
  const locked = () => C.riding || C.act || C.sit;
  function frame(dt, t) { // whatever is going on: where everybody is, and how they are standing
    if (S.ch !== 2 && !C.film) { view.stops.road2.visible = view.stops.back2.visible = false; if (folk) { for (const k in folk) folk[k].g.visible = false; raft.visible = flask.visible = lit.visible = open2.visible = false; hero.sack.visible = hero.lunch.visible = false; hero.tails.forEach(q => { q.visible = true; }); } return; }
    make(); now0 = t; const area = view.area(), sailing = area === 'float', out = area === 'estate', F = C.film, f = folk; hero.tails.forEach(q => { q.visible = true; }); JX().g.tails.forEach(q => { q.visible = true; });
    if (C.sweep) C.edge = Math.max(25.35, C.edge - dt * 9); const film = out && (F && F !== 'rail');
    for (const k in f) f[k].g.visible = f[k].area === area && !f[k].film && (!F || F === 'rail'); f.jacob.g.visible = out && (F === 'rail' || F === 'steps' || C.check >= 3 && !F); f.pell.g.visible &&= C.check < 4; f.cleaner.g.visible &&= C.check < 3; f.girl.g.visible = f.boy.g.visible = true; view.stops.road2.visible = out && !F && C.check < 3; view.stops.back2.visible = out && !F && C.check >= 4; raft.visible = sailing && !F || out && C.check < 4 && !S.met.over; if (sailing) view.afloat.frame(t, S.sea, P, dt); flask.visible = out && (!!S.met.flask || F === 'steps' || F === 'flask' && C.ft > 2.8); lit.visible = out && (F === 'third' || C.check > 4); hero.lunch.visible = f.jacob.g.lunch.visible = F === 'steps'; hero.lamp.visible = C.check < 4 && !sailing; hero.spade.visible = f.jacob.g.spade.visible = open2.visible = false;
    if (out) view.setMood(C.over0 || C.mood); C.ft = (C.ft || 0) + dt;
    const watch = (o, r = 4, w = 1.9) => { let a = Math.atan2(P.x - o.x, P.z - o.z) - o.r; a = Math.atan2(Math.sin(a), Math.cos(a)); const d = near(o.x, o.z), v = d < r && Math.abs(a) < w ? clamp(a, -1.1, 1.1) : Math.sin(t * .4 + o.x) * .35; o.look += (v - o.look) * Math.min(1, dt * 3.5); return o.look; };
    if (f.cleaner.g.visible && !film) gait(f.cleaner.g, 0, 0, t, watch(f.cleaner), 0, 0);
    if (f.pell.g.visible && !film) rounds(dt, t, watch);
    if (f.nan.g.visible) { f.nan.g.head.rotation.y = watch(f.nan); f.nan.g.body.scale.y = 1 + Math.sin(t * 1.5) * .008; }
    if (raft.visible) { const bob = Math.sin(t * 1.1) * .03, V = R.vx * Math.cos(R.a) - R.vz * Math.sin(R.a); if (!sailing) R.a = 0; raft.position.set(R.x, S.sea + .02 + bob, R.z); raft.rotation.set(Math.sin(t * .9) * .025, R.a, Math.sin(t * 1.3) * .025 + V * .04, 'YXZ'); if (sailing) { P.y = .36 + S.sea + bob; hero.position.y = P.y; }
      for (const [k, o] of [['girl', 0], ['boy', 1.7]]) { const q = f[k]; [q.x, q.z] = turned(q.lx, q.lz); const duck = sailing && Math.abs(R.z + .9 - 1497.2) < 2.6, want = sailing ? (S.mode === 'talk' ? Math.PI + (k === 'girl' ? .3 : -.3) : 0) : near(q.x, q.z) < 7 ? Math.atan2(P.x - q.x, P.z - q.z) - R.a : 1.2; let a = want - q.r; q.r += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * 3); q.g.rotation.y = q.r; gait(q.g, 0, 0, t * 1.3 + o, Math.sin(t * .7 + o * 2) * .3, 0, duck ? 1 : 0); if (sailing && C.whee > .02 && S.mode === 'play') q.g.arms.forEach((o, i) => { o.rotation.set(-2.85 * C.whee + Math.sin(t * 13 + i * 1.4 + (k === 'girl' ? 0 : 2)) * .16, 0, (i ? 1 : -1) * .55 * C.whee); q.g.elbows[i].rotation.x = -.25; }); }
      // the pole goes down behind, and both hands walk it
      const st = C.stroke || 0, p = sailing ? C.push || 0 : 0, lean = Math.sin(st) * .5 * p; if (sailing) { hero.body.rotation.x = .1 + Math.max(0, Math.sin(st)) * .16 * p; pole.position.set(-.5, .9 + Math.cos(st) * .2 * p, -.72 - lean * .5); pole.rotation.set(-.12 - lean * .55, 0, .05); if (C.tap) { const u = 1 - C.tap / .9, k = Math.sin(Math.min(1, u * 1.15) * Math.PI) * (.86 + .14 * Math.cos(u * 26)); pole.position.x -= .1 * k; pole.position.y += .42 * k; pole.rotation.z = .05 + 1.12 * k; } const at = u => { va.set(0, u, 0).applyEuler(pole.rotation).add(pole.position); return [(va.x - BACK[0]) / 1.1, (va.y - .34) / 1.1, (va.z - BACK[1]) / 1.1]; }, H1 = at(1.02), H2 = at(.55); reach(hero, 0, ...H1); reach(hero, 1, ...H2); } else { pole.position.set(-.78, 1.5, .98); pole.rotation.set(.1, 0, 0); } }
    if (f.jacob.g.visible && !film) { if (S.mode === 'play' || S.mode === 'gaze' || S.mode === 'talk' || S.mode === 'scene') { if (C.check < 4) digging(dt, t); else if (S.mode === 'play' || C.check === 6) jacob(dt, t); else { f.jacob.g.position.set(f.jacob.x, 1, f.jacob.z); f.jacob.g.rotation.y += Math.atan2(Math.sin(Math.atan2(P.x - f.jacob.x, P.z - f.jacob.z) - f.jacob.g.rotation.y), Math.cos(Math.atan2(P.x - f.jacob.x, P.z - f.jacob.z) - f.jacob.g.rotation.y)) * Math.min(1, dt * 4); f.jacob.r = f.jacob.g.rotation.y; gait(f.jacob.g, 0, 0, t, 0, 0, 0); carry(f.jacob.g, J.sack, 0, t); } } }
    // the priest's own hands
    const a = C.act, b = a ? { fill: .5 + Math.sin(a.t * 10) * .1, lift: .8 * (1 - a.t / a.d), lay: .62 * Math.sin(Math.PI * Math.min(1, a.t / a.d * .8)), pat: .42 + Math.sin(a.t * 23) * .08 }[a.kind] : 0; if (out && C.check >= 4 && !F) carry(hero, P.sack, b, t, a?.to ? { to: a.to, u: a.t / a.d, up: a.kind === 'lift' } : a?.kind === 'fill' ? { lie: C.full, full: .35 + .65 * Math.min(1, a.t / a.d), dig: 1 } : P.full && !P.sack ? { lie: C.full } : null); else if (F !== 'hands' && F !== 'backs') hero.sack.visible = false; if (C.sit && !F && out) { sitting(hero, .98, 0); hero.position.y = .98; }
    if (film) posed(F, dt, t);
  }
  function digging(dt, t) { const f = JX(); J.n = ((J.n || 0) + dt) % 5; f.x = C.film === 'rail' ? 26.2 : 22.4; f.z = 436.35; f.r = 0; f.g.position.set(f.x, 1, f.z); f.g.rotation.y = f.r; gait(f.g, 0, 0, t, 0, 0, 0); carry(f.g, J.n < 1.2, J.n < 1.2 ? .25 : J.n < 3.8 ? .46 + Math.sin(t * 5.2) * .1 : 0, t, J.n > 1.2 && J.n < 3.8 ? { dig: 1 } : null); if (near(f.x, f.z) < 12 && J.n > 1.2 && J.was <= 1.2) fx.play('sack', 0, .5 * (1 - near(f.x, f.z) / 12)); J.was = J.n; }
  function rounds(dt, t, watch) { // along the empty terrace, one door at a time
    const f = folk.pell, X = [29.1, 31.6, 26.6][C.door | 0], d = near(f.x, f.z); let speed = 0; if (S.mode === 'talk' && d < 5) { const a = Math.atan2(P.x - f.x, P.z - f.z) - f.r; f.r += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * 5); f.look = 0; } else if (Math.abs(f.x - X) > .06) { const v = Math.sign(X - f.x); f.x += v * dt * 1.05; speed = .42; f.r += Math.atan2(Math.sin(v * Math.PI / 2 - f.r), Math.cos(v * Math.PI / 2 - f.r)) * Math.min(1, dt * 6); C.stand = 0; } else { f.r += Math.atan2(Math.sin(Math.PI - f.r), Math.cos(Math.PI - f.r)) * Math.min(1, dt * 6); const was = C.stand || 0; C.stand = was + dt; if (was < .9 && C.stand >= .9 && d < 13 && S.mode === 'play') { fx.play('knock', clamp((f.x - P.x - f.z + P.z) * .06, -.8, .8), .8 * (1 - d / 13)); C.rap = .8; } if (C.stand > 6.5 && d > 2.6) C.door = ((C.door | 0) + 1) % 3; }
    f.mv += (speed - f.mv) * Math.min(1, dt * 7); f.ph += dt * 7.4 * speed / .42 * .8; f.g.position.set(f.x, 1, f.z); f.g.rotation.y = f.r; gait(f.g, f.ph, f.mv, t, speed ? 0 : watch(f, 3), 0, 0); if (C.rap > 0) { C.rap -= dt; f.g.arms[1].rotation.x = -1.35 + Math.sin(C.rap * 27) * .12; f.g.elbows[1].rotation.x = -.7; }
  }
  function prep(name) { // set out for a filmed shot
    make(); C.film = name || ''; C.ft = 0; if (!name) { C.over0 = ''; return; } C.over0 = { hands: 'greyday', bags: 'greyday', flask: 'greylate', rent: 'greylate', third: 'lampson', backs: 'lampson', sway: 'sodium', steps: 'sodium', block: 'sodium', face: 'sodium' }[name] || '';
    if (/hands|bags|flask|rent|third|backs|sway/.test(name)) { second(1); const k = C.kept; if (/hands|rent/.test(name)) C.kept = null; setWall({ hands: 5, bags: 5, flask: 5, rent: 5, third: 5, backs: 6, sway: 6 }[name], name === 'rent' ? { f20: 4, f21: 5 } : name === 'hands' ? { f17: 4, f18: 4 } : {}); C.kept = k; }
  }
  function posed(F, dt, t) {
    const f = folk, j = f.jacob, q = C.ft, put = (o, x, y, z, r) => { o.g.visible = true; o.g.position.set(x, y, z); o.g.rotation.y = r; };
    const ease = (a, b) => { const u = clamp((q - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); }, on = (g, a, b, col, n) => { const c = cols[col], u = clamp((q - a) / (b - a), 0, 1); carry(g, u < 1, u < 1 ? .06 + Math.sin(Math.min(1, u * 1.15) * Math.PI / 2) * .5 : q < b + 1.3 ? .46 + Math.sin(t * 13) * .05 : 0, t, u < 1 && u > 0 ? { to: [c.x, top(n) + .13, c.z], u } : null); const v = u < 1 ? n : n + 1; if (c.n !== v) { c.n = v; drawWall(); } };
    if (F === 'hands') { hero.position.set(20.05, 1, 436.36); hero.rotation.y = 0; gait(hero, 0, 0, t, 0, 0, 0); on(hero, .8, 1.9, 17, 4); }
    if (F === 'flask') { const m = f.mother.g, away = ease(4, 5); put(f.mother, 17.2, 1, 430.72, Math.PI - away * 2.3); gait(m, 0, 0, t, 0, 0, 0); const b = .95 * Math.sin(clamp((q - 1.5) / 2.6, 0, 1) * Math.PI); stoop(m, b); m.arms[1].rotation.set(-.5 - b * .9, .1, .05); m.elbows[1].rotation.x = -.7 + b * .55; m.arms[0].rotation.set(.05, 0, -.08); m.elbows[0].rotation.x = -.25; m.flask.visible = q < 2.8; }
    if (F === 'bags') { const at = [23.2, 431.35]; for (const [o, x, z, k] of [[f.girl2, at[0] - .5, at[1] - .02, 0], [f.boy2, at[0] - .06, at[1] - .56, 1]]) { put(o, x, 1, z, Math.atan2(at[0] - x, at[1] - z) + (k ? -.25 : .25)); gait(o.g, 0, 0, t * 1.1 + k, 0, 0, 0); o.g.arms.forEach((a, i) => { a.rotation.set(-.98 + Math.sin(t * 1.7 + k + i) * .03, 0, (i ? 1 : -1) * .1); o.g.elbows[i].rotation.x = -.3; }); o.g.head.rotation.x = .3; o.g.head.rotation.y = Math.sin(t * .6 + k * 2) * .25; } open2.visible = true; open2.position.set(at[0], 1.02, at[1]); open2.scale.set(1, .8 + .2 * clamp(q / 6, 0, 1), 1); put(j, 27.22, 1.1, 430.42, -.92); gait(j.g, 0, 0, t, 0, 0, 0); carry(j.g, 0, .44 + Math.sin(t * 5.2) * .08, t, { dig: 1 }); }
    if (F === 'rent') { put(f.sleeves, 22.62, 1, 436.36, .02); const g = f.sleeves.g; gait(g, 0, 0, t, 0, 0, 0); if (q < 4.2) on(g, 1, 2.2, 20, 4); else { carry(g, 0, 0, t); g.arms[0].rotation.set(-.62, .5, 0); g.elbows[0].rotation.x = -1.15; g.arms[1].rotation.set(-.72, -.5 + Math.sin(t * 9) * .04, 0); g.elbows[1].rotation.x = -1.12 + Math.sin(t * 11) * .05; g.head.rotation.x = .34; } g.book.visible = q >= 4.2; }
    if (F === 'third') { put(f.rail, 25.62, 7.12, 409.35, 1.15); f.rail.g.scale.setScalar(.8); f.rail.g.head.rotation.x = .2; f.rail.g.head.rotation.y = Math.sin(t * .4) * .2; }
    if (F === 'backs') { hero.position.set(20.3, 1, 436.3); hero.rotation.y = 0; put(j, 19.2, 1, 436.3, 0); gait(hero, 0, 0, t, Math.sin(t * .5) * .16, 0, 0); gait(j.g, 0, 0, t + 1, .12, 0, 0); const c = q % 4.4; carry(j.g, c < 1.8, c < 1.8 ? .04 : 0, t); carry(hero, 0, 0, t); hero.elbows[1].rotation.x = -.2; hero.arms[1].rotation.x = 0; }
    if (F === 'sway') { const u = Math.min(1, q / 2.2), held = ease(1.3, 2.1), tip = Math.sin(Math.min(q, 2.1) * 1.4) * .2 * u * (1 - held * .55); hero.position.set(20.4, 1, 436.25); hero.rotation.set(0, 0, 0); gait(hero, 0, 0, t, 0, 0, 0); hero.arms[1].rotation.set(0, 0, 0); hero.elbows[1].rotation.x = -.16; hero.body.rotation.set(.1 + held * .06, 0, -tip); hero.head.rotation.set(.3, 0, -tip * .6); put(j, 21.28 - held * .06, 1, 436.22, -.25 - held * 1.1); gait(j.g, 0, 0, t, -.35, 0, 0); carry(j.g, 0, 0, t); if (held > .02) { j.g.body.rotation.x = .1 * held; j.g.sack.visible = false; const a = j.g.arms[0], e = j.g.elbows[0]; a.rotation.set(-1.32 * held, .1 * held, 0); e.rotation.x = -.2; } } else if (S.mode !== 'dead') hero.rotation.z = 0;
    if (F === 'steps') { hero.position.set(17.65, .98, 429.78); hero.rotation.y = .32; gait(hero, 0, 0, t, Math.sin(t * .31) * .2 + .25, 0, 0); sitting(hero, .98, Math.max(0, Math.sin(t * .5))); put(j, 19.25, .98, 429.78, -.22); gait(j.g, 0, 0, t + 2, Math.sin(t * .27 + 2) * .3 - .15, 0, 0); sitting(j.g, .98, Math.max(0, Math.sin(t * .43 + 2.4))); }
  }

  // ---------- what it says at the top, and what gets kept
  const goal = () => view.area() === 'float' ? Y.GOAL[S.met.bus ? 6 : 5] : C.check >= 4 ? '' : S.met.rail ? Y.GOAL[4] : S.met.over ? Y.GOAL[3] : S.met.kids || P.z > 376.5 && P.x > 36 && P.z < 390 ? Y.GOAL[2] : S.met.cleaner ? Y.GOAL[1] : Y.GOAL[0];
  function restore(d) {
    make(); C.check = clamp(d.check | 0, 0, 6); Object.assign(C, { tide: null, act: null, riding: 0, sit: 0, over: null, over0: '', film: '', flood: 0, broke: 0, kept: null, edge: 33.1, pile: 0, sweep: 0, goal: '', mood: C.check > 4 ? 'sodium' : 'greyday', said: 0 }); P.sack = P.full = 0; P.glide = null; R.vx = R.vz = 0; [R.x, R.z] = R0; R.a = 0; C.said3 = {}; J.s = 'go'; J.sack = 0; black(0);
    setWall(1, { f9: 0, f10: 0, f23: 0, f24: 0, s5: 0 }); view.setArea('estate'); S.sea = 0; place(AT[C.check], C.check ? 0 : -1.57); Object.assign(JX(), { x: 22.4, z: 436.3, r: 0 }); if (C.check === 4) begin(clamp(S.met.k | 0, 1, 3)); if (C.check === 6) last(); quest();
  }
  const data = () => ({ ch: 2, check: C.check, met: S.met, heard: S.heard });
  // things that happen as soon as you are put somewhere
  const after = () => { if (C.check === 5) hours(); };
  const solve = () => { if (view.area() === 'flat') { S.met.nan = S.met.rail = 1; down(); return; } if (C.tide) { C.flood = 0; C.tide.t = 999; TIDES[C.tide.k].goes && (C.broke = 1); return; } if (C.check === 0) { place(AT[1], 0); } else if (C.check === 1) { S.met.kids = S.met.over = S.met.school = S.met.bus = 1; C.riding = 0; view.setArea('estate'); audio.place('estate'); C.check = 2; place(AT[2], 0); } else if (C.check === 2) { enter('flat', [17.6, 459.4], 0); } else if (C.check === 3) place([20, 431], 0); else if (C.check === 6) C.over = 9; snap(); quest(); save(); };
  return { low: () => C.riding && Math.abs(R.z - 1.02 - 1497.2) < 2.5, C, R, J, cols, steps, story: Y, spots, block, ground, wetAt, step, frame, locked, goal, restore, data, after, prep, solve, begin, setWall, make, get folk() { return folk; }, afloat, quest: () => C.check >= 4 && C.check < 6 ? Y.QUESTS.hold : C.check === 6 ? '' : Y.QUESTS.find, keep: () => S.sea > .9 && view.area() === 'estate' ? C.broke || C.sweep ? [0, C.sweep ? 398 : 424, C.edge, 437.42] : [0, 398, 33.1, 437.42] : null, inner: () => C.flood > .02 && view.area() === 'estate' ? 1 + C.flood * .42 : 0 };
}
