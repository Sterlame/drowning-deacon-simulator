// Chapter one, as data. x grows down-right on screen, z grows down-left.
// Heights are world units; the sea rests at 0. You can climb a step of 0.55.
// Outdoors is one continuous place. The church and the rooms of the tower sit far off on the same grid.
export const W = 64, H = 1728, SEABED = -3;
const cells = Array.from({ length: W * H }, () => ({ h: SEABED, t: 'sea', solid: false }));
export const cell = (x, z) => (x < 0 || z < 0 || x >= W || z >= H) ? { h: SEABED, t: 'sea', solid: true } : cells[z * W + x];
export function fill(x0, z0, x1, z1, h, t, solid = false) { for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) Object.assign(cell(x, z), { h, t, solid }); }
const disc = (cx, cz, r, h, t) => { for (let z = cz - 11; z <= cz + 11; z++) for (let x = cx - 11; x <= cx + 11; x++) if (Math.hypot(x - cx, z - cz) <= r) Object.assign(cell(x, z), { h, t, solid: false }); };

// ================= THE CITY, downhill from the church to the harbour
fill(2, 78, 24, 84, 3, 'pave', true); fill(2, 85, 12, 98, 3, 'pave', true);      // houses, church
fill(13, 85, 24, 98, 3, 'cobble'); fill(12, 99, 24, 99, 3.6, 'wall', true);       // church square
fill(25, 82, 41, 87, 3, 'pave', true); fill(25, 88, 41, 93, 3, 'cobble'); fill(28, 94, 41, 94, 3.6, 'wall', true); // the road with the tank
fill(25, 94, 27, 94, 2.5, 'stair'); fill(25, 95, 27, 95, 2, 'stair'); fill(25, 96, 27, 96, 1.5, 'stair'); fill(25, 97, 27, 98, 1, 'cause'); // steps to the towpath
fill(28, 95, 41, 98, 1, 'cause'); fill(40, 95, 41, 96, 1.5, 'pier'); fill(39, 94, 39, 94, 2.5, 'stair'); fill(25, 99, 41, 99, 1.6, 'wall', true);
fill(42, 87, 47, 98, 3, 'cobble'); fill(42, 99, 48, 99, 3.6, 'wall', true); fill(48, 87, 48, 99, 3.6, 'wall', true);
fill(35, 65, 41, 81, 2.5, 'pave', true); fill(42, 73, 47, 86, 2.5, 'cobble'); fill(48, 73, 48, 86, 3.1, 'wall', true);
fill(42, 64, 47, 72, 2, 'cobble'); fill(48, 58, 48, 72, 2.6, 'wall', true);
fill(26, 59, 47, 63, 2, 'cobble'); fill(25, 64, 41, 64, 2.6, 'wall', true); fill(25, 59, 25, 64, 2.6, 'wall', true); fill(34, 58, 48, 58, 2.6, 'wall', true); // the overlook
fill(28, 58, 33, 58, 1.5, 'stair'); fill(26, 58, 27, 58, 2.6, 'wall', true);
// ================= THE HARBOUR
fill(16, 44, 27, 57, 1, 'pave', true); fill(26, 46, 33, 57, 1, 'cobble'); fill(34, 37, 34, 57, 1.6, 'wall', true);
fill(21, 37, 27, 45, 1, 'pave', true); fill(28, 37, 33, 45, 1, 'cobble'); fill(21, 36, 27, 36, 1, 'pave', true);
fill(28, 36, 33, 36, -2, 'rubble');
// the fish quay: a boat has been thrown across the straight way down, so you go round by the water
fill(35, 45, 42, 57, 1, 'cobble'); fill(34, 47, 34, 49, 1, 'cobble'); fill(34, 54, 34, 56, 1, 'cobble'); fill(43, 45, 43, 57, 1.6, 'wall', true); fill(35, 44, 43, 44, 1.6, 'wall', true);
fill(43, 50, 48, 51, 0.8, 'pier'); fill(48, 49, 50, 52, 0.8, 'pier');
fill(25, 26, 34, 35, 1, 'cobble'); fill(35, 26, 35, 35, 1.6, 'wall', true); fill(25, 25, 34, 25, 1.6, 'wall', true);
fill(20, 27, 24, 31, -0.75, 'dock'); fill(20, 32, 24, 32, -.35, 'pier'); fill(23, 31, 23, 31, 0.5, 'pier'); fill(21, 31, 21, 31, 0.5, 'pier');
fill(27, 27, 27, 28, 0.5, 'stair'); fill(26, 27, 26, 28, 0, 'stair'); fill(25, 27, 25, 28, -0.5, 'stair'); // a wide stair, cut into the quay, going down the way you're walking
fill(20, 33, 24, 33, 0.2, 'block', true); fill(0, 30, 9, 31, .5, 'cause'); fill(5, 30, 5, 30, -3, 'sea'); fill(2, 31, 2, 31, -3, 'sea'); // the sea wall; and what's through the gate
fill(20, 22, 24, 26, 1.2, 'pave', true);
fill(11, 24, 19, 33, 1, 'cobble'); fill(11, 34, 19, 34, 1.4, 'wall', true); fill(10, 24, 10, 34, 1.6, 'wall', true);
fill(14, 22, 15, 23, 0.5, 'cause'); fill(15, 17, 15, 18, .5, 'cause'); fill(13, 13, 16, 14, 1, 'refuge'); fill(14, 9, 14, 10, .5, 'cause'); // what is left of the causeway
fill(9, 1, 20, 7, 1, 'rock');
// the eastern cliffs, seen and never reached
for (let z = 12; z <= 37; z++) for (let x = 44; x <= 58; x++) { const e = Math.min(x - 43.5, 38 - z, z - 11) + Math.sin(x * 1.7 + z * .9) * .8; if (e > .4) Object.assign(cell(x, z), { h: Math.min(5.5, 1.2 + Math.round(e * 2) * .75), t: 'rock', solid: true }); }
// ================= THE CHURCH, inside
fill(6, 128, 31, 140, 3, 'nave'); fill(10, 133, 31, 134, 3, 'carpet'); fill(6, 131, 9, 136, 3.5, 'carpet');
fill(8, 120, 15, 126, 3, 'boards'); fill(11, 127, 11, 127, 3, 'boards');
// ================= THE TOWER, room by room
disc(11, 163, 6.6, 4, 'floor'); fill(7, 163, 7, 163, 4.5, 'pier'); fill(5, 160, 6, 164, 6.5, 'pier'); // the flooded foot
for (const [x, z] of [[31, 168], [36, 163], [31, 158], [26, 163]]) fill(x - 1, z - 1, x + 1, z + 1, 7, 'tstone'); fill(30, 162, 32, 164, 7, 'boards'); // the turning gear
disc(50, 163, 5.6, 10, 'floor');            // the keeper's room
disc(12, 186, 7.6, 13, 'floor');            // beneath the lens
for (let z = 176; z <= 197; z++) for (let x = 26; x <= 47; x++) if (Math.hypot(x - 36, z - 186) <= 10.2) Object.assign(cell(x, z), { h: 16, t: 'deck', solid: false }); // the deck, all the way round outside
disc(36, 186, 6.2, 16, 'floor');            // the lamp room

fill(5, 333, 18, 338, 8, 'tstone'); fill(12, 325, 18, 329, 9.5, 'tstone'); // the weight room: a ledge, a drop, and the way on
export const PANS = [[6, 330, 8, 332], [14, 330, 16, 332]]; PANS.forEach(p => fill(...p, 8, 'pan'));
disc(33, 331, 10.2, 13, 'floor');           // the second light
disc(53, 331, 5.2, 16, 'floor');            // the gallery, outside
// ================= THE OLD BREAKWATER, a long way round to the light. It runs up the screen, from z 302 to z 202.
fill(42, 292, 49, 300, 1, 'cobble'); fill(41, 301, 50, 301, 2.4, 'wall', true); fill(41, 292, 41, 300, 1.6, 'wall', true); fill(50, 292, 50, 300, 1.6, 'wall', true); fill(42, 291, 44, 291, 1.6, 'wall', true); fill(47, 291, 49, 291, 1.6, 'wall', true);
fill(45, 275, 46, 291, .5, 'cause'); fill(44, 283, 47, 284, 1, 'refuge'); fill(46, 278, 46, 280, -3, 'sea'); fill(45, 287, 45, 288, -3, 'sea'); fill(44, 272, 47, 275, 1, 'refuge');
fill(43, 273, 43, 274, .5, 'cause'); fill(42, 273, 42, 274, .05, 'cause'); fill(35, 273, 41, 274, -.45, 'cause'); fill(34, 273, 34, 274, .05, 'cause'); fill(33, 272, 33, 275, .5, 'cause'); fill(30, 271, 32, 275, 1, 'refuge');
fill(30, 265, 33, 267, 1.55, 'wall'); fill(30, 264, 33, 264, 1.02, 'refuge'); // an old lock wall, too high to climb unless the sea gives you a leg up
// then the drowned part of the town. Rooftops first: a flat one, a ridge, and an alley with a bus in it
fill(30, 259, 34, 263, .5, 'roofflat'); fill(33, 252, 33, 258, 1.02, 'ridge'); fill(33, 251, 33, 251, .5, 'step'); fill(33, 250, 33, 250, .05, 'step'); fill(32, 245, 33, 249, -.45, 'tin'); fill(33, 244, 33, 244, .05, 'step'); fill(33, 243, 33, 243, .5, 'step'); fill(30, 238, 34, 242, 1.02, 'roofflat');
// the street. Most of the time it is under the sea
fill(29, 239, 29, 241, .5, 'step'); fill(28, 239, 28, 241, .05, 'step'); fill(27, 239, 27, 241, -.45, 'step'); fill(26, 239, 26, 241, -.95, 'step'); fill(14, 238, 25, 242, -1.45, 'road'); fill(14, 243, 25, 243, -.95, 'wall', true);
fill(20, 237, 20, 237, -.95, 'step'); fill(19, 237, 19, 237, -.45, 'step'); fill(18, 237, 18, 237, .05, 'step'); fill(17, 237, 17, 237, .5, 'step'); fill(15, 237, 16, 237, 1.02, 'refuge'); // somebody's front steps
fill(13, 239, 13, 241, -.95, 'step'); fill(12, 239, 12, 241, -.45, 'step'); fill(11, 239, 11, 241, .05, 'step'); fill(10, 239, 10, 241, .5, 'step'); fill(6, 238, 9, 242, 1.02, 'roofflat');
// the church: along the ridge, over the hole in the slates, to the belfry
fill(8, 228, 8, 237, 1.02, 'ridge'); fill(8, 232, 8, 233, .5, 'step'); fill(7, 226, 9, 227, 1.02, 'refuge');
// the long road, too long for one tide; then a boat on a loose rope, and a roof you can only reach at high water
fill(10, 224, 10, 227, .5, 'step'); fill(11, 224, 11, 226, .05, 'step'); fill(12, 224, 12, 226, -.45, 'step'); fill(13, 224, 13, 226, -.95, 'step'); fill(14, 222, 38, 226, -1.45, 'road'); fill(14, 227, 38, 227, -.95, 'wall', true); fill(23, 222, 28, 227, SEABED, 'sea'); // broken: there is no walking across the middle
fill(39, 223, 39, 225, -.95, 'step'); fill(40, 223, 40, 225, -.45, 'step'); fill(41, 223, 41, 225, .05, 'step'); fill(42, 223, 42, 225, .5, 'step'); fill(43, 221, 46, 226, 1.02, 'roofflat'); fill(44, 220, 45, 220, .5, 'step');
fill(43, 205, 46, 209, 1.5, 'roofflat'); fill(42, 206, 42, 208, 1.02, 'step');
fill(5, 201, 21, 211, 1, 'rock');
// the pieces that do not hold: [part, kind, cells], in the order you meet them
export const LOOSE = [];
for (let x = 41; x >= 22; x--) LOOSE.push(['run', 'block', [[x, 206], [x, 207]]]);
// things the tide picks up. k: what it is; at rest at [x, z]; each high water takes it to the other end
export const FLOATERS = [{ k: 'deck', x: 31.5, z: 269.5 }, { k: 'car', x: 23, z: 239.4, to: [21, 239.2], c: 0x8a6a34 }, { k: 'car', x: 17.6, z: 241.2, to: [19.2, 241.5], c: 0x3a5a6a },
  { k: 'crate', x: 16.4, z: 225.7, to: [18.6, 225.9] }, { k: 'car', x: 21.6, z: 223.4, to: [29.8, 223.4], c: 0x8a3a30 }, { k: 'car', x: 36, z: 225.6, to: [32.6, 225.8], c: 0x55704a }, { k: 'boat', x: 45, z: 218.55, to: [45, 211.45] }];
export const setLoose = (r, on) => r[2].forEach(([x, z]) => Object.assign(cell(x, z), on ? { h: 1.02, t: r[1], solid: false } : { h: SEABED, t: 'sea', solid: false })); LOOSE.forEach(r => setLoose(r, true));
// where you can catch your breath, and where the sea puts you back
export const STOPS = [[45.5, 296.5], [45.9, 284], [45.6, 274], [31.4, 273.4], [31.5, 266], [33.5, 257], [32, 240], [7.9, 240], [8.5, 227], [44.5, 223.5], [44.5, 207.4], [18.5, 207]];

// ================= CHAPTER TWO. Up from the drowned harbour road, through the underpass, past the flats, to the ground in front of Jacob's church
fill(30, 354, 62, 360, 1, 'pave', true); fill(36, 360, 55, 360, 1, 'pave'); fill(36, 361, 55, 365, 1, 'road'); fill(43, 366, 55, 366, 1.6, 'wall', true);      // the first street
fill(56, 360, 56, 365, .55, 'road'); fill(57, 360, 57, 365, .1, 'road'); fill(58, 358, 58, 366, -.4, 'road'); fill(59, 356, 62, 368, -.95, 'road');            // and the end of it that is already the sea's
fill(30, 361, 35, 379, 1, 'pave', true); fill(36, 366, 36, 378, 1, 'pave'); fill(37, 366, 42, 378, 1, 'road'); fill(43, 366, 43, 379, 1.6, 'wall', true);       // down past the bus stop
fill(39, 370, 42, 375, .55, 'road'); fill(40, 371, 42, 374, .1, 'road');                                                                                     // where the road has sunk
fill(30, 379, 46, 379, 1.6, 'wall', true); fill(37, 379, 41, 379, .55, 'road'); fill(37, 380, 41, 380, .2, 'road'); fill(34, 381, 45, 391, -2.6, 'sea');         // the underpass, full
fill(26, 380, 33, 393, 2.2, 'wall', true); fill(46, 380, 50, 393, 2.2, 'wall', true); fill(34, 392, 45, 393, 1.6, 'wall', true); fill(37, 392, 41, 392, .2, 'road'); fill(37, 393, 41, 393, .55, 'road');
fill(0, 394, 44, 429, 1, 'pave', true); fill(26, 394, 42, 397, 1, 'road'); fill(43, 394, 43, 398, 1.6, 'wall', true); fill(26, 398, 32, 429, 1, 'road');         // the terrace, and the street down
fill(10, 411, 25, 418, 1, 'pave');                                                                                                                            // the yard behind the church
fill(33, 411, 33, 430, 2.75, 'wall', true); fill(34, 412, 44, 425, 1, 'pave', true); fill(41, 412, 44, 425, .55, 'road', true); fill(45, 412, 46, 425, -.4, 'road', true); // the playground, over the wall
fill(5, 424, 12, 437, 1, 'pave'); fill(5, 424, 12, 424, 2.75, 'wall', true); fill(10, 430, 32, 437, 1, 'pave'); fill(16, 429, 21, 429, 1.3, 'step');               // the forecourt, and the church steps
fill(0, 424, 4, 440, 1, 'pave', true); fill(5, 438, 32, 438, .55, 'road', true); fill(5, 439, 33, 439, .1, 'road', true); fill(5, 440, 34, 440, -.4, 'road', true); fill(5, 441, 35, 444, -.95, 'road', true);
fill(33, 431, 33, 438, .55, 'road', true); fill(34, 426, 34, 439, .1, 'road', true); fill(35, 426, 35, 440, -.4, 'road', true); fill(36, 426, 40, 444, -.95, 'road', true);
fill(8, 458, 19, 467, 7, 'boards'); fill(7, 457, 20, 457, 7, 'pave', true); fill(7, 457, 7, 468, 7, 'pave', true); fill(8, 468, 19, 469, 7, 'pave');              // the third floor, and its balcony

// ================= CHAPTER THREE. The road down into the valley, the village at the bottom of it, one cottage, and what is inside the church
// the middle of the road, bend by bend; and where the river has decided to cross it: [x, z, which way the water goes]
export const LANE = [[7, 490], [15, 490.5], [23, 493], [28.5, 499], [31, 506], [37, 510.5], [45, 512], [50, 517], [51, 526], [48, 534], [41, 539.5], [35, 545], [33.5, 553], [36, 561], [43, 566.5], [50, 571.5], [53, 579], [52, 588], [47, 596], [41, 603], [38, 611]];
export const FORDS = [[29.4, 501.8, -.2], [40.5, 511.4, 1.7], [50.6, 521.8, .05], [44.5, 536.8, .95], [39.8, 564, 2.2], [46.6, 569, 2.15], [52.6, 583, .05]];
// the wrong turnings: each starts from a bend, and goes nowhere
export const SPURS = [[4, [30, 513], [26, 519], [20, 523], [13.5, 524]], [11, [29, 547], [22, 549], [17, 554], [14, 560], [9.5, 562]], [17, [56, 594], [59, 600], [57.5, 606]]].map(([i, ...p]) => [LANE[i], ...p]), TURNINGS = [4, 11, 17];
// what is lying in it: which bend, how far to the next, how far off the middle (minus is the left), how big, what
export const STREWN = [[6, .35, -1.15, .8, 'tree'], [8, .75, 1.15, .8, 'tree'], [10, .55, -1.1, .8, 'tree'], [11, .45, 1.2, .95, 'car'], [12, .5, -1.1, .75, 'tree'], [14, .45, 1.1, .75, 'tree'], [15, .75, -1.2, .95, 'car'], [17, .6, 1.1, .8, 'tree']].map(([i, k, o, r, t]) => { const [a, b] = LANE[i], [c, d] = LANE[i + 1], L = Math.hypot(c - a, d - b), dx = (c - a) / L, dz = (d - b) / L; return { x: a + (c - a) * k - dz * o, z: b + (d - b) * k + dx * o, r, t, a: Math.atan2(dx, dz), s: Math.sign(o) }; });
const along = (f, L = LANE) => { for (let i = 0; i < L.length - 1; i++) { const [a, b] = L[i], [c, d] = L[i + 1], n = Math.ceil(Math.hypot(c - a, d - b) * 3); for (let k = 0; k < n; k++) f(a + (c - a) * k / n, b + (d - b) * k / n); } };
const blob = (x, z, r, f) => { for (let j = Math.floor(z - r); j <= z + r; j++) for (let i = Math.floor(x - r); i <= x + r; i++) if (Math.hypot(i + .5 - x, j + .5 - z) <= r) f(cell(i, j), i, j); };
along((x, z) => blob(x, z, 11, c => { if (c.t === 'sea') Object.assign(c, { h: 1.5, t: 'field', solid: true }); })); for (const s of SPURS) along((x, z) => blob(x, z, 12, c => { if (c.t === 'sea') Object.assign(c, { h: 1.5, t: 'field', solid: true }); }), s); for (const s of [LANE, ...SPURS]) along((x, z) => blob(x, z, 2.3, c => Object.assign(c, { h: 1.2, t: 'lane', solid: false })), s);
blob(7.6, 526.6, 5.4, (c, i, j) => { if (c.t !== 'lane') { const d = Math.hypot(i + .5 - 7.6, j + .5 - 526.6); Object.assign(c, d < 2.7 ? { h: 1.5, t: 'field', solid: true } : { h: -.6, t: 'bed', solid: true }); } }); // the last dry bit of somebody's field
for (const [x, z, a] of FORDS) for (let s = -13; s <= 13; s += .4) blob(x + Math.cos(a) * s + Math.sin(s * .5) * .5, z + Math.sin(a) * s, 1.75, (c, i, j) => { if (c.t === 'lane') Object.assign(c, { h: .55 }); else if (c.t !== 'sea' && c.t !== 'bed') Object.assign(c, { h: -.6, t: 'bed', solid: true }); });
fill(4, 620, 60, 632, 1, 'field', true); fill(4, 632, 60, 637, 1, 'cobble'); fill(4, 638, 60, 639, .8, 'field', true); fill(4, 640, 60, 641, .3, 'field', true); fill(4, 628, 9, 631, -.8, 'bed', true); fill(4, 632, 9, 637, 1.15, 'pier'); fill(0, 620, 3, 631, 1.35, 'field', true); fill(0, 632, 3, 637, 1.15, 'lane'); fill(0, 638, 3, 641, 1.25, 'field', true); fill(4, 631, 9, 631, 1.7, 'wall', true); fill(4, 638, 9, 638, 1.7, 'wall', true); fill(4, 639, 9, 641, -.8, 'bed', true);
fill(41, 634, 57, 641, 1.2, 'field'); fill(41, 632, 57, 633, 1.2, 'field', true); fill(47, 634, 51, 641, 1.2, 'cause'); fill(41, 642, 57, 642, 1.9, 'wall', true); fill(41, 638, 41, 642, 1.9, 'wall', true); fill(58, 632, 58, 642, 1.9, 'wall', true); fill(4, 642, 40, 642, -.2, 'field', true);
fill(8, 686, 17, 694, 7, 'boards'); fill(7, 685, 18, 685, 7, 'pave', true); fill(7, 685, 7, 695, 7, 'pave', true);   // his cottage
fill(8, 706, 21, 723, 3, 'flag2'); fill(12, 706, 17, 709, 3.4, 'flag2'); fill(7, 705, 22, 705, 3, 'pave', true); fill(7, 705, 7, 724, 3, 'pave', true); // his church

// ================= CHAPTER FOUR. The university: the long hall with the sea coming in at the windows, the library, the porter's desk, and the roof
// the hall. Eight windows: [z, half as wide, when it is hit]. Two sets of four; the second set goes along like a zip
export const PANES = [[792, 1.3, 0], [786, 1.3, 2.3], [780, 1.3, .9], [774, 1.3, 3.2], [765.6, 1.55, 0], [762.1, 1.55, .8], [758.6, 1.55, 1.6], [755.1, 1.55, 2.4]];
fill(8, 746, 14, 800, .15, 'lino'); fill(7, 745, 7, 801, 0, 'pave', true); fill(8, 745, 15, 745, 0, 'pave', true); fill(8, 801, 14, 801, 0, 'pave', true); for (const z of [786, 780, 774]) fill(9, z - 1, 13, z, -.12, 'lino'); fill(8, 768, 14, 770, .4, 'lino'); fill(8, 746, 14, 752, .4, 'lino');
// the library. One floor of it, mostly gone; the desks are high enough, and nothing else is
fill(8, 806, 29, 832, -.42, 'boards'); fill(7, 805, 7, 833, 0, 'pave', true); fill(8, 805, 30, 805, 0, 'pave', true); fill(8, 812, 29, 815, SEABED, 'sea'); fill(20, 816, 29, 832, SEABED, 'sea');
fill(25, 806, 29, 810, 1, 'desk'); fill(24, 807, 24, 809, .55, 'desk'); fill(23, 807, 23, 809, .05, 'desk'); fill(15, 806, 18, 811, 1, 'desk'); fill(19, 807, 19, 809, .55, 'desk'); fill(20, 807, 20, 809, .05, 'desk');
fill(15, 816, 19, 819, 1, 'desk'); fill(14, 817, 14, 818, .55, 'desk'); fill(13, 817, 13, 818, .05, 'desk'); fill(8, 827, 10, 831, 1, 'desk'); fill(13, 822, 19, 832, SEABED, 'sea'); fill(8, 806, 10, 811, SEABED, 'sea');
// three bookcases, and the ground each of them makes when it comes down
export const CASES = [{ x: 17, z: 811.5, len: 4.6, w: 2, cells: [[16, 812, 17, 815, 1, 'shelf']], was: [[16, 812, 17, 815, SEABED, 'sea']] }, { x: 12, z: 822.9, len: 4.6, w: 2, cells: [[11, 823, 12, 823, .05, 'shelf'], [11, 824, 12, 828, .55, 'shelf']], was: [[11, 823, 12, 828, -.42, 'boards']] }, { x: 18, z: 819.5, len: 4.6, w: 2, cells: [[17, 820, 18, 823, 1, 'shelf']], was: [[17, 820, 18, 821, -.42, 'boards'], [17, 822, 18, 823, SEABED, 'sea']] }];
fill(16, 824, 19, 826, 1, 'desk'); // local history, out on its own
export const setCase = (i, on) => (on ? CASES[i].cells : CASES[i].was).forEach(c => fill(...c));
fill(8, 838, 22, 855, 1, 'flag2'); fill(7, 837, 7, 855, 1, 'pave', true); fill(8, 837, 23, 837, 1, 'pave', true); fill(16, 838, 21, 839, 1, 'flag2', true); // the last landing, six floors up
// the roof
fill(6, 868, 35, 899, 14, 'leads'); for (const q of [[6, 868, 35, 868], [6, 899, 35, 899], [6, 868, 6, 899], [35, 868, 35, 899]]) fill(...q, 14.8, 'wall', true); fill(8, 869, 12, 871, 14, 'leads', true); fill(13, 878, 15, 880, 14.5, 'desk'); for (const q of [[5, 867, 36, 867], [5, 900, 36, 900], [5, 867, 5, 900], [36, 867, 36, 900]]) fill(...q, 14.8, 'air', true); // and then nothing, for a very long way
// the lift shaft, from the first floor to the seventh. A ledge on every floor, and whatever is floating in the middle
fill(7, 1539, 7, 1552, 0, 'pave', true); fill(8, 1539, 29, 1539, 0, 'pave', true); fill(16, 1542, 18, 1545, 1, 'floor'); fill(8, 1542, 9, 1546, 4, 'floor'); fill(8, 1540, 13, 1541, 7, 'floor'); fill(14, 1540, 18, 1541, 10, 'floor'); fill(8, 1547, 9, 1551, 13, 'floor'); fill(19, 1540, 23, 1541, 16, 'floor'); fill(24, 1540, 28, 1541, 19, 'floor'); // each of them only a shelf, so that you can see what's underneath
// the science floor. Dry lino, and the places where it isn't: [z0, z1]
export const WET = { a: [1601, 1607], r1: [1591, 1593], r2: [1586, 1588], r3: [1581, 1583], b: [1569, 1576] }, SHUT = 1596;
fill(8, 1564, 15, 1611, .4, 'lino'); fill(7, 1563, 7, 1612, 0, 'pave', true); fill(8, 1563, 16, 1563, 0, 'pave', true); for (const k in WET) fill(8, WET[k][0], 15, WET[k][1], 0, 'lino'); fill(11, 1572, 12, 1573, .4, 'lino');
// the student flats: a corridor, two bedrooms, a kitchen, and the top of their own stairs
fill(7, 1625, 7, 1657, 1, 'pave', true); fill(8, 1625, 24, 1625, 1, 'pave', true); fill(8, 1652, 19, 1656, 1, 'lino'); fill(8, 1651, 23, 1651, 1.75, 'part', true); fill(11, 1651, 12, 1651, 1, 'lino'); fill(8, 1644, 14, 1650, 1, 'rug'); fill(15, 1644, 15, 1650, 1.75, 'part', true); fill(15, 1646, 15, 1647, 1, 'boards'); fill(16, 1644, 23, 1650, 1, 'boards');
fill(8, 1643, 23, 1643, 1.75, 'part', true); fill(19, 1643, 20, 1643, 1, 'shop'); fill(8, 1634, 23, 1642, 1, 'shop'); fill(8, 1633, 23, 1633, 1.75, 'part', true); fill(10, 1633, 11, 1633, 1, 'lino'); fill(8, 1626, 19, 1632, 1, 'lino');
export const RINGAT = [23, 888];

// ================= CHAPTER FIVE. A prison: the landing with the cells on it, the hall below, and the yard; then the places Matthew remembers, and the one the priest dreams
export const CELLS = [9.5, 13.5, 17.5, 21.5, 25.5]; // the middle of each. The third is theirs, the fourth is the lad's
fill(8, 925, 27, 930, 4, 'slab'); fill(28, 925, 33, 927, 4, 'slab', true); fill(28, 928, 33, 930, 4, 'slab'); for (const x of [11, 15, 19, 23, 27]) fill(x, 925, x, 927, 4, 'slab', true); fill(7, 924, 34, 924, 4, 'pave', true); fill(7, 925, 7, 946, 0, 'pave', true);
fill(8, 931, 29, 945, 0, 'lino'); fill(30, 939, 33, 945, 0, 'lino'); fill(33, 931, 33, 938, 0, 'lino', true); for (let i = 0; i < 8; i++) fill(30, 931 + i, 32, 931 + i, 3.5 - i * .5, 'slab');
fill(8, 956, 25, 973, 0, 'cobble'); fill(7, 955, 26, 955, 0, 'pave', true); fill(7, 956, 7, 974, 0, 'pave', true); fill(26, 956, 26, 974, .9, 'wall', true); fill(8, 974, 25, 974, .9, 'wall', true); // the yard
// the dream: an aisle, a stair, and a roof, in the wrong order
fill(27, 1020, 30, 1037, 0, 'carpet'); for (let i = 0; i < 8; i++) fill(27, 1012 + i, 30, 1012 + i, 4 - i * .5, 'tstone'); fill(25, 1006, 31, 1011, 4, 'tstone'); fill(9, 1005, 24, 1012, 4, 'leads');
export const DREAMED = [[28.9, 1035.4], [28.9, 1011], [27.4, 1008.8], [11, 1008.8]];
fill(8, 1048, 25, 1064, 1, 'rug'); fill(7, 1047, 26, 1047, 1, 'pave', true); fill(7, 1048, 7, 1065, 1, 'pave', true); // the library on Harbour Street
fill(8, 1072, 20, 1084, 1, 'boards'); fill(7, 1071, 21, 1071, 1, 'pave', true); fill(7, 1072, 7, 1085, 1, 'pave', true); // his house
// the supermarket. Six aisles, a door at the end of each, and a gap in every row of shelves: [first x, when its door opens]
export const AISLES = [[8, 0], [12, 3.4], [16, 1.2], [20, 5], [24, 2.3], [28, 6.1]], ROWS = [[11, 1104], [15, 1099], [19, 1107], [23, 1100], [27, 1105]];
fill(8, 1092, 30, 1116, .1, 'shop'); fill(7, 1091, 31, 1091, 0, 'pave', true); fill(7, 1092, 7, 1117, 0, 'pave', true); for (const [x, g] of ROWS) { fill(x, 1095, x, 1112, .1, 'shop', true); fill(x, g, x, g + 1, .1, 'shop'); }

// ================= CHAPTER SIX. The block under the prison, the mountain with the ark on it, supper, and a road with a bend in it
// the block: [middle of the door, who is behind it]. The shutter is between the third and the fourth
export const DOORS6 = [[20, 'dennis'], [25, 'tiny'], [30, ''], [37, ''], [42, 'lad']], SHUTTER = 33;
fill(8, 1128, 12, 1132, 2, 'slab'); for (let i = 0; i < 4; i++) fill(13 + i, 1128, 13 + i, 1132, 1.6 - i * .4, 'slab'); fill(17, 1128, 32, 1132, 0, 'slab'); fill(33, 1128, 33, 1132, -.25, 'slab'); fill(34, 1128, 45, 1132, -.5, 'slab'); fill(17, 1124, 32, 1126, 0, 'slab', true); fill(34, 1124, 45, 1126, -.5, 'slab', true);
fill(7, 1127, 46, 1127, 0, 'pave', true); fill(7, 1123, 46, 1123, 0, 'pave', true); fill(7, 1128, 7, 1133, 0, 'pave', true); fill(46, 1123, 46, 1133, 0, 'pave', true); for (const x of [17, 22, 27, 32, 34, 39, 44]) fill(x, 1124, x, 1126, 0, 'pave', true);
fill(10, 1668, 23, 1679, 0, 'slab'); fill(9, 1667, 24, 1667, 0, 'pave', true); fill(9, 1668, 9, 1680, 0, 'pave', true); // the stores
// the mountain. Five men go along the bottom, up, and along the top
export const TRAIL = [[37.4, 1210.5], [10.4, 1210.5], [10.4, 1197.5], [40.2, 1197.5]], GAP6 = [28, 31], BOARDS6 = [1196, 1198, 1195, 1199]; // the rows of the hole that the four new planks go over
fill(4, 1166, 50, 1218, -2, 'lane', true); fill(6, 1200, 44, 1207, .9, 'field', true); fill(6, 1213, 44, 1217, -.3, 'field', true); fill(6, 1208, 42, 1212, 0, 'lane'); fill(14, 1206, 28, 1207, 0, 'lane'); for (let i = 0; i < 8; i++) fill(8, 1200 + i, 12, 1200 + i, 1.75 - i * .25, 'lane'); fill(8, 1195, 42, 1199, 2, 'lane'); fill(8, 1194, 42, 1194, 1.4, 'field', true); fill(GAP6[0], 1194, GAP6[1], 1199, -2.4, 'lane', true); fill(GAP6[0], 1197, GAP6[1], 1197, 2, 'boards'); fill(4, 1208, 7, 1212, 1.6, 'field', true); fill(4, 1195, 7, 1207, 3, 'field', true);
fill(8, 1224, 29, 1242, 1, 'boards'); fill(7, 1223, 30, 1223, 1, 'pave', true); fill(7, 1224, 7, 1243, 1, 'pave', true); fill(38, 1226, 50, 1238, 1, 'boards'); fill(37, 1225, 51, 1225, 1, 'pave', true); fill(37, 1226, 37, 1239, 1, 'pave', true); // supper, and where they slept
fill(0, 1258, 63, 1288, .15, 'field', true); fill(0, 1270, 63, 1274, 0, 'road'); fill(0, 1268, 63, 1269, .15, 'field'); fill(0, 1275, 63, 1276, .15, 'field'); fill(0, 1264, 63, 1267, -.8, 'bed', true); fill(25, 1267, 33, 1267, -.25, 'field'); fill(25, 1266, 33, 1266, -.6, 'field'); // the road, and the bank down to the other car

// ================= CHAPTER SEVEN. A room with a bar in it, the hold, and the ground in front of the door while there is any
fill(8, 1306, 27, 1316, 1, 'rug'); fill(7, 1305, 28, 1305, 1, 'pave', true); fill(7, 1306, 7, 1317, 1, 'pave', true);
fill(8, 1324, 31, 1338, 1, 'boards'); fill(7, 1323, 32, 1323, 1, 'pave', true); fill(7, 1324, 7, 1339, 1, 'pave', true);
export const DRY7 = [[30.5, 1359], [30.5, 1365], [24, 1370], [16, 1373]], MOUND = [15.5, 1373.5], TENTS = [38, 43, 48, 53].flatMap(x => [1362, 1367.4, 1372.8].map(z => [x, z])), LASTTENT = [51.5, 1381.5];
fill(4, 1344, 58, 1351, 1, 'pave', true); fill(4, 1352, 58, 1382, 1, 'lane'); fill(4, 1383, 58, 1384, .5, 'lane', true); fill(4, 1385, 58, 1386, -.2, 'lane', true); for (let i = 0; i < 7; i++) fill(28, 1352 + i, 32, 1352 + i, 3.1 - i * .3, 'boards');
for (let k = 0; k < 3; k++) { const [a, b] = DRY7[k], [c, d] = DRY7[k + 1], n = Math.ceil(Math.hypot(c - a, d - b) * 3); for (let i = 0; i <= n; i++) blob(a + (c - a) * i / n, b + (d - b) * i / n, 1.5, c2 => { if (c2.t === 'lane') Object.assign(c2, { h: 1.35, t: 'cause' }); }); } blob(...MOUND, 3.4, c => Object.assign(c, { h: 1.35, t: 'cause' })); blob(...MOUND, 2.5, c => Object.assign(c, { h: 1.75, t: 'field' }));
fill(13, 1702, 27, 1706, 2, 'pan'); // Tuesday: halfway up the side of the ship, on the scaffolding
fill(4, 1352, 16, 1360, 2.4, 'field', true); // the hill with the bungalows on it

// the far end of the way round by the school, where the road comes up out of it
fill(16, 1424, 25, 1461, -.55, 'road'); fill(16, 1453, 51, 1461, -.55, 'road'); fill(43, 1453, 51, 1507, -.55, 'road'); fill(26, 1424, 40, 1452, -.6, 'pave'); fill(16, 1462, 30, 1472, -.6, 'pave'); fill(52, 1452, 63, 1500, -.6, 'pave'); // the streets, under the water
[[1508, -.85], [1509, -.4], [1510, 0], [1511, .4], [1512, .8]].forEach(([z, h]) => fill(43, z, 51, z, h, 'road')); fill(43, 1513, 51, 1515, 1, 'road');

// which place a spot belongs to. Only the one you are in is ever drawn.
export const roomOf = (x, z) => z >= 1690 ? 'scaf' : z >= 1664 ? 'stores' : z >= 1616 ? 'uflat' : z >= 1562 ? 'ulab' : z >= 1536 ? 'ulift' : z >= 1415 ? 'float' : z >= 1341 ? 'front' : z >= 1320 ? 'hold' : z >= 1302 ? 'cabin' : z >= 1252 ? 'jroad' : z >= 1220 ? 'mess' : z >= 1163 ? 'track' : z >= 1121 ? 'block' : z >= 1088 ? 'mshop' : z >= 1068 ? 'mhouse' : z >= 1044 ? 'mlib' : z >= 980 ? 'dream' : z >= 950 ? 'yard' : z >= 918 ? 'wing' : z >= 862 ? 'uroof' : z >= 836 ? 'ustair' : z >= 804 ? 'ulib' : z >= 742 ? 'uhall' : z >= 702 ? 'gold' : z >= 682 ? 'cottage' : z >= 618 ? 'village' : z >= 480 ? 'valley' : z >= 454 ? 'flat' : z >= 354 ? 'estate' : z >= 312 ? (x < 21 ? 'shaft' : x < 45.5 ? 'shade' : 'gallery') : z > 198 ? 'mole' : z < 118 ? 'out' : z < 150 ? 'church' : z < 176 ? (x < 21 ? 'foot' : x < 42 ? 'gear' : 'keeper') : x < 24 ? 'lens' : 'lamp';
const ring = (cx, cz, r, as) => as.map(a => { const t = a * Math.PI / 180; return { a, x: cx + r * Math.cos(t), z: cz + r * Math.sin(t) }; });
// the two rooms with a light in them: how many beams, how fast, what there is to stand behind, and the way out
export const LIGHTS = {
  lens: { x: 12.5, z: 186.5, r: 7.4, beams: 1, speed: 1.2, pillars: ring(12.5, 186.5, 4.3, [92, 137, 182, 227, 272, 317, 4]), out: [18, 187.6] },
  shade: { x: 33.5, z: 331.5, r: 10, beams: 2, speed: .95, pillars: ring(33.5, 331.5, 7, [92, 138, 255, 300, 345]), out: [42.3, 334] },
};

export const LEVEL = {
  light2: { x: 13, z: 205.4 },
  dock: { x0: 20, z0: 27, x1: 26, z1: 33 }, well: { x: 11.5, z: 163.5, r: 6.9, x0: 7, z0: 156, x1: 18, z1: 170 },
  causeway: { z0: 8, z1: 24 }, lighthouse: { x: 13, z: 3.6, r: 1.7 }, church: { x: 8, y: 3, z: 92 },
  sweep: { x: 12.5, z: 186.5, r: 1.9 }, arm: { x: 31.5, z: 163.5, y: 7 },
  crates: [
    { x: 11, z: 127, set: 'church' }, { x: 31, z: 97, set: 'tow' }, { x: 44, z: 75, set: 'cart' }, { x: 45, z: 75, set: 'cart' },
    { x: 30, z: 41, set: 'street' }, { x: 23, z: 30, set: 'dock' }, { x: 22, z: 29, set: 'dock' }, { x: 21, z: 29, set: 'dock' },
    { x: 11, z: 160, set: 'well' }, { x: 7, z: 335, set: 'shaft' }, { x: 10, z: 335, set: 'shaft' }, { x: 26, z: 334, set: 'shade' },
  ],
  // [x, z, kind]: each blocks its own tile
  props: [
    // city
    [18, 91, 'angel'], [15, 88, 'lamp'], [22, 96, 'lamp'], [22, 87, 'bench'], [14, 97, 'bench'], [28, 88, 'lamp'], [33, 93, 'lamp'], [47, 93, 'lamp'], [42, 86, 'lamp'], [47, 79, 'lamp'], [42, 71, 'lamp'], [47, 66, 'lamp'], [39, 63, 'lamp'], [28, 63, 'lamp'],
    [35, 97, 'rubble'], [36, 95, 'rubble'], [30, 95, 'nets'], [47, 84, 'nets'],
    [42, 75, 'rubble'], [46, 75, 'rubble'], [47, 75, 'barrels'], [44, 74, 'rubble'],
    // harbour
    [29, 38, 'rubble'], [30, 38, 'rubble'], [31, 38, 'rubble'], [28, 39, 'rubble'],
    [28, 46, 'barrier'], [29, 46, 'barrier'], [30, 46, 'barrier'], [31, 46, 'barrier'], [32, 46, 'barrier'], [33, 46, 'barrier'],
    [33, 49, 'lamp'], [28, 43, 'lamp'], [33, 33, 'lamp'], [26, 26, 'lamp'], [18, 25, 'lamp'],
    [27, 56, 'bench'], [35, 50, 'stall'], [35, 52, 'stall'], [42, 52, 'lamp'], [36, 56, 'lamp'], [40, 45, 'barrels'], [41, 45, 'nets'], [37, 46, 'bench'], [35, 45, 'barrels'], [42, 57, 'nets'], [50, 51, 'scope'], [48, 49, 'nets'],
    [33, 28, 'boat'], [34, 28, 'boat'], [18, 32, 'nets'],
    [13, 13, 'post'], [16, 13, 'post'], [18, 3, 'stone'], [10, 6, 'stone'], [19, 6, 'stone'],
    // breakwater
    [43, 299, 'dead'], [48, 293, 'dead'], [43, 293, 'keepout'], [47, 298, 'barrels'], [42, 296, 'nets'], [48, 299, 'rubble'], [44, 284, 'storm'], [47, 272, 'storm'], [44, 272, 'dead'], [30, 271, 'storm'], [30, 275, 'rubble'], [33, 266, 'storm'], [34, 259, 'storm'], [30, 262, 'aerial'], [30, 260, 'pot'], [30, 238, 'pot'], [34, 238, 'storm'], [31, 242, 'aerial'], [15, 237, 'storm'], [24, 242, 'lamp'], [15, 242, 'lamp'], [20, 242, 'dead'], [15, 222, 'lamp'], [19, 222, 'lamp'], [31, 222, 'lamp'], [38, 226, 'lamp'], [22, 222, 'dead'], [35, 222, 'bench'], [46, 226, 'storm'], [43, 221, 'pot'], [43, 226, 'aerial'], [46, 205, 'storm'], [43, 205, 'pot'], [46, 209, 'aerial'], [25, 238, 'bench'], [6, 238, 'pot'], [6, 242, 'storm'], [7, 226, 'storm'], [6, 204, 'stone'], [19, 209, 'stone'], [8, 210, 'stone'], [18, 202, 'stone'],
    // tower
    [10, 162, 'column'], [9, 160, 'rubble'], [15, 159, 'barrels'], [47, 159, 'bed'], [48, 159, 'bed'], [50, 163, 'table'], [54, 161, 'stove'], [46, 164, 'shelf'], [53, 166, 'chair'],
  ],
  // the pillars you hide behind beneath the lens, by angle; low ones stand nearest the camera
  pillars: LIGHTS.lens.pillars,
  // people who are only there: [x, z, who, facing]
  crowd: [
    [35.5, 59.5, 'man', 3.1], [36.8, 59.6, 'woman', 2.9], [38.6, 59.5, 'protester', 3.3], [40.4, 59.6, 'sitter', 2.45], [42, 59.5, 'beggar', 3], [43.6, 59.5, 'woman2', 3.2], [45.4, 59.5, 'protester', 2.8],
    [27.4, 48.6, 'man2', .9], [27.5, 54.6, 'man', 2.6], [31.6, 54.7, 'woman2', 3.3],
    [42.4, 46.6, 'man', 1.5], [42.5, 49.4, 'woman2', 1.7], [42.4, 53.6, 'beggar', 1.4], [42.4, 54.8, 'man2', 1.7], [42.5, 56.4, 'protester', 1.3], [36.7, 50.6, 'man2', -1.4], [36.8, 52.6, 'woman', -1.8], [38.5, 45.6, 'woman2', 3.3], [49.6, 49.6, 'man', 2.3],
    [42.5, 84.5, 'beggar', 1.6], [42.5, 82.5, 'beggar', 1.3], [42.6, 80.5, 'woman2', 1.6],
    [42.6, 77.5, 'sign', .6], [43.5, 76.5, 'sign', .2], [46.5, 77.5, 'sign', -.5], [47.4, 76.4, 'sign', -.2], [46.6, 79.4, 'protester', .1],
    [42.5, 69.5, 'shield', 0], [43.5, 69.5, 'shield', 0], [46.5, 69.5, 'shield', 0], [47.4, 69.5, 'shield', 0],
    [40.4, 89.5, 'soldier', -1.2], [40.5, 92.4, 'soldier', -1.8],
  ],
  // solid without a model of its own: [x0, z0, x1, z1]
  blocks: [[34, 88, 39, 93], [27, 89, 33, 90], [26, 51, 33, 53], [35, 51, 35, 51], [35, 53, 35, 53]],
  // people going somewhere: [who, speed, x0, z0, x1, z1]
  walkers: [['woman', .9, 39.6, 47, 39.6, 56], ['man', .8, 27.5, 62.4, 40, 62.4], ['shield', .8, 43.2, 71.4, 46.8, 71.4]],
  pews: [13, 15, 17, 19, 21, 23, 25, 27],
  // [x, z, w, d, height, colour, roof]
  buildings: [
    [14, 79, 5, 5, 7.6, 0x6b5148, 'gable'], [19, 80, 5, 4, 6.6, 0x4b5a5c, 'flat'], [25, 82, 5, 5, 7.4, 0x5a4a45, 'gable'], [30, 83, 4, 4, 6.4, 0x51605c, 'flat'], [34, 82, 6, 5, 8, 0x6b5148, 'gable'],
    [36, 77, 5, 4, 6.6, 0x4b5a5c, 'flat'], [35, 71, 6, 5, 7, 0x5a4a45, 'gable'], [36, 66, 5, 4, 5.6, 0x51605c, 'flat'],
    [17, 49, 7, 4, 4.8, 0x6b5148, 'gable'], [18, 54, 6, 3, 3.6, 0x51605c, 'flat'],
    [16, 45, 6, 3, 4.2, 0x5a4a45, 'gable'], [23, 45, 3, 2, 5.2, 0x4b5a5c, 'flat'], [22, 41, 5, 4, 5.6, 0x6b5148, 'gable'], [22, 37, 5, 4, 4.4, 0x51605c, 'flat'],
    [20, 22, 5, 5, 3.2, 0x5b4640, 'gable'], [11, 25, 2, 4, 2.4, 0x55615f, 'gable'],
  ],
  // the fronts of the street, standing in it: they have doors down there
  fronts: [[21, 232, 5, 5, 2.5, 0x6b5148, 'gable'], [14, 232, 6, 4.4, 1.9, 0x51605c, 'gable'], [26, 233, 3, 4, 3.1, 0x5a4a45, 'flat'], [14, 215.5, 6, 5, 2.2, 0x5a4a45, 'gable'], [20, 215.5, 5, 5, 3.6, 0x4b5a5c, 'flat'], [25, 215.5, 6, 5, 2.6, 0x6b5148, 'gable'], [31.2, 215.5, 6, 5, 1.8, 0x51605c, 'gable']],
  drowned: [
    [24, 250, 4, 6, .5, 0x5a4a45, 'gable'], [23, 259, 5, 4, -.3, 0x51605c, 'gable'], [39, 262, 4, 4, -.8, 0x6b5148, 'gable'], [39, 250, 4, 5, -1, 0x4b5a5c, 'gable'], [16, 250, 4, 4, .2, 0x6b5148, 'gable'], [49, 212, 4, 5, .4, 0x51605c, 'gable'], [50, 223, 4, 4, -.3, 0x5a4a45, 'gable'], [37, 211, 3, 4, .2, 0x6b5148, 'gable'], [30, 199, 5, 4, .6, 0x51605c, 'gable'], [39, 230, 4, 4, -.9, 0x5a4a45, 'gable'], [1, 246, 4, 5, .4, 0x51605c, 'gable'], [20, 251, 3, 3, -.6, 0x4b5a5c, 'flat'],
    [53, 286, 4, 5, 1.5, 0x5a4a45, 'gable'], [35, 288, 4, 4, .7, 0x51605c, 'gable'], [52, 276, 4, 4, .5, 0x6b5148, 'gable'], [37, 279, 3, 4, .3, 0x4b5a5c, 'flat'], [55, 266, 4, 4, .1, 0x5a4a45, 'gable'],
    [30, 18, 4, 4, 2.4, 0x5a4a45, 'gable'], [25, 14, 3, 4, 1.4, 0x4b5a5c, 'flat'], [36, 19, 4, 3, 3.4, 0x51605c, 'flat'], [23, 7, 4, 3, .5, 0x6b5148, 'gable'], [31, 9, 4, 4, 1.6, 0x51605c, 'gable'],
    [38, 40, 3, 4, .6, 0x5a4a45, 'gable'], [3, 21, 4, 4, 1.2, 0x5a4a45, 'gable'], [5, 15, 3, 3, .3, 0x4b5a5c, 'gable'], [11, 41, 4, 4, 2.6, 0x51605c, 'gable'], [5, 48, 4, 5, 1.8, 0x6b5148, 'gable'], [4, 36, 4, 4, .2, 0x4b5a5c, 'gable'],
    [52, 66, 4, 4, .8, 0x5a4a45, 'gable'], [51, 80, 4, 5, 1.6, 0x51605c, 'gable'], [53, 92, 4, 4, .4, 0x6b5148, 'gable'], [30, 103, 5, 4, .5, 0x5a4a45, 'gable'], [18, 104, 4, 4, 1, 0x4b5a5c, 'gable'], [41, 103, 4, 4, .2, 0x51605c, 'gable'], [12, 66, 5, 5, 1.6, 0x51605c, 'gable'], [18, 70, 4, 4, .6, 0x6b5148, 'gable'],
  ],
};
for (let z = 322; z <= 341; z++) for (let x = 23; x <= 43; x++) { const a = Math.atan2(z - 331, x - 33) * 180 / Math.PI, r = Math.hypot(x - 33, z - 331); if (r > 2.4 && a > 34 && a < 70) cell(x, z).wallCell = cell(x, z).solid = r <= 10.2; }
for (let z = 178; z <= 194; z++) for (let x = 4; x <= 20; x++) { const a = Math.atan2(z - 186, x - 12) * 180 / Math.PI, r = Math.hypot(x - 12, z - 186); if (r > 1.6 && a > 40 && a < 66) cell(x, z).wallCell = cell(x, z).solid = r <= 7.6; }
for (const [a, b, c, d] of LEVEL.blocks) for (let x = a; x <= c; x++) for (let z = b; z <= d; z++) cell(x, z).solid = true;
cell(39, 93).solid = false; // round the end of the sandbags
for (const [x, z, w, d] of LEVEL.buildings) for (let i = x; i < x + w; i++) for (let j = z; j < z + d; j++) cell(i, j).solid = true;
