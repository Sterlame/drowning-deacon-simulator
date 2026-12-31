// The filmed scenes: where each shot stands, what it looks at, and how it moves. The words are in story.js.
// area = which part of the world, at = where the priest is ([x, z]), face = the way he faces, walk = drift per second
// a, b = the camera at the start and end { p: position, t: looking at, fov }; sea = [level at the start, at the end]
// stage = one of the sets in stages.js instead; then every place is measured from the middle of that set, look = where the light and weather gather
// set = what is put out for the shot; move = the parts of it that change, [from, to]
import { ORIGIN } from './stages.js?v=20261231b';

import { LOOKED } from './paintings.js?v=20261231b';
export const SHOTS = { ...LOOKED,
  // ---------- chapter four
  // chapter seven
  saw7: { area: 'track', at: [21, 1197.5], mood: 'ribs6', len: 14, look: [21, 3, 1192], sea: [0, 0], set: { hide: 1 }, a: { p: [16.4, 5.4, 1196.4], t: [21.6, 4.6, 1190], fov: 50 }, b: { p: [17.6, 5.2, 1196.6], t: [22.6, 4.8, 1190], fov: 47 } },
  tents7: { area: 'front', at: [40, 1366], mood: 'tents7', len: 16, look: [44, 1, 1368], sea: [-1.3, -1.2], set: { hide: 1 }, a: { p: [58, 7, 1384], t: [38, 2.4, 1362], fov: 52 }, b: { p: [52, 9.6, 1388], t: [30, 5, 1356], fov: 54 } },
  volley7: { area: 'front', at: [35, 1380], mood: 'day8', prep: 1, len: 9, look: [30.5, 1, 1367], sea: [.35, .4], set: { hide: 1 }, a: { p: [34.6, 5.4, 1383], t: [30.7, 2.9, 1364], fov: 42 }, b: { p: [33.8, 5, 1380], t: [30.7, 3, 1364], fov: 39 } },
  birds7: { stage: 'flock', mood: 'day8', sea: [0, 0], look: [0, 3, -6], len: 16, a: { p: [0, 2.4, 6], t: [1, 9, -40], fov: 58 }, b: { p: [0, 2.6, 4], t: [1, 11, -40], fov: 58 } },
  // chapter six
  dark6: { stage: 'cell5', sea: [-.1, .02], look: [0, 1, 0], set: { v: 'six' }, a: { p: [.9, 2.2, 2.2], t: [-1.9, 1.5, -.6], fov: 46 }, b: { p: [.5, 2, 1.5], t: [-1.9, 1.6, -.5], fov: 42 } },
  floor6: { stage: 'cell5', sea: [.14, .3], look: [0, 1, 0], set: { v: 'six' }, a: { p: [.9, 1.5, 3.2], t: [.1, .5, -1.4], fov: 54 }, b: { p: [.7, 1.7, 3], t: [.1, .8, -1.4], fov: 52 } },
  bus6: { stage: 'bus6', len: 16, sea: [.22, .3], look: [0, 1, -4], set: {}, a: { p: [5.8, 3.6, 12], t: [-1.2, 2.2, -4], fov: 50 }, b: { p: [5, 3.2, 8.6], t: [-1.2, 2.4, -6], fov: 50 } },
  ribs6: { area: 'track', mood: 'ribs6', len: 16, look: [16, 3, 1193], sea: [0, 0], set: { hide: 1 }, a: { p: [6.6, 3.8, 1200.6], t: [17, 4, 1187], fov: 62 }, b: { p: [8.4, 3.6, 1199.6], t: [22, 7.4, 1186], fov: 60 } },
  ditch6: { area: 'jroad', mood: 'road62', prep: 1, at: [30, 1269], len: 9, look: [30, 0, 1266], sea: [0, 0], set: { hide: 1 }, a: { p: [34.2, 3.3, 1270.4], t: [30.5, .35, 1266], fov: 40 }, b: { p: [32.9, 2.4, 1268.9], t: [30.75, .55, 1266.2], fov: 36 } },
  beam6: { area: 'track', mood: 'morn6', prep: 1, look: [25, 2, 1196], sea: [0, 0], set: { hide: 1 }, a: { p: [28.4, 5.4, 1202], t: [25, 2.9, 1195], fov: 50 }, b: { p: [27.6, 4.8, 1200.8], t: [25, 2.8, 1195], fov: 47 } },
  ark6: { area: 'track', mood: 'morn6', prep: 1, len: 24, look: [27, 2, 1190], sea: [0, 0], set: { hide: 1 }, a: { p: [7, 7, 1202], t: [26, 5, 1186], fov: 54 }, b: { p: [-3, 15, 1212], t: [25, 3, 1185], fov: 50 } },
  // chapter five
  tray: { stage: 'tray5', sea: [0, 0], look: [0, 1, 0], set: {}, a: { p: [.02, 3, 1.7], t: [.06, 0, 0], fov: 54 }, b: { p: [.14, 1.75, 1.1], t: [.2, 0, .1], fov: 48 } },
  gaol: { stage: 'gaol5', sea: [0, .1], look: [0, 1, -12], set: {}, a: { p: [2.6, 2.3, 5.8], t: [-.2, 6, -20], fov: 56 }, b: { p: [1.9, 2.1, 2.4], t: [-.2, 7, -20], fov: 52 } },
  bunk: { stage: 'cell5', sea: [-1.6, -1.6], look: [0, 1, 0], set: { v: 'bunk' }, a: { p: [.7, 3.1, 4.7], t: [-.3, 1.6, -1], fov: 50 }, b: { p: [.5, 3.1, 3.9], t: [-.4, 1.8, -1], fov: 48 } },
  candle: { stage: 'cell5', sea: [-1.6, -1.6], look: [0, 1, 0], set: { v: 'candle' }, a: { p: [1.64, 1.3, .7], t: [-.75, 1.2, .06], fov: 62 }, b: { p: [1.62, 1.24, .2], t: [-.75, 1.16, .05], fov: 62 } },
  landing: { area: 'wing', mood: 'wingnight', at: [17.7, 927.1], look: [28, 4, 931], sea: [3.35, 3.78], set: { hide: 1, key: [28, 7, 931, 9, 9, 0x9ab8d8] }, a: { p: [24.4, 6.2, 929.6], t: [31.6, 3.7, 933.4], fov: 54 }, b: { p: [24.8, 5.6, 929.7], t: [31.4, 3.7, 932.8], fov: 50 } },
  two: { stage: 'cell5', sea: [-.1, .3], look: [0, 1, 0], len: 24, set: { v: 'two' }, a: { p: [1.62, 1.24, .1], t: [-.75, 1.18, .05], fov: 62 }, b: { p: [1.64, 1.35, 1.5], t: [-.6, 1.25, -.12], fov: 60 } },
  dash: { stage: 'dash', sea: [0, 0], look: [0, 1, 0], set: {}, a: { p: [.75, 1.72, 1.6], t: [-.62, 1.2, -1.4], fov: 60 }, b: { p: [.6, 1.68, 1.35], t: [-.45, 1.18, -1.4], fov: 57 } },
  dial: { stage: 'dash', sea: [0, 0], look: [0, 1, 0], set: {}, a: { p: [.62, 1.35, .62], t: [.36, .93, -.5], fov: 44 }, b: { p: [.5, 1.25, .4], t: [.38, .95, -.5], fov: 40 } },
  wipers: { stage: 'dash', sea: [0, 0], look: [0, 1, 0], set: {}, a: { p: [.3, 1.6, .7], t: [.1, 1.52, -6], fov: 58 }, b: { p: [.3, 1.6, .2], t: [.1, 1.6, -6], fov: 56 } },
  campus: { stage: 'campus', sea: [0, .1], look: [0, 1, -10], set: {}, a: { p: [-12, 2.4, 22], t: [1, 7, -16], fov: 50 }, b: { p: [-9, 2.2, 17], t: [1, 11, -16], fov: 48 } },
  ring: { area: 'uroof', prep: 1, at: [10.5, 875], face: .8, look: [23, 14, 888], sea: [0, 0], set: { hide: 1 }, a: { p: [29.4, 16.1, 896.6], t: [18, 15.4, 883], fov: 50 }, b: { p: [30.6, 19.6, 898], t: [21, 14.4, 886.4], fov: 54 } },
  boys: { stage: 'yard', len: 20, sea: [0, 0], look: [0, 1, 0], set: {}, a: { p: [2.6, 2, 4], t: [-.1, 1.45, -3], fov: 48 }, b: { p: [1.5, 1.9, 1.9], t: [.1, 1.55, -3.4], fov: 44 } },
  clouds: { stage: 'above', len: 26, sea: [0, 0], look: [0, 4, -6], set: {}, a: { p: [4.4, 6.4, 10], t: [-.6, 5.4, -14], fov: 50 }, b: { p: [6, 8.4, 15], t: [-.8, 5, -14], fov: 52 } },
  take4: { area: 'uroof', prep: 1, at: [17.4, 883.2], face: .8, look: [18, 14, 882.6], sea: [0, 0], set: { dim: 0, key: [21.4, 17.4, 887, 7, 10, 0xffc890] }, a: { p: [23.6, 16.6, 888.2], t: [18, 15.3, 882.6], fov: 44 }, b: { p: [22.8, 15.8, 887.4], t: [18, 15.1, 882.6], fov: 42 } },
  stopped: { area: 'uroof', prep: 1, mood: 'after', at: [17.86, 882.5], face: -1, look: [18, 14, 883], sea: [0, 0], set: { key: [19.4, 16.2, 884.6, 7, 6, 0xe8c8a0] }, a: { p: [20.4, 15.7, 883.4], t: [17.55, 14.95, 882.62], fov: 40 }, b: { p: [21.8, 16.6, 884.8], t: [17.5, 14.9, 882.6], fov: 46 } },
  palms: { stage: 'palms', sea: [0, 0], look: [0, 1, 0], set: {}, a: { p: [0, 2.35, 1.35], t: [0, 1.12, .12], fov: 44 }, b: { p: [0, 2.2, 1.2], t: [0, 1.14, .12], fov: 42 } },
  desk: { area: 'ustair', prep: 1, at: [9.6, 845.4], face: .9, sea: [0, 0], look: [14, 1, 842], set: { hide: 1 }, a: { p: [9.4, 3, 846], t: [15.6, 2.3, 839], fov: 56 }, b: { p: [9.8, 3, 845.6], t: [16.6, 2.7, 839], fov: 52 } },
  wireless: { area: 'ustair', prep: 1, at: [9.6, 845.4], face: .9, sea: [0, 0], look: [12, 1, 842], set: { dim: .2 }, a: { p: [14.3, 1.95, 839.3], t: [12.9, 1.5, 842.3], fov: 40 }, b: { p: [13.9, 1.8, 839.8], t: [12.9, 1.5, 842.3], fov: 36 } },
  book: { area: 'ustair', prep: 1, at: [9.6, 845.4], face: .9, sea: [0, 0], look: [12, 1, 842], set: { dim: .4 }, a: { p: [13.4, 3.4, 843.7], t: [12.95, 2.1, 842.3], fov: 46 }, b: { p: [13.1, 3.1, 843.2], t: [12.95, 2.1, 842.3], fov: 38 } },
  // ---------- chapter three
  table: { stage: 'supper', look: [-1, 1, -1], set: { v: 'table' }, a: { p: [5.9, 2.75, -1], t: [-3.6, 1.35, -1], fov: 52 }, b: { p: [5.2, 2.45, -1], t: [-4, 1.55, -1], fov: 53 } },
  corner: { stage: 'supper', look: [-4, 1, -2], set: { v: 'table' }, a: { p: [-3.2, 2, -.6], t: [-5.9, 4.6, -4], fov: 50 }, b: { p: [-3.7, 2.2, -1.2], t: [-5.9, 5, -4], fov: 44 } },
  wings: { stage: 'supper', look: [-2, 1, -2], set: { v: 'wings' }, a: { p: [-2.4, 2.1, 1.1], t: [-2.95, 1.75, -2.6], fov: 50 }, b: { p: [-2.6, 2, .5], t: [-2.95, 1.75, -2.6], fov: 47 } },
  laugh: { stage: 'supper', look: [-2, 1, -2], set: { v: 'laugh' }, a: { p: [-1.3, 1.9, .3], t: [-3, 1.75, -2.4], fov: 44 }, b: { p: [-1.6, 1.85, -.1], t: [-3, 1.8, -2.4], fov: 40 } },
  plate: { stage: 'supper', look: [-1, 1, -1], set: { v: 'plate' }, a: { p: [-3, 1.9, 1.4], t: [-2.6, 1.55, -2.4], fov: 46 }, b: { p: [-2.7, 2.3, 3.4], t: [-1.8, 1.6, -2.4], fov: 50 } },
  going: { area: 'valley', prep: 1, at: [31, 506], look: [34, 1, 508], set: {}, a: { p: [44, 9, 503], t: [33, 1, 508.4], fov: 42 }, b: { p: [48, 13, 503], t: [36, 1, 510], fov: 44 } },
  leaving: { area: 'valley', prep: 1, at: [23, 493], look: [20, 1, 492], sea: [.7, 1.12], set: {}, a: { p: [33, 6, 496.5], t: [22, 1.2, 492.6], fov: 42 }, b: { p: [36, 14, 498], t: [17, 1.2, 491], fov: 44 } },
  still: { stage: 'still', sea: [0, 0], look: [0, 1, -8], a: { p: [0, 1.7, 3], t: [.3, 1.6, -9], fov: 50 }, b: { p: [0, 3.4, 5], t: [.3, 1.7, -9], fov: 50 } },
  nothing: { area: 'church', prep: 1, at: [11.2, 124.2], face: -2.5, candles: 0, set: { dim: .8 }, a: { p: [7.9, 7.6, 120.4], t: [11.2, 4.4, 124.2], fov: 50 }, b: { p: [7.9, 7.6, 120.4], t: [11.2, 4.7, 124.2], fov: 40 } },
  farmer: { stage: 'lanewin', len: 22, look: [0, 1, 0], set: { v: 'farmer' }, a: { p: [-.9, 1.85, 3.7], t: [.55, 1.62, -.5], fov: 48 }, b: { p: [-.6, 1.8, 3.4], t: [.45, 1.62, -.5], fov: 45 } },
  mum: { stage: 'lanewin', len: 22, look: [0, 1, 0], set: { v: 'mum' }, a: { p: [-.8, 1.85, 3.7], t: [.5, 1.62, -.5], fov: 46 }, b: { p: [-.4, 1.8, 3.3], t: [.45, 1.62, -.5], fov: 44 } },
  harold: { stage: 'lanewin', len: 22, look: [0, 1, 0], set: { v: 'harold' }, a: { p: [-1, 1.85, 3.7], t: [.2, 1.62, -.7], fov: 47 }, b: { p: [-.7, 1.82, 3.3], t: [.1, 1.62, -.7], fov: 44 } },
  pcv: { stage: 'lanewin', len: 22, look: [0, 1, 0], set: { v: 'pcv', key: [1.1, 1.8, -2.2, 6, 6, 0xffb468] }, a: { p: [-.9, 1.75, 3.7], t: [.35, 1.75, -.7], fov: 50 }, b: { p: [-.6, 1.75, 3.3], t: [.2, 1.78, -.7], fov: 47 } },
  pc: { stage: 'lanewin', len: 22, look: [0, 1, 0], set: { v: 'pc' }, a: { p: [-.6, 1.75, 3.9], t: [.4, 1.7, -.7], fov: 48 }, b: { p: [-.4, 1.75, 3.5], t: [.2, 1.75, -.7], fov: 45 } },
  // ---------- chapter two. prep = the people and the wall are set out for it by chapter2.js
  risen: { area: 'out', at: [44.6, 78], sea: [1.5, 2.3], set: { hide: 1, alone: 1, sink: 30 }, a: { p: [43.6, 7.4, 64.4], t: [31, .8, 48], fov: 54 }, b: { p: [42.4, 6.4, 63], t: [31.4, 1, 47], fov: 52 } },
  horn: { area: 'out', at: [44.6, 78], sea: [.9, 2], horn: true, set: { hide: 1, alone: 1, sink: 30, key: [15, 3, 25.8, 7, 6, 0xb4ccdc] }, a: { p: [15.4, 2.5, 26.4], t: [13.5, 1.35, 24.3], fov: 42 }, b: { p: [15.2, 2.7, 26.2], t: [13.4, 1.5, 24.2], fov: 40 } },
  dark: { area: 'church', at: [14.6, 134], face: 1.57, candles: 0, set: { dim: .35 }, a: { p: [7, 11.4, 134], t: [19.4, 4, 134], fov: 62 }, b: { p: [8.4, 9, 134], t: [18, 3.4, 134], fov: 56 } },
  strings: { area: 'church', at: [28, 134], candles: 0, set: { hide: 1, key: [22, 7.4, 131, 8, 9, 0x8ab0d0] }, a: { p: [26.6, 4.7, 138.6], t: [17, 4, 130.6], fov: 50 }, b: { p: [24.4, 4.7, 138.8], t: [15.6, 4, 130.6], fov: 48 } },
  stars: { stage: 'stars', look: [0, 1, -4], sea: [0, 0], a: { p: [0, 3, 8], t: [-1, 9, -30], fov: 62 }, b: { p: [0, 3.2, 8], t: [-6, 21, -40], fov: 60 } },
  small: { area: 'out', at: [47.2, 77.2], face: 1.7, sea: [2.2, 2.3], set: { alone: 1, sink: 30 }, a: { p: [59, 8, 71], t: [46.6, 4, 78], fov: 40 }, b: { p: [64, 12, 67], t: [46.4, 4.4, 79.8], fov: 44 } },
  comma: { stage: 'comma', look: [0, 1, 0], a: { p: [2.6, 2.5, 4], t: [-.7, 1.9, -3.4], fov: 50 }, b: { p: [2, 2.3, 2.6], t: [-.75, 1.9, -3.4], fov: 48 } },
  comma2: { stage: 'comma', look: [0, 1, 0], a: { p: [-1.5, 1.7, 2.3], t: [.05, 2.1, -.8], fov: 46 }, b: { p: [-1.1, 1.6, 1.6], t: [.05, 2.15, -.8], fov: 44 } },
  hands: { area: 'estate', prep: 1, at: [20.4, 436.3], face: 0, sea: [1.1, 1.3], a: { p: [23, 3.9, 439.3], t: [20.3, 2.05, 436.4], fov: 46 }, b: { p: [22.6, 3.7, 439.1], t: [20.3, 1.95, 436.4], fov: 45 } },
  flask: { area: 'estate', prep: 1, at: [20.4, 436.3], face: 0, sea: [1.5, 1.6], set: { hide: 1 }, a: { p: [22.4, 2.5, 435], t: [17.9, 1.75, 430.4], fov: 46 }, b: { p: [21.6, 2.3, 434.4], t: [17.9, 1.7, 430.4], fov: 43 } },
  rent: { area: 'estate', prep: 1, at: [16.4, 436.2], face: 0, sea: [1.7, 1.8], set: { hide: 1 }, a: { p: [25.4, 4.1, 439.8], t: [22.8, 2.05, 436.5], fov: 48 }, b: { p: [24.8, 3.8, 439.3], t: [22.8, 2.05, 436.5], fov: 46 } },
  third: { area: 'estate', prep: 1, at: [20.4, 436.3], face: 0, sea: [1.9, 2], set: { hide: 1 }, a: { p: [33.4, 5, 419.6], t: [24.6, 8.2, 409.4], fov: 32 }, b: { p: [32.6, 5.4, 418.4], t: [24.7, 8.4, 409.4], fov: 28 } },
  backs: { area: 'estate', prep: 1, at: [20.3, 436.3], face: 0, sea: [2.05, 2.15], a: { p: [19.2, 3, 430.8], t: [19.9, 1.95, 437.6], fov: 50 }, b: { p: [19.5, 2.9, 431.8], t: [19.8, 2, 437.6], fov: 48 } },
  sway: { area: 'estate', prep: 1, at: [20.4, 436.2], face: .3, sea: [2.15, 2.2], a: { p: [17.6, 2.7, 433.6], t: [20.8, 1.85, 436.4], fov: 48 }, b: { p: [18.1, 2.6, 433.9], t: [20.8, 1.9, 436.4], fov: 45 } },
  chairs: { area: 'float', len: 16, look: [46, 0, 1470], sea: [-.12, -.06], set: { hide: 1, key: [40.6, 2.1, 1471.4, 9, 7] }, a: { p: [45.1, 1.95, 1474.5], t: [40.4, .6, 1470.9], fov: 48 }, b: { p: [44.6, 1.85, 1473.9], t: [40.4, .62, 1470.9], fov: 45 } },
  bus41: { area: 'float', prep: 1, len: 16, look: [47, 0, 1484], sea: [-.1, -.02], set: { hide: 1 }, a: { p: [50.2, 1.5, 1475.8], t: [44.9, .75, 1482.6], fov: 48 }, b: { p: [49.3, 1.45, 1476.9], t: [44.9, .8, 1482.6], fov: 46 } },
  bags: { area: 'estate', prep: 1, at: [20, 435.9], face: 0, sea: [1.3, 1.4], set: { hide: 1 }, a: { p: [21.4, 2.7, 434.6], t: [24.2, 2.1, 431.2], fov: 50 }, b: { p: [21.8, 2.5, 434.1], t: [24.2, 2.1, 431.2], fov: 47 } },
  steps: { area: 'estate', len: 26, look: [18.5, 1, 430], sea: [2.3, 2.35], set: { dim: .15 }, a: { p: [20.9, 2.5, 435], t: [18.4, 1.75, 429.8], fov: 46 }, b: { p: [20.1, 2.2, 434], t: [18.4, 1.75, 429.8], fov: 44 } },
  block: { area: 'estate', len: 18, look: [22, 1, 424], sea: [2.3, 2.35], set: {}, a: { p: [29.8, 1.8, 428.6], t: [21.6, 9.4, 409], fov: 56 }, b: { p: [29.6, 1.8, 427.4], t: [21.8, 10.2, 409], fov: 54 } },
  face: { area: 'estate', len: 20, look: [18.5, 1, 430], sea: [2.3, 2.35], set: { dim: .15 }, a: { p: [18, 2.3, 434.4], t: [19.1, 2, 429.8], fov: 40 }, b: { p: [18.2, 2.25, 433.7], t: [19.05, 2.05, 429.8], fov: 38 } },
  island: { stage: 'island', len: 14, look: [0, 4, -20], sea: [0, 0], a: { p: [.6, 1.9, 10.6], t: [.6, 6.6, -30], fov: 56 }, b: { p: [.2, 1.8, 9.6], t: [.2, 7.4, -30], fov: 54 } },
  march: { stage: 'march', len: 16, look: [0, 2, -4], a: { p: [3.2, 1.5, 5], t: [-1.2, 3, -10], fov: 56 }, b: { p: [2.7, 1.6, 4], t: [-1.2, 3.2, -10], fov: 54 } },
  elder: { stage: 'elder', len: 16, look: [0, 1, -3], sea: [-.02, .02], a: { p: [1.8, 2.1, 7.6], t: [.1, 1.6, -3], fov: 46 }, b: { p: [1.4, 1.95, 6.5], t: [.15, 1.55, -3], fov: 44 } },
  // the opening
  edge: { area: 'mole', at: [31, 240], sea: [-1.9, .35], set: { hide: 1 }, a: { p: [31.4, 3.5, 242], t: [18, .9, 239.2], fov: 56 }, b: { p: [29.6, 2.5, 241.2], t: [16.6, 1.1, 239], fov: 54 } },
  drowned: { area: 'out', at: [12, 30], set: { hide: 1, alone: 1 }, a: { p: [24.6, 12, 45.6], t: [7, .4, 18], fov: 54 }, b: { p: [27.4, 16, 50.4], t: [6, -1.4, 17], fov: 54 } },
  square: { area: 'out', at: [15.8, 93.1], face: -1.6, set: { alone: 1 }, a: { p: [24.4, 3.9, 96.2], t: [11, 6.9, 91.4], fov: 60 }, b: { p: [21.4, 3.7, 95.2], t: [11, 6.5, 91.6], fov: 60 } },
  nave: { area: 'church', at: [14.6, 134], face: -1.57, a: { p: [28.4, 4, 134], t: [8, 7.6, 134], fov: 60 }, b: { p: [21.6, 4.2, 134], t: [8, 7.4, 134], fov: 56 } },
  pews: { area: 'church', at: [19.6, 133.6], face: -1.57, a: { p: [21.8, 4.6, 140], t: [19.2, 5.2, 130], fov: 46 }, b: { p: [19.8, 4.6, 139.7], t: [19.3, 5.2, 130], fov: 44 } },
  above: { area: 'church', at: [14.6, 134], face: 1.57, a: { p: [8.4, 7.4, 134], t: [20, 4.2, 134], fov: 60 }, b: { p: [7, 11.4, 134], t: [19.4, 4, 134], fov: 62 } },
  // the seven of them
  seven: { area: 'church', at: [11.75, 136.6], face: 1.57, set: { seven: 1, key: [14, 6.4, 134, 9, 7] }, a: { p: [24, 4.4, 134], t: [8, 6.6, 134], fov: 58 }, b: { p: [17.8, 4.4, 134], t: [8, 5.7, 134], fov: 56 } },
  line: { area: 'church', at: [11.75, 136.6], face: 1.57, set: { seven: 1 }, a: { p: [16.8, 4.9, 138.2], t: [11, 4.9, 133.6], fov: 46 }, b: { p: [16.2, 4.8, 134.6], t: [11, 4.85, 134.4], fov: 46 } },
  thomas: { area: 'church', at: [11.75, 136.6], face: 1.57, set: { seven: 1, key: [13.8, 6.6, 133.2, 8, 6] }, a: { p: [16, 4.5, 133.3], t: [10.4, 5.3, 134.1], fov: 46 }, b: { p: [14.9, 4.6, 133.6], t: [10.4, 5.15, 134], fov: 44 } },
  envy: { area: 'church', at: [17.2, 134.6], face: -1.57, set: { seven: 'two', key: [12.6, 7, 134, 10, 7] }, a: { p: [21, 4.7, 134.2], t: [11, 5.7, 134.4], fov: 48 }, b: { p: [19.7, 4.7, 133.7], t: [11, 5.3, 134.3], fov: 42 } },
  glass: { area: 'church', at: [12.8, 134], face: -1.57, a: { p: [17.6, 3.7, 134.6], t: [6, 9.4, 134], fov: 58 }, b: { p: [15.6, 3.7, 134.5], t: [6, 12.6, 134], fov: 56 } },
  // after the lamp room
  sinks: { area: 'out', at: [15.3, 28.2], face: 3.05, set: { alone: 1, sink: .2, lean: 0 }, move: { sink: [.2, 3.4], lean: [0, -.1] }, a: { p: [17.4, 2.1, 33.2], t: [14, 4.4, 16], fov: 56 }, b: { p: [16.8, 2.3, 33.4], t: [13.6, 4.6, 14], fov: 54 } },
  lean: { area: 'out', at: [14.3, 27.2], face: 3.14, set: { alone: 1, lean: -.14, sink: 3.4 }, move: { lean: [-.1, -1.3], sink: [3.4, 9] }, fall: 1, a: { p: [15.4, 2, 33], t: [13.2, 6, 8], fov: 58 }, b: { p: [15, 2, 31.6], t: [14, 6, 8], fov: 54 } },
  under: { area: 'out', at: [-4, 10], set: { hide: 1, alone: 1, sink: 30, glow: 1, gx: -20, gz: -16 }, move: { glow: [1.35, 0] }, a: { p: [-14, 12, 4], t: [-20, 0, -15], fov: 56 }, b: { p: [-18, 25, -3], t: [-20, 0, -16], fov: 56 } },
  shut: { area: 'lamp', look: [36.5, 16, 190], sea: [0, 0], len: 20, set: { hide: 1, front: 1 }, a: { p: [33.7, 18.9, 187.6], t: [36.6, 17.3, 193.6], fov: 54 }, b: { p: [34.2, 18.7, 188.4], t: [36.6, 17.35, 193.6], fov: 50 } },
  // what the visitor would have wanted to hear
  parted: { stage: 'parted', look: [0, 1, -4], a: { p: [.8, 3.4, 11], t: [0, 5, -22], fov: 60 }, b: { p: [.3, 2.9, 7], t: [0, 5.6, -22], fov: 60 } },
  street: { stage: 'street', look: [0, 1, -3], a: { p: [1.5, 1.7, 7.6], t: [-.5, 5, -14], fov: 62 }, b: { p: [1, 1.6, 6.4], t: [-.3, 5.6, -14], fov: 62 } },
  // on the vestry television
  wedding: { stage: 'wedding', look: [0, 1, 0], a: { p: [5, 21, 13], t: [0, 0, .2], fov: 46 }, b: { p: [1.4, 25, 9], t: [0, 0, .6], fov: 46 } },
  bride: { stage: 'bride', look: [0, 1, 0], a: { p: [-.4, 2, 7.2], t: [.3, 2.2, -2], fov: 50 }, b: { p: [-.2, 1.95, 4.5], t: [.25, 2.1, -2], fov: 46 } },
  prayed: { area: 'church', at: [10.4, 124.6], face: -1.35, set: { dim: .3 }, a: { p: [13.9, 4.9, 125.9], t: [8.6, 4.7, 124.3], fov: 46 }, b: { p: [13.1, 4.8, 125.7], t: [8.6, 4.7, 124.4], fov: 44 } },
  // what Thomas tells him. These stay up while the two of them talk
  plane: { stage: 'plane', sea: [0, 0], look: [0, 6, -14], len: 9, a: { p: [0, 9, 12], t: [0, 13, -26], fov: 52 }, b: { p: [.6, 8.4, 10], t: [.4, 12, -26], fov: 50 } },
  hall: { stage: 'hall', look: [0, 1, 0], len: 12, a: { p: [1.9, 2, 4], t: [.6, 2.2, -4], fov: 50 }, b: { p: [1.2, 1.8, 2], t: [.75, 1.75, -4], fov: 48 } },
  road: { stage: 'road', look: [0, 1, -2], len: 12, set: { spot: [0, 1, -.4, 0, .1, -9, 5, .5] }, a: { p: [1.3, 2.7, 10.4], t: [-.5, 1.5, -10], fov: 48 }, b: { p: [.7, 2.3, 9.4], t: [-.2, 1.4, -10], fov: 46 } },
  verge: { stage: 'verge', look: [-2, 1, 0], len: 18, a: { p: [-.4, 1.8, 4.6], t: [-3.9, 1.7, -1.6], fov: 50 }, b: { p: [-1.5, 1.5, 3.1], t: [-4, 1.35, -1.4], fov: 50 } },
  hill: { stage: 'hill', look: [0, 2, 1], sea: [.1, .8], len: 16, a: { p: [5.6, 4, 10.6], t: [0, 4, -1.4], fov: 50 }, b: { p: [3.2, 3.6, 10.2], t: [0, 3.9, -1.4], fov: 48 } },
  flock: { stage: 'flock', sea: [0, 0], look: [0, 3, -6], len: 16, a: { p: [0, 3.2, 6], t: [1, 8, -40], fov: 58 }, b: { p: [0, 3.4, 4], t: [1, 9.4, -40], fov: 58 } },
  tree: { stage: 'hill', look: [0, 3, 1], sea: [2.75, 3.4], len: 20, set: { empty: 1 }, a: { p: [2.6, 5.2, 10.4], t: [-.4, 5.6, -1.6], fov: 48 }, b: { p: [2.2, 6.4, 13], t: [-.4, 6, -1.6], fov: 48 } },
};
// the sets are a long way out: move everything measured from the middle of one to where it really is
for (const n in SHOTS) { const s = SHOTS[n]; if (!s.stage) continue; const o = p => p.map((v, i) => v + ORIGIN[i]); s.area = '@' + s.stage; s.look = o(s.look); for (const c of [s.a, s.b]) { c.p = o(c.p); c.t = o(c.t); } s.sea ||= [-20, -20]; s.set = { ...s.set, stage: s.stage, hide: 1 }; const q = s.set.spot; if (q) s.set.spot = [...o(q.slice(0, 3)), ...o(q.slice(3, 6)), q[6], q[7]]; }
