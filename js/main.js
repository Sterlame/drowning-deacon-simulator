import { ORIGIN } from './stages.js?v=20261231g';
import { SHOTS } from './films.js?v=20261231g';
import { FOLK, createScene, crateMesh, person, HOLD, resting, extra, kit } from './scene.js?v=20261231g';
import { wayIn } from './joins.js?v=20261231g';
import { cell, fill, LEVEL, STOPS, LIGHTS, PANS, roomOf } from './level.js?v=20261231g';
import { breakwater } from './breakwater.js?v=20261231g';
import { chapter2 } from './chapter2.js?v=20261231g';
import { chapter3 } from './chapter3.js?v=20261231g';
import { chapter4 } from './chapter4.js?v=20261231g';
import { chapter5 } from './chapter5.js?v=20261231g';
import * as V5 from './story5.js?v=20261231g';
import { chapter6 } from './chapter6.js?v=20261231g';
import * as V6 from './story6.js?v=20261231g';
import { chapter7 } from './chapter7.js?v=20261231g';
import * as V7 from './story7.js?v=20261231g';
import * as Z from './story3.js?v=20261231g';
import * as V4 from './story4.js?v=20261231g';
import * as X from './story.js?v=20261231g';
import * as Y from './story2.js?v=20261231g';
import { whose } from './heard.js?v=20261231g'
import * as audio from './audio.js?v=20261231g';
import * as fx from './foley.js?v=20261231g';
import { admin } from './admin.js?v=20261231g';
import { mouse, menuKey, open as buttons } from './computer.js?v=20261231g';
import * as said from './path.js?v=20261231g';
import { Vector3, Group } from '../vendor/three.min.js';

const $ = id => document.getElementById(id), KEY = 'gotf-fan-ch1f', portrait = who => `<i class="head" style="background-image:url(img/heads/${who}.png)"></i>`;
// the checking panel. Players never see it. It's there if the address ends in ?admin, and away from GitHub Pages (where an address can't always carry that) if you tap the title seven times
let ADMIN = /[?&#]admin\b/.test(location.search + location.hash); const PRIVATE = !/github\.io$/.test(location.hostname); try { if (PRIVATE && localStorage.getItem('gotf-fan-admin')) ADMIN = true; } catch { }
const STEP = .55, SPEED = 3.3, R = .26, view = createScene($('view'));

// ---------- state
const S = { ch: 1, mode: 'title', sea: 0, dock: -2, dockOn: false, well: 3.9, wellOn: false, wellT: 0, surge: 0, tide: 0, fade: 0, dark: 0, done: {}, quest: '', mole: 0, dead: 0, wave: null, epi: 0, hide: -1, brake: false, pan: 0, check: 0, arm: 0, handle: false, sweep: 0, safe: 0, a: 0, h: 0, met: {}, heard: {}, busy: false, looks: 0 };
const P = { x: 10.5, z: 133.8, y: 3, face: 1.57, walk: 0, moving: 0, push: 0, carry: null };
// where a save puts you back, in order: [x, z, reach, what to do next]
const CHECKS = [[10.8, 133.9, 0, 'square'], [13.4, 93, 1.2, 'square'], [43.4, 92.6, 1.9, 'city'], [44.5, 71.5, 1.8, 'harbour'], [30.5, 56, 2.2, 'officer'], [30.5, 44.4, 1.6, 'gap'], [31, 34, 1.6, 'dock'], [17, 30, 3, 'cause'], [45.5, 296.5, 0, 'mole'], [8.5, 227, 0, 'mole'], [13.5, 209.6, 0, 'rock'],
  [11.5, 168.4, 1.5, 't0'], [11.5, 336.6, 0, 'tw'], [31.5, 168.4, 1.5, 't1'], [50.5, 167.4, 1.5, 't2'], [12.5, 192.6, 1.2, 't3'], [33.5, 340.3, 0, 't5'], [40, 187.6, 1.5, 't4']];
const ROCK = 10, FOOT = 11, SHAFT = 12, GEAR = 13, KEEPER = 14, LENS = 15, SHADE = 16, LAMP = 17;
const areaAt = (x, z) => { const r = roomOf(x, z); return r === 'foot' || r === 'gear' || r === 'keeper' ? 'tower' : r; };
const solid = new Set(LEVEL.props.map(p => p[0] + ',' + p[1])), key = (x, z) => Math.floor(x) + ',' + Math.floor(z);
for (const s of ['43,75', '26,30', '29,129', '8,122', '15,123', '15,122', '15,124', '8,125', '22,128', '21,128', '23,128', '24,128', '6,132', '6,133', '6,134', '6,135', '7,132', '7,133', '7,134', '7,135', '30,169', '37,164', '48,163', '33,169', '15,164', '13,333', '12,333', '9,327']) solid.add(s);
for (const [x, z] of LEVEL.crowd) solid.add(key(x, z));
const crates = LEVEL.crates.map(c => ({ home: c, set: c.set, x: c.x, z: c.z, y: cell(c.x, c.z).h, t: 0, m: crateMesh() })); crates.forEach(c => view.S.add(c.m));
{ // Martin
  const g = new Group(), m = extra('man2'), { mesh, box, slab, K } = kit; m.matrixAutoUpdate = false; m.matrix.makeBasis(new Vector3(0, 0, 1.08), new Vector3(1.08, 0, 0), new Vector3(0, 1.08, 0)); m.arm.rotation.x = .5; g.add(m); const rug = mesh(slab(1.42, 1.5, .34, .56, .7), 0x1d2b4a, K.cloth, .98, .07, 0, g); for (const [x, c] of [[.42, 0xd8c8a0], [.56, 0x8a2f2c], [1.42, 0xd8c8a0], [1.56, 0x8a2f2c]]) mesh(box(.07, .37, .66), c, K.cloth, x, .07, 0, g); mesh(box(.44, .2, .62), 0xe6dcc4, K.cloth, 2.12, -.02, 0, g); const c2 = crateMesh(); c2.position.set(.88, -1.12, 0); g.add(c2); for (const z of [-.12, .12]) { mesh(box(.12, .3, .15), 0x1c1816, 0, -.5, -.86, .62 + z, g); mesh(box(.2, .1, .15), 0x1c1816, 0, -.45, -.98, .62 + z, g); }
  g.position.set(42.62, 3.62, 75.5); view.S.add(g); g.onBeforeRender = null; view.martin = { g, rug };
}
const hero = person('priest'); view.S.add(hero);
const cast = [['woman', 14.7, 95.4, -2.4], ['soldier', 33.5, 92.4, -1.7], ['beggar', 43.6, 83.6, 1.2], ['protester', 45.4, 78.4, 2.6], ['officer', 30.5, 47.6, .5], ['woman', 28.6, 48.7, 1.1]].map(([k, x, z, r]) => { const g = person(k); g.position.set(x, cell(x | 0, z | 0).h, z); g.rotation.y = r; if (k === 'beggar') g.scale.y *= .62; view.S.add(g); solid.add(key(x, z)); return { x, z, g, r, look: 0, ph: 0, mv: 0 }; });
const walkers = LEVEL.walkers.map(([k, v, x0, z0, x1, z1], i) => { const g = person(k); view.S.add(g); return { g, v, a: [x0, z0], b: [x1, z1], x: x0 + (x1 - x0) * .3 * i, z: z0 + (z1 - z0) * .4, to: 1, wait: 0, face: 0, look: 0, ph: i, mv: 0 }; });

// anything put off until later is forgotten if he has been moved somewhere else in the meantime
let gen = 0; const wait = (ms, f) => { const g = gen; setTimeout(() => { if (g === gen) f(); }, ms); };
// ---------- things you can act on
const goIn = v => { const c = cast[0]; c.gone = v; c.go = null; c.x = 14.7; c.z = 95.4; c.g.position.set(14.7, 3, 95.4); if (v) solid.delete(key(14.7, 95.4)); else solid.add(key(14.7, 95.4)); };
const once = (id, x, z, then) => [{ x, z, label: 'Talk', when: () => !S.met[id], go: () => talk(id, () => { S.met[id] = 1; then?.(); save(); }) }, { x, z, label: 'Talk', when: () => S.met[id], go: () => say([{ t: X.AGAIN[id], who: id }]) }];
// stop, and see it through his own eyes. eye, at = where he stands and what he is looking at
const see = (x, z, r, eye, at, fov, face, extra = {}) => ({ x, z, r, label: 'Look', go: () => gaze({ eye, at, fov, face, ...extra }), ...extra.spot });
const look = (id, x, z, label = 'Look', r) => ({ x, z, r, label, go: () => say(X.LOOK[id]) });
const SPOTS = [
  once('visitor', 14.7, 95.4, () => { cast[0].go = [[13.6, 94.3], [12.75, 93]]; })[0], ...once('soldier', 33.5, 92.4), ...once('beggar', 43.6, 83.6), ...once('protester', 45.4, 78.4), ...once('officer', 30.5, 47.6, () => { openRoad(); fx.play('scrape', .3, .8); fx.play('wood', .3, 1); quest(); }),
  look('martin', 43.9, 76.3, 'Look', 1.5),
  { x: 28.6, z: 48.7, label: 'Talk', go: () => say([{ t: X.AGAIN.onlooker, who: 'onlooker' }]) },
  ...once('riot', 0, 0).map(o => ({ label: o.label, when: o.when, go: o.go, r: 2, get x() { return walkers[2].x; }, get z() { return walkers[2].z; } })),
  look('stall', 36.4, 53.6, 'The stall'), see(31.4, 54.4, 2, [30.4, 3.5, 59.6], [29.3, 3.6, 52.4], 64, 0, { then: 'trawler' }), see(49.6, 51.4, 1.5, [49.6, 3.4, 51.4], [13.2, 11.7, 4.2], 9.5, 0, { round: 1, then: 'scope' }),
  look('notes', 13.2, 92.9), see(18.5, 91.5, 2, [19.5, 5, 93.35], [18.3, 5.85, 91.5], 58, 0, { then: 'angel' }), look('bench', 22.5, 87.5), look('van', 30.6, 91.4, 'Look', 2), look('screens', 42.3, 67.8, 'Look', 2), look('chair', 40.5, 60.4), look('boat', 33.6, 28.5, 'Look', 2), look('nets', 18.5, 32.5), look('nets', 12.5, 32.5), see(17.5, 24.8, 1.6, [16.4, 3.2, 24.9], [13.1, 7.2, 3.6], 48),
  { x: 26.5, z: 30.5, label: () => S.dockOn ? 'Drain dock' : 'Flood dock', go: () => { S.dockOn = !S.dockOn; fx.play('ratchet', 0, .8, 6); setTimeout(() => fx.play('suck', -.3, .8), 700); if (S.dockOn) say(X.TOWER.dockw); } },
  { x: 14.6, z: 24.6, label: 'Megaphone', when: () => !S.met.horn, go: () => { S.met.horn = 1; view.horn.visible = true; say(X.LOOK.horn); save(); } },
  { x: 11.4, z: 31, r: 1.7, label: 'Through the gate', when: () => S.met.officer, go: () => travel(8, X.TOWER.gate) }, { x: 11.4, z: 31, r: 1.7, label: 'Look', when: () => !S.met.officer, go: () => say(X.LOOK.gate) },
  { x: 13, z: 207.4, r: 1.9, label: 'Go in', go: () => travel(FOOT, null) }, look('keepout', 43.5, 294.4, 'The notice', 1.7),
  // the tower
  { x: 15.3, z: 164.9, r: 2.3, label: () => S.wellOn || view.area() !== 'tower' ? null : 'Open the valve', go: () => { if (S.wellOn) return; S.wellOn = true; S.wellT = 0; fx.play('ratchet', 0, 1, 7); setTimeout(() => { fx.play('gears', 0, .7); fx.play('crash', -.4, .4); }, 800); goal(goalNow()); say(X.TOWER.wheel); } },
  { x: 5.6, z: 162, r: 1.7, label: 'Climb', when: () => P.y > 6, go: () => travel(SHAFT, X.TOWER.up0) },
  { x: 13.5, z: 333.4, r: 2.1, label: () => S.brake ? 'Let go the brake' : 'Haul on the brake', go: () => { S.brake = !S.brake; fx.play('ratchet', 0, 1, S.brake ? 9 : 2, .08); fx.play('chain', -.3, 1); if (S.brake) setTimeout(() => fx.play('metal', 0, .9, 260), 700); save(); } },
  { x: 15.5, z: 326.9, r: 1.7, label: 'Climb', when: () => P.y > 9, go: () => travel(GEAR, X.TOWER.upw) },
  { x: 30.4, z: 168.6, label: 'Turn the crank', when: () => P.z > 166, go: () => turnArm() },
  { x: 25.7, z: 164.2, label: 'Take the handle', when: () => !S.handle, go: () => { S.handle = true; fx.play('metal', 0, .9, 420); say(X.TOWER.handle); goal(goalNow()); save(); } },
  { x: 37, z: 164, label: 'Turn the crank', when: () => P.x > 34.5, go: () => { if (S.handle) turnArm(); else { say(X.TOWER.nohandle); } } },
  { x: 31.5, z: 158.4, r: 1.7, label: 'Climb', when: () => P.z < 160, go: () => travel(KEEPER, X.TOWER.up1) },
  look('cups', 50.5, 164.4, 'The table', 1.6), look('photo', 48.9, 159.4, 'A photograph'), look('log', 47, 164.5, 'The log'), look('bed', 48.4, 160.6, 'The bed', 1.2), look('window', 50.6, 158.9, 'The window'),
  { x: 52.2, z: 160.2, r: 1.6, label: 'Climb', go: () => travel(LENS, X.TOWER.up2) }, { x: 18, z: 187.6, r: 1.7, label: 'Climb', when: () => view.area() === 'lens', go: () => travel(SHADE, X.TOWER.up5) }, { x: 42.3, z: 334, r: 1.7, label: 'Climb', when: () => P.x > 40 && view.area() === 'shade', go: () => travel(LAMP, X.TOWER.up3) },
  { x: 33.2, z: 184.9, r: 2, label: 'Speak to him', when: () => !S.epi, go: () => talk('thomas', alone) },
    { get x() { return P.x; }, get z() { return P.z; }, label: 'Look out', when: () => S.epi >= 3 && S.epi < 6 && onDeck(), go: () => { const first = S.epi === 3; gaze({ eye: [0, 10.6, .15], at: [-1, 5.2, -40], fov: 62, wide: 1.5, stage: 'lookout', sea: .3, lines: first ? X.AFTER.rail : null, back: () => { S.epi = 4; } }); } },
  { x: 36.5, z: 188.6, r: 2.8, label: 'Wind the lamp', when: () => S.epi === 4 && !onDeck(), go: () => { S.epi = 6; fx.play('ratchet', 0, 1, 14, .13); say(X.AFTER.wind, going, true); } },
  { x: 41, z: 188.6, r: 2.4, label: 'Climb down', when: () => S.epi === 7, go: () => down() },
];
const ROAD = [28, 29, 30, 31, 32, 33].map(x => x + ',46'), shutKeys = ROAD.filter(k => solid.has(k)), shutPose = view.barriers.map(b => [b.visible, b.rotation.y]);
function openRoad() { ROAD.forEach(k => solid.delete(k)); view.barriers.forEach((b, i) => { if (i > 1 && i < 5) b.visible = false; else b.rotation.y = i < 2 ? .5 : -.5; }); [28, 29, 33].forEach(x => solid.add(x + ',46')); }
function closeRoad() { ROAD.forEach(k => solid.delete(k)); shutKeys.forEach(k => solid.add(k)); view.barriers.forEach((b, i) => { [b.visible, b.rotation.y] = shutPose[i]; }); }
// The bridge is an elbow: it always joins two neighbouring sides. 0 near, 1 right, 2 far, 3 left.
const SIDES = [[31, 165, 31, 166], [33, 163, 34, 163], [31, 160, 31, 161], [28, 163, 29, 163]];
function setArm() { SIDES.forEach((s, i) => { const on = i === S.arm % 4 || i === (S.arm + 1) % 4; fill(...s, on ? 7 : -3, on ? 'boards' : 'sea'); }); }
function turnArm() { S.arm++; setArm(); audio.grind(); save(); }

// The weight room: whatever is on one pan lifts the other. A crate weighs two, a priest one. The brake winds them level.
function balance(dt) {
  const on = (o, w) => PANS.map(([x0, z0, x1, z1]) => { const x = Math.floor(o.x), z = Math.floor(o.z); return x >= x0 && x <= x1 && z >= z0 && z <= z1 ? w : 0; }), sum = [0, 0]; for (const c of crates) if (c.set === 'shaft') on(c, 2).forEach((w, i) => { sum[i] += w; }); if (view.area() === 'shaft') on(P, 1).forEach((w, i) => { sum[i] += w; });
  const want = S.brake ? 0 : Math.max(-3, Math.min(3, sum[0] - sum[1])) * .5, d = want - S.pan, v = Math.min(Math.abs(d), dt * 1.15) * Math.sign(d); if (Math.abs(d) > .02 && Math.abs(v) > 0) { S.creak = (S.creak || 0) - dt; if (S.creak <= 0) { S.creak = .42; if (view.area() === 'shaft') fx.play(Math.random() < .4 ? 'creak' : 'chain', Math.random() * .8 - .4, .4, .7); } } S.pan += v;
  PANS.forEach((p, i) => { const h = 8 + (i ? S.pan : -S.pan); fill(...p, h, 'pan'); view.pans[i].position.y = h; }); view.lever.rotation.z += ((S.brake ? -.75 : .75) - view.lever.rotation.z) * Math.min(1, dt * 8);
}
// ---------- ground and water
const within = (d, x, z) => x >= d.x0 && x < d.x1 && z >= d.z0 && z < d.z1, inWell = (x, z) => within(LEVEL.well, x, z) || (z > 155 && z < 171 && x < 19);
const mole = breakwater({ S, P, view, audio, fx, shake: v => { quake = Math.max(quake, v); }, washed: () => die('sea', () => { place(STOPS[S.mole], P.face); mole.reset(); }, X.TOWER.washed), reached: i => { S.check = Math.max(S.check, i > 10 ? 10 : i > 7 ? 9 : 8); goal(goalNow()); save(); if (i === 11 && !S.met.shut) { S.met.shut = 1; wait(700, () => S.mode === 'play' && shutBehind()); } } });
let quake = 0;
const waterAt = (x, z) => S.ch > 1 ? two.wetAt(x, z) : within(LEVEL.dock, x, z) ? S.dock : inWell(x, z) ? S.well : S.sea;
const crateAt = (x, z) => crates.find(c => !c.lost && c.x === x && c.z === z);
let two = null; // whichever chapter after the first is being played: chapter2.js, chapter3.js
let surface = (x, z) => { const q = S.ch > 1 && two?.ground(x, z); if (q) return q; x = Math.floor(x); z = Math.floor(z); const c = crateAt(x, z); return c ? c.y + 1 : cell(x, z).h; };
// out on the water the drifting jetty counts as ground
const ground = surface; surface = (x, z) => { const h = ground(x, z); if (z < 200) return h; return Math.max(h, mole.deckAt(x, z)); };
const ROUND = [[LEVEL.lighthouse.x, LEVEL.lighthouse.z, LEVEL.lighthouse.r + .45], [LEVEL.light2.x, LEVEL.light2.z, LEVEL.lighthouse.r + .45], [12.5, 186.5, 2.15], [36.5, 186.5, 2.05], [52.7, 158.9, .75], [33.5, 331.5, 2.6], [53.5, 331.5, 2.75], [50.5, 163.5, 1.15], [31.5, 163.5, .62], [10, 129.5, .7], [10, 138.5, .7], ...LEVEL.pillars.map(p => [p.x, p.z, .74]), ...LIGHTS.shade.pillars.map(p => [p.x, p.z, .74]), [32.6, 184.1, .5]];
// furniture that does not fill its tile neatly: [x0, z0, x1, z1]
const RECTS = [[14.7, 324, 16.3, 326.3], [6.5, 132.3, 7.95, 135.7], [7.8, 124.6, 8.95, 125.8], [14.75, 122.35, 15.9, 124.5], [8, 122, 9.15, 122.8], [28.95, 129.1, 30.05, 129.75], [20.9, 127.6, 24.1, 129.12], [10.7, 24.7, 13.3, 29.3], [32.4, 27.5, 35, 29.4], [15, 164, 18, 165], [18.5, 186.7, 20.6, 188.5], [30.7, 155, 32.3, 157.85], [48.6, 157.8, 49, 160.2], [35, 50, 36.05, 54],
  ...LEVEL.props.filter(p => p[2] === 'bench').map(([x, z]) => [x + .15, z - .35, x + .85, z + 1.35]), ...LEVEL.pews.flatMap(x => [[x + .15, 130, x + .9, 133.06], [x + .15, 134.94, x + .9, 138.16]])];
const inRect = (x, z) => RECTS.some(([a, b, c, d]) => Math.hypot(x - Math.max(a, Math.min(c, x)), z - Math.max(b, Math.min(d, z))) < R - .02);
// nobody can be walked through, unless the chapter says that the crowd is meant to give way
const inScene = g => { for (; g; g = g.parent) { if (!g.visible) return false; if (g === view.S) return true; } return false; };
const bodies = (x, z) => FOLK.some(g => { if (g === hero || g.self || !g.parent) return false; const q = g.position, o = g.parent.position; const X = q.x + o.x, Z = q.z + o.z, a = Math.hypot(x - X, z - Z); return a < .5 && Math.abs(q.y + o.y - P.y) < 1.2 && a < Math.hypot(P.x - X, P.z - Z) && inScene(g); });
function canStand(x, z) {
  if (S.ch > 1 && (two.block(x, z) || !two.jostle?.() && bodies(x, z))) return false;
  if (inRect(x, z) && !inRect(P.x, P.z)) return false;
  const base = P.y, wade = inWell(x, z) ? .8 : S.ch > 1 ? two.wade || .5 : .3;
  for (const [a, b] of [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]]) {
    const i = Math.floor(x + a), j = Math.floor(z + b), h = surface(x + a, z + b);
    if (j > 200 && mole.fallen(i, j)) continue;
    if (cell(i, j).solid || solid.has(i + ',' + j)) return false;
    if (Math.abs(h - base) > STEP + (a || b ? .06 : 0)) return false;
    if (waterAt(i, j) - h > wade) return false; if (h < -2 && j > 200) return false;
  }
  if (z > 175 && z < 198 && x > 25) { const q = Math.hypot(x - 36.5, z - 186.5); if (q > 8.95 || q > 5.85 && q < 7.05 && !(S.epi >= 2 && Math.abs(x - 36.5) < .5 && z > 186.5)) return false; }
  if (z > 312 && z < 354 && x > 46 && Math.hypot(x - 53.5, z - 331.5) > 4.2) return false;
  if (z < 118 && walkers.some(w => { const d = Math.hypot(x - w.x, z - w.z); return d < .66 && d < Math.hypot(P.x - w.x, P.z - w.z); })) return false;
  return !ROUND.some(([a, b, r]) => Math.hypot(x - a, z - b) < r);
}

function pushable() { // the crate you are facing, if it can go anywhere
  if (P.carry || S.mode !== 'play') return null; const fx = Math.sin(P.face), fz = Math.cos(P.face), [ax, az] = Math.abs(fx) > Math.abs(fz) ? [Math.sign(fx), 0] : [0, Math.sign(fz)], px = Math.floor(P.x), pz = Math.floor(P.z), c = crateAt(px + ax, pz + az);
  if (!c || c === crates[2] || c.float || c.t > 0 || P.y - c.y > .35 || c.y - P.y > .6) return null; if ((ax ? (ax > 0 ? px + 1 - P.x : P.x - px) : (az > 0 ? pz + 1 - P.z : P.z - pz)) > .62) return null;
  const nx = c.x + ax, nz = c.z + az, to = cell(nx, nz); if (to.solid || solid.has(nx + ',' + nz) || crateAt(nx, nz) || to.h > c.y + .05) return null;
  if (pz > 118 && to.t === 'sea') return null; if (c.set === 'shade' && (ax || nz < 326 || nz > 336)) return null; if (c.set === 'church' && (az >= 0 || c.z <= 125)) return null; // indoors a crate stays indoors
  return { c, ax, az };
}
// and the other way: the same crate, with somewhere behind him to step back to
function pullable() {
  if (P.carry || S.mode !== 'play') return null; const fx = Math.sin(P.face), fz = Math.cos(P.face), [ax, az] = Math.abs(fx) > Math.abs(fz) ? [Math.sign(fx), 0] : [0, Math.sign(fz)], px = Math.floor(P.x), pz = Math.floor(P.z), c = crateAt(px + ax, pz + az);
  if (!c || c === crates[2] || c.set === 'church' || c.float || c.lost || c.t > 0 || Math.abs(P.y - c.y) > .3) return null; if ((ax ? (ax > 0 ? px + 1 - P.x : P.x - px) : (az > 0 ? pz + 1 - P.z : P.z - pz)) > .62) return null; if (c.set === 'shade' && (ax || pz < 326 || pz > 336)) return null;
  const to = cell(px, pz), bx = P.x - ax, bz = P.z - az; if (solid.has(key(P.x, P.z)) || to.h > c.y + .05 || Math.abs(surface(bx, bz) - P.y) > .3 || crateAt(Math.floor(bx), Math.floor(bz)) || !canStand(bx, bz) || !canStand(P.x - ax * .5, P.z - az * .5)) return null;
  return { c, ax, az, back: 1 };
}
function push(q) { const { c, ax, az } = q; if (q.back) { c.fx = c.x; c.fz = c.z; c.x -= ax; c.z -= az; c.t = 1; fx.play('scrape', 0, .8, .9); P.face = Math.atan2(ax, az); P.shove = null; P.tug = c; P.carry = { x: P.x, z: P.z, ax: -ax, az: -az, t: 0, back: 1 }; saveSoon = .5; return; } c.fx = c.x; c.fz = c.z; c.x += ax; c.z += az; c.t = 1; fx.play('scrape', 0, .85); P.face = Math.atan2(ax, az); P.shove = c; P.carry = { x: P.x, z: P.z, ax, az, t: 0 }; saveSoon = .5; if (c.set === 'church') goal(goalNow()); }
let holding = false, saveSoon = 0; const held = () => holding || keys.KeyE || keys.Space || M.pushing(); let hauling = false; const tugging = () => hauling || keys.KeyQ;
function moveCrates(dt) {
  for (const c of crates) {
    if (c.lost) { c.lost -= dt; if (c.lost <= 0) { const h = c.home; if (Math.hypot(P.x - h.x - .5, P.z - h.z - .5) > 1.2) resetCrate(c); else c.lost = .5; } c.m.position.y -= dt * 1.5; continue; }
    if (c.t > 0) { c.t = Math.max(0, c.t - dt / .3); if (!c.t && c.set === 'street' && cell(c.x, c.z).t === 'sea') { c.lost = 1.6; fx.play('splash', 0, 1.8); fx.play('thud', 0, .5); say(X.TOWER.lost); continue; } }
    const g = cell(c.x, c.z).h, w = waterAt(c.x, c.z) - .45, y = Math.max(g, w);
    if (c.t < .4) { const wet = w > g; c.y += (y - c.y) * Math.min(1, dt * (wet ? 9 : 12)); if (Math.abs(y - c.y) < .005) c.y = y; c.float = wet; }
    const k = c.t, bob = c.float ? Math.sin(performance.now() / 700 + c.x) * .03 : 0;
    c.m.position.set((c.fx ?? c.x) * k + c.x * (1 - k) + .5, c.y + bob, (c.fz ?? c.z) * k + c.z * (1 - k) + .5); c.m.rotation.z = bob;
  }
}
function resetCrate(c) { Object.assign(c, { x: c.home.x, z: c.home.z, fx: undefined, fz: undefined, t: 0, lost: 0 }); c.y = cell(c.x, c.z).h; }
function puzzleHere() { if (S.ch > 1) return null; const { x, z } = P, r = roomOf(x, z), at = i => [r, CHECKS[i]]; if (S.epi) return null; if (r === 'lens') return at(LENS); if (r === 'shade') return at(SHADE); if (r === 'shaft') return at(SHAFT); if (r === 'foot') return ['well', CHECKS[FOOT]]; if (r === 'gear') return at(GEAR); if (r === 'church') return z < 130 && x < 17 ? ['church', [11.5, 129.6]] : null; if (r === 'mole') return ['mole', STOPS[S.mole]]; if (r !== 'out') return null;
  return z > 93.9 && x > 24.9 ? ['tow', [27, 98]] : z > 72 && z < 86 && x > 41 ? ['cart', [44.6, 79.5]] : z >= 36 && z < 46 && x < 34 ? ['street', [31, 44.5]] : z < 36 && z > 23.9 ? ['dock', x < 20 ? [17, 30] : [31, 34]] : null; }
const restart = () => S.ch > 1 ? two.puzzle?.() : puzzleHere() && resetPuzzle;
function resetPuzzle() { // puts back whatever belongs to the place you are in, and stands you at the start of it
  const q = puzzleHere(); if (!q) return; const [set, at] = q; if (set === 'dock') { S.dockOn = false; S.dock = -2; } if (set === 'well') { S.wellOn = false; S.well = 3.9; } if (set === 'gear') { S.arm = 0; S.handle = false; setArm(); } if (set === 'mole') mole.reset(); if (set === 'shaft') { S.brake = false; S.pan = 0; } if (set === 'lens' || set === 'shade') { S.safe = 0; S.hide = -1; S.sweep = -1.2; }
  P.carry = P.glide = P.shove = P.tug = null; crates.filter(c => c.set === set).forEach(resetCrate); place(at); goal(goalNow());
}
let mode0 = '', leave = null, come = null; // walking out of one place and into the next
function place([x, z], face) { come = null; hero.rotation.z = 0; P.x = x; P.z = z; P.y = surface(x, z); hero.position.set(x, P.y, z); if (face !== undefined) P.face = face; }

// ---------- input: a stick wherever the thumb lands, or keys
const keys = {}, stick = { id: null, x: 0, y: 0, ox: 0, oy: 0 };
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  if (e.ctrlKey || e.metaKey || e.altKey || !$('admin').hidden) return; if (/^(Arrow|Space|Enter|NumpadEnter)/.test(e.code)) e.preventDefault(); if (!/^(Shift|Tab)/.test(e.code)) by('keys');
  if (e.code === 'KeyR' && !e.repeat && !$('resetB').hidden && !buttons()) { $('resetB').onclick(); return; }
  if (e.code === 'Escape') { if (!e.repeat) back0(); return; } if (buttons()) { if (!e.repeat || e.code in { ArrowUp: 1, ArrowDown: 1 }) menuKey(e.code); return; }
  keys[e.code] = 1; if (e.repeat) return; document.activeElement?.blur?.(); if (/^(Arrow|Key[WASD]$)/.test(e.code)) M.stop();
  if (e.code === 'KeyQ') haul();
  const go = /^(Space|Enter|NumpadEnter|KeyE)$/.test(e.code); if (!go) return;
  if (S.mode === 'talk') advance(); else if (S.mode === 'read') { if (e.code === 'KeyE' && !document.body.classList.contains('walls') && !$('act').hidden && !$('act').classList.contains('self')) act(); else readOn(); } else if (S.mode === 'reel' || S.mode === 'scene') skipLine(); else act();
});
// Escape: out of whatever this is
function back0() { const v = id => !$(id).hidden; if (v('menu')) $('resume').onclick(); else if (['chapters', 'info', 'begin'].some(v)) document.querySelector('.sheet:not([hidden]) .back')?.click(); else if (S.mode === 'gaze') stepBack(); else if (S.mode === 'read' && document.body.classList.contains('walls') && !$('act').hidden) act(); else if (v('skip')) $('skip').click(); else if (S.mode === 'play' && !$('hud').hidden && !$('menuB').hidden) $('menuB').onclick(); }
// what he's being played with, so that the words on the screen can match
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches; let hand = ''; function by(k) { if (hand === k) return; hand = k; document.body.dataset.with = k; $('more').textContent = { touch: 'Tap', mouse: 'Click', keys: 'Space' }[k] + ' to continue'; } if (FINE) document.body.classList.add('pc');
addEventListener('pointerdown', e => by(e.pointerType === 'mouse' ? 'mouse' : 'touch'), true);
addEventListener('keyup', e => { keys[e.code] = 0; }); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; M.up(); });
const pad = $('pad');
pad.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && S.mode === 'play') { if (e.button) return; try { pad.setPointerCapture(e.pointerId); } catch { } M.down(e); return; } if (stick.id !== null) return; stick.id = e.pointerId; try { pad.setPointerCapture(e.pointerId); } catch { } stick.ox = e.clientX; stick.oy = e.clientY; stick.x = stick.y = 0; const s = $('stick'); s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.classList.add('on'); s.firstElementChild.style.transform = ''; });
pad.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') M.over(e); if (e.pointerId !== stick.id) return; let x = (e.clientX - stick.ox) / 46, y = (e.clientY - stick.oy) / 46; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick.x = x; stick.y = y; $('stick').firstElementChild.style.transform = `translate(${x * 40}px,${y * 40}px)`; });
const lift = e => { if (e.pointerType === 'mouse') M.up(); if (e.pointerId === stick.id) { stick.id = null; stick.x = stick.y = 0; $('stick').classList.remove('on'); } };
pad.addEventListener('pointerup', lift); pad.addEventListener('pointercancel', lift);
function input() {
  let x = stick.x + (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), y = stick.y + (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0);
  const l = Math.hypot(x, y); if (l < .18) return M.way() || [0, 0, 0]; if (M.going()) M.stop(); const m = Math.min(1, l); x /= l; y /= l; return [(x + y) * Math.SQRT1_2, (y - x) * Math.SQRT1_2, m];
}

// ---------- a thought comes a letter at a time, resting at the stops, and stays until it is tapped away
let ink = null; const CPS = 31, REST = { '.': 9, '?': 9, '!': 9, ':': 6, ',': 4, ';': 5 }, took = t => [...t].reduce((n, c, i) => n + (i < t.length - 1 && REST[c] || 1), 0) / CPS;
function write(el, t) { t = t.replaceAll('**', ''); const a = document.createElement('span'), b = document.createElement('span'); b.className = 'yet'; b.textContent = t; el.replaceChildren(a, b); el.classList.remove('done'); ink = { el, t, a, b, n: 0, c: 0 }; }
const written = () => !ink || ink.n >= ink.t.length;
function settleInk(k) { ink.n = k; ink.a.textContent = ink.t.slice(0, k); ink.b.textContent = ink.t.slice(k); if (k >= ink.t.length) ink.el.classList.add('done'); }
const MUMBLE = { on: (() => { try { return localStorage.getItem('gotf-fan-mumble') !== 'off'; } catch { return true; } })() };
function writing(dt) { if (written()) return; audio.murmur.follow(ink.n); ink.c += dt * CPS; let k = ink.n; for (; k < ink.t.length;) { const c = REST[ink.t[k - 1]] || 1; if (ink.c < c) break; ink.c -= c; k++; } if (k !== ink.n) settleInk(k); }
function tap() { if (!written()) { settleInk(ink.t.length); return; } if (shot) shotLine(); else if (S.mode === 'play' || S.mode === 'gaze') nextLine(); }
// things that happen in the middle of a thought. Each gives back how long it takes
const ACTS = { candles() { let n = 10; [0, 1350].forEach((ms, k) => { wait(ms + 200, () => fx.play('puff', .15, 1)); for (let i = 0; i < 5; i++) wait(ms + 330 + i * 95, () => view.setCandles(--n)); }); return 3.4; } };
// ---------- voices laid over play. Lines may be strings, { t, v } with a recording, or { film } for a filmed interlude
let queue = [], hold = 0, after = null;
function say(lines, then, story) { queue = lines.slice(); after = then || null; S.busy = !!story; hold = 0; nextLine(); }
function nextLine() {
  const l = queue.shift(), n = $('narr'); audio.hush();
  if (!l) { n.classList.remove('on'); hold = 0; S.busy = false; const f = after; after = null; f?.(); return; }
  if (l.film) { const rest = queue, f = after, b = S.busy; after = null; filmed(l.film, () => say(rest, f, b)); return; }
  if (l.do) { n.classList.remove('on'); hold = ACTS[l.do](); return; }
  if (typeof l === 'number') { n.classList.remove('on'); hold = l; return; } // a silence
  const t = l.t || l; n.dataset.who = l.who && X.NAMES[l.who] || ''; write(n, l.who ? `“${t}”` : t); n.classList.add('on'); hold = S.busy ? 1e9 : took(t) + (l.who ? 1.5 + t.length * .032 : 3.6 + t.length * .055); audio.voice(l.v); if (!l.v && MUMBLE.on) { const w = l.who || whose(t); if (w) audio.murmur.start(w, l.who ? `“${t}”` : t, CPS, !l.who); } fx.cue(t, 0);
}
say.going = () => queue.length > 0 || hold > 0; say.more = lines => { if (queue.length || hold > 0) queue.push(...lines); else say(lines); }; // after whatever is being said
const goal = t => { $('todo').textContent = t || ''; };
const has = id => S.done[id], left = q => X.BEATS.filter(b => b.quest === q && !has(b.id)), QS = ['door', 'goodbye', 'voice', 'leave'];
const inChurch = () => S.check === 0, stage = () => QS.find(q => left(q).length), hymns = () => crates[0].z > 125;
const questNow = () => S.ch > 1 ? 'two' : inChurch() ? stage() || 'leave' : S.met.officer ? 'thomas' : 'sea';
function quest() { // names the part you are on; the priest says why, once, in passing
  if (S.ch > 1) { const t = two.quest(); $('quest').textContent = t; $('goal').hidden = !t; goal(two.goal()); return; } const q = questNow(), [t, why] = X.QUESTS[q]; $('quest').textContent = t; goal(goalNow()); if (S.quest !== q) { S.quest = q; if (!S.met['q' + q]) { S.met['q' + q] = 1; if (!why) { } else if (hold <= 0 && !queue.length) say([why]); else queue.push(why); } }
}
function goalNow() {
  if (S.ch > 1) return two.goal();
  if (inChurch()) { const q = stage(), l = left(q); return q === 'goodbye' ? l.map(b => b.todo).join(' ') : q === 'voice' && l.length === 1 ? X.GOAL['voice_' + l[0].id] : X.GOAL[q] || l[0]?.todo || ''; }
  const k = CHECKS[S.check][3]; if (k === 't1' && S.handle) return X.GOAL.t1b;
  if (S.check === 3 && S.met.vista && P.z < 58 || S.check === 4) return S.met.officer ? X.GOAL.gap : P.x < 34 && P.z > 53 ? X.GOAL.quay : X.GOAL.officer; return X.GOAL[k];
}

// ---------- his own eyes. Drag, or use the keys, to turn your head; tap, or press the button, to step back
let eyes = null;
function gaze(g) {
  if (g.area) { g = { ...g, keep: { area: view.area(), sea: S.sea } }; view.setArea(g.area); S.room = g.area; g.before?.(); }
  if (g.stage) { const o = p => p.map((v, i) => v + ORIGIN[i]); g = { ...g, eye: o(g.eye), at: o(g.at), keep: { area: view.area(), sea: S.sea } }; view.setArea('@' + g.stage); S.sea = g.sea; }
  const d = Math.hypot(g.at[0] - g.eye[0], g.at[2] - g.eye[2]); eyes = { ...g, t: 0, yaw: Math.atan2(g.at[0] - g.eye[0], g.at[2] - g.eye[2]), pitch: Math.atan2(g.at[1] - g.eye[1], d), y: 0, p: 0 };
  S.mode = 'gaze'; queue = []; hold = 0; after = null; $('narr').classList.remove('on'); $('goal').hidden = true; $('menuB').hidden = true; $('act').hidden = false; $('act').textContent = 'Step back'; document.body.classList.toggle('scope', !!g.round); S.fade = 0; set = { hide: 1, ...(g.stage ? { stage: g.stage, t: 0, v: g.v } : {}) }; if (g.stage) cam.set(g.eye[0], 1, g.eye[2] - 24); gazing(0); if (g.lines) say(g.lines);
}
function gazing(dt) {
  const e = eyes; e.t += dt; e.tick?.(e.t, set); if (e.stage) { set.t = e.t; S.sea = e.sea + Math.sin(e.t * .7) * .05; if ((e.gust = (e.gust || 0) - dt) < 0) { e.gust = 9 + Math.random() * 6; fx.play('crash', Math.random() - .5, .16); } } const x = stick.x + (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), y = stick.y + (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0), w = e.fov / 60;
  const l = Math.min(1, dt * 3.2); e.y += (Math.max(-1, Math.min(1, x)) * .62 * w * (e.wide || 1) - e.y) * l; e.p += (Math.max(-1, Math.min(1, -y)) * .4 * w - e.p) * l;
  const a = e.yaw - e.y + Math.sin(e.t * .43) * .012 * w, b = e.pitch + e.p + Math.sin(e.t * .61) * .008 * w, Y = e.eye[1] + Math.sin(e.t * 1.5) * .018; lens = { p: [e.eye[0], Y, e.eye[2]], t: [e.eye[0] + Math.sin(a) * Math.cos(b) * 9, Y + Math.sin(b) * 9, e.eye[2] + Math.cos(a) * Math.cos(b) * 9], fov: e.fov * (innerWidth > innerHeight ? .82 : 1) };
}
function stepBack() { if (!eyes || eyes.t < .4) return; const k = eyes.then, { keep, back } = eyes; eyes = lens = set = null; S.room = ''; if (keep) { view.setArea(keep.area); S.sea = keep.sea; queue = []; hold = 0; $('narr').classList.remove('on'); } back?.(); S.mode = 'play'; S.fade = 0; document.body.classList.remove('scope'); $('goal').hidden = $('menuB').hidden = false; stick.x = stick.y = 0; snap(); if (k && !S.met['saw' + k]) { S.met['saw' + k] = 1; say(X.LOOK[k]); save(); } }
// ---------- the camera leaves the priest for a moment
let shot = null;
function scene(list, then) { shot = { list, i: -1, then }; S.mode = 'scene'; $('hud').hidden = true; $('skip').hidden = false; shotNext(); }
function shotNext() { const s = shot; s.i++; const a = s.list[s.i]; if (!a) { endShot(); return; } a.do?.(); s.cam = a.cam; s.l = 0; s.wait = a.pause ?? 1.3; $('narr').classList.remove('on'); }
// In films and cutscenes the words arrive whole. Only what he says to himself is typed
function plain(el, t) { ink = null; const s = document.createElement('span'); s.append(...t.split('**').map((p, i) => { if (!(i % 2)) return p; const b = document.createElement('b'); b.textContent = p; return b; })); el.replaceChildren(s); el.classList.remove('done'); } const LONG = t => 2.4 + t.length * .056;
// a line in a film, if somebody's saying it
let vox = -1; const aloud = (t, who) => { audio.murmur.stop(); vox = -1; const w = who || whose(t); if (!w || !MUMBLE.on) return; audio.murmur.start(w, t, 26, !who); vox = 0; };
function shotLine() { const s = shot, a = s.list[s.i], q = a.lines?.[s.l++], l = q?.t || q; if (!l) { shotNext(); return; } $('narr').dataset.who = ''; plain($('narr'), l); $('narr').classList.add('on'); s.wait = LONG(l); audio.voice(q.v); aloud(l, q.who); fx.cue(l, 0); }
function endShot(jump) { const s = shot; if (jump) s.list.slice(s.i + 1).forEach(a => a.do?.()); shot = null; $('narr').classList.remove('on'); $('skip').hidden = true; $('hud').hidden = false; S.mode = 'play'; S.surge = 0; s.then?.(); }
// ---------- filmed interludes: the camera comes down off its crane and stands in the street
let reel = null; const mixv = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
function filmed(list, then, dark) { reel = { list, i: -1, then, dark, keep: { area: view.area(), at: [P.x, P.z], y: P.y, face: P.face, sea: S.sea, tide: S.tide, fade: S.fade } }; if (view.thomas) view.thomas.visible = false; $('black').style.opacity = 1; reelNext(); }
function reelNext() {
  const r = reel, e = r.list[++r.i]; if (!e) { reelEnd(); return; }
  const s = r.s = SHOTS[e.shot]; document.body.classList.add('oil'); r.lines = e.lines; r.l = 0; r.t = 0; r.next = .9; r.len = 1.5 + (e.hold || 0) + e.lines.reduce((n, l) => n + LONG(l.t || l), 0); if (e.hold && !e.lines.length) r.next = r.len - .1; for (const [t, ...q] of e.fx || []) wait((t < 0 ? r.len + t : t) * 1000, () => reel === r && r.s === s && fx.play(...q)); r.over = 0;
  S.mode = 'reel'; S.busy = false; queue = []; hold = 0; $('narr').classList.remove('on'); $('hud').hidden = true; $('skip').hidden = $('cap').hidden = false; $('cap').textContent = ''; $('black').style.opacity = 1; audio.hush();
  view.setArea(s.area); S.sea = s.sea ? s.sea[0] : 0; S.wave = null; S.surge = 0; if (s.area === 'mole') mole.drift(.016); if (s.at) place(s.at, s.face ?? 0); S.fade = 1; lens = s.a; set = s.set ? { ...s.set } : {}; if (s.set?.key) set.key = s.set.key; s.look ? cam.set(...s.look) : cam.set(P.x, P.y, P.z); if (s.prep || two.C.film) two.prep(s.prep ? e.shot : ''); if (s.mood) view.setMood(s.mood); if (s.horn !== undefined) view.horn.visible = s.horn; view.setCandles(s.candles ?? (S.ch > 1 ? 0 : S.done.candles ? 0 : 10));
}
function reelEnd() {
  const r = reel, k = r.keep; reel = lens = set = null; document.body.classList.remove('oil'); if (two.C.film) two.prep(''); $('cap').hidden = $('skip').hidden = true; $('cap').textContent = ''; audio.hush(); S.mode = 'play';
  if (!r.dark) { view.setArea(k.area); S.tide = k.tide; S.sea = k.sea; place(k.at, k.face); P.y = k.y; S.fade = 0; $('hud').hidden = false; $('black').style.opacity = 0; if (view.thomas) view.thomas.visible = true; snap(); } r.then?.();
}
function reeling(dt) {
  const r = reel, s = r.s; r.t += dt; const k = Math.min(1, r.t / r.len), e = k * k * (3 - 2 * k) * .6 + k * .4; lens = { p: mixv(s.a.p, s.b.p, e), t: mixv(s.a.t, s.b.t, e), fov: s.a.fov + ((s.b.fov || s.a.fov) - s.a.fov) * e };
  if (s.sea) { S.sea = s.sea[0] + (s.sea[1] - s.sea[0]) * k; if (s.area === 'mole') mole.drift(dt); }
  if (s.stage) set.t = r.t; if (s.move) for (const n in s.move) set[n] = s.move[n][0] + (s.move[n][1] - s.move[n][0]) * (s.fall ? k ** 3.2 : k);
  if (r.t >= r.next) { const l = r.lines[r.l]; if (l && r.l < r.lines.length) { const t = l.t || l; r.l++; plain($('cap'), t); r.next = r.t + LONG(t); audio.voice(l.v); aloud(t, l.who); fx.cue(t, 0); } else if (audio.reading()) r.next = r.t + .25; else r.over += dt; }
  $('black').style.opacity = Math.max(0, 1 - r.t / .6, r.over / .45); if (r.over >= .45) reelNext();
}
// one shot held behind a conversation, for as long as they stay on the subject. The picture sits above the words
// Thomas puts down his cloth, crosses the room, and goes out by the door. It shuts behind him
let exit = null, wasOut = false; const onDeck = () => P.z > 175 && P.z < 198 && P.x > 25 && Math.hypot(P.x - 36.5, P.z - 186.5) > 6.9;
const WAY = [[32.2, 187.4], [34.2, 190.7], [36.5, 191.9], [36.5, 194.3], [34.8, 195], [31.8, 194.1], [29.4, 191.4]];
function walkOut(then) { const g = view.thomas; exit = { then, i: 0, x: g.position.x, z: g.position.z, ph: 0, end: 0 }; S.mode = 'exit'; $('talk').hidden = true; }
let framed = false; // the gold frame stays up while a film waits for you to press something
function leaving(dt) {
  const e = exit, g = view.thomas, w = WAY[e.i]; if (!w || e.skip) { g.visible = false; if ((e.end += dt) > .7 || e.skip) { exit = null; S.mode = 'talk'; e.then(); } return; }
  const dx = w[0] - e.x, dz = w[1] - e.z, L = Math.hypot(dx, dz), v = Math.min(L, dt * 1.7); if (L < .08) { e.i++; return; } e.x += dx / L * v; e.z += dz / L * v; const was = Math.floor(e.ph / Math.PI); e.ph += v * Math.PI / .62; if (Math.floor(e.ph / Math.PI) !== was) fx.step(e.i > 3 ? 'deck' : 'floor', false, e.i > 4 ? .35 : .8);
  let a = Math.atan2(dx, dz) - g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); g.rotation.y += a * Math.min(1, dt * 7); g.position.set(e.x, 16, e.z); gait(g, e.ph, .8, performance.now() / 1000, 0, 0, 0); P.face = Math.atan2(e.x - P.x, e.z - P.z);
}
function hatch(dt) { // the door out to the deck: it opens for whoever is going through it
  const near1 = S.epi >= 2 && S.mode === 'play' && Math.hypot(P.x - 36.5, P.z - 193) < 2.1, open = exit ? exit.i >= 2 && exit.i < 5 : near1, h = view.hatch; if (open !== !!S.hatch) { S.hatch = open; fx.play('door', .1, open ? .8 : 1); } h.rotation.y += ((open ? 1.95 : 0) - h.rotation.y) * Math.min(1, dt * 4.5);
  const o = onDeck(); if (o !== wasOut) { wasOut = o; audio.place(o ? 'gallery' : 'lamp'); if (o && S.epi === 2) { S.epi = 3; wait(2700, () => fx.play('far', -.45, 1)); } }
}
let still = null;
function backdrop(n) {
  if (!n) { if (!still) return; const k = still.keep; still = lens = set = null; document.body.classList.remove('oil'); view.setArea(k.area); S.sea = k.sea; S.fade = 0; snap(); return; }
  const s = SHOTS[n]; still = { s, t: 0, keep: still?.keep || { area: view.area(), sea: S.sea } }; view.setArea(s.area); set = { ...s.set, t: 0 }; cam.set(...s.look); S.fade = 0; document.body.classList.add('oil'); backdropping(0);
}
function backdropping(dt) { const { s } = still, t = still.t += dt, k = 1 - Math.exp(-t / (s.len * .45)); lens = { p: mixv(s.a.p, s.b.p, k), t: mixv(s.a.t, s.b.t, k), fov: s.a.fov + (s.b.fov - s.a.fov) * k, up: Math.min(.75, 1 - $('say').getBoundingClientRect().top / innerHeight) }; set.t = t; S.sea = s.sea[0] + (s.sea[1] - s.sea[0]) * k; }
function skipLine() { if (reel) { const r = reel; if (r.l < r.lines.length && r.l) r.next = r.t; else reelNext(); return; } if (shot) tap(); }
$('skip').onclick = e => { e.stopPropagation(); if (reel) reelEnd(); else if (shot) endShot(true); else two.skip?.(); };
$('cap').addEventListener('click', skipLine); $('narr').addEventListener('click', () => S.mode === 'read' ? readOn() : tap()); $('view').addEventListener('click', () => { if (S.mode === 'read') readOn(); else if (S.mode === 'reel') skipLine(); else if (exit) exit.skip = 1; }); $('pad').addEventListener('click', () => { if (S.mode === 'read') readOn(); else if (S.mode === 'reel') skipLine(); else if (exit) exit.skip = 1; });

// ---------- talking heads
let T = null;
function talk(id, then) { S.mode = 'talk'; queue = []; hold = 0; after = null; S.busy = false; $('narr').classList.remove('on'); T = { id, s: X.TALK[id], i: -1, then, chars: 0, text: '', hard: [], rate: 36 }; $('faceR').innerHTML = ''; $('faceL').innerHTML = portrait(S.face || S.as || 'priest'); $('talk').classList.remove('over'); $('talk').hidden = false; $('hud').hidden = true; if (MUMBLE.on) new Set(T.s.map(e => e[0])).forEach(audio.murmur.ready); advance(); }
function advance() {
  if (!T || T.hold > 0 || $('choices').children.length) return;
  if (T.chars < T.text.length) { T.chars = T.text.length; T.rest = 0; shown(); audio.murmur.skip(); return; }
  for (; ;) {
    const e = T.s[++T.i];
    if (!e) { const f = T.then; T = null; audio.hush(); $('talk').hidden = true; backdrop(null); $('talk').classList.remove('over'); S.mode = 'play'; $('hud').hidden = false; f?.(); return; }
    if (e.if && !S.met[e.if] || e.unless && S.met[e.unless]) continue; if (e.goto) { T.i = T.s.findIndex(k => k.label === e.goto); continue; }
    if (e.label) continue; if (e.tag) { S.met[e.tag] = 1; continue; } if (e.wait) { T.hold = e.wait; T.text = ''; T.chars = 0; T.hard = []; $('line').textContent = ''; $('name').textContent = ''; $('talk').dataset.who = 'i'; $('more').hidden = true; audio.hush(); return; } if (e.slow) { T.rate = 15; continue; }
    if ('show' in e) { backdrop(e.show); if (e.show) $('talk').classList.add('over'); else $('talk').classList.remove('over'); continue; }
    if (e.leave) { T.gone = true; $('faceR').innerHTML = ''; walkOut(() => { $('talk').hidden = false; advance(); }); return; }
    if (e.choices) { $('more').hidden = true; $('choices').replaceChildren(...e.choices.filter(q => !q[3] || S.met[q[3]]).map(([t, to, tag]) => { const b = document.createElement('button'); b.textContent = t; b.onclick = ev => { ev.stopPropagation(); $('choices').replaceChildren(); said.note(T.id, t); T.i = T.s.findIndex(k => k.label === to); T.chars = T.text.length; advance(); }; return b; })); speaker(S.as || 'priest'); return; }
    line(...e); return;
  }
}
// Six frames to a head: mouth shut, a little open, open; and the same again with the eyes closed.
const BREATH = { '.': .24, '?': .28, '!': .24, ',': .1, ';': .16, ':': .16, '…': .3 }; // where somebody talking would stop for a moment
const FACE = { L: { blink: 2, m: 0 }, R: { blink: 3.4, m: 0 } }; let beatM = 0;
const VOWEL = /[aeiouyAEIOUY0-9]/, SHUT = /[mbpMBP\s.,?!:;…’]/;
function faces(dt) { // they blink when they like. The one speaking moves his mouth with the letters, and shuts it at a stop
  const who = $('talk').dataset.who, busy = T.chars < T.text.length && !(T.rest > .05 && !audio.murmur.busy()) || audio.reading() || audio.murmur.busy(); beatM -= dt; const step = beatM <= 0; if (step) beatM = .085 + Math.random() * .035;
  for (const k of ['L', 'R']) { const h = $('face' + k).firstElementChild, f = FACE[k]; if (!h) continue; f.blink -= dt; if (f.blink < -.13) f.blink = Math.random() < .14 ? .16 : 2 + Math.random() * 4;
    if (who !== k.toLowerCase() || !busy) f.m = 0; else if (step) { const c = T.text[Math.min(T.text.length - 1, T.chars | 0)]; f.m = T.chars < T.text.length ? (SHUT.test(c) ? 0 : VOWEL.test(c) ? (Math.random() < .6 ? 2 : 1) : 1) : [0, 1, 2, 1][Math.random() * 4 | 0]; }
    const n = f.m + (f.blink < 0 ? 3 : 0); if (h.n !== n) { h.n = n; h.style.backgroundPositionX = n * 20 + '%'; } }
}
function speaker(w) { const me = w === (S.as || 'priest'), inner = w === 'inner'; $('talk').dataset.who = me ? 'l' : inner ? 'i' : 'r'; $('name').textContent = X.NAMES[w]; if (!me && !inner && !T.gone && !$('talk').classList.contains('over')) { const f = $('faceR'); if (f.dataset.w !== w || !f.firstElementChild) { f.dataset.w = w; f.innerHTML = portrait(w); } } }
// **word** in the script is said harder: brighter, and he takes a breath after it
function stress(t) { let out = '', at; const hard = []; t.split('**').forEach((p, i) => { at = out.length; out += p; if (i % 2) hard.push([at, out.length]); }); return [out, hard]; }
function shown() { const n = T.chars | 0, el = $('line'), bits = []; let at = 0; for (const [a, b] of T.hard) { if (a >= n) break; bits.push(T.text.slice(at, a)); const e = document.createElement('b'); e.textContent = T.text.slice(a, Math.min(b, n)); bits.push(e); at = Math.min(b, n); } bits.push(T.text.slice(at, n)); el.replaceChildren(...bits); }
function line(w, t, v) { speaker(w); [t, T.hard] = stress(t); T.rest = 0; T.text = t; T.chars = 0; $('line').textContent = ''; $('more').hidden = false; audio.voice(v); if (!v && MUMBLE.on) audio.murmur.start(w, t, T.rate); fx.cue(t, t.length / T.rate); }
$('talk').addEventListener('click', advance);

// ---------- hiding from the light
const inLight = () => LIGHTS[view.area()], CRATE = 90; // whatever number a pillar has, the screen on runners is 90
const screens = () => crates.filter(c => c.set === view.area()), covers = L => [...L.pillars, ...screens().map(c => ({ x: c.m.position.x, z: c.m.position.z, crate: 1 }))];
const tuck = i => { const L = inLight(), p = i === CRATE ? covers(L).at(-1) : L.pillars[i], a = Math.atan2(p.z - L.z, p.x - L.x), r = Math.hypot(p.x - L.x, p.z - L.z) + (p.crate ? 1.02 : .82); return [L.x + Math.cos(a) * r, L.z + Math.sin(a) * r]; };
function hide(i, now) { const L = inLight(), [x, z] = tuck(i); S.hide = S.safe = i; P.face = Math.atan2(x - L.x, z - L.z); if (now) place([x, z]); else P.glide = { x: P.x, z: P.z, tx: x, tz: z, t: 0 }; goal(goalNow()); fx.play('cloth', 0, 2.4); fx.play('stone', 0, .5); }
const nearPillar = () => { const L = inLight(); if (!L || S.hide >= 0 || Math.hypot(P.x - L.out[0], P.z - L.out[1]) < 1.35) return -1; let b = 1.45, k = -1; covers(L).forEach((p, i) => { const n = p.crate ? CRATE : i, [x, z] = tuck(n), d = Math.hypot(P.x - x, P.z - z); if (d < b) { b = d; k = n; } }); return k; };

// ---------- when it goes wrong. The world goes black, and you are back where you were last safe.
let last0 = 0;
function die(how, back, lines) {
  if (S.mode !== 'play') return; if (S.god) { if (how === 'sea' && surface(P.x, P.z) < -1.6) { back(); snap(); } return; } S.mode = 'dead'; S.dead = 0; S.died = { how, back, lines, done: 0 }; P.carry = P.glide = null; queue = []; hold = 0; after = null; $('narr').classList.remove('on'); $('hud').hidden = true; audio.hush();
  if (how === 'light') { S.flash = 1; fx.play('whoosh', 0, 1.6); fx.play('squeal', 0, 1.4); } else { fx.play('splash', 0, 2.4); fx.play('crash', 0, .8); audio.under(true); view.burst(P.x, Math.max(0, S.sea), P.z, 30, 1.4); quake = .4; }
}
function dying(dt) {
  const d = S.died; S.dead += dt; const t = S.dead; $('black').style.opacity = t < .3 ? 0 : t < .55 ? (t - .3) / .25 : t < 1.75 ? 1 : Math.max(0, 1 - (t - 1.75) / .5);
  if (d.how === 'sea' && !d.done) { P.x += dt * 1.9; P.z += dt * 1.9; hero.position.x = P.x; hero.position.z = P.z; hero.position.y -= dt * 1.7; hero.rotation.z += dt * 2.2; }
  if (t > 1.3 && !d.done) { d.done = 1; hero.rotation.z = 0; S.flash = 0; S.wave = null; d.back(); snap(); audio.under(false); S.fade = 1; }
  if (t > 1.8) { S.mode = 'play'; $('hud').hidden = false; P.stun = .25; if (d.lines && last0++ % 2 === 0) say([d.lines[(last0 >> 1) % d.lines.length]]); goal(goalNow()); }
}

// ---------- acting
let near = null;
function act() { if (S.mode === 'read') { if (document.body.classList.contains('walls') && performance.now() - (act.at || 0) < 700) return; two.stop(); return; } if (S.mode === 'gaze') { stepBack(); return; } if (S.mode !== 'play') return; if (S.busy) { tap(); return; } near?.go(); }
$('act').addEventListener('pointerdown', e => { if (near?.push) { holding = true; act(); } }); $('pull').addEventListener('pointerdown', () => { hauling = true; haul(); }); $('pull').addEventListener('click', e => { if (!e.detail) haul(); }); const haul = () => { if (S.mode !== 'play' || S.busy) return; const q = pullable(); if (q) push(q); }; addEventListener('pointerup', () => { holding = hauling = false; }); addEventListener('pointercancel', () => { holding = hauling = false; });
$('act').addEventListener('click', e => { if (near?.push && e.detail) return; if (P.carry && e.detail) return; act(); });
function beatSpots() { if (view.area() !== 'church') return []; const q = stage(), l = left(q), s = (q === 'leave' ? l.slice(0, 1) : l).map(b => ({ x: b.at[0], z: b.at[1], r: b.r || 1.8, label: b.label, go: () => runBeat(b) })); if (q !== 'door') X.BEATS.filter(b => !b.quest && !has(b.id)).forEach(b => s.push({ x: b.at[0], z: b.at[1], r: b.r || 1.8, label: b.label, go: () => runBeat(b) })); if (q === 'goodbye' || q === 'voice') s.push({ x: 30.6, z: 133.6, r: 1.4, label: 'The door', go: () => say(X.NOTYET) }); return s; }
function runBeat(b) { say(b.lines, () => { S.done[b.id] = 1; if (b.id === 'leave') { travel(1, null); return; } if (b.id === 'radio' || b.id === 'tv') fx.play('click', -.3, 1.8); quest(); save(); }, true); }
// every pillar he could get behind, for the mouse
const pillars = () => { const L = inLight(); return L ? covers(L).map((p, i) => { const n = p.crate ? CRATE : i, [x, z] = tuck(n); return { x, z, r: 1.3, label: 'Hide', when: () => S.hide !== n, go: () => hide(n) }; }) : []; }, inReach = () => S.ch > 1 ? two.spots() : [...beatSpots(), ...SPOTS];
const M = mouse({ S, P, view, surface: (x, z) => surface(x, z), stand: canStand, crateAt, crates, pushable: () => pushable(), spots: () => [...inReach(), ...pillars()], folk: () => { const o = []; for (const g of FOLK) { if (g === hero || !g.parent || !inScene(g)) continue; const p = g.position, q = g.parent.position; if (Math.hypot(p.x + q.x - P.x, p.z + q.z - P.z) < 26) o.push({ x: p.x + q.x, y: p.y + q.y, z: p.z + q.z }); } return o; }, act: () => act(), near: () => near, holding: () => holding || !!P.carry || !!P.glide, tap, pad: $('pad'), locked: () => S.ch > 1 && !!two.locked() });
function findNear() {
  near = null; const a = $('act'); let t = ''; if (P.tug && tugging()) { a.hidden = true; $('pull').hidden = false; return; }
  if ((P.carry || P.shove) && holding) { a.hidden = false; a.textContent = 'Push'; $('pull').hidden = true; return; } // it mustn't vanish from under his thumb
  const pu = pushable(), hp = nearPillar(); if (S.busy) t = 'Next'; else if (pu) { near = { push: 1, go: () => push(pu) }; t = 'Push'; } else if (hp >= 0) { near = { go: () => hide(hp) }; t = 'Hide'; } else { let b = 1.9; for (const s of inReach()) { if (!s || s.when && !s.when()) continue; const l = typeof s.label === 'function' ? s.label() : s.label; if (!l) continue; const d = Math.hypot(P.x - s.x, P.z - s.z) * 1.5 / (s.r || 1.5); if (d < b) { b = d; near = s; t = l; } } }
  a.hidden = !t; if (t && a.textContent !== t) a.textContent = t; $('pull').hidden = S.busy || !(P.tug && tugging()) && !pullable();
}
// through a door or up a stair
function travel(i, lines) { S.mode = 'fade'; S.dark = 1; audio.steps(i === 8 ? 'metal' : i === SHAFT || i === LAMP || i === SHADE ? 'metal' : i > FOOT ? 'wood' : 'stone'); if (i === 8) fx.play('gate', 0, 1); const c = CHECKS[i]; wait(900, () => arrive(i, c, lines)); }
let glance = null; // he looks at something for a moment when he comes in. It's over as soon as he moves
function arrive(i, c, lines) { S.check = Math.max(S.check, i); view.setArea(areaAt(c[0], c[1])); audio.place(view.area()); place(c, i === 1 ? 1.57 : i >= SHAFT ? Math.PI : -2.4); S.hide = -1; P.glide = null; if (i === 8) { S.mole = 0; mole.reset(); } if (i === LENS || i === SHADE) { S.safe = 0; S.sweep = -1.2; } if (i === SHAFT) { S.brake = false; S.pan = 0; } const set = { [FOOT]: 'well', [SHAFT]: 'shaft', [SHADE]: 'shade' }[i]; if (set) crates.filter(q => q.set === set).forEach(resetCrate); if (i === FOOT) { S.wellOn = false; S.well = 3.9; } snap(); if (i === FOOT) glance = { at: [7.2, 7.4, 163.4], t: 0 }; S.dark = 0; S.mode = 'play'; if (lines) say(lines); quest(); save(); }
// through a door that is only a door
function step2(a, at, face, then) { S.mode = 'fade'; S.dark = 1; audio.steps(false); wait(800, () => { view.setArea(a); audio.place(a); place(at, face); snap(); S.dark = 0; S.mode = 'play'; then(); }); }

// ---------- saving
const KEYS = { 1: KEY, 2: 'gotf-fan-ch2', 3: 'gotf-fan-ch3', 4: 'gotf-fan-ch4', 5: 'gotf-fan-ch5', 6: 'gotf-fan-ch6', 7: 'gotf-fan-ch7' };
function save() { got(); if (S.ch > 1) { try { if (two.C.check < (S.ch === 4 ? 11 : S.ch >= 5 ? 10 : 7)) localStorage.setItem(KEYS[S.ch], JSON.stringify({ ...two.data(), at: Date.now() })); } catch { } return; } try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), check: S.check, done: S.done, met: S.met, heard: S.heard, dockOn: S.dockOn, mole: S.mole, arm: S.arm, handle: S.handle, a: S.a, h: S.h, v: 2, crates: crates.map(c => c.lost || /well|shaft|shade/.test(c.set) ? [c.home.x, c.home.z] : [c.x, c.z]) })); } catch { } }
function load() { try { return Object.values(KEYS).map(k => JSON.parse(localStorage.getItem(k))).filter(Boolean).sort((a, b) => (b.at || 0) - (a.at || 0))[0] || null; } catch { return null; } }
function restore(d) {
  S.ch = d.ch || 1; two = CH[S.ch] || CH[2]; for (const n in CH) if (+n !== S.ch) { CH[n].C.film = ''; CH[n].frame(0, 0); } fx.engine(0, 1); if (S.ch > 1) { Object.assign(S, { met: d.met || {}, heard: d.heard || {}, epi: 0, hide: -1 }); P.carry = P.glide = null; view.fall(true); two.restore(S.ch === 4 && d.at && d.v !== 2 ? { ...d, old: 1 } : d); return; }
  S.hide = -1; S.safe = 0; S.sweep = -1.2; S.brake = false; S.pan = 0; S.wellOn = false; P.carry = P.glide = null; exit = null; view.setCandles(d.done?.candles ? 0 : 10); goIn(!!d.met?.visitor);
  Object.assign(S, { check: Math.min(CHECKS.length - 1, d.check | 0), done: d.done || {}, met: d.met || {}, heard: d.heard || {}, dockOn: !!d.dockOn, mole: d.mole | 0, epi: 0, arm: d.arm | 0, handle: !!d.handle, a: d.a | 0, h: d.h | 0 }); S.dock = S.dockOn ? 0 : -2;
  if (S.met.officer) openRoad(); else closeRoad(); view.fall(!!S.met.vista); view.horn.visible = !!S.met.horn; setArm(); view.arm.rotation.y = S.arm * Math.PI / 2;
  S.well = 3.9; crates.forEach((c, i) => { resetCrate(c); const q = d.crates?.[i]; if (q && (d.v || c.set !== 'dock')) { c.x = q[0]; c.z = q[1]; c.y = Math.max(cell(c.x, c.z).h, waterAt(c.x, c.z) - .45); } });
  const c = S.check === 8 || S.check === 9 ? STOPS[S.mole] : CHECKS[S.check]; mole.reset(); view.setArea(areaAt(c[0], c[1])); place(c); quest();
}

// ---------- the loop
const cam = new Vector3(15, 3, 9), want = new Vector3(); let washed = 0, dazed = 0, knock = 0;
const snap = () => { cam.set(P.x - .5, P.y, P.z - .5); };
const vista = () => { const V = X.VISTA; S.met.vista = 1; scene([{ cam: [40, 2, 61], lines: V.crowd }, { cam: [45, 1, 51], pause: 3.4, lines: V.waves, do: () => { S.surge = 1; fx.play("crash", .3, .7); } }, { cam: [44, 3, 26], lines: V.cliff, do: () => { S.surge = .4; } }, { cam: [42.5, 2.5, 25], pause: 6.8, lines: V.fall, do: () => { view.fall(); fx.play('collapse', .3, 1); setTimeout(() => { quake = .5; }, 2950); } }, { cam: [14, 8, 5], pause: 2.4, lines: V.light, do: () => { S.surge = 0; } }], () => { goal(goalNow()); save(); }); };
// going from one place to another he walks out as it goes dark, and is still walking when it comes up again
function crossing() {
  const was = mode0, now = S.mode; mode0 = now; if (come && now !== 'play') { P.x = come.x; P.z = come.z; P.y = come.y; come = null; }
  if (now === 'fade' && S.dark) { const d = near && near.x !== undefined && Math.hypot(near.x - P.x, near.z - P.z); leave = was === 'play' && near && d < 3 && near.label !== 'Let go the brake' ? { a: d > .35 ? Math.atan2(near.x - P.x, near.z - P.z) : P.face, d: d + .8, up: near.label === 'Climb' || near.label === 'Go up' ? 1 : 0 } : null; return; }
  if (was !== 'fade' || now !== 'play') return; const doors = leave; leave = null; if (S.dead || S.hide >= 0) return; const w = wayIn(P.x, P.z), q = w || (doors ? { x: P.x - Math.sin(P.face) * 1.5, z: P.z - Math.cos(P.face) * 1.5, down: 0 } : null); if (!q) return;
  if (!w) for (let i = 1; i < 6; i++) if (!canStand(P.x + (q.x - P.x) * i / 5, P.z + (q.z - P.z) * i / 5) || Math.abs(surface(q.x, q.z) - P.y) > .3) return;
  const d = Math.hypot(P.x - q.x, P.z - q.z); come = { x: P.x, z: P.z, y: P.y, x0: q.x, z0: q.z, y0: P.y - q.down, t: 0, T: d / 2.3 + q.down * .35, face: Math.atan2(P.x - q.x, P.z - q.z) }; P.x = q.x; P.z = q.z; P.y = come.y0; P.face = come.face;
}
function walkOver(dt) { // true while his feet are doing it for him
  if (leave && S.mode === 'fade') { const v = Math.min(leave.d, dt * 2.2); leave.d -= v; P.x += Math.sin(leave.a) * v; P.z += Math.cos(leave.a) * v; P.y += leave.up * dt * .9; let da = leave.a - P.face; P.face += Math.atan2(Math.sin(da), Math.cos(da)) * Math.min(1, dt * 12); return v > 0 || leave.up; }
  if (!come) return false; const c = come; c.t = Math.min(1, c.t + dt / c.T); P.x = c.x0 + (c.x - c.x0) * c.t; P.z = c.z0 + (c.z - c.z0) * c.t; P.y = c.y0 + (c.y - c.y0) * Math.min(1, c.t * 1.5); P.face = c.face; if (c.t >= 1) come = null; return true;
}
function step(dt) {
  if (S.mode !== mode0) crossing(); const over = walkOver(dt);
  const play = S.mode === 'play'; S.fade += ((S.mode === 'end' && !S.oil || S.dark ? 0 : 1) - S.fade) * Math.min(1, dt * (S.mode === 'end' ? 9 : S.dark ? 5 : 2.4)); let speed = 0; P.pushing = 0;
  resetting(); M.tick(dt); if (!play && !$('pull').hidden) $('pull').hidden = true; if (play) {
    if (over) speed = .7; else if (S.ch > 1 && two.locked() && !P.glide) { const m = 0; speed = m; } else if (P.carry) { const c = P.carry; c.t = Math.min(1, c.t + dt / .3); P.x = c.x + c.ax * c.t; P.z = c.z + c.az * c.t; P.y = surface(P.x, P.z); speed = .75; P.pushing = c.back ? -1 : 1; if (c.t >= 1) P.carry = null; }
    else if (P.glide) { const g = P.glide; g.t = Math.min(1, g.t + dt / .24); P.x = g.x + (g.tx - g.x) * g.t; P.z = g.z + (g.tz - g.z) * g.t; P.y = surface(P.x, P.z); speed = .5; if (g.t >= 1) P.glide = null; }
    else {
      const area0 = view.area(), [dx, dz, m] = P.shove && held() || P.tug && tugging() ? [0, 0, 0] : input(); if (P.tug && !P.tug.t) { const q = tugging() && pullable(); if (q?.c === P.tug) push(q); else P.tug = null; } if (P.shove && !P.shove.t) { const q = held() && pushable(); if (q?.c === P.shove) push(q); else P.shove = null; } if (S.hide >= 0 && m > .45) { S.hide = -1; goal(goalNow()); }
      P.stun = Math.max(0, (P.stun || 0) - dt); if (m && S.hide < 0 && !P.stun) {
        const w = Math.atan2(dx, dz); let da = w - P.face; da = Math.atan2(Math.sin(da), Math.cos(da)); P.face += da * Math.min(1, dt * 12);
        const v = SPEED * (S.fast ? 2 : 1) * (P.sack ? .74 : 1) * (S.ch > 1 && two.pace ? two.pace() : 1) * m * dt * (waterAt(P.x | 0, P.z | 0) > P.y + .03 ? .65 : 1); let ok = 0;
        if (canStand(P.x + dx * v, P.z + dz * v)) { P.x += dx * v; P.z += dz * v; ok = 1; } else if (canStand(P.x + dx * v, P.z)) { P.x += dx * v; ok = Math.abs(dx); } else if (canStand(P.x, P.z + dz * v)) { P.z += dz * v; ok = Math.abs(dz); } else if (area0 === 'mole') { const hx = P.x | 0, hz = P.z | 0, r = mole.raftAt(P.x, P.z), cx = r ? (r.k === 'car' && Math.abs(P.x - r.x) > .74 ? r.x + Math.sign(P.x - r.x) * 1.05 : r.x) : hx + .5, cz = r ? r.z : hz + .5; P.x += (cx - P.x) * Math.min(1, dt * 5); P.z += (cz - P.z) * Math.min(1, dt * 5); }
        if (ok < .35) for (const [px, pz] of Math.abs(dx) > Math.abs(dz) ? [[0, 1], [0, -1]] : [[1, 0], [-1, 0]]) { // caught on a corner: slip round it
          const ux = Math.abs(dx) > Math.abs(dz) ? Math.sign(dx) : 0, uz = ux ? 0 : Math.sign(dz); if (canStand(P.x + px * .3 + ux * .12, P.z + pz * .3 + uz * .12) && canStand(P.x + px * v, P.z + pz * v)) { P.x += px * v * .8; P.z += pz * v * .8; ok = .7; break; } }
        speed = ok * m; P.y = surface(P.x, P.z);
      } else { const y = surface(P.x, P.z); if (Math.abs(y - P.y) < 1) P.y = y; }
    }
    const area = view.area();
    if (area === 'church' && !S.done.door && !S.busy && (knock -= dt) < 0) { knock = 5.5; audio.knock(); }
    // the sea draws back, then comes all at once
    if (S.ch > 1) two.step(dt); else if (area === 'mole') mole.update(dt); else { S.sea += (0 - S.sea) * Math.min(1, dt * 3); S.surge = 0; S.wave = null; }
    audio.surge(S.surge);
    // the foot of the tower fills
    if (S.wellOn) { S.wellT += dt; if (S.wellT > 3) S.well = Math.min(5.6, S.well + dt * .42); if (area === 'tower' && inWell(P.x, P.z) && S.well - P.y > .95) die('sea', () => { S.wellOn = false; S.well = 3.9; crates.filter(c => c.set === 'well').forEach(c => { c.y = cell(c.x, c.z).h; }); place(CHECKS[FOOT]); }, X.TOWER.well); }
    // the light goes round
    const L = LIGHTS[area];
    if (L) {
      S.sweep -= dt * L.speed; const ax = P.x - L.x, az = P.z - L.z, a = Math.atan2(az, ax), r = Math.hypot(ax, az), off = q => Math.abs(Math.atan2(Math.sin(q), Math.cos(q))); let d = 9; for (let i = 0; i < L.beams; i++) d = Math.min(d, off(S.sweep + i * Math.PI - a));
      const hid = S.hide >= 0 || covers(L).some(p => { const pr = Math.hypot(p.x - L.x, p.z - L.z), pa = Math.atan2(p.z - L.z, p.x - L.x); return r > pr && off(a - pa) * r < (p.crate ? .7 : .62); });
      if (d < .17 && !hid) die('light', () => { hide(S.safe, true); S.sweep -= .5; }, X.TOWER.dazzle);
    }
    if (area === 'out' && (S.check === 3 || S.check === 4)) goal(goalNow());
    if (saveSoon && (saveSoon -= dt) <= 0) { saveSoon = 0; save(); }
    if (S.ch === 1) for (let i = S.check + 1; i < 8; i++) if (Math.hypot(P.x - CHECKS[i][0], P.z - CHECKS[i][1]) < CHECKS[i][2] && i <= S.check + 2) { if (i === 5 && !S.met.officer) continue; S.check = i; goal(goalNow()); save(); if (i === 7 && !S.met.seven) { S.met.seven = 1; say([]); filmed(X.SEVEN, () => { goal(goalNow()); save(); }); } }
    if (area === 'out') { if (!S.met.vista && P.z < 63.9 && P.z > 58.9 && P.x > 33) vista(); if (P.z > 93 && P.x > 24.9 && P.x < 41 && S.check < 2) goal(X.GOAL[P.z > 94.9 ? 'tow' : 'tank']); else if (P.x > 29 && P.x < 35 && P.z > 87 && S.check < 2) goal(X.GOAL.tank); else if (P.x > 41.9 && P.z > 74 && P.z < 80) goal(X.GOAL.cart); }
    if (S.mode === 'play' && !S.busy) for (const n of S.ch > 1 ? two.story.NARRATION : X.NARRATION) if (!S.heard[n.id]) { const [a, b, c, d] = n.zone; if (P.x >= a && P.x < c + .01 && P.z >= b && P.z < d + .01) { if (hold > .6) break; S.heard[n.id] = 1; say(n.lines); break; } }
    findNear();
  }
  if (over && !play) speed = .7; if (S.mode === 'play' && S.ch > 1 && !play) findNear();
  if (reel && S.mode === 'reel') { const w = reel.s.walk; if (w) { P.x += w[0] * dt; P.z += w[1] * dt; P.y = surface(P.x, P.z); P.face = Math.atan2(w[0], w[1]); speed = .62; } reeling(dt); }
  if (S.mode === 'read') two.reading(dt);
  if (S.mode === 'dead') dying(dt); else if (S.dead) { S.dead = 0; $('black').style.opacity = 0; }
  balance(dt); if (vox >= 0 && (S.mode === 'reel' || S.mode === 'scene')) audio.murmur.follow(vox += dt * 26);
  if (S.mode === 'title') looking(dt); { const f = S.mode === 'read' && !!lens && !!set?.stage; if (f !== framed) { framed = f; document.body.classList.toggle('oil', f || S.mode === 'reel' || S.mode === 'end' && !!S.oil); } } writing(dt); shaking(dt); if (exit) leaving(dt); if (eyes) gazing(dt); if (still) backdropping(dt); if (shot && (shot.wait -= dt) <= 0) { if (audio.reading()) shot.wait = .25; else shotLine(); }
  S.dock += ((S.dockOn ? 0 : -2) - S.dock) * Math.min(1, dt * 1.1); if (S.dockOn && S.dock > -.01) S.dock = 0;
  moveCrates(dt); if ((S.mode === 'play' || S.mode === 'gaze') && hold > 0 && (hold -= dt) <= 0) { if (audio.reading()) hold = .25; else nextLine(); }
  if (T && T.chars < T.text.length && (T.rest = (T.rest || 0) - dt) <= 0) { const was = T.chars | 0; T.chars = Math.min(T.text.length, T.chars + dt * T.rate); for (const [, b] of T.hard) if (was < b && T.chars >= b) { T.chars = b; T.rest = b < T.text.length ? .42 : 0; } for (let i = was; i < (T.chars | 0); i++) { const c = BREATH[T.text[i]]; if (c && /[ ”’]/.test(T.text[i + 1] || '')) { T.chars = i + 1; T.rest = Math.max(T.rest, c); break; } } shown(); audio.murmur.follow(T.chars); } if (T?.hold > 0 && (T.hold -= dt) <= 0) { T.hold = 0; advance(); } if (T) faces(dt);
  S.flash = Math.max(0, (S.flash || 0) - dt * 1.4); $('flash').style.opacity = S.flash;
  view.arm.rotation.y += (S.arm * Math.PI / 2 - view.arm.rotation.y) * Math.min(1, dt * 3);
  // body
  P.moving += (speed - P.moving) * Math.min(1, dt * 10); P.walk += dt * 9.4 * Math.max(speed, P.moving * .4); const now = performance.now() / 1000, hid = S.hide >= 0 && !P.glide || two.low?.() ? 1 : 0; P.crouch = (P.crouch || 0) + (hid - (P.crouch || 0)) * Math.min(1, dt * 9);
  hero.visible = S.mode !== 'title' && !set?.hide; hero.position.x = P.x; hero.position.z = P.z; hero.position.y += (P.y - hero.position.y) * Math.min(1, dt * 14);
  let turn = P.face - hero.rotation.y; turn = Math.atan2(Math.sin(turn), Math.cos(turn)); hero.rotation.y += turn * Math.min(1, dt * 16);
  if (near && near.x !== undefined && P.moving < .2) { let a = Math.atan2(near.x - P.x, near.z - P.z) - P.face; a = Math.atan2(Math.sin(a), Math.cos(a)); P.want = Math.abs(a) < 1.7 ? Math.max(-1, Math.min(1, a)) : 0; } else P.want = P.moving > .2 ? 0 : hid ? Math.sin(now * .9) * .9 : Math.sin(now * .37) * Math.max(0, Math.sin(now * .61)) * .8;
  const beat = Math.floor(P.walk / Math.PI); if (beat !== P.beat) { if (P.beat !== undefined && P.moving > .3 && speed > .2 && (S.mode === 'play' || S.mode === 'scene')) { const f = P.z > 200 && mole.raftAt(P.x, P.z), c = cell(P.x | 0, P.z | 0); fx.step(f ? (f.k === 'car' ? 'tin' : 'wood') : crateAt(P.x | 0, P.z | 0) || roomOf(P.x, P.z) === 'keeper' ? 'wood' : roomOf(P.x, P.z) === 'gallery' ? 'metal' : c.t, !f && waterAt(P.x | 0, P.z | 0) > P.y + .03 || c.t === 'road', .8 * Math.min(1, P.moving + .2)); } P.beat = beat; }
  { const L = LIGHTS[view.area()]; fx.update(dt, { area: S.mode === 'title' ? 'out' : wasOut ? 'gallery' : view.area(), room: wasOut ? 'gallery' : roomOf(P.x, P.z), x: S.mode === 'title' || shot ? cam.x : P.x, z: S.mode === 'title' || shot ? cam.z : P.z, well: S.well, filling: S.wellOn && S.well < 5.58 && S.wellT > 1, radioOff: S.done.radio, tvOff: S.done.tv, stopped: S.epi > 0 && S.epi < 6, leaks: S.ch > 1 && S.mode === 'play' ? two.C.leaks || 0 : 0, hush: S.mode === 'menu' || S.mode === 'dead' || S.mode === 'end', beam: L && S.mode === 'play' ? (L.beams > 1 ? ((S.sweep - Math.atan2(P.z - L.z, P.x - L.x)) * 2) / 2 % Math.PI : S.sweep - Math.atan2(P.z - L.z, P.x - L.x)) : undefined }); }
  P.look = (P.look || 0) + (P.want - (P.look || 0)) * Math.min(1, dt * 5); gait(hero, P.walk, P.moving, now, P.look, P.pushing, P.crouch); swing(dt, now); two.frame(dt, now);
  if (view.area() === 'out') { cast.forEach((c, i) => { if (c.gone) { c.g.visible = false; return; } if (c.go) { const [x, z] = c.go[0], dx = x - c.x, dz = z - c.z, L = Math.hypot(dx, dz), v = Math.min(L, dt * 1.15); solid.delete(key(14.7, 95.4)); if (L < .06) { c.go.shift(); if (!c.go.length) { c.go = null; c.gone = 1; fx.play('door', -.3, .8); } } else { c.x += dx / L * v; c.z += dz / L * v; c.ph += v * Math.PI / .57; let a = Math.atan2(dx, dz) - c.g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); c.g.rotation.y += a * Math.min(1, dt * 6); c.g.position.set(c.x, 3, c.z); gait(c.g, c.ph, .55, now, 0, 0, 0); } c.g.visible = !set?.alone; return; } const d = Math.hypot(P.x - c.x, P.z - c.z); if (!(c.g.visible = d < 16 && !set?.alone)) return; let a = Math.atan2(P.x - c.x, P.z - c.z) - c.r; a = Math.atan2(Math.sin(a), Math.cos(a)); const w = d < 4 && Math.abs(a) < 1.9 ? Math.max(-1.1, Math.min(1.1, a)) : Math.sin(now * .4 + i * 2) * .5; c.look += (w - c.look) * Math.min(1, dt * 3.5); gait(c.g, 0, 0, now + i * 1.7, c.look, 0, 0); });
    for (const w of walkers) stroll(w, dt, now); } else { cast.forEach(c => { c.g.visible = false; }); walkers.forEach(w => { w.g.visible = false; }); }
  if (view.area() === 'lamp') { hatch(dt); const g = view.thomas; if (!exit) gait(g, 0, 0, now + 4, Math.sin(now * .3) * .35, 0, 0); g.arms[0].rotation.x = -.1; }
  view.valve.wheel.rotation.y += ((S.wellOn ? 9 : 0) - view.valve.wheel.rotation.y) * Math.min(1, dt * .9);
  view.wheel.rotation.y += ((S.dockOn ? 5 : 0) - view.wheel.rotation.y) * Math.min(1, dt * 1.5);
  if (S.mode === 'title') want.copy(cam); else if (still || set?.stage || S.mode === 'read') want.copy(cam); else if (shot) want.set(...shot.cam); else if (exit) want.set(34.9, 16, 190.2); else { const up = S.mode === 'talk' ? (innerHeight > innerWidth ? -1.6 : -.6) : areaAt(P.x, P.z) === 'lamp' ? (onDeck() ? .2 : 1.2) : view.area() === 'gold' ? 2.9 : view.area() === 'mole' && P.z < 214 && P.x < 26 ? 2.6 : .5; const p = come || P; want.set(p.x - up, p.y, p.z - up); if (P.x < 19 && view.area() === 'tower' && S.ch === 1) { const k = Math.min(.46, Math.max(0, (Math.hypot(P.x - 6, P.z - 162.5) - 1.5) * .09)); want.x += (6.4 - P.x) * k; want.z += (162.5 - P.z) * k; } if (view.area() === 'gallery') want.set(52.5 + (P.x - 53.5) * .5, 16, 334.5 + (P.z - 331.5) * .5); }
  if (glance) { glance.t += dt; if (S.mode !== 'play' && !S.dark || P.moving > .25 && glance.t > .3 || glance.t > 3) glance = null; else if (glance.t > .5) want.set(...glance.at); }
  const k = Math.min(1, dt * (shot ? 1.1 : glance ? 2 : 5)); cam.x += (want.x - cam.x) * k; cam.z += (want.z - cam.z) * k; cam.y += (want.y - cam.y) * Math.min(1, dt * (shot ? 1.1 : 4));
}
// ---------- how bodies move. Each foot is planted and stays planted while the body passes over it.
function leg(g, i, f, h, hip) { const d = Math.hypot(f, hip - h), L = Math.min(d, .998), k = 2 * Math.acos(L), a = Math.atan2(f, hip - h); g.legs[i].position.y = hip; g.legs[i].rotation.x = -(a + k / 2); g.knees[i].rotation.x = k; }
function gait(g, ph, mv, t, look, pushing, crouch) {
  const A = .5 * mv, k = g.kind, br = Math.sin(t * 1.7), shift = Math.sin(t * .55) * (1 - mv), hip = 1 - .012 - mv * (.06 + .045 * Math.cos(2 * ph)) - crouch * .36 - Math.abs(pushing) * .1;
  const foot = p => { p = ((p % 6.2832) + 6.2832) % 6.2832; if (p < Math.PI) return [A * (1 - 2 * p / Math.PI), 0]; const q = (p - Math.PI) / Math.PI, s = q * q * (3 - 2 * q); return [A * (2 * s - 1), Math.sin(Math.PI * q) * .2 * mv]; };
  for (const i of [0, 1]) { const [f, h] = foot(ph + i * Math.PI); leg(g, i, f + (i ? .05 : -.04) * (1 - mv) + crouch * .3 - pushing * .16 * (i ? 1 : -.4), h, hip); }
  const s = Math.cos(ph) * mv; g.body.position.y = hip - 1; g.body.position.x = shift * .03 + Math.sin(ph) * .016 * mv; g.body.rotation.set(pushing < 0 ? -.2 : pushing ? .34 : mv * .05 - crouch * .1, -s * .13, shift * .028 - Math.sin(ph) * .02 * mv); g.body.scale.y = 1 + br * .009 * (1 - mv);
  g.head.rotation.set(crouch * -.06 + br * .012 - (pushing ? pushing * .2 : 0), look + s * .13, 0);
  const w = Math.min(1, mv * 2), R0 = resting(g, t), H = R0 || HOLD[k] || HOLD.officer, free = R0 || k === 'woman' || k === 'soldier' ? w : 0; // people walk with their arms down
  const q = Math.cos(ph - .42) * mv; // an arm goes with the other leg, and it's a little behind it
  const arm = (i, a, e, y = 0) => { g.arms[i].rotation.set(a, y, (i ? 1 : -1) * -.045); g.elbows[i].rotation.x = e; };
  if (pushing) { const e = pushing < 0 ? -.12 : -.5; arm(0, -1.15, e); arm(1, -1.15, e); }
  else if (k === 'priest') { arm(0, .05 * mv + q * .42 - crouch * .3, -.2 - Math.max(0, -q) * .42 - mv * .06 - crouch * .9, -.05 * mv); arm(1, -.12 - q * .13 - crouch * .1, -.75 - q * .07); }
  else for (const i of [0, 1]) { const sw = (i ? -1 : 1) * q * .42; arm(i, H[i * 3] * (1 - free) + (k === 'man' && i ? 0 : sw) + br * .012, H[i * 3 + 1] * (1 - free) - .2 * free - Math.max(0, -sw) * .55, H[i * 3 + 2] * (1 - free)); }
  g.tails.forEach((q, i) => { const lf = i ? foot(ph + Math.PI)[0] : foot(ph)[0]; q.position.y = .98 + hip - 1; q.rotation.x = Math.max(-.12, -lf * .7) + mv * .14 - crouch * .5 + Math.sin(t * 2.1 + i) * .025; }); if (g.scarfBits && g !== hero) trail(g, mv, t);
}
const trail = (g, mv, t) => { const bent = Math.max(0, g.body.rotation.x - .06); g.scarfBits.forEach((q, i) => { q.rotation.x = (i ? 0 : -Math.min(bent, .1 + mv * .6)) + .14 + mv * (i ? .16 : .75) + Math.sin(t * 3.8 - i * 1.1) * (.07 + mv * .16); q.rotation.z = Math.sin(t * 2.9 - i * .9) * .08; }); }; // the scarf
const lag = { a: 0, v: 0, y: 0 };
function swing(dt, t) { // the lantern hangs, and is late for everything
  const drive = Math.sin(P.walk) * .3 * P.moving; dt = Math.min(dt, .03); lag.v += ((drive - lag.a) * 46 - lag.v * 5) * dt; lag.a += lag.v * dt; const e = hero.elbows[1].rotation.x + hero.arms[1].rotation.x; hero.lamp.rotation.x = -e + lag.a; hero.lamp.rotation.z = lag.a * .4 + Math.sin(t * 1.3) * .03;
  trail(hero, P.moving, t);
}
function stroll(w, dt, t) {
  const d = Math.hypot(P.x - w.x, P.z - w.z), g = w.g; if (!(g.visible = d < 17 && !set?.alone)) return; const [tx, tz] = w.to ? w.b : w.a, dx = tx - w.x, dz = tz - w.z, L = Math.hypot(dx, dz); let go = 0, face = w.face;
  if (d < 1.5 || S.mode === 'talk' && d < 4) face = Math.atan2(P.x - w.x, P.z - w.z); else if (w.wait > 0) w.wait -= dt; else if (L < .1) { w.to ^= 1; w.wait = 2 + (w.ph * 7 % 3); } else { go = 1; face = Math.atan2(dx, dz); w.x += dx / L * w.v * dt; w.z += dz / L * w.v * dt; }
  let da = face - w.face; da = Math.atan2(Math.sin(da), Math.cos(da)); w.face += da * Math.min(1, dt * 4); w.mv += (go * .52 - w.mv) * Math.min(1, dt * 6); w.ph += dt * go * w.v * Math.PI / .57; w.look += ((d < 1.5 ? 0 : Math.sin(t * .5 + w.v * 9) * .5) - w.look) * Math.min(1, dt * 3); g.position.set(w.x, surface(w.x, w.z), w.z); g.rotation.y = w.face; gait(g, w.ph, w.mv, t, w.look, 0, 0);
}
const dry = [...cast, ...walkers].map(c => c.g);
const eye = new Vector3(); let lens = null, set = null;
const draw = dt => { quake = Math.max(0, quake - dt * .7); eye.copy(cam); if (quake > 0) { const n = performance.now() / 30; eye.x += Math.sin(n) * quake * .5; eye.y += Math.sin(n * 1.7) * quake * .4; } view.frame(dt, { cine: lens, set, focus: eye, keep: two.keep(), inner: two.inner(), beam: S.ch > 1 ? two.beam?.() : null, wave: S.wave, thunder: () => setTimeout(() => audio.thunder(), 900), player: hero.position, lamp: hero.lamp, sea: S.sea, dock: S.dock, well: S.well, sweep: S.sweep, room: S.room ? S.room : S.mode === 'title' || shot && shot.cam && S.mode === 'scene' && P.z < 118 ? 'out' : reel?.s && !reel.s.at && !reel.s.stage && reel.s.look ? roomOf(reel.s.look[0], reel.s.look[2]) : roomOf(P.x, P.z), dry: S.ch === 4 ? two.dry() : dry, surge: S.surge, fade: S.fade }); };
kit.gait = gait; Object.assign(X.TALK, Y.TALK); Object.assign(X.NAMES, Y.NAMES);
Object.assign(X.TALK, Z.TALK, V4.TALK, V5.TALK, V6.TALK, V7.TALK); Object.assign(X.NAMES, Z.NAMES, V4.NAMES, V5.NAMES, V6.NAMES, V7.NAMES);
// The player's first name: whatever they typed when they began. It is kept on this device and goes nowhere
const ME = 'gotf-fan-me', first = n => { const w = String(n).normalize('NFC').trim().split(/\s+/).filter(x => x.length > 1 && /^[\p{L}’'-]+$/u.test(x))[0] || '', t = w === w.toLowerCase() || w.length > 2 && w === w.toUpperCase() ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w; return t.slice(0, 14); };
let known = ''; const typed = v => { try { if (v === undefined) return localStorage.getItem(ME) || ''; v ? localStorage.setItem(ME, v) : localStorage.removeItem(ME); } catch { } known = v || ''; }; known = typed();
// one button, in the middle of nothing
function big(t, then) { const b = $('big'); b.textContent = t; b.hidden = false; b.onclick = ev => { ev.stopPropagation(); b.hidden = true; b.onclick = null; then(); }; }
// two buttons and not much time. then(0) or then(1); if he does nothing, whatever's happening goes on happening, and that's 1 as well
let pairT = 0; function pair(a, b, s, then) { const g = $('pair'); clearTimeout(pairT); g.hidden = true; g.replaceChildren(); if (!a) return; const done = v => { clearTimeout(pairT); g.hidden = true; g.replaceChildren(); then(v); }; [a, b].forEach((t, i) => { const e = document.createElement('button'); e.textContent = t; e.onclick = ev => { ev.stopPropagation(); done(i); }; g.append(e); }); const bar = document.createElement('i'); bar.style.animationDuration = s + 's'; g.append(bar); g.hidden = false; pairT = setTimeout(() => done(1), s * 1000); }
const give = { pair, who: () => known, S, P, view, audio, fx, hero, say, talk, filmed, gaze, scene, wait, quest, place, snap, save, gait, input, finish: () => finishCh(), shake: v => { quake = Math.max(quake, v); }, die, black: v => { $('black').style.opacity = v; if (S.mode === 'play') $('hud').hidden = v > .5; }, setSet: q => { set = q; }, setLens: q => { if (!q) { lens = null; return; } if (q.p) { lens = q; if (q.cam) cam.set(...q.cam); return; } const s = Math.sin(q.a), c = Math.cos(q.a), [x, , z] = ORIGIN, w = set.wall; lens = { p: [x + s * 1.3, 1.6 + q.h, z + c * 1.3], t: [x + s * 5.4, 1.78 + q.h, z + c * 5.4], fov: innerWidth > innerHeight ? 46 : 60 }; set.key = [x + s * 3.4 - c * .5, 1.2 + q.h, z + c * 3.4 + s * .5, 8.5 * w.dim, 7, 0xffcf96]; cam.set(x, 1 + q.h, z); },
  writeWall: (t, wall, size, label = 'Stop reading') => { const n = $('narr'), on = t !== null; $('goal').hidden = $('menuB').hidden = on; queue = []; hold = 0; after = null; S.busy = false; n.style.fontSize = ''; n.classList.toggle('wall', !!wall); if (!t) { n.classList.remove('on'); ink = null; } else { if (size < 1) n.style.fontSize = 28 * size + 'px'; write(n, t); n.classList.add('on'); const w = MUMBLE.on && whose(t); if (w) audio.murmur.start(w, t, CPS, true); } if ($('act').textContent !== label || $('act').hidden) act.at = performance.now(); $('act').hidden = !on || !label; $('act').textContent = label; } };
const CH = { 2: chapter2(give), 3: chapter3(give), 4: chapter4({ ...give, hud: v => { $('hud').hidden = !v; } }), 5: chapter5({ ...give, hud: v => { $('hud').hidden = !v; }, skipper: v => { $('skip').hidden = !v; } }), 6: chapter6({ ...give, hud: v => { $('hud').hidden = !v; } }), 7: chapter7({ ...give, ask: big, hud: v => { $('hud').hidden = !v; } }) }; two = CH[2]; const readOn = () => { if (!written()) settleInk(ink.t.length); else two.follow(); };
let last = 0, slow = 0, q = 1, raf;
function loop(t) { raf = requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; step(dt); draw(dt); if (S.mode === 'play') { slow = slow * .97 + (dt > .034 ? .03 : 0); if (slow > .6 && q > .55) { q -= .2; slow = 0; view.size(q); draw(0); } } }

// ---------- menus
// The title: the town as it is seen from the light, turning slowly, for as long as nobody touches anything
const VIEW = [0, 11.35, -1.7], at0 = VIEW.map((v, i) => v + ORIGIN[i]); let gaze0 = 0;
function looking(dt) { gaze0 += dt; const tall = innerHeight > innerWidth, a = Math.PI + Math.sin(gaze0 * .055) * (tall ? .5 : .26), b = (tall ? -.17 : -.05) + Math.sin(gaze0 * .21) * .012, y = at0[1] + Math.sin(gaze0 * .5) * .03; S.sea = .3 + Math.sin(gaze0 * .7) * .05; set.t = gaze0; lens = { p: [at0[0], y, at0[2]], t: [at0[0] + Math.sin(a) * Math.cos(b) * 9, y + Math.sin(b) * 9, at0[2] + Math.cos(a) * Math.cos(b) * 9], fov: tall ? 66 : 50 }; }
function home() { S.oil = 0; S.mode = 'title'; document.body.classList.remove('oil'); view.setArea('@lookout'); set = { hide: 1, stage: 'lookout', t: gaze0 }; cam.set(at0[0], 1, at0[2] - 24); S.fade = 0; looking(0); const d = load(); $('cont').hidden = !d; $('new').className = d ? '' : 'main'; $('where').textContent = d ? place0(d) : ''; { const f = finished(); $('sub').textContent = TITLES[d ? d.ch || 1 : f.six && !f.seven ? 7 : f.five && !f.six ? 6 : f.four && !f.five ? 5 : f.three && !f.four ? 4 : f.two && !f.three ? 3 : f.one && !f.two ? 2 : 1]; } $('title').classList.remove('off'); $('title').hidden = false; $('hud').hidden = true; }
// The parts of the chapter. Finishing it opens them all; while ADMIN is on they are always open
const FIN = 'gotf-fan-done', finished = () => { try { return JSON.parse(localStorage.getItem(FIN)) || {}; } catch { return {}; } };
const PARTS = [['church', 'The church', 0], ['town', 'The town', 1], ['harbour', 'The harbour', 3], ['breakwater', 'The breakwater', 8], ['tower', 'The lighthouse', FOOT], ['lamp', 'Thomas', LAMP]];
const TITLES = { 1: 'Chapter one: Thomas', 2: 'Chapter two: Jacob', 3: 'Chapter three: Bartholomew', 4: 'Chapter four: Simon', 5: 'Chapter five: Matthew', 6: 'Chapter six: John', 7: 'Chapter seven: Everybody' }, PARTS3 = [['lane', 'The road down', 0], ['fords', 'The river', 2], ['village', 'The village', 5], ['gold', 'The church', 6]], PARTS7 = [['ark', 'Monday', 0], ['crane', 'Tuesday', 1], ['evenings', 'Wednesday', 2], ['tent', 'The last tent', 3], ['wire', 'Thursday', 4], ['friday', 'Friday', 5], ['said', 'What he said', 6], ['door', 'The door', 7], ['rain', 'Bartholomew', 7.5]], PARTS6 = [['block', 'The block', 0], ['hatch', 'The hatch', 2], ['chain', 'Five on a chain', 3], ['supper', 'Supper', 4], ['told', 'As he told it', 5], ['plank', 'The first day', 7], ['was', 'As it was', 8]], PARTS5 = [['wing', 'Day one', 0], ['harbourst', 'Harbour Street', 1], ['day2', 'Day two', 3], ['house', 'Her things', 4], ['day3', 'Day three', 6], ['shop', 'Do the shop', 7], ['day4', 'Day four', 9]], PARTS4 = [['hall', 'The long hall', 0], ['library', 'The library', 2], ['lift', 'The lift shaft', 3], ['lab', 'The science floor', 4], ['uflats', 'The student flats', 6], ['landing', 'The last landing', 7], ['roof', 'The roof', 8], ['simon', 'Simon', 10]];
const PARTS2 = [['streets', 'The empty streets', 0], ['underpass', 'The underpass', 1], ['round', 'Round by the school', 1.5], ['flats', 'The flats', 2], ['wall', 'The wall', 4], ['jacob', 'Jacob', 5]];
const place0 = d => d.ch > 1 ? ({ 2: PARTS2, 3: PARTS3, 4: PARTS4, 5: PARTS5, 6: PARTS6, 7: PARTS7 }[d.ch]).reduce((n, p) => (d.check | 0) >= p[2] ? p[1] : n, '') : PARTS.reduce((n, p) => (d.check | 0) >= p[2] ? p[1] : n, '');
const START = { church: () => PLACES[0][1][0][1], town: () => ({ check: 1 }), harbour: () => ({ check: 3, at: [44.5, 64.6] }), breakwater: () => ({ check: 8, mole: 0 }), tower: () => ({ check: FOOT }), lamp: () => ({ check: LAMP }) };
// how far he's ever got in each chapter. A part opens when you've been to it, and stays open
const REACH = 'gotf-fan-reach', reached = () => { try { return JSON.parse(localStorage.getItem(REACH)) || {}; } catch { return {}; } };
const got = () => { const n = S.ch, c = n > 1 ? two.C.check : S.check, r = reached(); if (!(r[n] >= c)) { r[n] = c; try { localStorage.setItem(REACH, JSON.stringify(r)); } catch { } } };
const ALLPARTS = { 1: PARTS, 2: PARTS2, 3: PARTS3, 4: PARTS4, 5: PARTS5, 6: PARTS6, 7: PARTS7 }, DONE = [0, 'one', 'two', 'three', 'four', 'five', 'six', 'seven']; let shut = false; // shut: how the list looks to somebody who's just started, for checking
function chapters() {
  const f = finished(), r = reached(), list = $('list'), el = (t, x, c) => { const e = document.createElement(t); e.textContent = x; if (c) e.className = c; return e; }, out = [], free = ADMIN && !shut;
  if (ADMIN) { const b = el('button', shut ? 'Open everything' : 'See it locked, as players do', 'lockB'); b.onclick = () => { shut = !shut; chapters(); }; out.push(b); }
  for (let n = 1; n < 8; n++) {
    const done = free || f[DONE[n]], start = n === 1 ? r[1] >= 0 : f[DONE[n - 1]] || r[n] >= 0, open = at => done || start && (!at || r[n] >= at), name = TITLES[n], box = el('div', '', 'parts'); let left = 0;
    ALLPARTS[n].forEach(([id, t, at], i) => { const b = document.createElement('button'), ok = open(at); if (ok) { const im = new Image(); im.src = `img/parts/${id}.png`; im.alt = ''; b.append(im); } else { left++; b.append(el('i', '')); } b.append(el('span', ok ? t : `Chapter ${n}, part ${i + 1}`)); b.disabled = !ok; b.onclick = () => { $('chapters').hidden = true; S.met = {}; if (n === 1) jump(START[id]()); else if (n === 7 && at === 7.5) jump(LASTLY(7)); else jump({ two: at, ch: n }); }; box.append(b); });
    out.push(el('h3', done || start ? name : name.split(':')[0], done || start ? '' : 'off')); if (left) out.push(el('p', done || start ? 'The other parts open when you get to them.' : `Finish chapter ${DONE[n - 1] || 'one'} first.`)); out.push(box);
  }
  if (!free && !(r[1] >= 0) && !f.one) { const p = out.find(e => e.tagName === 'P'); if (p) p.textContent = 'Parts open when you get to them.'; }
  list.replaceChildren(...out); $('title').classList.add('off'); $('chapters').hidden = false; $('chapters').scrollTop = 0;
}
function goHome() { tidy(); audio.cut(); audio.place('gallery'); home(); }
function begin(d) {
  audio.start(); audio.beds(); $('title').hidden = true; lens = set = null; S.sea = 0; if (d) { S.mode = 'play'; restore(d); $('hud').hidden = false; if (S.mode !== 'scene') S.mode = 'play'; audio.place(view.area()); snap(); if (d.ch > 1) two.after(); return; }
  view.setArea('church'); place(CHECKS[0], 1.57); setArm(); snap(); S.fade = 0; audio.place('church'); filmed(X.INTRO, () => { S.fade = 0; knock = 1.2; quest(); save(); });
}
$('cont').onclick = () => begin(load()); const fresh = () => { try { localStorage.removeItem(KEY); for (const n in KEYS) localStorage.removeItem(KEYS[n]); } catch { } said.forget(); tidy(); jump(START.church()); };
// New game asks for a first name
let then = fresh; function askName(f = fresh) { then = f; $('title').classList.add('off'); $('begin').hidden = false; $('fname').value = typed(); }
$('new').onclick = () => askName();
$('begin').onsubmit = e => e.preventDefault(); $('fname').onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); $('go').onclick(); } };
$('go').onclick = () => { if ($('begin').hidden) return; $('fname').blur(); typed(first($('fname').value)); $('begin').hidden = true; $('title').classList.remove('off'); then(); };
$('pick').onclick = chapters; $('more1').onclick = () => { goHome(); chapters(); }; $('about').onclick = () => { $('title').classList.add('off'); $('info').hidden = false; }; document.querySelectorAll('.sheet .back').forEach(b => { b.onclick = () => { b.parentElement.hidden = true; $('title').classList.remove('off'); }; });
$('leave').onclick = () => { save(); goHome(); };
$('menuB').onclick = () => { S.mode = 'menu'; $('reset').hidden = !restart(); $('menu').hidden = false; $('resume').focus(); }; $('resume').onclick = () => { $('menu').hidden = true; S.mode = 'play'; };
// the same thing, where people can see it. It asks once, because it's next door to the menu
let sure = 0; const ask0 = v => { clearTimeout(sure); sure = v ? setTimeout(() => ask0(0), 2600) : 0; $('resetB').textContent = v ? 'Sure?' : 'Reset'; $('resetB').classList.toggle('sure', !!v); };
$('resetB').onclick = () => { $('resetB').blur(); if (S.mode !== 'play') return; const again = !S.busy && restart() || lastSafe; if (!sure) { ask0(1); return; } ask0(0); M.stop(); P.shove = P.tug = null; if (again === lastSafe) { again(); return; } again(); snap(); save(); S.fade = 0; fx.play('scrape', 0, .6); };
// where there's no puzzle to put back, it's the last place that was safe
function lastSafe() { const d = load(), here = d && (d.ch || 1) === S.ch, at = S.ch > 1 ? { two: two.C.check, ch: S.ch, met: { ...S.met } } : { check: S.check, met: S.met }; S.busy = false; tidy(); S.fade = 0; fx.play('door', 0, .5); if (here) begin(d); else jump(at); }
function resetting() { const b = $('resetB'), on = S.mode === 'play' && !$('menuB').hidden; if (b.hidden === on) { b.hidden = !on; $('goal').classList.toggle('tight', on); if (!on && sure) ask0(0); } }
$('reset').onclick = () => { restart()?.(); save(); $('resume').onclick(); };
$('again').onclick = goHome; $('restart').onclick = () => { try { localStorage.removeItem(S.ch > 1 ? KEYS[S.ch] : KEY); } catch { } if (S.ch > 1) { S.met = {}; jump({ two: 0, ch: S.ch }); } else location.reload(); };
{ const b = $('mumble'), say1 = () => { b.textContent = 'Voices: ' + (MUMBLE.on ? 'on' : 'off'); b.setAttribute('aria-pressed', MUMBLE.on); }; say1(); b.onclick = () => { MUMBLE.on = !MUMBLE.on; if (!MUMBLE.on) audio.murmur.stop(); try { localStorage.setItem('gotf-fan-mumble', MUMBLE.on ? 'on' : 'off'); } catch { } say1(); }; }
$('sound').onclick = e => { const v = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', v); e.target.textContent = 'Sound: ' + (v ? 'on' : 'off'); audio.setSound(v); };
// ---------- after Thomas. The controls come back, and there is nobody to talk to.
function shutBehind() { quake = .3; audio.rumble(); scene([{ cam: [27, 1, 206.5], pause: 2, lines: X.AFTER.shut }], () => { goal(goalNow()); save(); }); }
function alone() { S.epi = 1; view.thomas.visible = false; $('goal').hidden = true; audio.cut(); S.mode = 'play'; place([P.x, P.z]); wait(2600, () => { if (S.mode === 'play' && S.epi === 1) say(X.AFTER.first, () => { S.epi = 2; }, true); }); }
// The lamp is wound, and the tower starts to go. It shakes, and goes on shaking, a little harder each time, until he reaches the trapdoor
let quaking = null; const TRAP = [41, 188.6];
function shudder(v) { quake = v; audio.rumble(); fx.play(Math.random() < .5 ? 'groan' : 'stone', Math.random() - .5, .7 + v); view.burst(36.5, 16, 192, 1); }
function going() { shudder(.5); wait(700, () => { quake = .6; }); say(X.AFTER.shake, () => { S.epi = 7; quaking = { t: 1.4, n: 0 }; }, true); }
function shaking(dt) { if (S.epi !== 7 || S.mode !== 'play') return; if ((quaking.t -= dt) <= 0) { quaking.n++; shudder(Math.min(.95, .4 + quaking.n * .07)); quaking.t = Math.max(1.5, 2.4 - quaking.n * .1); } if (Math.hypot(P.x - TRAP[0], P.z - TRAP[1]) < .95) down(); }
function down() { if (S.epi !== 7) return; S.epi = 8; quaking = null; S.mode = 'fade'; S.dark = 1; shudder(.7); audio.steps(false); wait(1300, () => { S.dark = 0; filmed(X.ENDING, finale, true); }); }
const ENDS = { 1: [$('endsub').textContent, $('endtext').firstChild.textContent], 2: [Y.END.sub, Y.END.text], 3: [Z.END.sub, Z.END.text], 4: [V4.END.sub, V4.END.text], 5: [V5.END.sub, V5.END.text], 6: [V6.END.sub, V6.END.text], 7: [V7.END.sub, V7.END.text] };
function finishCh() { const n = S.ch; S.mode = 'end'; $('hud').hidden = $('talk').hidden = true; audio.cut(); try { localStorage.removeItem(KEYS[n]); localStorage.setItem(FIN, JSON.stringify({ ...finished(), one: 1, two: 1, ...(n > 2 ? { three: 1 } : {}), ...(n > 3 ? { four: 1 } : {}), ...(n > 4 ? { five: 1 } : {}), ...(n > 5 ? { six: 1 } : {}), ...(n > 6 ? { seven: 1 } : {}) })); } catch { } wait(2600, () => { card(n); }); }
// the last picture of whichever ending it was, with the end of it written over the top
function painted(id) { const s = SHOTS[id]; view.setArea(s.area); S.sea = s.sea[0]; set = { ...s.set, t: 0 }; lens = { ...s.a, up: innerHeight > innerWidth ? .24 : .1 }; cam.set(...s.look); S.dark = 0; $('hud').hidden = true; $('narr').classList.remove('on'); S.fade = 1; $('black').style.opacity = 0; document.body.classList.add('oil'); S.oil = 1; two.C.sway = 0; view.S.rotation.z = view.S.position.y = 0; $('endsub').textContent = V7.FIN[id]; $('endlast').textContent = V7.LAST[id]; $('endlast').hidden = false; }
function card(n) { $('endlast').hidden = true; const fin = n === 7 && S.fin; $('end').classList.toggle('fin', !!fin); $('endh').textContent = fin ? 'The End' : 'Drowning Deacon Simulator'; $('endsub').textContent = ENDS[n][0]; $('endtext').firstChild.textContent = fin ? V7.END.short : ENDS[n][1]; $('onward').hidden = false; $('endhelp').hidden = n !== 4 && !(n === 7 && S.fin === 'p_under'); $('onward').textContent = TITLES[n + 1]; $('onward').onclick = () => jump({ two: 0, ch: n + 1 }); $('onward').className = n < 7 ? 'main' : ''; if (n === 7) { const met = { ...S.met, all7: 1 }; for (const k of ['path7', 'did_go', 'did_leave', 'did_open', 'tip_c', 'tip_h']) delete met[k]; $('onward').textContent = V7.BACK; $('onward').onclick = () => jump({ two: 7, ch: 7, met }); } $('again').className = n < 7 ? '' : 'main'; $('goal').hidden = false; if (fin) painted(fin); $('end').hidden = false; }
function finale() { S.mode = 'end'; $('hud').hidden = true; $('talk').hidden = true; audio.cut(); try { localStorage.removeItem(KEY); localStorage.setItem(FIN, JSON.stringify({ ...finished(), one: 1 })); } catch { } wait(1700, () => card(1)); }
// ---------- for checking things: go anywhere, in the state you would have been in had you walked there
function tidy() { // drop whatever is going on, wherever it had got to
  document.body.classList.remove('walls'); $('narr').className = ''; $('narr').style.fontSize = ''; fx.engine(0, 1);
  gen++; $('big').hidden = true; pair(); audio.hush(); audio.under(false); audio.whole(); queue = []; hold = 0; after = null; shot = T = near = reel = still = eyes = lens = set = null; document.body.classList.remove('scope', 'oil'); S.fin = ''; S.oil = 0; $('menuB').hidden = false; $('talk').className = ''; $('choices').replaceChildren(); for (const id of ['title', 'menu', 'end', 'note',  'talk', 'cap', 'skip']) $(id).hidden = true; $('hud').hidden = $('goal').hidden = false; $('narr').classList.remove('on'); $('black').style.opacity = 0;
  Object.assign(S, { room: '', mode: 'play', busy: false, dead: 0, died: null, dark: 0, fade: 0, flash: 0, surge: 0, sea: 0, wave: null, epi: 0, hide: -1 }); P.stun = 0; hero.rotation.z = 0; quake = 0; if (view.thomas) { view.thomas.visible = true; view.thomas.position.set(32.6, 16, 184.1); view.thomas.rotation.y = -2.4; } exit = null; S.hatch = false; view.hatch.rotation.y = 0; wasOut = false;
}
const ALL = Object.fromEntries(X.BEATS.map(b => [b.id, 1])), but = (...no) => { const d = { ...ALL }; no.forEach(k => delete d[k]); return d; }, HOME = crates.map(c => [c.home.x, c.home.z]), MOVED = HOME.map((h, i) => i ? h : [11, 125]);
// which things have happened by the time you get to each part of chapter two
const TWO = [{}, { cleaner: 1 }, { cleaner: 1, kids: 1, over: 1 }, { cleaner: 1, kids: 1, over: 1, pell: 1, nan: 1, rail: 1 }];
const THREE = [{}, { farmer: 1 }, { farmer: 1, mum: 1 }, { farmer: 1, mum: 1, harold: 1 }, { farmer: 1, mum: 1, harold: 1, pc: 1, barth: 1 }];
const FOUR4 = n => Object.assign({}, ...[{}, {}, { scarf: 1, case0: 1, case1: 1 }, UP4(6), {}, { chook: 1 }, { ward: 1, kkey: 1, kdoor: 1, code: 1 }, { book: 1 }, { josie: 1 }, { duffel: 1, ma: 1, okma: 1, daniel: 1, okdaniel: 1, walter: 1, suit: 1, oksuit: 1, priya: 1, okpriya: 1, nurse: 1, oknurse: 1, fiddle: 1, joan: 1 }].slice(0, n));
const SEVEN = n => Object.assign({}, ...[{ mon7: 1, terry1: 1 }, { tue7: 1, kit1: 1 }, { posh1: 1, names7: 1, box7: 1, key1: 1 }, { news: 1, barth7: 1 }, { thu7: 1, guns1: 1, lamps7: 1, jacob7: 1 }, { matt8: 1 }, { coats: 1 }, {}].slice(0, n));
const SIX = n => Object.assign({}, ...[{ wake6: 1, keys: 1 }, { dennis1: 1, tiny1: 1, lad: 1 }, { stores6: 1 }, { clip1: 1, arm6: 1 }, { soup1: 1, matt6: 1 }, {}, { silence: 1, friend: 1 }, { work1: 1, john2: 1 }, {}].slice(0, n));
const FIVE = n => { const d1 = { pryce1: 1, old1: 1, lad1: 1, went: 1, cook1: 1, matt1: 1 }, L = { mary1: 1, mary2: 1, collar: 1 }, d2 = { count2: 1, pryce2: 1, lad2: 1, cook2: 1, matt2: 1 }, H = { bcoat: 1, bglasses: 1, btea: 1, bbook: 1, blist: 1, rang: 1, bell: 1, rcoat: 1, rbook: 1, rglasses: 1, rtea: 1, done2: 1 }, d3 = { pryce3: 1, bread3: 1, lad3: 1, matt3: 1 }, G = { sbread: 1, scandles: 1, stuna: 1, snice: 1, still: 1 }; return Object.assign({}, ...[d1, L, {}, d2, H, {}, d3, G, {}].slice(0, n)); };
// chapter four asks first
function note(d) { const N = V4.NOTE, box = $('note'), p = t => { const e = document.createElement('p'); e.textContent = t; return e; }, b = (t, c, f) => { const e = document.createElement('button'); e.textContent = t; e.className = c; e.onclick = () => { box.hidden = true; f(); }; return e; }, h = document.createElement('h2'), a = document.createElement('a'), help = p(N.help); h.textContent = N.title; a.href = 'https://findahelpline.com/'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'findahelpline.com'; help.append(a, '.'); box.replaceChildren(h, ...N.lines.map(p), help, b(N.go, 'main', () => jump2(d.two, d.met, null, 4)), b(N.no, 'back', () => { if ($('end').hidden) goHome(); })); box.hidden = false; box.scrollTop = 0; }
function jump2(n, met = {}, then, ch = 2) { audio.start(); tidy(); restore({ ch, check: n, met: { ...(ch === 7 ? SEVEN(n) : ch === 6 ? SIX(n) : ch === 5 ? FIVE(n) : ch === 4 ? FOUR4(n) : ch === 3 ? THREE[Math.min(4, n)] : TWO[Math.min(3, n)]), ...met }, heard: {} }); audio.place(view.area()); audio.beds(); snap(); save(); if (then) then(); else if (n === 0) opening2(); else two.after(); }
function opening2() { const s = two.story, on = () => { S.fade = 0; quest(); say(s.OFF); save(); }; if (two.joke) filmed(s.INTRO.slice(0, 2), () => two.joke(() => filmed(s.INTRO.slice(3), on))); else filmed(s.INTRO, on); }
function jump(d) { if (d.two === 1.5) d = { two: 1, met: { kids: 1 }, then: () => two.afloat() }; if (d.ch === 4 && !d.two && !d.then && !d.sure) note(d); else if (d.two !== undefined) jump2(d.two, d.met, d.then, d.ch); else jump1(d); }
function jump1({ check = 0, mole: stop = 0, done = check ? ALL : {}, met = {}, crates: at = check ? MOVED : HOME, at: spot, face, then }) {
  audio.start(); tidy(); const m = { qdoor: 1, qgoodbye: 1, qvoice: 1, qleave: 1 }; if (check > 1) m.qsea = 1; if (check > 3) m.vista = 1; if (check > 4) m.officer = m.qthomas = 1; if (check > 6) m.seven = 1; if (check > 9 && check !== ROCK || stop > 10) m.shut = 1; if (S.met.horn) m.horn = 1;
  restore({ check, mole: stop, done, met: { ...m, ...met }, heard: {}, dockOn: check > 6, arm: check > GEAR ? 1 : 0, handle: check > GEAR, crates: at }); if (spot) place(spot, face); knock = 1.2; audio.place(view.area()); snap(); save(); audio.beds(); then?.();
}
const lampRoom = (epi, at, face) => () => { S.epi = epi; view.thomas.visible = false; $('goal').hidden = true; place(at, face); snap(); };
// straight to the last night of chapter seven, with the path already decided if there is one
const LASTLY = (n, p, bail) => ({ two: Math.floor(n), ch: 7, met: { all7: 1, ...(p ? { path7: p } : {}) }, then: () => { if (bail) two.skipTo(); } });
const UP4 = n => Object.fromEntries(['lon', 'ldoor', 'lturn,lshut', 'lbrake,lmat,lhatch', 'lplank,lbig', 'lcar'].slice(0, n).join().split(',').map(k => [k, 1])), HELD = { photo: 1, map: 1, gloves: 1, keys: 1 }, PLACES = [
  ['The church', [['Opening film', { then: () => { S.fade = 0; filmed(X.INTRO, () => { S.fade = 0; knock = 1.2; quest(); save(); }); } }], ['The knock', {}], ['Crate and vestry', { done: { door: 1, candles: 1, pew: 1, box: 1 }, at: [11.5, 129.6], face: Math.PI }], ['Leaving', { done: but('altar', 'leave'), crates: MOVED, at: [14.5, 133.9], face: -1.57 }]]],
  ['The town', [['The square', { check: 1 }], ['The towpath', { check: 1, at: [27, 98] }], ['The carts', { check: 2 }], ['The cliff falls', { check: 3, at: [44.5, 64.6] }], ['The harbour', { check: 3, met: { vista: 1 }, at: [39.5, 55.5] }], ['The policeman', { check: 4 }], ['The gap', { check: 5 }], ['The dock', { check: 6 }], ['Seven waves film', { check: 7, met: { seven: 1 }, then: () => filmed(X.SEVEN, () => { goal(goalNow()); }) }], ['The gate', { check: 7, at: [12.5, 30.4], face: -1.57 }]]],
  ['The breakwater', ['The start', 'Broken stones', 'The ford', 'Riding the deck', 'The rooftops', 'The alley', 'The drowned street', 'Under the belfry', 'The long road', 'The boat', 'The last stretch', 'The door'].map((t, i) => [t, { check: i > 10 ? ROCK : i > 7 ? 9 : 8, mole: i, ...(i > 10 ? { at: STOPS[11] } : {}) }])],
  ['The lighthouse', [['The flooded foot', { check: FOOT }], ['The weights', { check: SHAFT }], ['The clockwork', { check: GEAR }], ['Keeper’s room', { check: KEEPER }], ['The light', { check: LENS }], ['Two lights', { check: SHADE }]]],
  ['Chapter two: the walk', [['Opening film', { two: 0 }], ['The empty streets', { two: 0, then: () => { quest(); } }], ['The cleaner', { two: 1, met: { cleaner: 0 } }], ['The raft', { two: 1, then: () => { place([39.4, 378.4], 0); snap(); } }], ['Round by the school', { two: 1.5 }], ['The school', { two: 1, met: { kids: 1 }, then: () => two.afloat([47.3, 1462, 0]) }], ['The forty-one', { two: 1, met: { kids: 1, school: 1 }, then: () => two.afloat([47.5, 1468.4, 0]) }], ['Mr Pell', { two: 2 }], ['The third floor', { two: 2, then: () => { place([18.75, 412.4], Math.PI); snap(); } }], ['Down to Jacob', { two: 3 }]]],
  ['Chapter two: the wall', [['First tide', { two: 4, met: { k: 1 } }], ['Second tide', { two: 4, met: { k: 2 } }], ['Third tide', { two: 4, met: { k: 3 } }], ['The hours, and after', { two: 5 }], ['The steps', { two: 5, then: () => { two.C.check = 5; two.steps(); } }], ['The end', { two: 6 }]]],
  ['Chapter three', [['Opening film', { two: 0, ch: 3 }], ['The road down', { two: 0, ch: 3, then: () => quest() }], ['The river', { two: 1, ch: 3 }], ['After the woman', { two: 2, ch: 3 }], ['Somebody on the road', { two: 3, ch: 3 }], ['After the constable', { two: 4, ch: 3 }], ['The village', { two: 5, ch: 3 }], ['The church', { two: 6, ch: 3 }], ['After the candles', { two: 6, ch: 3, met: { gold: 1, gone: 1 } }], ['The walls', { two: 6, ch: 3, met: { gold: 1, gone: 1 }, then: () => two.read() }], ['Getting out', { two: 6, ch: 3, met: { gold: 1, read: 1 } }], ['Last film', { two: 6, ch: 3, met: { gold: 1, read: 1 }, then: () => filmed(Z.ENDING, () => two.bed(), true) }]]],
  ['Chapter four', [['Opening film', { two: 0, ch: 4 }], ['The windows', { two: 0, ch: 4, then: () => quest() }], ['Four in a row', { two: 1, ch: 4 }], ['The library', { two: 2, ch: 4 }], ['The lift shaft', { two: 3, ch: 4 }], ['Second floor', { two: 3, ch: 4, met: UP4(1) }], ['Third floor', { two: 3, ch: 4, met: UP4(2) }], ['Fourth floor', { two: 3, ch: 4, met: UP4(3) }], ['Fifth floor', { two: 3, ch: 4, met: UP4(4) }], ['Sixth floor', { two: 3, ch: 4, met: UP4(5) }], ['The power', { two: 4, ch: 4 }], ['In time', { two: 5, ch: 4 }], ['The cable', { two: 5, ch: 4, then: () => { place([11.5, 1579.4], Math.PI); snap(); } }], ['The flats', { two: 6, ch: 4 }], ['The kitchen', { two: 6, ch: 4, met: { ward: 1, kkey: 1, kdoor: 1 }, then: () => { place([19.5, 1641.6], Math.PI); snap(); } }], ['The book', { two: 7, ch: 4 }], ['The window', { two: 7, ch: 4, met: { book: 1 }, then: () => { place([9.4, 851.6], -1.57); snap(); } }], ['Simon at the door', { two: 8, ch: 4, met: HELD }], ['The ring', { two: 9, ch: 4, met: HELD }], ['One left to find', { two: 9, ch: 4, met: { ...HELD, duffel: 1, ma: 1, okma: 1, daniel: 1, okdaniel: 1, walter: 1, okwalter: 1, priya: 1, okpriya: 1, nurse: 1, fiddle: 1, joan: 1, okjoan: 1 } }], ['With the nurse', { two: 9, ch: 4, met: { ...HELD, nurse: 1, oknurse: 1 } }], ['Simon', { two: 10, ch: 4 }], ['He takes your hand', { two: 10, ch: 4, then: () => filmed(V4.TAKE4, () => two.dark(), true) }], ['Last film', { two: 10, ch: 4, then: () => filmed(V4.ending({ okdaniel: 1 }), () => finishCh(), true) }]]],
  ['Chapter five', [['Opening film', { two: 0, ch: 5 }], ['Day one', { two: 0, ch: 5, then: () => quest() }], ['The yard', { two: 0, ch: 5, met: { pryce1: 1, old1: 1 }, then: () => quest() }], ['The old man', { two: 0, ch: 5, met: { pryce1: 1, old1: 1, lad1: 1, went: 1 }, then: () => quest() }], ['Harbour Street', { two: 1, ch: 5 }], ['First evening', { two: 0, ch: 5, then: () => two.evening(2) }], ['First dream', { two: 2, ch: 5 }], ['Day two', { two: 3, ch: 5 }], ['The bread round', { two: 3, ch: 5, met: { count2: 1, pryce2: 1, cook2: 1 }, then: () => quest() }], ['Her things', { two: 4, ch: 5 }], ['Putting it back', { two: 4, ch: 5, met: { bcoat: 1, bglasses: 1, btea: 1, bbook: 1, blist: 1, rang: 1, bell: 1 } }], ['Second evening', { two: 3, ch: 5, then: () => two.evening(5) }], ['Second dream', { two: 5, ch: 5 }], ['Day three', { two: 6, ch: 5 }], ['The hall floods', { two: 6, ch: 5, met: { pryce3: 1 }, then: () => { place([13.4, 938.6], -1.6); snap(); quest(); } }], ['The shop', { two: 7, ch: 5 }], ['Third evening', { two: 6, ch: 5, then: () => two.evening(8) }], ['Third dream', { two: 8, ch: 5 }], ['Day four', { two: 9, ch: 5 }], ['Last film', { two: 9, ch: 5, met: { matt4: 1 }, then: () => filmed(V5.ENDING, () => finishCh(), true) }]]],
  ['Chapter six', [['Opening film', { two: 0, ch: 6 }], ['The cell', { two: 0, ch: 6, then: () => quest() }], ['The block', { two: 1, ch: 6 }], ['Getting back', { two: 1, ch: 6, then: () => two.escape() }], ['The hatch', { two: 2, ch: 6, met: { lad: 1 } }], ['The hatch, without the lad', { two: 2, ch: 6, met: { lad: 0, late: 1 } }], ['Five on a chain', { two: 3, ch: 6 }], ['Supper', { two: 4, ch: 6 }], ['Supper, without the lad', { two: 4, ch: 6, met: { lad: 0 } }], ['As he told it', { two: 5, ch: 6 }], ['The silence', { two: 6, ch: 6 }], ['The first day', { two: 7, ch: 6 }], ['As it was', { two: 8, ch: 6 }], ['The question', { two: 9, ch: 6 }], ['The question, from Norman', { two: 9, ch: 6, met: { lad: 0 } }], ['Last film', { two: 9, ch: 6, then: () => filmed(V6.ENDING, () => finishCh(), true) }]]],
  ['Chapter seven', [['Opening film', { two: 0, ch: 7 }], ['Monday', { two: 0, ch: 7, then: () => two.after() }], ['Tuesday', { two: 1, ch: 7 }], ['Tuesday, after helping Terry', { two: 1, ch: 7, met: { w_terry: 1 } }], ['Wednesday', { two: 2, ch: 7 }], ['Wednesday evening', { two: 3, ch: 7 }], ['Thursday', { two: 4, ch: 7 }], ['Friday', { two: 5, ch: 7 }], ['Go down to them', { two: 6, ch: 7 }], ['The door', { two: 7, ch: 7 }], ['The door, after helping everybody', { two: 7, ch: 7, met: { w_terry: 1, w_kit: 1, w_key: 1, w_guns: 1 } }], ['Bartholomew (what to do)', LASTLY(7)], ...[['Go and get him', 8], ['Leave him', 9], ['Keep it open', 10]].flatMap(([t, n]) => [[t + ': comforting', LASTLY(n, 'c')], [t + ': honest', LASTLY(n, 'h')]]), ['The pump', LASTLY(10, 'h', 1)]]],
  ['The top', [['The lamp room', { check: LAMP }], ['Talk to Thomas', { check: LAMP, at: [34.5, 187.2], then: () => talk('thomas', alone) }], ['After he goes', { check: LAMP, at: [34.5, 187.2], then: () => alone() }], ['The rail', { check: LAMP, then: lampRoom(3, [35.6, 194.9], 0) }], ['Winding the lamp', { check: LAMP, then: lampRoom(4, [36.5, 191.6], Math.PI) }], ['Last pictures', { check: LAMP, then: () => filmed(X.ENDING, finale, true) }]]],
];
// stand somewhere the thing can be reached from
function standBy(s) { for (let r = .5; r < (s.r || 1.5) * 1.1; r += .15) for (let a = 0; a < 6.28; a += .26) { const x = s.x + Math.cos(a) * r, z = s.z + Math.sin(a) * r; P.x = x; P.z = z; P.y = surface(x, z); if (!inRect(x, z) && canStand(x, z) && (!s.when || s.when())) { place([x, z], Math.atan2(s.x - x, s.z - z)); return true; } } return false; }
const climb = (x, z) => standBy(SPOTS.find(s => s.x === x && s.z === z));
function solve() { // finish the room you are in and stand at the way on
  if (S.ch > 1) { tidy(); $('hud').hidden = false; S.sea = 0; two.solve(); return; }
  const r = roomOf(P.x, P.z), epi = S.epi, was = S.hide, sp = { ...P }; tidy(); S.fade = 1; P.carry = P.glide = null; const on = o => jump({ ...o, met: { horn: S.met.horn } });
  if (r !== 'lamp' && r !== 'gallery') { // already standing at the way on: take it
    if (r === 'lens' && was === 6) { travel(SHADE, X.TOWER.up5); return; } if (r === 'shade' && was === 4) { travel(LAMP, X.TOWER.up3); return; } if (r === 'church' && S.done.altar && P.x > 28.5) { travel(1, null); return; }
    findNear(); if (near?.go && !$('act').hidden && /^(Climb|Through the gate|Go in)$/.test($('act').textContent)) { near.go(); return; } }
  if (r === 'church') { S.done = but('leave'); resetCrate(crates[0]); [crates[0].x, crates[0].z] = MOVED[0]; place([29.2, 133.8], 1.57); }
  else if (r === 'out') { if (S.check < 7) on({ check: S.check + 1 }); else place([12.5, 30.4], -1.57); }
  else if (r === 'mole') { if (S.mole < 11) { const i = S.mole + 1; S.mole = i; S.check = Math.max(S.check, i > 10 ? ROCK : i > 7 ? 9 : 8); mole.reset(); place(STOPS[i]); if (i === 11 && !S.met.shut) { S.met.shut = 1; snap(); shutBehind(); } } else climb(13, 207.4); }
  else if (r === 'foot') { S.wellOn = true; S.wellT = 9; S.well = 5.6; climb(5.6, 162); }
  else if (r === 'shaft') climb(15.5, 326.9);
  else if (r === 'gear') { S.handle = true; S.arm = 1; setArm(); climb(31.5, 158.4); }
  else if (r === 'keeper') climb(52.2, 160.2); else if (r === 'lens') hide(6, true); else if (r === 'shade') hide(4, true);
  else { place([sp.x, sp.z], sp.face); if (epi === 0) { place([34.5, 187.2]); alone(); } else if (epi < 3) lampRoom(3, [35.6, 194.9], 0)(); else if (epi < 6) { view.setArea('lamp'); lampRoom(4, [36.5, 191.6], Math.PI)(); audio.place('lamp'); } }
  snap(); if (S.mode === 'play') quest(); if (r !== 'lamp' && r !== 'gallery') save();
}
const panel = () => admin({ ask: () => { goHome(); askName(() => { }); }, places: PLACES, said, jump, solve, S, open: () => { const t = !$('title').hidden; return !t; }, close: () => { if (!$('menu').hidden) $('resume').onclick(); } });
if (ADMIN) panel(); else if (PRIVATE) { let n = 0, last = 0; document.querySelector('#title h1').addEventListener('click', () => { const t = performance.now(); n = t - last < 700 ? n + 1 : 1; last = t; if (n === 7 && !ADMIN) { ADMIN = true; try { localStorage.setItem('gotf-fan-admin', '1'); } catch { } panel(); } }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) { audio.hush(); audio.away(); } else audio.wake(); }); for (const e of ['pagehide', 'freeze']) addEventListener(e, () => audio.away()); navigator.mediaDevices?.addEventListener?.('devicechange', () => audio.away()); for (const e of ['pageshow', 'focus']) addEventListener(e, () => audio.wake()); for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, () => audio.wake(true), { capture: true, passive: true }); setInterval(() => { if (!document.hidden) audio.wake(); }, 2000);
$('loading').remove(); $('new').hidden = $('pick').hidden = false; home();
raf = requestAnimationFrame(loop);
window.__game = { card7: i => { S.fin = i; card(7); }, audio, hero, get two() { return two; }, readOn, jump2, lens: q => { lens = q; }, set: q => { set = q; }, SHOTS, filmed, reel: () => reel, X, can: canStand, inRect, S, P, crates, step, draw, keys, place, begin, restore, travel, arrive, stop: () => cancelAnimationFrame(raf), advance, act, cam, near: () => near, view, CHECKS, pushable, quest, goalNow, walkers, hide, mole, STOPS, LIGHTS, areaAt, die, step2, covers, M, skip: () => $('skip').click(), backdrop, shot: () => shot, snap, SPOTS, jump, solve, PLACES, tidy };
