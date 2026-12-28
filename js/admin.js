// A panel for checking things without playing up to them. Who sees it is decided by ADMIN in main.js.
const $ = id => document.getElementById(id);
export function admin({ places, jump, solve, S, open, close }) {
  const box = $('admin'), el = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e; };
  const shut = () => { box.hidden = true; };
  const flip = (name, key) => { const b = el('button', name + ': off'); b.setAttribute('aria-pressed', false); b.onclick = () => { S[key] = !S[key]; b.setAttribute('aria-pressed', S[key]); b.textContent = `${name}: ${S[key] ? 'on' : 'off'}`; }; return b; };
  const back = el('button', 'Back', 'main'), fix = el('button', 'Solve this puzzle'), tools = el('div', '', 'grid'); back.onclick = () => { shut(); close(); }; fix.onclick = () => { shut(); solve(); };
  tools.append(flip('Can’t die', 'god'), flip('Double speed', 'fast')); box.append(el('h2', 'Admin'), back, fix, tools);
  for (const [name, list] of places) { const g = el('div', '', 'grid'); for (const [t, to] of list) { const b = el('button', t); b.onclick = () => { shut(); jump(to); }; g.append(b); } box.append(el('h3', name), g); }
  for (const id of ['adminB', 'adminT']) { $(id).hidden = false; $(id).onclick = () => { fix.hidden = !open(); box.hidden = false; box.scrollTop = 0; back.focus(); }; }
}
