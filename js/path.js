// What he has said to people, the whole way through. 'c' is a comfort that hid something true. 'h' is the true thing, said to somebody who could have been told the other.
// Being kind doesn't count, and neither does praying for anybody. It only counts if there was something he knew, and he covered it up.
const KEY = 'gotf-fan-said', FORCE = 'gotf-fan-path';
export const MARKS = {
  kids: { 'God is watching over you.': 'c', 'I don’t know what’s going to happen.': 'h', 'I’m frightened.': 'h' }, school: { 'No. There isn’t.': 'h' }, nan: { 'God will look after you.': 'c', 'You can’t stay up here.': 'h' },
  josie: { 'It was in the water.': 'h', 'It was on a door, downstairs.': 'h' }, walter: { 'You couldn’t have known.': 'c', 'You mustn’t blame yourself.': 'c' }, suit: { 'I’m sure it wasn’t your fault.': 'c', 'That was wrong.': 'h', 'Then it’s in the wrong place, and you could move it.': 'h' },
  nurse: { 'You did everything you could.': 'c', 'I’ve got the key to the stairs.': 'h' }, fiddle: { 'It isn’t keeping them here.': 'h', 'Don’t look.': 'c' }, joan: { 'I know how you feel.': 'c' },
  old1: { 'I killed a man.': 'h' }, lad2: { 'No, they wouldn’t.': 'c', 'I don’t know.': 'h' }, matt2: { 'I feel perfectly all right.': 'c', 'I keep waiting to be sorry.': 'h' },
  asklad: { 'No. It isn’t true.': 'h', 'Yes. It’s true.': 'c' }, askden: { 'No. It isn’t true.': 'h', 'Yes. It’s true.': 'c' },
  guns1: { 'It’s guns, Norman.': 'h', 'It’s nails.': 'c' }, jacob7: { 'I put the numbers on the doors.': 'h' }, barth7: { 'It was beautiful.': 'c' },
};
const HEAVY = { asklad: 2, askden: 2, guns1: 2 }; // the ones that did the most harm, or would have
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } }, write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
let mine = null, forced = ''; const all = () => mine ||= read(KEY, {}); try { forced = localStorage.getItem(FORCE) || ''; } catch { }
export const said = id => all()[id] || null; // { k: 'c' | 'h', t: what he said }
export function note(id, t) { const k = MARKS[id]?.[t]; if (!k) return; all()[id] = { k, t }; write(KEY, mine); }
export const forget = () => { mine = {}; try { localStorage.removeItem(KEY); } catch { } };
export function weigh() { let c = 0, h = 0; const a = all(); for (const id in a) if (a[id].k === 'c') c += HEAVY[id] || 1; else h += HEAVY[id] || 1; return { c, h }; }
// 'c', 'h', or 's' for somebody who's been both. It has to be clear which, or it's both
export const played = () => { const { c, h } = weigh(); return c >= h + 2 ? 'c' : h >= c + 2 ? 'h' : 's'; };
export const path = () => forced || played(), force = v => { if (v === undefined) return forced; forced = v; try { v ? localStorage.setItem(FORCE, v) : localStorage.removeItem(FORCE); } catch { } return v; };
