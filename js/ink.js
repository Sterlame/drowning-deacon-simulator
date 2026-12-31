// His handwriting. He wrote on every wall, between them and over them, and most of it nobody was ever meant to read:
// it is the Latin that any priest knows by heart, gone round and round. The font is Homemade Apple, by Font Diner (Apache 2.0).
import * as T from '../vendor/three.min.js';

const RUN = ['noli timere', 'sanctus sanctus sanctus', 'quis audit me', 'dies irae dies illa', 'libera me', 'ne avertas faciem tuam', 'usquequo domine', 'non sum dignus', 'de profundis clamavi', 'et lux perpetua', 'noli timere noli timere', 'quid me vis facere', 'transeat a me', 'non dormiam', 'mitte alium', 'aquae multae', 'vox domini super aquas', 'miserere', 'mitte alium mitte alium'];
let face = null; export const loadHand = () => face ||= new FontFace('Hand', 'url(fonts/hand.woff2)').load().then(f => { document.fonts.add(f); return true; }).catch(() => false);
const dice = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'; g.textBaseline = 'alphabetic'; return [c, g]; };
const texture = (c, wrap) => { const t = new T.CanvasTexture(c); t.colorSpace = T.NoColorSpace; t.wrapS = t.wrapT = wrap ? T.RepeatWrapping : T.ClampToEdgeWrapping; t.anisotropy = 4; return t; };
// a line of it, with the hand shaking. Returns where it got to
function write(g, R, text, x, y, size, colour, shake = .05) { g.fillStyle = colour; for (const ch of text) { g.save(); g.translate(x, y + (R() - .5) * size * shake * 2); g.rotate((R() - .5) * shake); g.font = `${size * (1 + (R() - .5) * shake * 1.4)}px Hand, cursive`; g.fillText(ch, 0, 0); g.restore(); g.font = `${size}px Hand, cursive`; x += g.measureText(ch).width * .985; } return x; }
function drip(g, R, x, y, l, colour) { g.strokeStyle = colour; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { g.lineWidth = 3.4 * (1 - i / 7); g.beginPath(); g.moveTo(x, y + l * i / 6); g.lineTo(x + (R() - .5) * 2, y + l * (i + 1) / 6); g.stroke(); } g.beginPath(); g.fillStyle = colour; g.arc(x, y + l, 2.6, 0, 7); g.fill(); }

// the small writing, that goes all the way round and joins up with itself
export function scrawl() { const W = 1024, H = 512, [c, g] = canvas(W, H), R = dice(77); let n = 0; for (let y = 18; y < H + 10; y += 21 + R() * 9) { const s = 15 + R() * 9, col = R() < .22 ? '#ff0000' : '#a00000'; let x = -R() * 200; while (x < W) { const q = RUN[(n += 1 + (R() * 5 | 0)) % RUN.length]; const e = write(g, R, q, x, y, s, col, .04); if (e > W) write(g, R, q, x - W, y, s, col, .04); x = e + s * (.5 + R() * 1.6); } } return texture(c, 1); }

// one stretch of wall at a time, as he comes to it. Red is what can be read; green is what is underneath; blue is written harder than the rest
export function panel() {
  const [c, g] = canvas(1024, 1024), t = texture(c); let n = 0;
  return { t, draw(text, o = {}) {
    const R = dice(911 + n++ * 131); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); g.globalCompositeOperation = 'lighter';
    if (o.over) { for (let y = 40; y < 1020; y += 34) { let x = -R() * 120; while (x < 1024) x = write(g, R, o.over, x, y + R() * 8, 34 + R() * 10, R() < .16 ? '#0000ff' : '#00b000', .1) + 14; } }
    else for (let y = 34; y < 1020; y += 30 + R() * 12) { let x = -R() * 260; const s = 20 + R() * 16; while (x < 1024) { const hid = o.whisper && !o.list && R() < .04; x = write(g, R, hid ? o.whisper.toLowerCase() : RUN[R() * RUN.length | 0], x, y, s, hid ? '#00ff00' : R() < .3 ? '#00a000' : '#006000', .06) + s; } }
    if (o.list) { let y = 512 - o.list.length * 64 + 34; o.list.forEach((w, i) => { const last = i === o.list.length - 1, s = last ? 118 : 82, x = 512 - (g.font = `${s}px Hand, cursive`, g.measureText(w).width) / 2 + (R() - .5) * 60; g.globalCompositeOperation = 'source-over'; g.globalAlpha = .75; g.fillStyle = '#000'; g.fillRect(x - 20, y - s * .8, g.measureText(w).width + 40, s * 1.15); g.globalAlpha = 1; g.globalCompositeOperation = 'lighter'; const e = write(g, R, w, x, y, s, last ? '#ff00ff' : '#d00000', .05); if (last) for (let k = 0; k < 4; k++) drip(g, R, x + (e - x) * (.12 + R() * .8), y + 4, 50 + R() * 190, '#ff00ff'); y += last ? 150 : 118; if (i === o.list.length - 2) y += 26; }); }
    else if (text) { let size = text.length > 120 ? 56 : text.length > 70 ? 66 : text.length > 30 ? 80 : 150; g.font = `${size}px Hand, cursive`; const rows = []; let row = ''; for (const w of text.split(' ')) { const q = row ? row + ' ' + w : w; if (g.measureText(q).width > 730 && row) { rows.push(row); row = w; } else row = q; } rows.push(row); const lh = size * 1.42; let y = 512 - rows.length * lh / 2 + size * .8;
      g.globalCompositeOperation = 'source-over'; for (const [i, w] of rows.entries()) { const L = g.measureText(w).width; g.globalAlpha = .7; g.fillStyle = '#000'; g.fillRect(512 - L / 2 - 26, y + i * lh - size * .85, L + 52, lh * .96); } g.globalAlpha = 1; g.globalCompositeOperation = 'lighter';
      rows.forEach((w, i) => { const x = 512 - g.measureText(w).width / 2 + (R() - .5) * 34; const e = write(g, R, w, x, y, size, '#ff0000', .035); if (R() < .6) drip(g, R, x + (e - x) * R(), y + 4, 30 + R() * 110, '#ff0000'); g.font = `${size}px Hand, cursive`; y += lh; }); }
    t.needsUpdate = true; } };
}
// what the clock says, in words, the way that somebody would write it down
const N = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'], M = [...N.slice(0), 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', ...['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'].map(x => 'twenty-' + x)];
export function clock(d = new Date()) { const h = d.getHours() % 12, m = d.getMinutes(), mins = k => k === 15 ? 'quarter' : k === 5 || k === 10 || k === 20 ? M[k] : k === 25 ? 'twenty-five' : M[k] + (k === 1 ? ' minute' : ' minutes'); return m === 0 ? N[h] + ' o’clock' : m === 30 ? 'half past ' + N[h] : m < 30 ? mins(m) + ' past ' + N[h] : mins(60 - m) + ' to ' + N[(h + 1) % 12]; }
