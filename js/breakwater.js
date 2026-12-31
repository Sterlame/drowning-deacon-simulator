// The way out to the light. There is one tide, and it keeps its own time: it lies still, draws right back, comes in all
// at once, stands, and goes down. It never stops or starts again on his account. Nothing here is told to the player.
import { cell, LOOSE, STOPS, setLoose, FLOATERS } from './level.js?v=20261231f';
export const TIDE = { calm: 2.6, draw: 9.2, out: 1.8, depth: 1.86, rise: .9, hold: 4.6, fall: 1.3 }; // seconds, and how far down it goes
const RUN = 10;
const smooth = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

export function breakwater({ S, P, view, audio, washed, reached, shake, fx }) {
  const parts = LOOSE.map((r, i) => ({ r, g: view.loose[i], home: view.loose[i].position.clone(), t: -1, gone: 0 }));
  // anything the sea can lift. y is the underside; a car has a step at each end and a roof you can stand on
  const SIZE = { deck: [1.56, 1.56], boat: [1.5, 1.5], crate: [.8, .8], car: [1.36, .7] }, SIT = { deck: .1, boat: .1, crate: .12, car: .45 }, floats = FLOATERS.map((f, i) => ({ ...f, i, home: [f.x, f.z], w: SIZE[f.k][0], d: SIZE[f.k][1], y: 0, goal: 0, up: false }));
  const top = (f, x) => f.y + (f.k === 'car' ? Math.abs(x - f.x) > .74 ? .5 : 1 : f.k === 'crate' ? .5 : .46);
  let ft = 0, run = -1, toll = 0;
  const mend = (p, on) => { setLoose(p.r, on); p.t = -1; p.gone = on ? 0 : 1; p.g.position.copy(p.home); p.g.rotation.set(0, 0, 0); p.g.visible = on; };
  function reset() { parts.forEach(p => mend(p, S.mole <= RUN)); run = -1; } // the tide and what it carries are left alone
  const raftAt = (x, z) => floats.find(f => Math.abs(x - f.x) <= f.w && Math.abs(z - f.z) <= f.d) || null;
  const deckAt = (x, z) => { const f = raftAt(x, z); return f ? top(f, x) : -9; };
  function drift(dt) {
    ft += dt; const on = raftAt(P.x, P.z);
    for (const f of floats) {
      const bed = Math.max(-1.45, cell(f.home[0] | 0, f.home[1] | 0).h), wasX = f.x, wasZ = f.z, was = f.y; f.y = Math.max(bed, S.sea - SIT[f.k]) + (S.sea - SIT[f.k] > bed ? Math.sin(ft * 1.7 + f.i) * .025 : 0);
      if (f.to) { const high = S.sea > .3; if (f.k === 'boat') f.goal = S.sea > .5 ? 1 : 0; else if (high && !f.up) f.goal ^= 1; f.up = high; if (high || f.k === 'boat') { const [tx, tz] = f.goal ? f.to : f.home, dx = tx - f.x, dz = tz - f.z, L = Math.hypot(dx, dz), v = Math.min(L, dt * (f.k === 'boat' ? 2.7 : 2.25) * Math.min(1, .25 + L)); if (L > .01) { f.x += dx / L * v; f.z += dz / L * v; } } }
      if (f === on && S.mode === 'play') { P.x += f.x - wasX; P.z += f.z - wasZ; P.y = top(f, P.x); }
      if (was - f.y > .001 && f.y === bed && was > bed) fx.play(f.k === 'car' ? 'bump' : 'wood', (f.x - P.x - f.z + P.z) * .06, .8 * Math.max(0, 1 - Math.hypot(f.x - P.x, f.z - P.z) / 16));
      const g = view.floats[f.i], loose = S.sea - SIT[f.k] > bed ? 1 : 0; g.position.set(f.x, f.y, f.z); g.rotation.set(Math.sin(ft * 1.1 + f.i) * .035 * loose, 0, Math.sin(ft * 1.3 + f.i * 2) * .03 * loose);
    }
  }
  const deep = () => cell(P.x | 0, P.z | 0).h < -2;
  function fall(p) { if (p.gone) return; p.t = .001; setLoose(p.r, false); p.gone = 1; fx.play('stone', .2, 2); fx.play('splash', .2, 1.2); fx.play('thud', .2, .7); view.burst(p.home.x, 0, p.home.z, 9, 1.6); shake(.1); }
  function ring(n = 1) { if (S.mole < 4) return; const d = Math.hypot(P.x - 4.4, P.z - 229.4); audio.bell(Math.max(.05, .34 - d * .009), n); toll = 1; }
  function update(dt) {
    const c = TIDE, was = S.tide, T = c.calm + c.draw + c.rise + c.hold + c.fall; S.tide = (was + dt) % T; const t = S.tide, a = c.calm, b = a + c.draw, d = b + c.rise, e = d + c.hold, hit = b + c.rise * .6, low = -c.depth, at = q => was < q && t >= q;
    S.sea = t < a ? Math.sin(t * 2) * .02 * Math.min(1, a - t) : t < b ? low * smooth((t - a) / c.out) : t < d ? low + (.94 - low) * smooth((t - b) / c.rise) : t < e ? .94 : .94 * (1 - smooth((t - e) / c.fall));
    S.surge = t > b - .3 && t < e + .3 || run >= 0 ? 1 : 0; if (at(a)) { fx.play('suck', 0, 1.2); ring(); } if (at(b - .9)) fx.play('rumble', 0, .4); if (at(b - 2.4)) ring(3);
    const s = (t - hit) * 6.4, k = Math.min(1, Math.max(0, (t - (hit - 2.6)) / 1.2)) * (s > 0 ? Math.max(0, 1 - s / 7) : 1); S.wave = k > 0 ? { x: P.x, z: P.z, s, a: k * 1.3 * (1.02 + .4 * Math.max(0, Math.min(1, (-s - 1.5) / 4))) } : null;
    if (at(hit)) { shake(.45); fx.play('crash', 0, 1.05); for (let i = -4; i < 5; i++) view.burst(P.x + i * .9 - .6, Math.max(.2, S.sea), P.z - i * .9 - .6, 8, 1); }
    // the bell moves whenever the water does
    toll = Math.max(0, toll - dt * .22); view.bell.rotation.z = Math.sin(performance.now() / 330) * (.08 + toll * .5);
    drift(dt);
    for (const p of parts) if (p.t > 0) { p.t += dt; const k = p.t, dir = p.home.x * 7 % 2 > 1 ? 1 : -1; p.g.position.y = p.home.y - 2.6 * k * k; p.g.position.x = p.home.x + k * .4 * dir; p.g.rotation.set(k * .9, 0, k * .7 * dir); if (k > 1.5) p.g.visible = false; }
    // the last stretch goes from behind, faster than is comfortable
    if (S.mole === RUN && run < 0 && P.x < 41.9) { run = 0; audio.rumble(); shake(.35); }
    if (run >= 0) { const n = run; run += dt; parts.forEach((p, i) => { if (run > .95 + i / 2.75) fall(p); else if (run > .4 + i / 2.75 && !p.gone) p.g.position.y = p.home.y + Math.sin(run * 60 + i) * .03; }); if ((n * 1.1 | 0) !== (run * 1.1 | 0) && n < 8) { shake(.14); view.burst(P.x + 3, 0, P.z + 1.5, 10, 5); } }
    // feet
    if (deep() && !raftAt(P.x, P.z) || !raftAt(P.x, P.z) && S.sea > P.y + .38) { washed(); return; }
    for (let i = S.mole + 1; i < Math.min(STOPS.length, S.mole + 3); i++) if (Math.hypot(P.x - STOPS[i][0], P.z - STOPS[i][1]) < (i === 11 ? 2.6 : i === 4 ? 1.2 : 1.7)) { S.mole = i; if (i === 8) { const f = floats[4]; f.goal = 0; [f.x, f.z] = f.home; } reached(i); break; }
  }
  const fallen = (x, z) => z > 200 && parts.some(p => p.gone && p.r[2].some(c => c[0] === x && c[1] === z)); // step into one of these gaps and you are in the sea
  return { update, drift, fallen, reset, raftAt, deckAt, floats, parts, get running() { return run; } };
}
