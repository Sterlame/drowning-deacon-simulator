// The filmed scenes: where each shot stands, what it looks at, and how it moves. The words are in story.js.
// area = which part of the world, at = where the priest is ([x, z]), face = the way he faces, walk = drift per second
// a, b = the camera at the start and end { p: position, t: looking at, fov }; sea = [level at the start, at the end]
// stage = one of the sets in stages.js instead; then every place is measured from the middle of that set, look = where the light and weather gather
// set = what is put out for the shot; move = the parts of it that change, [from, to]
import { ORIGIN } from './stages.js';

export const SHOTS = {
  // the opening
  edge: { area: 'mole', at: [31, 240], sea: [-1.9, .35], set: { hide: 1 }, a: { p: [31.4, 3.5, 242], t: [18, .9, 239.2], fov: 56 }, b: { p: [29.6, 2.5, 241.2], t: [16.6, 1.1, 239], fov: 54 } },
  drowned: { area: 'out', at: [12, 30], set: { hide: 1, alone: 1 }, a: { p: [24.6, 12, 45.6], t: [7, .4, 18], fov: 54 }, b: { p: [27.4, 16, 50.4], t: [6, -1.4, 17], fov: 54 } },
  square: { area: 'out', at: [15.8, 93.1], face: -1.6, set: { alone: 1 }, a: { p: [24.4, 3.9, 96.2], t: [11, 6.9, 91.4], fov: 60 }, b: { p: [21.4, 3.7, 95.2], t: [11, 6.5, 91.6], fov: 60 } },
  nave: { area: 'church', at: [14.6, 134], face: -1.57, a: { p: [28.4, 4, 134], t: [8, 7.6, 134], fov: 60 }, b: { p: [21.6, 4.2, 134], t: [8, 7.4, 134], fov: 56 } },
  pews: { area: 'church', at: [19.6, 133.6], face: -1.57, a: { p: [21.8, 4.6, 140], t: [19.2, 5.2, 130], fov: 46 }, b: { p: [19.8, 4.6, 139.7], t: [19.3, 5.2, 130], fov: 44 } },
  above: { area: 'church', at: [14.6, 134], face: 1.57, a: { p: [8.4, 7.4, 134], t: [20, 4.2, 134], fov: 60 }, b: { p: [7, 11.4, 134], t: [19.4, 4, 134], fov: 62 } },
  // the seven of them
  seven: { area: 'church', at: [11.75, 136.6], face: 1.57, set: { seven: 1 }, a: { p: [26, 4.2, 134], t: [8, 7, 134], fov: 60 }, b: { p: [20, 4.2, 134], t: [8, 6.4, 134], fov: 58 } },
  line: { area: 'church', at: [11.75, 136.6], face: 1.57, set: { seven: 1 }, a: { p: [15, 4.7, 139.4], t: [10.6, 5.1, 133.4], fov: 52 }, b: { p: [15.6, 4.7, 136.2], t: [10.4, 5.2, 133.6], fov: 52 } },
  thomas: { area: 'church', at: [11.75, 136.6], face: 1.57, set: { seven: 1, key: [13.8, 6.6, 133.2, 8, 6] }, a: { p: [17.2, 4.1, 133], t: [10.4, 5.9, 134.1], fov: 50 }, b: { p: [16.2, 4.2, 133.3], t: [10.4, 5.7, 134], fov: 48 } },
  envy: { area: 'church', at: [17.2, 134.6], face: -1.57, set: { seven: 'two', key: [12.6, 7, 134, 10, 7] }, a: { p: [21.6, 4.7, 134.1], t: [11, 6.1, 134.5], fov: 52 }, b: { p: [20.6, 4.8, 133.6], t: [11, 5.7, 134.6], fov: 48 } },
  glass: { area: 'church', at: [12.8, 134], face: -1.57, a: { p: [17.6, 3.7, 134.6], t: [6, 9.4, 134], fov: 58 }, b: { p: [15.6, 3.7, 134.5], t: [6, 12.6, 134], fov: 56 } },
  // after the lamp room
  back: { area: 'out', at: [15.3, 28.2], face: 3.05, set: { alone: 1 }, a: { p: [17.4, 2.1, 33.2], t: [14, 3.6, 16], fov: 54 }, b: { p: [16.8, 2.3, 33.4], t: [13.6, 5, 14], fov: 54 } },
  quay: { area: 'out', at: [15, 32], set: { alone: 1, chairs: 1, hide: 1, key: [14.6, 3.4, 31.6, 7, 7] }, a: { p: [17.4, 2.3, 29.6], t: [13.6, 1.5, 34], fov: 54 }, b: { p: [15.6, 2.2, 29.2], t: [13.4, 1.6, 34], fov: 52 } },
  lean: { area: 'out', at: [14.3, 27.2], face: 3.14, set: { alone: 1, lean: -.14, sink: .4 }, move: { lean: [-.14, -.37], sink: [.4, 1.8] }, a: { p: [15.4, 2, 33], t: [13.2, 6, 8], fov: 58 }, b: { p: [15, 2, 31.6], t: [14, 6, 8], fov: 54 } },
  under: { area: 'out', at: [-4, 10], set: { hide: 1, alone: 1, sink: 30, glow: 1, gx: -20, gz: -16 }, a: { p: [-14, 12, 4], t: [-20, 0, -15], fov: 56 }, b: { p: [-17, 17, 0], t: [-20, 0, -16], fov: 56 } },
  count: { area: 'out', at: [16.3, 25.2], face: 2.95, set: { alone: 1, sink: 30, glow: 1, gx: 19.4, gz: 14 }, a: { p: [15.6, 3.7, 30.4], t: [18.6, 1.3, 12], fov: 54 }, b: { p: [15.9, 4.3, 29.8], t: [18.6, 1.1, 12], fov: 52 } },
  gone: { area: 'out', at: [-4, 10], set: { hide: 1, alone: 1, sink: 30, glow: .8, gx: -20, gz: -16 }, move: { glow: [.8, 0] }, a: { p: [-17, 17, 0], t: [-20, 0, -16], fov: 56 }, b: { p: [-18, 26, -4], t: [-20, 0, -16], fov: 56 } },
  shut: { area: 'lamp', look: [36.5, 16, 190], sea: [0, 0], len: 20, set: { hide: 1, front: 1 }, a: { p: [33.7, 18.9, 187.6], t: [36.6, 17.3, 193.6], fov: 54 }, b: { p: [34.2, 18.7, 188.4], t: [36.6, 17.35, 193.6], fov: 50 } },
  // what the visitor would have wanted to hear
  parted: { stage: 'parted', look: [0, 1, -4], a: { p: [.8, 3.4, 11], t: [0, 5, -22], fov: 60 }, b: { p: [.3, 2.9, 7], t: [0, 5.6, -22], fov: 60 } },
  street: { stage: 'street', look: [0, 1, -3], a: { p: [1.5, 1.7, 7.6], t: [-.5, 5, -14], fov: 62 }, b: { p: [1, 1.6, 6.4], t: [-.3, 5.6, -14], fov: 62 } },
  // on the vestry television
  wedding: { stage: 'wedding', look: [0, 1, 0], a: { p: [5, 21, 13], t: [0, 0, .2], fov: 46 }, b: { p: [1.4, 25, 9], t: [0, 0, .6], fov: 46 } },
  bride: { stage: 'bride', look: [0, 1, 0], a: { p: [-.4, 2, 7.2], t: [.3, 2.2, -2], fov: 50 }, b: { p: [-.2, 1.9, 5.7], t: [.3, 2.1, -2], fov: 50 } },
  prayed: { area: 'church', at: [10.4, 124.6], face: -1.35, set: { dim: .3 }, a: { p: [13.9, 4.9, 125.9], t: [8.6, 4.7, 124.3], fov: 46 }, b: { p: [13.1, 4.8, 125.7], t: [8.6, 4.7, 124.4], fov: 44 } },
  // what Thomas tells him. These stay up while the two of them talk
  plane: { stage: 'plane', sea: [0, 0], look: [0, 6, -14], len: 9, a: { p: [0, 9, 12], t: [0, 13, -26], fov: 52 }, b: { p: [.6, 8.4, 10], t: [.4, 12, -26], fov: 50 } },
  hall: { stage: 'hall', look: [0, 1, 0], len: 12, a: { p: [2.2, 2.4, 6.4], t: [.2, 2.3, -4], fov: 50 }, b: { p: [1.4, 2.2, 5], t: [.3, 2, -4], fov: 50 } },
  road: { stage: 'road', look: [0, 1, -2], len: 12, set: { spot: [0, 1, -.4, 0, .1, -9, 5, .5] }, a: { p: [1.3, 2.7, 10.4], t: [-.5, 1.5, -10], fov: 48 }, b: { p: [.7, 2.3, 9.4], t: [-.2, 1.4, -10], fov: 46 } },
  verge: { stage: 'verge', look: [-2, 1, 0], len: 18, a: { p: [-.4, 1.8, 4.6], t: [-3.9, 1.7, -1.6], fov: 50 }, b: { p: [-1.5, 1.5, 3.1], t: [-4, 1.35, -1.4], fov: 50 } },
  hill: { stage: 'hill', look: [0, 2, 1], sea: [.1, .8], len: 16, a: { p: [5.6, 4, 10.6], t: [0, 4, -1.4], fov: 50 }, b: { p: [3.2, 3.6, 10.2], t: [0, 3.9, -1.4], fov: 48 } },
  flock: { stage: 'flock', sea: [0, 0], look: [0, 3, -6], len: 16, a: { p: [0, 3.2, 6], t: [1, 8, -40], fov: 58 }, b: { p: [0, 3.4, 4], t: [1, 9.4, -40], fov: 58 } },
  tree: { stage: 'hill', look: [0, 3, 1], sea: [2.75, 3.4], len: 20, set: { empty: 1 }, a: { p: [2.6, 5.2, 10.4], t: [-.4, 5.6, -1.6], fov: 48 }, b: { p: [2.2, 6.4, 13], t: [-.4, 6, -1.6], fov: 48 } },
};
// the sets are a long way out: move everything measured from the middle of one to where it really is
for (const n in SHOTS) { const s = SHOTS[n]; if (!s.stage) continue; const o = p => p.map((v, i) => v + ORIGIN[i]); s.area = '@' + s.stage; s.look = o(s.look); for (const c of [s.a, s.b]) { c.p = o(c.p); c.t = o(c.t); } s.sea ||= [-20, -20]; s.set = { ...s.set, stage: s.stage, hide: 1 }; const q = s.set.spot; if (q) s.set.spot = [...o(q.slice(0, 3)), ...o(q.slice(3, 6)), q[6], q[7]]; }
