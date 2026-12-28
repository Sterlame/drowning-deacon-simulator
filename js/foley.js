// The sounds of things: feet, wood, water, machinery, crowds. All of it is made here from noise and a few oscillators.
// Everything goes through one bus with a room echo, and is placed left or right of where he is standing.
let ac, dry, send, room, W = null, B = null; const loops = {}, R = Math.random, now = () => ac.currentTime, bufs = {};
const near = (d, r) => Math.max(0, 1 - d / r) ** 1.6;

export function init(ctx, out) {
  ac = ctx; const lim = ac.createDynamicsCompressor(); Object.entries({ threshold: -9, knee: 6, ratio: 14, attack: .003, release: .18 }).forEach(([k, v]) => { lim[k].value = v; }); lim.connect(out); dry = ac.createGain(); dry.connect(lim); send = ac.createGain(); send.gain.value = .1; room = ac.createConvolver(); room.normalize = true; const back = ac.createGain(); back.gain.value = 1.5; send.connect(room).connect(back).connect(lim);
  const mk = brown => { const b = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = R() * 2 - 1; l = (l + .03 * w) / 1.03; d[i] = brown ? l * 6 : w; } return b; }; W = mk(false); B = mk(true); echo('out');
  // things that never quite stop. Each is silent until something turns it up
  loop('wind', B, 'bandpass', 420, .6); loop('whistle', W, 'bandpass', 940, 16); loop('static', W, 'bandpass', 2400, .9); loop('patter', W, 'highpass', 2100, .5); loop('flood', B, 'lowpass', 900, .5); loop('lapping', B, 'bandpass', 700, .8); loop('hum', B, 'bandpass', 96, 6);
}
function loop(n, buf, type, f, q) { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner(); s.buffer = buf; s.loop = true; s.playbackRate.value = .85 + R() * .3; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; s.connect(fl).connect(g).connect(p).connect(dry); g.connect(send); s.start(0, R() * 2); loops[n] = { g: g.gain, f: fl.frequency, p: p.pan, v: 0 }; }
// recorded beds: each file is one seamless turn of a loop, with a little spare at either end
const BEDS = { crowd: 19, protest: 16, wireless: 20, tank: 6 }; let asked = false;
export function beds(get) { if (asked || !ac) return; asked = true; for (const n in BEDS) get(n).then(b => { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner(); s.buffer = b; s.loop = true; s.loopStart = .12; s.loopEnd = .12 + BEDS[n]; fl.type = 'lowpass'; fl.frequency.value = 800; g.gain.value = 0; s.connect(fl).connect(g).connect(p).connect(dry); g.connect(send); s.start(0, .12 + R() * BEDS[n]); loops[n] = { g: g.gain, f: fl.frequency, p: p.pan, v: 0 }; }).catch(() => { asked = false; }); }
const once = {}; export function samples(get) { if (!ac) return; for (const n of ['collapse']) once[n] ||= get(n).then(b => { once[n] = b; }).catch(() => { delete once[n]; }); }
function sample(n, p, v, rate = 1) { const b = once[n]; if (!(b instanceof AudioBuffer)) return false; const s = ac.createBufferSource(), g = ac.createGain(), q = ac.createStereoPanner(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = v; q.pan.value = p * .6; s.connect(g).connect(q).connect(dry); s.start(now() + delay); return true; }
function level(n, v, pan = 0, f) { const l = loops[n]; if (!l) return; if (Math.abs(l.v - v) > .002) { l.v = v; l.g.setTargetAtTime(v, now(), .25); } l.p.setTargetAtTime(Math.max(-1, Math.min(1, pan)), now(), .2); if (f) l.f.setTargetAtTime(f, now(), .3); }
// how a place answers back: [seconds, brightness, how much of it]
const ROOMS = { out: [.5, .3, .05], church: [3.2, .5, .5], mole: [.7, .2, .06], tower: [1.9, .45, .42], shaft: [2.6, .4, .5], lens: [1.7, .5, .4], shade: [1.9, .5, .4], lamp: [.9, .7, .22], gallery: [.4, .2, .04] };
function echo(a) { const [s, bright, wet] = ROOMS[a] || ROOMS.out; if (!bufs[s]) { const n = ac.sampleRate * s | 0, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { l += (R() * 2 - 1 - l) * bright; d[i] = l * (1 - i / n) ** 3.2; } } bufs[s] = b; } room.buffer = bufs[s]; send.gain.setTargetAtTime(wet, now(), .3); }
export function place(a) { if (ac) echo(a); }

// ---------- the two things everything is made of
let trim = 1, delay = 0; // set while a sound is being put together
const later = (s, go) => { delay += s; go(); delay -= s; };
function out(g, pan) { const p = ac.createStereoPanner(), v = ac.createGain(); v.gain.value = trim; g.connect(v); g = v; p.pan.value = Math.max(-1, Math.min(1, pan || 0)); g.connect(p); p.connect(dry); p.connect(send); }
function hiss({ at = 0, d = .1, a = .002, type = 'bandpass', f = 800, f2, q = 1, g = .2, pan, soft }) { const t = now() + delay + at, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), e = ac.createGain(); s.buffer = soft ? B : W; fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + a); e.gain.exponentialRampToValueAtTime(.0004, t + a + d); s.connect(fl).connect(e); out(e, pan); s.start(t, R() * 2); s.stop(t + a + d + .02); }
function tone({ at = 0, d = .2, a = .003, type = 'sine', f = 200, f2, g = .2, pan, wob, bp }) { const t = now() + delay + at, o = ac.createOscillator(), e = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); if (wob) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = wob[0]; lg.gain.value = wob[1]; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + a + d); } e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + a); e.gain.exponentialRampToValueAtTime(.0004, t + a + d); if (bp) { const b = ac.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = bp[0]; b.Q.value = bp[1]; o.connect(b).connect(e); } else o.connect(e); out(e, pan); o.start(t); o.stop(t + a + d + .02); }

// ---------- single sounds. Each takes where it is (-1 left, 1 right) and how loud
const S = {
  // timber under load: it sticks and slips, faster as it gives
  creak(p = 0, v = 1, low = 1) { const n = 16 + R() * 14 | 0, f = (520 + R() * 420) * low; let t = 0; for (let i = 0; i < n; i++) { t += (.05 - .03 * Math.sin(i / n * Math.PI)) * (.7 + R() * .6) / Math.sqrt(low); hiss({ at: t, d: .022, f: f * (1 + i / n * .35), q: 11, g: .55 * v * Math.sin((i + 1) / (n + 1) * Math.PI), pan: p }); hiss({ at: t, d: .016, f: f * 2.7, q: 8, g: .16 * v, pan: p }); } },
  wood(p, v = 1, f = 170) { tone({ f, f2: f * .55, d: .09, g: .3 * v, pan: p }); tone({ f: f * 2.6, f2: f * 1.7, d: .05, g: .16 * v, pan: p, type: 'triangle' }); hiss({ d: .035, f: f * 6, q: 2, g: .4 * v, pan: p }); hiss({ d: .012, f: 2600, g: .07 * v, pan: p }); },
  stone(p, v = 1) { hiss({ d: .045, f: 340 + R() * 90, q: 1.3, g: .34 * v, pan: p }); hiss({ at: .012, d: .03, f: 2100 + R() * 800, q: .9, g: .075 * v, pan: p }); },
  metal(p, v = 1, f = 640) { for (const [m, g, d] of [[1, .1, .5], [2.76, .07, .34], [5.4, .04, .2], [8.9, .02, .1]]) tone({ f: f * m * (1 + R() * .01), d, g: g * v, pan: p }); hiss({ d: .02, f: 3400, g: .12 * v, pan: p }); },
  splash(p, v = 1) { hiss({ d: .22, f: 900, f2: 380, q: .8, g: .26 * v, pan: p, a: .012 }); hiss({ at: .05, d: .16, type: 'highpass', f: 3000, g: .05 * v, pan: p }); for (let i = 0; i < 3; i++) tone({ at: .05 + R() * .14, f: 420 + R() * 500, f2: 900 + R() * 700, d: .045, g: .035 * v, pan: p }); },
  drip(p, v = 1) { tone({ f: 760 + R() * 500, f2: 1700 + R() * 700, d: .05, g: .11 * v, pan: p }); tone({ at: .07, f: 1300, f2: 2100, d: .03, g: .03 * v, pan: p }); },
  thud(p, v = 1) { tone({ f: 86, f2: 38, d: .28, g: .2 * v, pan: p }); tone({ f: 330, f2: 170, d: .11, g: .3 * v, pan: p }); hiss({ d: .1, type: 'bandpass', f: 460, q: .8, g: .5 * v, pan: p }); },
  scrape(p, v = 1) { hiss({ d: .3, a: .05, f: 420, f2: 330, q: 1.6, g: .5 * v, pan: p }); hiss({ d: .24, a: .06, f: 1500, q: 2.5, g: .1 * v, pan: p }); for (let i = 0; i < 6; i++) hiss({ at: .03 + i * .045, d: .02, f: 640 + R() * 260, q: 7, g: .22 * v, pan: p }); tone({ at: .29, f: 110, f2: 60, d: .1, g: .28 * v, pan: p }); },
  cloth(p, v = 1) { hiss({ d: .13, a: .05, f: 1900, f2: 1100, q: .7, g: .06 * v, pan: p }); hiss({ at: .11, d: .1, a: .03, f: 1500, q: .7, g: .04 * v, pan: p }); },
  handle(p, v = 1) { tone({ f: 2150 + R() * 200, f2: 1850, d: .09, a: .03, type: 'triangle', g: .012 * v, pan: p }); tone({ at: .04, f: 3300, d: .05, a: .02, g: .005 * v, pan: p }); }, // the lantern's
  click(p, v = 1) { hiss({ d: .012, f: 2600, q: 3, g: .3 * v, pan: p }); tone({ f: 480, f2: 260, d: .03, g: .12 * v, pan: p }); },
  ratchet(p, v = 1, n = 8, gap = .11) { for (let i = 0; i < n; i++) { const t = i * gap * (1 + R() * .08); hiss({ at: t, d: .018, f: 2300, q: 5, g: .34 * v, pan: p }); tone({ at: t, f: 330, f2: 210, d: .05, type: 'triangle', g: .14 * v, pan: p }); } },
  chain(p, v = 1) { for (let i = 0; i < 9; i++) { const t = i * .055 + R() * .03; tone({ at: t, f: 1700 + R() * 1500, d: .06, g: .035 * v, pan: p, type: 'triangle' }); hiss({ at: t, d: .012, f: 4200, q: 3, g: .08 * v, pan: p }); } },
  gears(p, v = 1) { hiss({ d: 1.1, a: .15, f: 520, f2: 380, q: 1.6, g: .35 * v, pan: p }); for (let i = 0; i < 9; i++) { tone({ at: .08 + i * .12, f: i % 2 ? 150 : 118, f2: 80, d: .09, type: 'triangle', g: .3 * v, pan: p }); hiss({ at: .08 + i * .12, d: .04, f: i % 2 ? 1150 : 860, q: 5, g: .8 * v, pan: p }); } put('creak', p, .35 * v, .6); },
  gate(p, v = 1) { put('metal', p, v, 310); for (let i = 1; i < 6; i++) later(i * .095 + R() * .04, () => put('metal', p, .55 * v / i, 300 + R() * 60)); put('chain', p, .8 * v); },
  door(p, v = 1) { put('creak', p, .7 * v, .62); later(.62, () => { put('thud', p, .42 * v); put('wood', p, .4 * v, 120); hiss({ at: .03, d: .02, f: 1900, q: 3, g: .2 * v, pan: p }); }); },
  suck(p, v = 1) { hiss({ d: .7, a: 1, type: 'bandpass', f: 2600, f2: 500, q: .6, g: .16 * v, pan: p }); hiss({ d: .8, a: .7, soft: 1, type: 'lowpass', f: 500, f2: 110, g: .7 * v, pan: p }); for (let i = 0; i < 8; i++) tone({ at: .4 + R() * 1.2, f: 300 + R() * 300, f2: 700 + R() * 500, d: .06, g: .03 * v, pan: R() * 2 - 1 }); },
  crash(p, v = 1) { tone({ f: 62, f2: 26, d: 1.1, g: .8 * v }); hiss({ d: 1.5, a: .05, type: 'lowpass', f: 3400, f2: 260, g: .5 * v, pan: p }); hiss({ at: .12, d: 2, a: .2, type: 'highpass', f: 2500, g: .1 * v, pan: -(p || 0) }); hiss({ at: .1, d: 1.7, a: .1, soft: 1, type: 'lowpass', f: 700, f2: 140, g: 1 * v }); },
  rumble(p, v = 1) { hiss({ d: 3, a: .5, soft: 1, type: 'lowpass', f: 420, f2: 90, g: 1.3 * v, pan: p }); for (let i = 0; i < 10; i++) { const t = R() * 2.6; tone({ at: t, f: 60 + R() * 30, f2: 28, d: .5, g: .16 * v, pan: R() - .5 }); hiss({ at: t, d: .22, f: 320 + R() * 500, q: 1, g: 1.1 * v, pan: R() - .5 }); } },
  thunder(p, v = 1) { hiss({ d: .25, type: 'lowpass', f: 2600, f2: 300, g: .32 * v, pan: p }); hiss({ at: .1, d: 4.2, a: .3, soft: 1, type: 'lowpass', f: 320, f2: 55, g: 2.4 * v, pan: p }); for (let i = 0; i < 5; i++) hiss({ at: .4 + R() * 2.4, d: .7, a: .1, soft: 1, type: 'lowpass', f: 210, g: 1.1 * v * R(), pan: R() * 2 - 1 }); },
  gull(p, v = 1) { const n = 2 + R() * 4 | 0, f = 1250 + R() * 350; for (let i = 0; i < n; i++) tone({ at: i * (.24 + R() * .05), f: f * (1 - i * .03), f2: f * .62, d: .2, a: .035, type: 'sawtooth', g: .05 * v, pan: p, wob: [26, 70], bp: [f * 1.2, 1.4] }); },
  knock(p, v = 1) { [0, .23, .46].forEach(t => { tone({ at: t, f: 185, f2: 96, d: .12, g: .22 * v, pan: p }); tone({ at: t, f: 410, f2: 270, d: .08, g: .3 * v, pan: p, type: 'triangle' }); hiss({ at: t, d: .06, f: 760, q: 1.6, g: 1 * v, pan: p }); }); },
  ring(p, v = 1, n = 2) { for (let k = 0; k < n; k++) for (const o of [0, .55]) for (const f of [400, 450]) tone({ at: k * 2.1 + o, f, d: .3, a: .02, type: 'square', g: .022 * v, pan: p, bp: [900, 1.2] }); }, // a telephone, in another room
  squeal(p, v = 1) { tone({ f: 900, f2: 2350, d: .5, a: .12, g: .035 * v, pan: p }); hiss({ d: .06, f: 1700, g: .2 * v, pan: p }); },
  jet(p, v = 1) { hiss({ d: 2.6, a: 1.6, soft: 1, f: 520, f2: 170, q: .8, g: 1.1 * v, pan: p }); },
  car(p, v = 1) { hiss({ d: .7, a: 1.3, soft: 1, f: 260, f2: 420, q: 1.1, g: 1.4 * v, pan: p }); tone({ d: .7, a: 1.3, f: 88, f2: 70, type: 'sawtooth', g: .06 * v, bp: [240, 1], pan: p }); },
  whoosh(p, v = 1) { hiss({ d: .5, a: .34, soft: 1, f: 260, f2: 620, q: 1.4, g: .75 * v, pan: p }); tone({ d: .5, a: .34, f: 74, f2: 60, type: 'sawtooth', g: .05 * v, bp: [180, 2], pan: p }); },
  // a building going into the sea: it cracks, it comes down, it goes in, and the water comes back up
  collapse(p = 0, v = 1, rate = 1) {
    if (sample('collapse', p, v * .95, rate)) return; // the real one is a file; this is what there is until it has loaded
    for (const [t, k] of [[0, .5], [.34, .8], [.62, .6], [.8, 1]]) { hiss({ at: t, d: .07, f: 1500 + R() * 900, q: 1.2, g: .9 * k * v, pan: p + R() * .3 - .15 }); hiss({ at: t + .01, d: .26, f: 420 + R() * 160, q: 1, g: 1.1 * k * v, pan: p }); tone({ at: t, f: 120, f2: 48, d: .3, g: .5 * k * v, pan: p }); }
    hiss({ at: .7, d: 2.6, a: .7, soft: 1, type: 'lowpass', f: 900, f2: 160, g: 2.6 * v, pan: p }); for (let k = 0; k < 24; k++) { const t = .8 + R() ** .8 * 1.9, f = 260 + R() * 760; hiss({ at: t, d: .08 + R() * .16, f, q: 1.4, g: (.5 + R() * .7) * v, pan: p + R() * .7 - .35 }); if (k % 3 === 0) tone({ at: t, f: 90 + R() * 60, f2: 40, d: .22, g: .3 * v, pan: p }); }
    const h = 1.95; tone({ at: h, f: 74, f2: 24, d: 1.5, g: 1.1 * v }); hiss({ at: h, d: 1.1, a: .02, type: 'lowpass', f: 4200, f2: 320, g: 1.5 * v, pan: p }); hiss({ at: h + .1, d: 1.9, a: .28, f: 1300, f2: 480, q: .6, g: 1.3 * v, pan: -p * .5 }); hiss({ at: h + .22, d: 2.4, a: .5, type: 'highpass', f: 2600, g: .26 * v, pan: -p });
    for (let k = 0; k < 26; k++) { const t = h + .9 + R() * 1.9; hiss({ at: t, d: .06 + R() * .08, f: 700 + R() * 1800, q: 1, g: .3 * v * (1.2 - (t - h) / 3.2), pan: R() * 1.6 - .8 }); } hiss({ at: h + 1.3, d: 3, a: .9, soft: 1, f: 520, f2: 260, q: .5, g: 1.5 * v, pan: p * .5 });
  },
  // batons on shields, all together, and nobody saying anything
  shields(p, v = 1) { for (let b = 0; b < 4; b++) for (let k = 0; k < 6; k++) { const at = b * .58 + R() * .035; hiss({ at, d: .05, f: 900 + R() * 500, q: 1.6, g: .34 * v, pan: p + R() * .4 - .2 }); tone({ at, f: 190 + R() * 60, f2: 120, d: .09, g: .13 * v, pan: p }); } },
  // a breath, and what is left of a flame
  puff(p, v = 1) { hiss({ d: .3, a: .07, soft: 1, f: 760, f2: 420, q: .7, g: .7 * v, pan: p }); hiss({ d: .24, a: .05, type: 'highpass', f: 2400, g: .05 * v, pan: p }); hiss({ at: .26, d: .16, a: .02, f: 4200, f2: 2600, q: 2, g: .035 * v, pan: p }); },
  // something going into the sea, a long way down and on the other side of the weather
  far(p, v = 1) { tone({ f: 92, f2: 44, d: .34, a: .01, g: .22 * v, pan: p }); hiss({ d: .5, a: .03, soft: 1, type: 'lowpass', f: 700, f2: 240, g: .8 * v, pan: p }); hiss({ at: .05, d: .6, a: .12, f: 950, f2: 500, q: .6, g: .10 * v, pan: p }); },
  boots(p, v = 1) { for (let k = 0; k < 4; k++) { hiss({ at: k * .46, d: .06, f: 360, q: 1.1, g: .4 * v, pan: p }); hiss({ at: k * .46 + .02, d: .03, f: 1900, g: .06 * v, pan: p }); } },
  groan(p, v = 1) { for (const f of [58, 87.5, 131]) tone({ f, f2: f * .82, d: 2.2, a: .5, type: 'sawtooth', g: .12 * v, bp: [f * 3.1, 5], wob: [3 + R() * 2, 3], pan: p }); put('creak', p, .9 * v, .45); later(.9, () => put('creak', -(p || 0), .7 * v, .6)); },
  bump(p, v = 1) { tone({ f: 130, f2: 62, d: .2, g: .3 * v, pan: p }); tone({ f: 340, f2: 220, d: .16, g: .14 * v, pan: p, type: 'triangle' }); put('metal', p, .3 * v, 210); hiss({ d: .1, f: 420, q: 1.4, g: .22 * v, pan: p }); },
  match(p, v = 1) { hiss({ d: .22, a: .02, f: 3200, f2: 1500, q: .7, g: .2 * v, pan: p }); hiss({ at: .2, d: .5, a: .1, f: 900, q: .5, g: .05 * v, pan: p }); },
  squelch(p, v = 1) { hiss({ d: .05, f: 1900, q: 1, g: .5 * v, pan: p }); const f = 130 + R() * 60; for (let i = 0; i < 5 + R() * 5; i++) tone({ at: .07 + i * .11 + R() * .03, f: f * (.9 + R() * .3), d: .07, a: .015, type: 'sawtooth', g: .5 * v, bp: [900 + R() * 1300, 3], pan: p }); hiss({ at: .85, d: .09, f: 2300, q: .8, g: .45 * v, pan: p }); }, // a police radio
  dog(p, v = 1) { const n = 1 + R() * 3 | 0; for (let i = 0; i < n; i++) { tone({ at: i * .34, f: 520, f2: 290, d: .13, a: .012, type: 'sawtooth', g: .3 * v, bp: [820, 1.6], pan: p }); hiss({ at: i * .34, d: .08, f: 900, q: 1.2, g: .2 * v, pan: p }); } },
  siren(p, v = 1) { for (let i = 0; i < 5; i++) tone({ at: i * .72, f: i % 2 ? 610 : 455, d: .78, a: .05, type: 'triangle', g: .12 * v * Math.sin((i + .7) / 5.4 * Math.PI), pan: p }); }, // a long way off
  dry(p, v = 1) { hiss({ d: .05, f: 2400, q: .8, g: .1 * v, pan: p }); }, // a page
};
export const NAMES = Object.keys(S);
// how much each has to be turned up or down to sit where it should under the voices. Measured, by tools/loudness.py
const TRIM = { creak: 12.5, wood: 9.58, stone: 34.4, metal: 2.36, splash: 8.45, drip: 5.79, thud: 3.76, scrape: 6.91, cloth: 4.1, handle: 4.63, click: 11.8, ratchet: 3.34, chain: 4.48, gears: 3.73, gate: 1.37, door: 1.36, suck: 2.28, crash: 2.51, rumble: 0.5, collapse: 1.2, shields: 2.5, boots: 5.2, puff: .54, far: .4, thunder: 1.8, gull: 3.56, knock: 2.61, ring: 5.89, squeal: 2.31, jet: 0.333, car: 0.272, whoosh: 0.634, groan: 3.5, bump: 5.34, match: 6.01, squelch: 1.74, dog: 0.786, siren: 0.375, dry: 19.6 };
function put(n, ...a) { const t = trim; trim *= TRIM[n] ?? 1; S[n](...a); trim = t; }
export function play(n, pan = 0, v = 1, ...x) { if (ac && ac.state !== 'closed' && S[n]) put(n, pan, v, ...x); }
export const tune = o => Object.assign(TRIM, o);

// ---------- feet
const FEET = { stone: (p, v) => put('stone', p, v), wood: (p, v) => { put('wood', p, .62 * v, 125 + R() * 40); if (R() < .1) put('creak', p, .22 * v); }, metal: (p, v) => { put('metal', p, .28 * v, 240 + R() * 50); put('stone', p, .3 * v); }, cloth: (p, v) => { hiss({ d: .07, soft: 1, type: 'lowpass', f: 420, g: .9 * v, pan: p }); }, water: (p, v) => put('splash', p, .7 * v), slate: (p, v) => { put('stone', p, .7 * v); tone({ f: 900 + R() * 260, f2: 700, d: .05, g: .05 * v, pan: p, type: 'triangle' }); }, tin: (p, v) => { tone({ f: 118, f2: 82, d: .16, g: .22 * v, pan: p }); put('metal', p, .2 * v, 190); } };
const GROUND = { boards: 'wood', pier: 'wood', pan: 'wood', carpet: 'cloth', tin: 'tin', roofflat: 'slate', ridge: 'slate', deck: 'metal' };
const SOFT = { stone: .34, wood: .6, metal: .58, cloth: .33, slate: .4, tin: 1.4, water: .5 }; // under the voices, over the sea
let side = 1, last = '';
export function step(kind, wet, v = 1) { if (!ac) return; side = -side; const k = GROUND[kind] || FEET[kind] && kind || 'stone'; const s = wet ? 'water' : k; FEET[s](side * .1, v * SOFT[s] * (.8 + R() * .3)); if (R() < .13) put('handle', .15, 1); if (R() < .2) put('cloth', 0, .5); }
export function climb(kind) { if (!ac) return; const n = 5; for (let i = 0; i < n; i++) later(i * .17, () => { FEET[kind](i % 2 ? .12 : -.12, SOFT[kind] * (1.2 + i * .1)); if (kind === 'wood' && i === 2) put('creak', .1, .7); }); }

// ---------- what a place sounds like from where he is standing. Called every frame
let clock = 0, tick = 0, gullT = 4, dripT = 2, creakT = 8, gust = 0, sirenT = 20, spin = 9, oddT = 4, riotT = 2;
export function update(dt, s) {
  if (!ac || ac.state !== 'running') return; const { area, room: rm, x, z, y, scene } = s, quiet = s.hush ? .25 : 1, at = (a, b, r) => { const dx = a - x, dz = b - z; return [near(Math.hypot(dx, dz), r), (dx - dz) * .06]; }; gust += dt;
  const outside = area === 'out' || area === 'mole' || area === 'gallery', g = .55 + .45 * Math.sin(gust * .31) * Math.sin(gust * .17 + 1), high = area === 'gallery' ? 1 : area === 'mole' ? .75 : area === 'lamp' ? .5 : area === 'out' ? .32 : .1;
  level('wind', high * (.5 + g) * .42 * quiet, Math.sin(gust * .2) * .4, 330 + g * 330); level('whistle', (area === 'gallery' ? .05 : area === 'lamp' ? .035 : area === 'mole' ? .018 : 0) * Math.max(0, g - .4) * 2 * quiet, .3, 800 + g * 420);
  // people. From far off a crowd is only a low murmur; the top of it opens up as you come near
  const from = (n, list, gain, lo, hi) => { let v = 0, pan = 0; for (const [a, b, r, w] of list) { const [k, p] = at(a, b, r); if (k * w > v) { v = k * w; pan = p; } } level(n, v * gain * quiet, pan, lo + (hi - lo) * Math.min(1, v) ** 1.3); return v; };
  const town = area === 'out', near1 = from('crowd', town ? [[39, 51, 21, 1], [41, 60, 17, .9], [45, 77, 18, .7], [30, 49, 13, .8], [16, 94, 12, .5], [44, 93, 12, .45], [31, 56, 12, .8]] : [], .9, 420, 7000), shout = from('protest', town ? [[45.2, 77.6, 27, 1]] : [], 1.1, 380, 9000);
  const tank = from('tank', town ? [[36, 90.6, 19, 1]] : [], .95, 240, 5200); if (tank > .5) level('patter', 0);
  // sets in the vestry, and a window full of them in the town, all saying the same thing
  from('wireless', area === 'church' ? [[8.6, 122.4, s.radioOff ? .01 : 19, 1], [8.4, 125.2, s.tvOff ? .01 : 13, .8]] : town ? [[42.3, 67.8, 9, .9], [30.6, 91.4, 7, .5]] : [], .75, 500, 3000); const [ra, rp] = area === 'church' && !s.radioOff ? at(8.6, 122.4, 17) : [0, 0], [tv, vp] = area === 'church' && !s.tvOff ? at(8.4, 125.2, 11) : town ? at(42.3, 67.8, 7) : [0, 0]; level('static', (ra * .03 + tv * .02) * quiet, ra ? rp : vp);
  if (town) { // rain on the awnings, and the things a street does on its own
    const [aw, ap] = at(36, 53, 8); level('patter', aw * .05 * quiet, ap);
    if ((oddT -= dt) < 0) { oddT = 3.5 + R() * 6; const k = R(), [v1, p1] = at(30.6, 91.4, 14), [v2, p2] = at(31, 54, 13), [v3, p3] = at(38, 47, 13); if (v1 > .15 && k < .6) put('squelch', p1, v1); else if (v2 > .1 && k < .5) put(R() < .5 ? 'creak' : 'chain', p2, v2 * .8, .7); else if (v3 > .1 && k < .8) put(R() < .5 ? 'wood' : 'bump', p3, v3 * .5); else if (k > .72 && z > 60) put('siren', R() * 1.4 - .7, .5); else if (k > .55) put('dog', R() * 1.6 - .8, .5); }
    const [r1, rp1] = at(45, 69.6, 15); if (r1 > .05 && (riotT -= dt) < 0) { const k = R(); riotT = k < .45 ? 7 + R() * 5 : 3.5 + R() * 3; put(k < .45 ? 'shields' : k < .78 ? 'squelch' : 'boots', rp1, r1 * .9); }
  } else level('patter', 0);
  level('hum', (tv * .5 + (area === 'lens' || area === 'shade' ? .9 : area === 'lamp' ? .7 : 0)) * quiet, 0, area === 'church' ? 100 : 74);
  // water
  level('lapping', (area === 'mole' ? .13 : area === 'out' && z < 58 ? .16 * near(Math.max(0, z - 50), 12) + (x > 40 && z > 44 && z < 58 ? .16 : 0) : rm === 'foot' && s.well > 4 ? .2 : 0) * (.6 + .4 * Math.sin(gust * 1.7)) * quiet, Math.sin(gust * .6) * .5, 560 + 260 * Math.sin(gust * 1.3));
  level('flood', (s.filling ? .85 : 0) * quiet, .2, 700 + 260 * Math.sin(gust * 9));
  if ((rm === 'foot' || rm === 'shaft' || area === 'church') && (dripT -= dt) < 0) { dripT = .9 + R() * (area === 'church' ? 7 : 2.6); put('drip', R() * 1.4 - .7, (area === 'church' ? .35 : .7) * quiet); }
  if (area === 'out' && z < 75 && (gullT -= dt) < 0) { gullT = 3 + R() * 8; put('gull', R() * 1.6 - .8, (.4 + R() * .6) * quiet); } if (area === 'mole' && (gullT -= dt) < 0) { gullT = 14 + R() * 20; put('gull', R() * 1.6 - .8, .3); }
  // old timber, wherever there is any
  if ((creakT -= dt) < 0) { creakT = 7 + R() * 12; const v = { mole: .28, church: .3, tower: .34, shaft: .5, lens: .22, shade: .22, lamp: .4, gallery: .3 }[area] || (area === 'out' && z < 58 ? .2 : 0); if (v) put('creak', R() * 1.6 - .8, v * quiet, .55 + R() * .5); }
  // the clockwork that turns the light can be heard from every floor but the first
  const cw = { gear: .7, shaft: .42, keeper: .26, lens: .5, shade: .5, lamp: .62 }[rm] || 0; if (cw && !s.stopped && (clock -= dt) < 0) { clock += .74; if (clock < 0) clock = .74; tick ^= 1; hiss({ d: .02, f: tick ? 2300 : 1700, q: 6, g: .34 * cw * quiet, pan: .15 }); tone({ f: tick ? 300 : 230, f2: 170, d: .05, type: 'triangle', g: .16 * cw * quiet, pan: .15 }); }
  // the beam goes by
  if (s.beam !== undefined) { const b = Math.abs(Math.atan2(Math.sin(s.beam), Math.cos(s.beam))); if (b < .5 && spin >= .5) put('whoosh', Math.sin(gust) * .3, 1); spin = b; } else spin = 9;
  if (area === 'lamp' || area === 'gallery') { spin = 9; if ((sirenT -= dt) < 0) { sirenT = 14.96; put('whoosh', 0, .5 * quiet); } }
}

// ---------- sounds that belong to particular words. They land when he gets to the word
export const CUES = [
  [/car park/, 'splash', 0, .6], [/patting your coat/, 'cloth', 0, 2.5], [/lit these on the Sunday/, 'match', 0, 1], [/pressed a button/, 'click', 0, 1.6], [/tanks in the road/, 'groan', .5, .35], [/cliffs had begun to lean/, 'groan', .5, .8],
  [/lit the lamp/, 'whoosh', 0, .5], [/folding chair/, 'wood', .4, .5], [/wave that size/, 'crash', .3, .6], [/lifting it/, 'squeal', 0, 1], [/wall was shaking/, 'rumble', 0, .4], [/The keeper’s log/, 'dry', .2, 2],
  [/socket here/, 'click', 0, 1.4], [/Lightning, a long way/, 'thunder', 0, .9], [/remember the plane/, 'jet', -.4, .7], [/came the other way/, 'car', .6, 1], [/So I wound it/, 'ratchet', 0, 1, 12, .13], [/the stairs moved/, 'groan', 0, 1.3],
  [/folded up the chairs/, 'wood', .3, .6], [/leaning out/, 'groan', .3, .7], [/after it went down/, 'suck', 0, .8], [/heard you\.|I knocked and knocked/, 'knock', -.4, .3], [/Father\. I knocked/, 'knock', -.4, .35], [/gave the tank a pat/, 'metal', .3, .5],
  [/bottom half’s run/, 'splash', .3, .35], 
];
export function cue(text, seconds) { // seconds: how long the line takes to say, or 0
  if (!ac) return; for (const [re, name, pan, v, ...x] of CUES) { const m = re.exec(text); if (!m) continue; const d = (m.index + m[0].length * .4) / text.length * (seconds || text.length * .045); setTimeout(() => ac && text === last && play(name, pan, v, ...x), Math.max(60, d * 1000)); } last = text;
}
