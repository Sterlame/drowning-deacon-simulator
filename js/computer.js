// Playing it on a computer. Click where he should walk, or on somebody to go up to them, or hold the button down and he follows the pointer.
// None of this touches the thumb stick: a finger never comes in here. The keys for menus and choices are at the bottom
const near2 = (a, b, x, z) => Math.hypot(a - x, b - z);

export function mouse({ S, P, view, surface, stand, crateAt, crates, pushable, spots, folk, act, near, holding, tap, pad, locked }) { // spots, folk, near, holding and locked are asked afresh each time
  const m = { x: 0, y: 0, down: false, held: 0, lead: false, over: false }; let trip = null, was = [0, 0], mark = null, want = 0;
  const reach = s => near2(P.x, P.z, s.x, s.z) * 1.5 / (s.r || 1.5) < 1.9, call = s => typeof s.label === 'function' ? s.label() : s.label;
  const usable = () => spots().filter(s => s && s.x !== undefined && (s.r || 0) < 5 && (!s.when || s.when()) && call(s));

  // ---------- finding the way. It asks the same question his feet do, half a step at a time, as if he were already standing there
  function as(x, y, z, f) { const a = P.x, b = P.y, c = P.z; P.x = x; P.y = y; P.z = z; try { return f(); } finally { P.x = a; P.y = b; P.z = c; } }
  function clear(ax, ay, az, bx, bz) { // can he go straight from one place to the other? If he can, how high he ends up
    const L = near2(ax, az, bx, bz), n = Math.max(1, Math.ceil(L / .24)); let x = ax, y = ay, z = az;
    for (let i = 1; i <= n; i++) { const X = ax + (bx - ax) * i / n, Z = az + (bz - az) * i / n; if (!as(x, y, z, () => stand(X, Z))) return null; x = X; z = Z; y = surface(X, Z); }
    return y;
  }
  const STEPS = [[.5, 0], [-.5, 0], [0, .5], [0, -.5], [.5, .5], [.5, -.5], [-.5, .5], [-.5, -.5]];
  function route(gx, gz, close = .3) {
    if (near2(P.x, P.z, gx, gz) <= close) return [];
    if (close <= .3 && near2(P.x, P.z, gx, gz) < 9 && clear(P.x, P.y, P.z, gx, gz) !== null) return [[gx, gz]];
    const seen = new Map(), heap = [], key = (x, z) => x * 2 + ',' + z * 2, add = n => { let i = heap.push(n) - 1; while (i) { const p = i - 1 >> 1; if (heap[p].f <= n.f) break; heap[i] = heap[p]; i = p; } heap[i] = n; };
    const take = () => { const a = heap[0], n = heap.pop(); if (heap.length) { let i = 0; for (; ;) { let c = i * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1].f < heap[c].f) c++; if (heap[c].f >= n.f) break; heap[i] = heap[c]; i = c; } heap[i] = n; } return a; };
    const root = { x: P.x, y: P.y, z: P.z, g: 0, d: near2(P.x, P.z, gx, gz) }; let best = root, end = null, n = 0;
    const from = (a, x, z, c) => { const k = key(x, z), g = a.g + c, o = seen.get(k); if (o && o.g <= g + .001) return; const y = clear(a.x, a.y, a.z, x, z); if (y === null) return; const d = near2(x, z, gx, gz), q = { x, y, z, g, d, f: g + d, up: a }; seen.set(k, q); add(q); };
    for (let i = -1; i < 3; i++) for (let j = -1; j < 3; j++) { const x = Math.floor(P.x * 2) / 2 + i * .5, z = Math.floor(P.z * 2) / 2 + j * .5, c = near2(P.x, P.z, x, z); if (c < 1.1) from(root, x, z, c); }
    while (heap.length && n++ < 3200) { const a = take(); if (a.old) continue; a.old = 1; if (a.d < best.d - .01) best = a; if (a.d <= Math.max(close, .36)) { end = a; break; } for (const [i, j] of STEPS) from(a, a.x + i, a.z + j, i && j ? .7071 : .5); }
    const last = end || best, path = []; for (let a = last; a && a !== root; a = a.up) path.unshift([a.x, a.z, a.y]); if (!path.length) return [];
    if (end && close <= .3 && clear(last.x, last.y, last.z, gx, gz) !== null) path.push([gx, gz]);
    const out = []; let at = [P.x, P.z, P.y], i = 0; while (i < path.length) { let j = Math.min(path.length - 1, i + 12), y = null; for (; j > i; j--) if ((y = clear(at[0], at[2], at[1], path[j][0], path[j][1])) !== null) break; const q = path[j]; out.push(q); at = [q[0], q[1], surface(q[0], q[1])]; i = j + 1; } // and pull it tight
    return out;
  }

  // ---------- what's under the pointer
  function below(x, y) { // the ground, or the top of whatever's standing on it
    const { o, d } = view.ray(x, y); let t = (o[1] - P.y - 10) / -d[1]; const X = t => o[0] + d[0] * t, Y = t => o[1] + d[1] * t, Z = t => o[2] + d[2] * t;
    for (const end = (o[1] - P.y + 6) / -d[1]; t < end; t += .1) { const h = surface(X(t), Z(t)); if (h > -1.9 && h >= Y(t)) return [X(t + .03), Z(t + .03)]; }
    t = (o[1] - P.y) / -d[1]; return [X(t), Z(t)];
  }
  function pick(x, y) { // whoever's nearest the pointer, or whatever there is to look at
    const U = view.unit(), off = (X, Y, Z, tall) => { const [a, b] = view.screen(X, Y, Z), [c, d] = view.screen(X, Y + tall, Z), k = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2 || 1))); return Math.hypot(x - a - (c - a) * k, y - b - (d - b) * k) / U; };
    const list = usable(); let best = null, b = .62;
    for (const g of folk()) { const q = off(g.x, g.y, g.z, 1.9); if (q > .46) continue; const s = list.filter(s => near2(s.x, s.z, g.x, g.z) < 1.9).sort((a, c) => near2(a.x, a.z, g.x, g.z) - near2(c.x, c.z, g.x, g.z))[0]; if (s && q * .7 < b) { b = q * .7; best = s; } }
    for (const s of list) { const q = off(s.x, Math.max(surface(s.x, s.z), P.y - 3), s.z, 1.3); if (q < b) { b = q; best = s; } }
    return best;
  }
  function boxAt(x, y) { const [X, Z] = below(x, y), c = crateAt(Math.floor(X), Math.floor(Z)); if (c) return c; const U = view.unit(); let k = null, b = .5; for (const q of crates) { if (q.lost || q.t > 0 || near2(q.x, q.z, P.x, P.z) > 24) continue; const [a, d] = view.screen(q.x + .5, q.y + .6, q.z + .5), e = Math.hypot(x - a, y - d) / U; if (e < b) { b = e; k = q; } } return k; }
  const same = s => { let k = null, b = 1.6; for (const q of usable()) if (call(q) === s.name || near2(q.x, q.z, s.x, s.z) < .3) { const d = near2(q.x, q.z, s.x, s.z); if (d < b) { b = d; k = q; } } return k; };

  // ---------- setting off
  function go() {
    trip = null; const s = pick(m.x, m.y); was = [P.x, P.z];
    if (s) { const close = Math.min(1.2, (s.r || 1.5) * .95), t = { spot: { x: s.x, z: s.z, name: call(s) }, path: near2(P.x, P.z, s.x, s.z) <= close ? [] : route(s.x, s.z, close), i: 0, stuck: 0, tries: 0 }; trip = t; return; }
    const [x, z] = below(m.x, m.y), c = boxAt(m.x, m.y);
    if (c) { const px = Math.floor(P.x), pz = Math.floor(P.z), goes = (X, Y, Z, f) => { const was = P.face; P.face = f; try { return as(X, Y, Z, () => pushable()?.c === c); } finally { P.face = was; } }; if (Math.abs(px - c.x) + Math.abs(pz - c.z) === 1 && goes(P.x, P.y, P.z, Math.atan2(c.x - px, c.z - pz))) { P.face = Math.atan2(c.x - px, c.z - pz); want = 2; m.push = true; return; } // he's beside it already, so he pushes
      let top = null; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = c.x + i * .88 + .5, Z = c.z + j * .88 + .5, r = route(X, Z), e = r.at(-1) || [P.x, P.z]; if (near2(e[0], e[1], X, Z) > .4) continue; let L = 0, at = [P.x, P.z]; for (const q of r) { L += near2(at[0], at[1], q[0], q[1]); at = q; } const face = Math.atan2(-i, -j); if (!goes(X, surface(X, Z), Z, face)) L += 100; if (!top || L < top.L) top = { L, r, face }; }
      if (top) { trip = { path: top.r, i: 0, stuck: 0, tries: 0, face: top.face, x, z }; return; } }
    const path = route(x, z); if (path.length) { trip = { path, i: 0, stuck: 0, tries: 0, x, z }; const e = path.at(-1); show(e[0], e[1]); }
  }
  function show(x, z) { mark ||= document.body.appendChild(Object.assign(document.createElement('div'), { id: 'mark' })); mark.at = [x, surface(x, z), z]; mark.classList.remove('on'); void mark.offsetWidth; mark.classList.add('on'); }
  const stop = () => { trip = null; m.lead = false; };

  // once a frame, before he moves
  function tick(dt) {
    if (mark?.at) { const [a, b] = view.screen(...mark.at); mark.style.transform = `translate(${a.toFixed(1)}px,${b.toFixed(1)}px)`; }
    if (m.over) { m.over = false; const can = S.mode === 'play' && !S.busy; pad.style.cursor = can && (pick(m.x, m.y) || !locked() && boxAt(m.x, m.y)) ? 'pointer' : ''; }
    if (want && !--want && near()?.push) act();
    if (S.mode !== 'play') { stop(); return; }
    if (m.down) { m.held += dt; if (!m.lead && !holding() && (locked() || m.held > .3 && !m.push && !trip?.spot && !trip?.face)) { m.lead = true; trip = null; } }
    if (!trip) return; if (S.busy || locked() || near2(P.x, P.z, was[0], was[1]) > 1.6) { trip = null; return; }
    const t = trip, d = near2(P.x, P.z, was[0], was[1]); was = [P.x, P.z];
    while (t.i < t.path.length && near2(P.x, P.z, t.path[t.i][0], t.path[t.i][1]) < (t.i === t.path.length - 1 ? .07 : .13)) t.i++;
    if (t.spot) { const s = same(t.spot); if (s) { if (near2(s.x, s.z, t.spot.x, t.spot.z) > .5) { t.spot.x = s.x; t.spot.z = s.z; t.path = route(s.x, s.z, 1.1); t.i = 0; } if (reach(s) && (t.i >= t.path.length || near2(P.x, P.z, s.x, s.z) < 1.15)) { trip = null; P.face = Math.atan2(s.x - P.x, s.z - P.z); m.went = call(s); s.go(); return; } } }
    if (t.i >= t.path.length) { if (t.face !== undefined) P.face = t.face; trip = null; return; }
    t.stuck = d < dt * .8 && !P.stun ? t.stuck + dt : 0; if (t.stuck > .3) { t.stuck = 0; if (++t.tries > 4) { trip = null; return; } t.path = t.spot ? route(t.spot.x, t.spot.z, 1.1) : route(t.x, t.z); t.i = 0; }
  }
  // which way he's being asked to go, for whoever wants to know: his feet, the raft, the car
  function way() {
    if (m.lead && m.down) { const [a, b] = view.screen(P.x, P.y + .6, P.z), x = m.x - a, y = m.y - b, L = Math.hypot(x, y); if (L < view.unit() * .5) return [0, 0, 0]; const Y = y / .75, n = Math.hypot(x + Y, Y - x); return [(x + Y) / n, (Y - x) / n, 1]; }
    if (!trip || trip.i >= trip.path.length) return null; const [x, z] = trip.path[trip.i], dx = x - P.x, dz = z - P.z, L = Math.hypot(dx, dz) || 1; return [dx / L, dz / L, trip.i === trip.path.length - 1 && L < .25 ? .5 : 1];
  }
  return {
    m, go, stop, tick, way, route, pick, below, usable, going: () => trip, over: e => { m.x = e.clientX; m.y = e.clientY; m.over = true; },
    down(e) { m.x = e.clientX; m.y = e.clientY; m.down = true; m.held = 0; m.lead = false; if (S.busy) { m.down = false; tap(); return; } if (locked()) { const s = near() && pick(m.x, m.y); if (s && reach(s)) { m.down = false; act(); return; } m.lead = true; return; } go(); }, up() { m.down = m.lead = m.push = false; }, pushing: () => m.down && m.push
  };
}

// ---------- the keys, for anything with buttons on it. Arrows or WASD move, E or Space or Enter presses, and nothing's picked until you've moved to it
const BOXES = ['note', 'pair', 'big', 'choices', 'menu', 'chapters', 'info', 'begin', 'end', 'title'], WAYS = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
const $ = id => document.getElementById(id), shown = e => !!e && !e.hidden && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
export const open = () => { for (const id of BOXES) { const b = $(id); if (!shown(b)) continue; const l = (b.tagName === 'BUTTON' ? [b] : [...b.querySelectorAll('button,a[href]')]).filter(e => shown(e) && !e.disabled); if (l.length) return { id, l }; } return null; };
export function menuKey(code) { // gives back whether it was for a menu
  const box = open(); if (!box) return false; const { id, l } = box, at = l.indexOf(document.activeElement), to = e => { e.focus({ focusVisible: true }); e.scrollIntoView({ block: 'nearest' }); };
  if (/^Digit[1-9]$/.test(code) && (id === 'choices' || id === 'pair')) { l[+code[5] - 1]?.click(); return true; }
  if (code in WAYS) {
    if (at < 0) { to(code === 'ArrowUp' || code === 'KeyW' ? l.at(-1) : l.find(b => b.classList.contains('main')) || l[0]); return true; }
    const [dx, dy] = WAYS[code], r = l.map(e => { const q = e.getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }), [x, y] = r[at]; let best = -1, b = 1e9;
    r.forEach(([a, c], i) => { const f = (a - x) * dx + (c - y) * dy, s = Math.abs((a - x) * dy) + Math.abs((c - y) * dx); if (i !== at && f > 4 && f + s * 2.2 < b) { b = f + s * 2.2; best = i; } });
    if (best < 0 && dy) best = dy > 0 ? 0 : l.length - 1; if (best >= 0) to(l[best]); return true;
  }
  if (/^(KeyE|Space|Enter|NumpadEnter)$/.test(code)) { if (at >= 0) l[at].click(); else if (id === 'big') l[0].click(); else to(l.find(b => b.classList.contains('main')) || l[0]); return true; }
  return false;
}
