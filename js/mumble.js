// People murmur while their words come up. It isn't words: it's a real-sounding voice humming its way through nonsense, a breath at a time,
// one breath to each piece of the line, falling at a full stop, hanging at a comma, and going up at a question.
// The voices are recordings of a synthetic speaker (Piper, trained on the VCTK corpus, CC BY 4.0), made by the script in tools/mumble.
import BANK from './mumbles.js?v=20261231d';
// who sounds like whom: [recording, how high, how loud]
const VOICE = {
  priest: ['priest', .95], matt: ['old', 1], old: ['old', .99], matty: ['old', 1.12], walter: ['north', .9], pell: ['rough', .92], jacob: ['rough', .96], pryce: ['rough', 1.05], officer: ['thomas', .92], pc: ['young', .95], pc2: ['young', .96], soldier: ['young', 1.03], lad: ['young', 1.12], daniel: ['young', 1.05], tom: ['thomas', 1.09], fiddle: ['thomas', 1.02], thomas: ['thomas', 1], barth: ['simon', .9, .85], simon: ['simon', 1], voice2: ['simon', 1], john: ['john', 1], john0: ['john', .97], herald: ['north', 1.05],
  tiny: ['big', .84, 1.1], tiny0: ['big', .84, 1.1], dennis: ['north', 1], cook: ['north', 1], harold: ['north', .88], farmer: ['north', .94], terry: ['big', 1.04], beggar: ['big', .96], protester: ['rough', 1.1], riot: ['big', .92], w1: ['old', 1.03], b1: ['old', .96], b2: ['north', 1.06], b3: ['north', .98], b5: ['john', .93],
  mary: ['mary', 1], mum: ['warm', 1.02, .7], ma: ['warm', 1], nurse: ['warm', 1.06], cleaner: ['warm', .93], visitor: ['gran', 1.04], nan: ['gran', .92], joan: ['gran', .97], elsie: ['gran', .94], w2: ['gran', 1], josie: ['bright', 1.05], josie0: ['bright', 1.05], voice: ['warm', 1.1], voice7: ['bright', .96], voiced: ['warm', 1.04], mum7: ['warm', 1.08], crowd7: ['rough', 1.02, 1.1], onlooker: ['gran', 1.02], widower: ['old', 1.05], inmate: ['priest', .95], priya: ['bright', .97], soup: ['bright', 1], suit: ['posh', .94], clip: ['posh', 1.04], posh: ['posh', 1], girl: ['bright', 1.24], boy: ['bright', 1.32], duffel: ['bright', 1.28],
};
const TANNOY = /^voice/, clips = {}; let ac, out, get, now = null, last = [], line = null, wide, thin;
export function init(ctx, to, fetcher) { ac = ctx; get = fetcher; out = ac.createGain(); out.gain.value = .62; out.connect(to);
  // a mouth that hardly opens
  const lp = ac.createBiquadFilter(), warm = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = .2; warm.type = 'peaking'; warm.frequency.value = 260; warm.Q.value = .7; warm.gain.value = 3; lp.connect(warm).connect(out); wide = lp;
  const hp = ac.createBiquadFilter(), l2 = ac.createBiquadFilter(), g = ac.createGain(); hp.type = 'highpass'; hp.frequency.value = 520; l2.type = 'lowpass'; l2.frequency.value = 2100; l2.Q.value = 1.2; g.gain.value = .8; hp.connect(l2).connect(g).connect(out); thin = hp; }
const clip = k => clips[k] ||= get('audio/mumble/' + k + '.mp3').then(b => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))).then(b => (clips[k].b = b)).catch(() => { delete clips[k]; });
export const all = () => { if (ac) Object.values(VOICE).forEach(([k]) => clip(k)); }; // so that nobody's first word is lost
export const ready = who => { const v = VOICE[who]; if (v && ac) clip(v[0]); };
export function stop(t = .07) { line = null; if (!now) return; const { s, g } = now; now = null; try { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(0, ac.currentTime, t); s.stop(ac.currentTime + t * 5); } catch { } }
export const busy = () => !!now && ac.currentTime < now.until;
// a new line. Where its breaths are, and what sort each one is
export function start(who, text, rate, inside) { // inside: only what's between the quotation marks
  stop(); const v = VOICE[who]; if (!v || !ac) return; ready(who); const parts = []; let at = 0; text = text.replaceAll('**', '');
  for (const m of text.matchAll(/[^,.;:?!…]*[a-zA-Z0-9][^,.;:?!…]*[,.;:?!…]*[”’"]*/g)) { const s = m[0], n = s.replace(/[^a-zA-Z]/g, '').length, end = s.replace(/[”’"]/g, '').slice(-1); const b = m.index + s.search(/[a-zA-Z0-9]/); at = m.index + s.length; if (inside) { const u = text.slice(0, b); if ((u.match(/“/g) || []).length <= (u.match(/”/g) || []).length) continue; } parts.push({ at: b, n, k: end === '?' ? 'q' : end === '!' ? 'x' : /[.]/.test(end) ? 'f' : 'c' }); }
  line = { who, v, rate, parts, i: 0 };
}
// how far the words have got. Called every frame
export function follow(chars) {
  const L = line; if (!L || !ac || ac.state !== 'running') return; const p = L.parts[L.i]; if (!p || chars < p.at) return; const left = now ? now.until - ac.currentTime : 0; if (left > .06 && chars < p.at + p.n * .55 && left < .5) return; // let him finish, if he nearly has
  if (!clips[L.v[0]]?.b && chars < p.at + p.n * .6) return; // still loading
  L.i++; breathe(L, p, Math.max(.22, p.n / L.rate * 1.25));
}
export function skip() { if (line) line.i = 99; }
function breathe(L, p, want) {
  const [k, rate, loud = 1] = L.v, buf = clips[k]?.b, M = BANK[k]; if (!buf || !M) return; const kind = want < .34 && p.k !== 'q' ? 's' : p.k; let best = null; for (const [i, [at, d]] of M[kind].entries()) { const id = kind + i, off = Math.abs(d / rate - want) + (last.includes(k + id) ? .45 : 0) + Math.random() * .16; if (!best || off < best.off) best = { off, at, d, id }; }
  last.push(k + best.id); if (last.length > 3) last.shift(); const r = rate * Math.min(1.07, Math.max(.95, best.d / rate / want)) * (.985 + Math.random() * .03), t = ac.currentTime, d = Math.min(best.d / r, want + .45), s = ac.createBufferSource(), g = ac.createGain();
  if (now) { const o = now; try { o.g.gain.setTargetAtTime(0, t, .03); o.s.stop(t + .2); } catch { } } s.buffer = buf; s.playbackRate.value = r; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud, t + .02); g.gain.setValueAtTime(loud, t + d - .07); g.gain.linearRampToValueAtTime(0, t + d); s.connect(g).connect(TANNOY.test(L.who) ? thin : wide); s.start(t, best.at + .026, best.d + .05); s.stop(t + d + .02); now = { s, g, until: t + d };
}
