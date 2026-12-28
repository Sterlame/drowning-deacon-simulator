// Chapter one, as data. x grows down-right on screen, z grows down-left.
// Heights are world units; the sea rests at 0. You can climb a step of 0.55.
// Outdoors is one continuous place. The church and the rooms of the tower sit far off on the same grid.
export const W = 64, H = 352, SEABED = -3;
const cells = Array.from({ length: W * H }, () => ({ h: SEABED, t: 'sea', solid: false }));
export const cell = (x, z) => (x < 0 || z < 0 || x >= W || z >= H) ? { h: SEABED, t: 'sea', solid: true } : cells[z * W + x];
export function fill(x0, z0, x1, z1, h, t, solid = false) { for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) Object.assign(cell(x, z), { h, t, solid }); }
const disc = (cx, cz, r, h, t) => { for (let z = cz - 11; z <= cz + 11; z++) for (let x = cx - 11; x <= cx + 11; x++) if (Math.hypot(x - cx, z - cz) <= r) Object.assign(cell(x, z), { h, t, solid: false }); };

// ================= THE CITY, downhill from the church to the harbour
fill(2, 78, 24, 84, 3, 'pave', true); fill(2, 85, 12, 98, 3, 'pave', true);      // houses, church
fill(13, 85, 24, 98, 3, 'cobble'); fill(12, 99, 24, 99, 3.6, 'wall', true);       // church square
fill(25, 82, 41, 87, 3, 'pave', true); fill(25, 88, 41, 93, 3, 'cobble'); fill(28, 94, 41, 94, 3.6, 'wall', true); // the road with the tank
fill(25, 94, 27, 94, 2.5, 'stair'); fill(25, 95, 27, 95, 2, 'stair'); fill(25, 96, 27, 96, 1.5, 'stair'); fill(25, 97, 27, 98, 1, 'cause'); // steps to the towpath
fill(28, 95, 40, 98, 1, 'cause'); fill(39, 95, 39, 96, 1.5, 'pier'); fill(41, 95, 41, 98, 2.5, 'pier'); fill(25, 99, 41, 99, 1.6, 'wall', true);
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
fill(20, 27, 24, 32, -0.75, 'dock'); fill(23, 29, 23, 29, 0.5, 'pier'); fill(21, 29, 21, 29, 0.5, 'pier');
fill(24, 32, 24, 32, 0.5, 'stair'); fill(23, 32, 23, 32, 0, 'stair'); fill(22, 32, 22, 32, -0.5, 'stair');
fill(20, 33, 24, 33, 0.6, 'wall', true); fill(20, 22, 24, 26, 1.2, 'pave', true);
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

// which place a spot belongs to. Only the one you are in is ever drawn.
export const roomOf = (x, z) => z >= 312 ? (x < 21 ? 'shaft' : x < 45.5 ? 'shade' : 'gallery') : z > 198 ? 'mole' : z < 118 ? 'out' : z < 150 ? 'church' : z < 176 ? (x < 21 ? 'foot' : x < 42 ? 'gear' : 'keeper') : x < 24 ? 'lens' : 'lamp';
const ring = (cx, cz, r, as) => as.map(a => { const t = a * Math.PI / 180; return { a, x: cx + r * Math.cos(t), z: cz + r * Math.sin(t) }; });
// the two rooms with a light in them: how many beams, how fast, what there is to stand behind, and the way out
export const LIGHTS = {
  lens: { x: 12.5, z: 186.5, r: 7.4, beams: 1, speed: 1.2, pillars: ring(12.5, 186.5, 4.3, [92, 137, 182, 227, 272, 317, 4]), out: [18, 187.6] },
  shade: { x: 33.5, z: 331.5, r: 10, beams: 2, speed: .95, pillars: ring(33.5, 331.5, 7, [92, 138, 255, 300, 345]), out: [42.3, 334] },
};

export const LEVEL = {
  light2: { x: 13, z: 205.4 },
  dock: { x0: 20, z0: 27, x1: 25, z1: 33 }, well: { x: 11.5, z: 163.5, r: 6.9, x0: 7, z0: 156, x1: 18, z1: 170 },
  causeway: { z0: 8, z1: 24 }, lighthouse: { x: 13, z: 3.6, r: 1.7 }, church: { x: 8, y: 3, z: 92 },
  sweep: { x: 12.5, z: 186.5, r: 1.9 }, arm: { x: 31.5, z: 163.5, y: 7 },
  crates: [
    { x: 11, z: 127, set: 'church' }, { x: 31, z: 97, set: 'tow' }, { x: 44, z: 75, set: 'cart' }, { x: 45, z: 75, set: 'cart' },
    { x: 30, z: 41, set: 'street' }, { x: 24, z: 28, set: 'dock' }, { x: 23, z: 31, set: 'dock' }, { x: 21, z: 30, set: 'dock' },
    { x: 11, z: 160, set: 'well' }, { x: 7, z: 335, set: 'shaft' }, { x: 10, z: 335, set: 'shaft' }, { x: 26, z: 334, set: 'shade' },
  ],
  // [x, z, kind]: each blocks its own tile
  props: [
    // city
    [18, 91, 'angel'], [15, 88, 'lamp'], [22, 96, 'lamp'], [22, 87, 'bench'], [14, 97, 'bench'], [28, 88, 'lamp'], [33, 93, 'lamp'], [47, 93, 'lamp'], [42, 86, 'lamp'], [47, 79, 'lamp'], [42, 71, 'lamp'], [47, 66, 'lamp'], [39, 63, 'lamp'], [28, 63, 'lamp'],
    [35, 97, 'rubble'], [40, 95, 'rubble'], [30, 95, 'nets'], [47, 84, 'nets'],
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
    [20, 22, 5, 3, 3.2, 0x5b4640, 'gable'], [11, 25, 2, 4, 2.4, 0x55615f, 'gable'],
  ],
  // the fronts of the street, standing in it: they have doors down there
  fronts: [[21, 232, 5, 5, 2.5, 0x6b5148, 'gable'], [14, 232, 6, 4.4, 1.9, 0x51605c, 'gable'], [26, 233, 3, 4, 3.1, 0x5a4a45, 'flat'], [14, 215.5, 6, 5, 2.2, 0x5a4a45, 'gable'], [20, 215.5, 5, 5, 3.6, 0x4b5a5c, 'flat'], [25, 215.5, 6, 5, 2.6, 0x6b5148, 'gable'], [31.2, 215.5, 6, 5, 1.8, 0x51605c, 'gable']],
  drowned: [
    [24, 250, 4, 6, .5, 0x5a4a45, 'gable'], [23, 259, 5, 4, -.3, 0x51605c, 'gable'], [39, 262, 4, 4, -.8, 0x6b5148, 'gable'], [39, 250, 4, 5, -1, 0x4b5a5c, 'gable'], [16, 250, 4, 4, .2, 0x6b5148, 'gable'], [49, 212, 4, 5, .4, 0x51605c, 'gable'], [50, 223, 4, 4, -.3, 0x5a4a45, 'gable'], [37, 211, 3, 4, .2, 0x6b5148, 'gable'], [30, 199, 5, 4, .6, 0x51605c, 'gable'], [39, 230, 4, 4, -.9, 0x5a4a45, 'gable'], [1, 246, 4, 5, .4, 0x51605c, 'gable'], [20, 251, 3, 3, -.6, 0x4b5a5c, 'flat'],
    [53, 286, 4, 5, 1.5, 0x5a4a45, 'gable'], [35, 288, 4, 4, .7, 0x51605c, 'gable'], [52, 276, 4, 4, .5, 0x6b5148, 'gable'], [37, 279, 3, 4, .3, 0x4b5a5c, 'flat'], [55, 266, 4, 4, .1, 0x5a4a45, 'gable'],
    [30, 18, 4, 4, 2.4, 0x5a4a45, 'gable'], [25, 14, 3, 4, 1.4, 0x4b5a5c, 'flat'], [36, 19, 4, 3, 3.4, 0x51605c, 'flat'], [23, 7, 4, 3, .5, 0x6b5148, 'gable'], [31, 9, 4, 4, 1.6, 0x51605c, 'gable'],
    [38, 40, 3, 4, .6, 0x5a4a45, 'gable'], [3, 26, 4, 4, 1.2, 0x5a4a45, 'gable'], [5, 15, 3, 3, .3, 0x4b5a5c, 'gable'], [11, 41, 4, 4, 2.6, 0x51605c, 'gable'], [5, 48, 4, 5, 1.8, 0x6b5148, 'gable'], [4, 36, 4, 4, .2, 0x4b5a5c, 'gable'],
    [52, 66, 4, 4, .8, 0x5a4a45, 'gable'], [51, 80, 4, 5, 1.6, 0x51605c, 'gable'], [53, 92, 4, 4, .4, 0x6b5148, 'gable'], [30, 103, 5, 4, .5, 0x5a4a45, 'gable'], [18, 104, 4, 4, 1, 0x4b5a5c, 'gable'], [41, 103, 4, 4, .2, 0x51605c, 'gable'], [12, 66, 5, 5, 1.6, 0x51605c, 'gable'], [18, 70, 4, 4, .6, 0x6b5148, 'gable'],
  ],
};
for (let z = 322; z <= 341; z++) for (let x = 23; x <= 43; x++) { const a = Math.atan2(z - 331, x - 33) * 180 / Math.PI, r = Math.hypot(x - 33, z - 331); if (r > 2.4 && a > 34 && a < 70) cell(x, z).wallCell = cell(x, z).solid = r <= 10.2; }
for (let z = 178; z <= 194; z++) for (let x = 4; x <= 20; x++) { const a = Math.atan2(z - 186, x - 12) * 180 / Math.PI, r = Math.hypot(x - 12, z - 186); if (r > 1.6 && a > 40 && a < 66) cell(x, z).wallCell = cell(x, z).solid = r <= 7.6; }
for (const [a, b, c, d] of LEVEL.blocks) for (let x = a; x <= c; x++) for (let z = b; z <= d; z++) cell(x, z).solid = true;
for (const [x, z, w, d] of LEVEL.buildings) for (let i = x; i < x + w; i++) for (let j = z; j < z + d; j++) cell(i, j).solid = true;
