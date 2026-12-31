// The weather and the music are synthesised here. Recorded voices, when there are some, are played from here too.
import * as fx from './foley.js?v=20261231c';
import * as murmur from './mumble.js?v=20261231c';
export { murmur };
let ac, master, mend, things, bedLevel = 1, bed, voiceOut, sea, seaF, rainG, base = .3, tune, where = 'out', on = true;
function noise(sec) {
  const b = ac.createBuffer(1, ac.sampleRate * sec, ac.sampleRate), d = b.getChannelData(0);
  let l = 0; for (let i = 0; i < d.length; i++) { l = (l + 0.03 * (Math.random() * 2 - 1)) / 1.03; d[i] = l * 6; }
  const s = ac.createBufferSource(); s.buffer = b; s.loop = true; s.start(); return s;
}
export function start(ctx) {
  if (ac && !ctx) { wake(true); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ac = ctx || new C(); master = ac.createGain(); master.gain.value = on ? .7 : 0; master.connect(ac.destination); bed = ac.createGain(); bed.connect(master); voiceOut = ac.createGain(); voiceOut.connect(master); things = ac.createGain(); things.connect(master); fx.init(ac, things); murmur.init(ac, voiceOut, u => get(u)); ear = ac.createAnalyser(); ear.fftSize = 256; master.connect(ear); made = seen = performance.now(); clockWas = -1; played = -1; stale = false; { const me = ac; ac.onerror = () => { if (me === ac) stale = true; }; }
  seaF = ac.createBiquadFilter(); seaF.type = 'lowpass'; seaF.frequency.value = 420;
  sea = ac.createGain(); sea.gain.value = .3; noise(5).connect(seaF).connect(sea).connect(bed);
  const rf = ac.createBiquadFilter(), rg = ac.createGain(); rf.type = 'highpass'; rf.frequency.value = 2600; rg.gain.value = .5;
  noise(3).connect(rf).connect(rg).connect(bed); rainG = rg; place(where); phrase();
  // a low open fifth, breathing slowly
  for (const [f, g, r] of [[55, .05, .05], [82.4, .035, .037], [110.3, .02, .061], [130.8, .012, .029]]) {
    const o = ac.createOscillator(), a = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(), lp = ac.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.value = f * 4;
    a.gain.value = g; lfo.frequency.value = r; lg.gain.value = g * .7; lfo.connect(lg).connect(a.gain);
    o.connect(lp).connect(a).connect(bed); o.start(); lfo.start();
  }
}
// Phones stop a page's sound when you go to another app or take a call, and they don't always give it back. So: whenever he's
// back, and at every touch, ask for it. If it says that it's running and it isn't, or it's got stuck on nothing, start again
// And sometimes it says that it's running, and its clock's going round, and the phone's stopped listening to it: after a video, or another app, or a pair of headphones.
// Nothing in here can hear that. So whenever he's been away, the next touch starts it again from nothing, whatever it says about itself
let stale = false, played = -1, playedAt = 0; export const away = () => { if (ac && performance.now() - made > 400) stale = true; };
function deaf(t) { let q; try { q = ac.getOutputTimestamp?.()?.contextTime; } catch { } if (!(q > 0)) return false; if (q !== played) { played = q; playedAt = t; return false; } return t - playedAt > 2500 && ac.currentTime - q > 2; } // the last thing that really reached the speaker
let ear, made = 0, seen = 0, clockWas = -1, asking = 0, bedded = false; const heard = new Float32Array(256);
function again() { const old = ac, w = where, lvl = bedLevel; hush(); clearTimeout(tune); clearTimeout(mend); fx.forget(); lid = null; ac = null; try { old.onstatechange = null; old.close()?.catch?.(() => { }); } catch { } start(); if (!ac) return; bedLevel = lvl < 1 ? .5 : 1; bed.gain.value = bedLevel; place(w); if (dull) under(dull); if (bedded) beds(); }
export function wake(touch) {
  if (!ac) return; const t = performance.now(); if (touch && stale && !document.hidden) { again(); return; } if (ac.state === 'closed') { if (touch) again(); return; }
  if (ac.state !== 'running') { if (touch && asking && t - asking > 1500) { asking = 0; again(); return; } if (touch) asking ||= t; try { ac.resume()?.catch?.(() => { }); } catch { } return; }
  asking = 0; if (ac.currentTime !== clockWas) { clockWas = ac.currentTime; seen = t; } else if (touch && t - seen > 1500 && t - made > 1500) { again(); return; }
  if (deaf(t)) { stale = true; if (touch) { again(); return; } }
  ear.getFloatTimeDomainData(heard); if (heard.some(v => v !== v || Math.abs(v) > 1e6)) again();
}
export const context = () => ac, level = () => { ear.getFloatTimeDomainData(heard); return Math.sqrt(heard.reduce((n, v) => n + v * v, 0) / 256); };
export function surge(v) { if (ac) { sea.gain.setTargetAtTime(base + v * .8, ac.currentTime, .15); seaF.frequency.setTargetAtTime(420 + v * 1100, ac.currentTime, .15); } }
export function thud(f = 90, t = .18, g = .4) {
  if (!ac) return; const o = ac.createOscillator(), a = ac.createGain(), n = ac.currentTime;
  o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(f * .4, n + t);
  a.gain.setValueAtTime(g, n); a.gain.exponentialRampToValueAtTime(.001, n + t); o.connect(a).connect(master); o.start(); o.stop(n + t);
}
export function setSound(v) { on = v; if (v && ac && performance.now() - made > 400) { again(); return; } if (ac) master.gain.setTargetAtTime(v ? .7 : 0, ac.currentTime, .1); if (!v) hush(); }
// ---------- recorded lines. Give a line a recording by writing { t: 'the line', v: 'file.mp3' } in js/story.js,
// or a third entry in a conversation, ['thomas', 'the line', 'file.mp3'], with the file in audio/.
let now = null, token = 0; const clips = {};
export function voice(file) {
  hush(); if (!file || !on || !ac) return; const me = ++token; now = { until: ac.currentTime + 4 };
  (clips[file] ||= get('audio/' + file).then(b => ac.decodeAudioData(b))).then(buf => { if (me !== token || !now) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; s.connect(g).connect(voiceOut); s.start(); now = { s, g, until: ac.currentTime + buf.duration }; duck(.45); s.onended = () => { if (me === token) { now = null; duck(1); } }; }).catch(() => { delete clips[file]; if (me === token) now = null; });
}
const get = url => fetch(url).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); });
export const beds = () => { bedded = true; setTimeout(murmur.all, 2500); if (ac) fx.samples(n => get('audio/' + n + '.mp3').then(b => ac.decodeAudioData(b))); if (ac) fx.beds(n => get('audio/' + n + '.mp3').then(b => ac.decodeAudioData(b))); }; // the crowds and the engines
export const reading = () => !!now && !!ac && ac.state === 'running' && ac.currentTime < now.until;
export function hush() { token++; murmur.stop(); if (now?.s) { const { s, g } = now; try { g.gain.setTargetAtTime(0, ac.currentTime, .03); s.stop(ac.currentTime + .15); } catch { } } now = null; if (ac) duck(1); }
function duck(v) { bed.gain.setTargetAtTime(v * bedLevel, ac.currentTime, v < 1 ? .12 : .5); things.gain.setTargetAtTime(v < 1 ? .6 : 1, ac.currentTime, .2); } // the weather steps back while somebody speaks

// how much of the weather gets in
export function place(a) { where = a; if (!ac) return; fx.place(a); const [s, r] = { out: [.3, .5], church: [.05, .13], tower: [.24, .08], lens: [.16, .05], lamp: [.12, .3], mole: [.46, .55], shaft: [.2, .07], shade: [.15, .05], gallery: [.42, .5], estate: [.22, .42], float: [.24, .44], flat: [.07, .1], valley: [.2, .5], village: [.14, .42], cottage: [.05, .14], gold: [.03, .07], uhall: [.3, .12], ulib: [.24, .08], ustair: [.05, .05], ulift: [.3, .06], ulab: [.1, .05], uflat: [.05, .08], uroof: [.12, .03], wing: [.1, .05], yard: [.2, .3], dream: [.2, .01], mlib: [.02, .2], mhouse: [.03, .1], mshop: [.22, .06], block: [.16, .02], stores: [.24, .02], scaf: [.2, .2], track: [.1, .34], mess: [.03, .14], jroad: [.05, .3], cabin: [.05, .05], hold: [.3, .16], front: [.34, .3] }[a] || [.2, .1]; base = s; sea.gain.setTargetAtTime(s, ac.currentTime, .6); rainG.gain.setTargetAtTime(r, ac.currentTime, .6); }
// something like a cello, a long way off, that never quite finishes its thought
function bow(f, t, d, g) {
  const a = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 2, t); lp.frequency.linearRampToValueAtTime(f * 5, t + d * .4); lp.frequency.linearRampToValueAtTime(f * 1.6, t + d);
  a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + d * .35); a.gain.linearRampToValueAtTime(0, t + d); lp.connect(a).connect(bed);
  for (const c of [-4, 3]) { const o = ac.createOscillator(), v = ac.createOscillator(), vg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = c; v.frequency.value = 4.8; vg.gain.value = 5; v.connect(vg).connect(o.detune); o.connect(lp); o.start(t); v.start(t); o.stop(t + d); v.stop(t + d); }
}
const NOTES = [146.8, 130.8, 110, 116.5, 98, 87.3, 73.4, 164.8, 174.6]; let at = 0;
function phrase() { clearTimeout(tune); if (!ac) return; if (ac.state === 'running' && !document.hidden) { const n = 2 + Math.random() * 3 | 0; let t = ac.currentTime + .2; for (let i = 0; i < n; i++) { at = Math.max(0, Math.min(NOTES.length - 1, at + (Math.random() * 5 | 0) - 2)); const d = 2.4 + Math.random() * 2.6; bow(NOTES[at], t, d, .045); if (Math.random() < .3) bow(NOTES[at] * 1.5, t + .4, d, .02); t += d * .8; } } tune = setTimeout(phrase, 13000 + Math.random() * 9000); }
export const knock = () => fx.play('knock', .5, 1), grind = () => fx.play('gears', 0, 1), rumble = () => fx.play('rumble', 0, 1), thunder = () => fx.play('thunder', Math.random() * 1.4 - .7, .9);
export function steps(up) { fx.play('door', 0, .7); setTimeout(() => fx.climb(up || 'stone'), 380); }
// everything but the voices stops, and comes back only part of the way
export function cut() { hush(); clearTimeout(tune); if (!ac) return; bedLevel = 0; bed.gain.cancelScheduledValues(ac.currentTime); bed.gain.setTargetAtTime(0, ac.currentTime, .04); mend = setTimeout(() => { if (ac) { bedLevel = .5; bed.gain.setTargetAtTime(.5, ac.currentTime, 2); } }, 3000); }
export function whole() { clearTimeout(mend); clearTimeout(tune); bedLevel = 1; if (ac) { bed.gain.cancelScheduledValues(ac.currentTime); duck(1); phrase(); } }
// a church bell under the sea, struck n times
export function bell(g = .2, n = 1) { if (!ac) return; for (let i = 0; i < n; i++) { const t = ac.currentTime + i * .95; for (const [f, v, d] of [[131, 1, 4.2], [262, .6, 3.2], [314, .5, 2.6], [392, .32, 2.2], [524, .28, 1.5], [702, .16, 1]]) { const o = ac.createOscillator(), e = ac.createGain(); o.frequency.value = f * (1 + (Math.random() - .5) * .002); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g * v * .4, t + .012); e.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(e).connect(master); o.start(t); o.stop(t + d); } } }
// everything goes dull when the water closes over
var lid, dull = 0; export function under(v) { dull = v; if (!ac) return; if (!lid) { lid = ac.createBiquadFilter(); lid.type = 'lowpass'; lid.frequency.value = 20000; master.disconnect(); master.connect(lid).connect(ac.destination); lid.connect(ear); } lid.frequency.setTargetAtTime(v ? 180 : 20000, ac.currentTime, v ? .05 : .4); }
