{
const $ = id => document.getElementById(id);
const CULORI = ['#ffd93b', '#ff7a4d', '#83ccff', '#5fdcb4', '#ff9ec4', '#c0a8ff', '#cdea55', '#fff0e8', '#ffab3d', '#3fc3c9', '#ff6f7d', '#8fb0ff'];
const NIVELURI = ['Lejer', 'Normal', 'Zdravăn'];
const DESEN = { bea: 'halba', toti: 'toti', adevar: 'gura', curaj: 'boier', duel: 'castraveti', lege: 'sul', virus: 'virus', joc: 'zaruri', ceas: 'ceas',
  bomba: 'bomba', cartof: 'cartof', sticla: 'sticla-lat', degete: 'deget', picant: 'ardei', apa: 'apa', propria: 'boier' };
const PONDERE = { clasic: 3, jocuri: 4, propria: 2 }; // restul pachetelor: 2
const MAX_JUCATORI = 12, APA_LA = 15, CHEIE = 'paharnicul';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const multitouch = navigator.maxTouchPoints > 1;

/* ---------- Unelte ---------- */
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const wait = ms => new Promise(r => setTimeout(r, ms));
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs) k.startsWith('on') ? e.addEventListener(k.slice(2), attrs[k]) : e.setAttribute(k, attrs[k]);
  e.append(...kids.flat().filter(k => k != null && k !== ''));
  return e;
}
function icon(id, cls = '') {
  const t = document.createElement('template');
  t.innerHTML = `<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true"><use href="#s-${id}"/></svg>`;
  return t.content.firstChild;
}
function line(d) {
  const t = document.createElement('template');
  t.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  return t.content.firstChild;
}
const cap = (p, i) => {
  const e = h('div', { class: 'cap', style: `--c:${p.c}` }, icon('cap'), h('b', {}, (p.n.trim()[0] || String(i + 1)).toUpperCase()));
  e.firstChild.setAttribute('viewBox', '0 0 100 100');
  return e;
};
const anim = (el, frames, ms, easing = 'cubic-bezier(.2,.9,.25,1)') =>
  el.animate(frames, { duration: calm ? 1 : ms, easing, fill: 'both' }).finished.catch(() => {});

/* ---------- Stare, ținută minte în telefon ---------- */
const nou = () => ({ v: 1, players: [0, 1, 2, 3].map(i => ({ n: '', c: CULORI[i] })), packs: { clasic: true, jocuri: true, adevar: true, curaj: true, haos: true, picant: false }, lvl: 1, rot: true, snd: true, own: [], game: null });
let S = nou();
function load(d) {
  if (!d?.players) try { d = JSON.parse(localStorage.getItem(CHEIE)); } catch {}
  if (d?.v === 1) S = { ...S, ...d };
}
function save() {
  if (S.game) S.game.ts = Date.now();
  try { localStorage.setItem(CHEIE, JSON.stringify(S)); } catch {}
}

/* ---------- Sunet ---------- */
let ac;
function audio() {
  if (!S.snd) return null;
  try {
    if (!ac) { if (navigator.audioSession) navigator.audioSession.type = 'playback'; ac = new (window.AudioContext || window.webkitAudioContext)(); }
    if (ac.state !== 'running') ac.resume();
  } catch { return null; }
  return ac;
}
function ton(f, dur, type = 'sine', vol = .15, la = 0, spre = f) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + la, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(spre, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur);
}
function zgomot(dur, vol, f, spre) {
  const a = audio(); if (!a) return;
  const b = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = a.createBufferSource(), q = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime;
  s.buffer = b; q.type = 'lowpass'; q.frequency.setValueAtTime(f, t); q.frequency.exponentialRampToValueAtTime(spre, t + dur); g.gain.value = vol;
  s.connect(q).connect(g).connect(a.destination); s.start();
}
const sunet = {
  carte: () => zgomot(.12, .25, 5000, 900),
  tic: () => ton(1100, .05, 'square', .07),
  ding: () => { ton(784, .25, 'triangle', .2); ton(1175, .45, 'triangle', .2, .11); },
  gata: () => ton(520, .09, 'triangle', .14, 0, 780),
  gresit: () => ton(190, .5, 'sawtooth', .14, 0, 90),
  bum: () => { zgomot(1.3, .9, 2600, 60); ton(120, .9, 'sine', .5, 0, 34); },
  glug: () => ton(260 + rnd(160), .05, 'sine', .12, 0, 520)
};
const vibra = p => { try { navigator.vibrate?.(p); } catch {} };

/* ---------- Pagina de început ---------- */
function renderHome() {
  $('players').replaceChildren(...S.players.map((p, i) => h('li', {},
    cap(p, i),
    h('input', { id: 'p' + i, maxlength: 12, placeholder: 'Jucător ' + (i + 1), autocomplete: 'off', autocapitalize: 'words', enterkeyhint: 'next', 'aria-label': 'Numele jucătorului ' + (i + 1), value: p.n,
      oninput: e => { p.n = e.target.value; e.target.closest('li').querySelector('.cap b').textContent = (p.n.trim()[0] || String(i + 1)).toUpperCase(); $('err').textContent = ''; save(); },
      onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); $('p' + (i + 1)) ? $('p' + (i + 1)).focus() : addPlayer(); } } }),
    h('button', { type: 'button', class: 'ico', 'aria-label': 'Mută mai sus', ...(i ? {} : { disabled: '' }), onclick: () => { const c = cur(); [S.players[i - 1], S.players[i]] = [p, S.players[i - 1]]; keep(c); renderHome(); } }, line('M12 19V5M6 11l6-6 6 6')),
    h('button', { type: 'button', class: 'ico', 'aria-label': 'Scoate jucătorul', ...(S.players.length > 2 ? {} : { disabled: '' }), onclick: () => { const c = cur(); S.players.splice(i, 1); keep(c); renderHome(); } }, line('M6 6l12 12M18 6L6 18')))));
  $('add').hidden = S.players.length >= MAX_JUCATORI;
  $('packs').replaceChildren(...PACHETE.map(k => h('button', { type: 'button', class: 'k-' + k.tip, 'aria-pressed': !!S.packs[k.id],
    onclick: e => { S.packs[k.id] = !S.packs[k.id]; e.currentTarget.setAttribute('aria-pressed', S.packs[k.id]); $('err').textContent = ''; save(); sunet.gata(); } },
    icon(DESEN[k.tip], 'art'), h('b', {}, k.nume), h('span', {}, k.despre), tick())));
  $('levels').replaceChildren(...NIVELURI.map((n, i) => h('button', { type: 'button', role: 'radio', 'aria-checked': S.lvl === i, onclick: () => { S.lvl = i; save(); renderHome(); } }, n)));
  $('opt-rot').checked = S.rot; $('opt-snd').checked = S.snd;
  $('own').replaceChildren(...S.own.map((t, i) => h('li', {}, t, h('button', { type: 'button', class: 'ico', style: 'flex:none', 'aria-label': 'Șterge cartea', onclick: () => { S.own.splice(i, 1); save(); renderHome(); } }, line('M6 6l12 12M18 6L6 18')))));
  $('start').textContent = S.game ? 'Înapoi la masă' : 'Împarte cărțile';
  $('reset').hidden = !S.game;
  save();
}
const tick = () => { const s = line('M5 13l5 5L20 7'); s.setAttribute('class', 'tick'); return s; };
const cur = () => S.game && S.players[S.game.turn];
const keep = c => { if (S.game) S.game.turn = Math.max(0, S.players.indexOf(c)); };
function addPlayer() {
  if (S.players.length >= MAX_JUCATORI) return;
  S.players.push({ n: '', c: CULORI.find(c => !S.players.some(p => p.c === c)) || CULORI[0] });
  renderHome(); $('p' + (S.players.length - 1)).focus();
}
$('add').onclick = addPlayer;
$('opt-rot').onchange = e => { S.rot = e.target.checked; save(); };
$('opt-snd').onchange = e => { S.snd = e.target.checked; save(); sunet.ding(); };
$('own-form').onsubmit = e => { e.preventDefault(); const t = $('own-text').value.trim(); if (!t) return; S.own.push(t); $('own-text').value = ''; renderHome(); };
$('reset').onclick = () => { S.game = null; renderHome(); };
$('start').onclick = () => {
  const c = cur(), named = S.players.filter(p => p.n.trim());
  if (named.length < 2) { $('err').textContent = 'Scrie cel puțin două nume.'; $('p' + S.players.findIndex(p => !p.n.trim()))?.focus(); return; }
  if (!PACHETE.some(k => S.packs[k.id]) && !S.own.length) { $('err').textContent = 'Alege cel puțin un pachet de cărți.'; return; }
  S.players = named; S.players.forEach(p => p.n = p.n.trim());
  if (S.game) keep(c); else S.game = { turn: 0, played: 0, used: [], recent: [], laws: [], open: null, last: null, lastT: '', lastX: '' };
  sunet.carte(); save(); goTable();
};

/* ---------- Masa ---------- */
const felt = $('felt'), n = () => S.players.length;
let slots = [], busy = false, whoRot = null, R = 0;
const faceOf = i => { const a = i * 360 / n(); return a < 45 || a > 315 ? 0 : a <= 135 ? 90 : a < 225 ? 180 : 270; };
const face = i => S.rot ? faceOf(i) : 0;
const seatPos = i => {
  const t = (90 + i * 360 / n()) * Math.PI / 180, W = felt.clientWidth, H = felt.clientHeight;
  const q = v => Math.abs(v) < 1e-6 ? 0 : Math.sign(v) * Math.abs(v) ** .42;
  return [W / 2 + (W / 2 - 40) * q(Math.cos(t)), H / 2 + (H / 2 - 42) * q(Math.sin(t))];
};
// Pune un dreptunghi în mijlocul mesei, întors spre un jucător
function rotBox(el, deg, maxW, maxH, pad = 14, extra = '') {
  const W = felt.clientWidth, H = felt.clientHeight, side = deg % 180 !== 0;
  const w = Math.min((side ? H : W) - 2 * pad, maxW), ht = Math.min((side ? W : H) - 2 * pad, maxH);
  Object.assign(el.style, { width: w + 'px', height: ht + 'px', left: (W - w) / 2 + 'px', top: (H - ht) / 2 + 'px', transform: `rotate(${deg}deg) ${extra}` });
}
function goTable() {
  $('home').hidden = true; $('table').hidden = false; document.body.classList.add('play'); scrollTo(0, 0);
  whoRot = null; wake(); layout(); deal();
  if (S.game.open) showCard(null);
}
function goHome() { $('table').hidden = true; $('home').hidden = false; document.body.classList.remove('play'); renderHome(); }

function layout() {
  if ($('table').hidden) return;
  const W = felt.clientWidth, H = felt.clientHeight, faces = S.players.map((_, i) => faceOf(i));
  $('seats').replaceChildren(...S.players.map((p, i) => {
    const [x, y] = seatPos(i);
    return h('div', { class: 'seat' + (i === S.game.turn ? ' on' : ''), style: `left:${x}px;top:${y}px;--f:${faceOf(i)}deg` }, h('div', {}, cap(p, i), h('span', {}, p.n)));
  }));
  const mx = faces.some(f => f % 180) ? 86 : 20, my = n() > 8 ? 100 : 88, w = W - 2 * mx, ht = H - 2 * my, tall = ht >= w;
  // 12 cărți în două blocuri, cu suportul de pahar între ele
  const g = 10, A = tall ? w : ht, B = tall ? ht : w;
  const mid = Math.max(112, Math.min(176, A - 100, B * .32));
  let cw, ch;
  if (tall) { cw = Math.min((A - 2 * g) / 3, 124, ((B - mid - 4 * g) / 4) / 1.42); ch = cw * 1.42; }
  else { ch = Math.min((A - 2 * g) / 3, 176, ((B - mid - 4 * g) / 4) * 1.42); cw = ch / 1.42; }
  const el = $('spread'); el.replaceChildren(); slots = [];
  for (let i = 0; i < 12; i++) {
    const a = i % 3 - 1, k = Math.floor(i / 3), s = k < 2 ? -1 : 1, d = (k === 0 || k === 3) ? 1.5 : .5;
    const lung = tall ? ch : cw, off = s * (mid / 2 + g + d * lung + (d > 1 ? g : 0));
    const x = W / 2 + (tall ? a * (cw + g) : off), y = H / 2 + (tall ? off : a * (ch + g));
    const j = ((i * 37) % 9 - 4) * .9;
    const b = h('button', { type: 'button', class: 'slot', 'aria-label': 'Cartea ' + (i + 1), style: `width:${cw}px;height:${ch}px;left:${x - cw / 2}px;top:${y - ch / 2}px;--j:${j}deg`, onclick: () => tap(i) }, back());
    slots.push({ b, x, y, j, cw }); el.append(b);
  }
  R = mid;
  Object.assign($('coaster').style, { width: mid + 'px', height: mid + 'px', left: (W - mid) / 2 + 'px', top: (H - mid) / 2 + 'px' });
  const o = Math.min(mid / 2 + 27, A / 2 - 23);
  [['b-menu', -1], ['b-laws', 1]].forEach(([id, s]) => Object.assign($(id).style, { left: W / 2 - 23 + (tall ? s * o : 0) + 'px', top: H / 2 - 23 + (tall ? 0 : s * o) + 'px' }));
  turnUI();
  if (S.game.open && !$('open').hidden) placeCard();
}
const back = () => h('div', { class: 'back' }, icon('boier'));
function turnUI() {
  const i = S.game.turn, f = face(i), b = $('who').querySelector('b');
  b.textContent = S.players[i].n;
  b.style.fontSize = Math.min(34, (R - 26) / (S.players[i].n.length * .56)) + 'px';
  b.nextSibling.style.fontSize = R < 130 ? '13px' : '';
  whoRot = whoRot == null ? f : whoRot + (((f - whoRot) % 360) + 360) % 360;
  $('who').style.transform = `rotate(${whoRot}deg)`;
  [...$('seats').children].forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.remove('pick'); });
  $('n-laws').hidden = !S.game.laws.length; $('n-laws').textContent = S.game.laws.length;
}
function deal() { // cărțile zboară la locul lor
  slots.forEach((s, i) => s.b.animate([{ transform: `translate(${felt.clientWidth / 2 - s.x}px,${felt.clientHeight / 2 - s.y}px) rotate(200deg) scale(.4)`, opacity: 0 }, { transform: `rotate(${s.j}deg)`, opacity: 1 }], { duration: calm ? 1 : 420, delay: calm ? 0 : i * 35, easing: 'cubic-bezier(.2,1.1,.4,1)', fill: 'backwards' }));
}

/* ---------- Tragerea cărții ---------- */
const byId = id => id === 'apa' ? CARTEA_APEI : typeof id === 'number' ? CARTI[id] : { p: 'propria', tip: 'propria', t: 'Cartea casei', d: id.slice(2) };
function draw() {
  const G = S.game;
  if (G.played && G.played % APA_LA === 0 && !G.apa) { G.apa = true; return { id: 'apa', v: {} }; }
  if (G.played % APA_LA) G.apa = false;
  const ok = c => (c.min || 2) <= n() && (c.joc !== 'degete' || multitouch) && (!c.amnistie || G.laws.length) && (!c.ture || (G.laws.length < 4 && !G.laws.some(l => l.t === c.t)));
  const all = [...CARTI.map((c, id) => ({ id, c })).filter(x => S.packs[x.c.p]), ...S.own.map(t => ({ id: 'p:' + t, c: byId('p:' + t) }))].filter(x => ok(x.c));
  const groups = {};
  all.forEach(x => (groups[x.c.p] ??= []).push(x));
  const recent = G.recent ??= [], obosit = p => groups[p].every(x => recent.includes(x.id)); // pachete mici: nu repeta prea des
  const bun = Object.keys(groups).filter(p => !obosit(p));
  const bag = (bun.length ? bun : Object.keys(groups)).flatMap(p => Array(PONDERE[p] || 2).fill(p));
  let list = groups[pick(bag)];
  let fresh = list.filter(x => !G.used.includes(x.id));
  if (!fresh.length) { const ids = list.map(x => x.id); G.used = G.used.filter(u => !ids.includes(u)); fresh = list.filter(x => !recent.includes(x.id)); if (!fresh.length) fresh = list; }
  const other = fresh.filter(x => x.c.t !== G.lastT); if (other.length) fresh = other;
  if (fresh[0].c.p === 'jocuri') { const tip = pick([...new Set(fresh.map(x => x.c.tip))]); fresh = fresh.filter(x => x.c.tip === tip); }
  const { id, c } = pick(fresh);
  G.used.push(id); recent.push(id); recent.splice(0, recent.length - 25); G.lastT = c.t;
  const me = G.turn, rest = S.players.filter((_, i) => i !== me).map(p => p.n);
  const notLast = rest.filter(x => x !== G.lastX), x = pick(notLast.length ? notLast : rest); G.lastX = x;
  return { id, v: { x, y: pick(rest.filter(r => r !== x).concat(rest.length < 2 ? x : [])), st: S.players[(me + 1) % n()].n, dr: S.players[(me - 1 + n()) % n()].n } };
}
const guri = k => { const m = S.lvl === 0 ? Math.ceil(k / 2) : S.lvl === 2 ? k + 1 : k; return m === 1 ? 'o gură' : m + ' guri'; };
function rich(text, v = {}) {
  return text.split(/(\{\w+\}|\[nume\])/).filter(Boolean).map(s => {
    const k = s === '[nume]' ? 'x' : s.match(/^\{(\w+)\}$/)?.[1];
    return !k ? s.replace(/(\p{L})-(?=\p{L})/gu, '$1-\u2060') : h('b' /* „spus-o” rămâne pe un rând */, {}, /^\d$/.test(k) ? guri(+k) : v[k] ?? '');
  });
}

/* ---------- Cartea deschisă ---------- */
let clock = 0;
function tap(i) {
  if (busy) return;
  S.game.open = { ...draw(), slot: i }; save(); sunet.carte(); showCard(slots[i]);
}
function front(c, v, act) {
  const f = h('div', { class: 'front k-' + c.tip }, h('div', { class: 'in' },
    h('div', { class: 'art' }, icon(DESEN[c.tip])),
    h('div', { class: 'txt' }, h('h2', {}, c.t), h('p', {}, rich(c.d, v)), c.ture ? h('small', {}, c.ture === 1 ? 'Ține o tură' : `Ține ${c.ture} ture`) : null),
    h('div', { class: 'act' }, act)));
  return f;
}
function fit(root) {
  root.querySelectorAll('.txt').forEach(t => {
    let s = Math.min(30, Math.max(19, root.clientWidth / 13.5));
    do t.style.setProperty('--fs', s + 'px'); while ((t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1) && (s -= 1) > 13);
  });
}
const btn = (cls, text, onclick) => h('button', { type: 'button', class: cls, onclick }, text);
const cardBox = (el, deg = face(S.game.turn)) => rotBox(el, deg, deg % 180 ? 620 : 430, 640);
function placeCard() { cardBox($('open')); fit($('open')); }
async function showCard(from, last) {
  const G = S.game, o = last || G.open, c = byId(o.id), el = $('open');
  if (!c) { G.open = null; return; }
  busy = true; clearInterval(clock);
  const go = btn('go', last ? 'Închide' : c.joc ? 'Pornește' : c.sec ? `Pornește ${c.sec} s` : 'Gata', () => {
    if (busy) return;
    if (last) return hideCard();
    if (c.joc) return play(c, o.v);
    if (c.sec && !go.dataset.on) { go.dataset.on = 1; go.textContent = 'Gata'; return countdown(el.querySelector('.art'), c.sec); }
    finish();
  });
  const alt = last || o.id === 'apa' ? null : btn('alt', 'Altă carte', () => { if (busy) return; S.game.open = { ...draw(), slot: o.slot }; save(); sunet.carte(); showCard(null); });
  el.replaceChildren(h('div', { class: 'flip' }, front(c, o.v, [go, alt]), back()));
  el.hidden = false; placeCard();
  const deg = face(G.turn), W = felt.clientWidth, H = felt.clientHeight, x = from ? from.x : W / 2, y = from ? from.y : H / 2, fl = $('flood');
  fl.className = 'k-' + c.tip; fl.getAnimations().forEach(a => a.cancel());
  anim(fl, from ? [{ opacity: 1, clipPath: `circle(0px at ${x + 80}px ${y + 80}px)` }, { opacity: 1, clipPath: `circle(${W + H}px at ${x + 80}px ${y + 80}px)` }] : [{ opacity: 1 }, { opacity: 1 }], 560, 'ease-out');
  if (from) from.b.style.visibility = 'hidden';
  const flip = el.firstChild;
  const zbor = from ? anim(el, [{ transform: `translate(${x - W / 2}px,${y - H / 2}px) rotate(${from.j}deg) scale(${from.cw / el.clientWidth})` }, { transform: `translate(0px,0px) rotate(${deg}deg) scale(1)` }], 560) : 0;
  await Promise.all([zbor, anim(flip, [{ transform: 'rotateY(180deg)' }, { transform: 'rotateY(0deg)' }], from ? 560 : 380)]);
  // fără 3D după animație: butoanele se ating sigur pe iOS
  flip.getAnimations().forEach(a => a.cancel()); el.getAnimations().forEach(a => a.cancel()); flip.lastChild.remove(); flip.style.transformStyle = 'flat';
  busy = false;
}
function countdown(art, sec) {
  let s = sec; const c = h('div', { class: 'count', 'aria-live': 'off' }, String(s));
  art.style.containerType = 'size'; art.replaceChildren(c); sunet.tic();
  clearInterval(clock);
  clock = setInterval(() => {
    c.textContent = --s;
    if (s <= 0) { clearInterval(clock); c.classList.add('zero'); sunet.gresit(); vibra(400); } else if (s <= 5) sunet.tic();
  }, 1000);
}
async function hideCard() {
  busy = true; clearInterval(clock); stopStage();
  const el = $('open').hidden ? $('stage') : $('open'), fl = $('flood'), t = el.style.transform || 'none';
  const base = t === 'none' ? '' : t;
  await Promise.all([anim(el, [{ transform: `${base} translateY(0px)`, opacity: 1 }, { transform: `${base} translateY(120px) scale(.7)`, opacity: 0 }], 260, 'ease-in'), anim(fl, [{ opacity: 1 }, { opacity: 0 }], 300, 'ease-out')]);
  for (const x of [$('open'), $('stage')]) { x.hidden = true; x.replaceChildren(); x.getAnimations().forEach(a => a.cancel()); }
  felt.classList.remove('seats-up');
  slots.forEach((s, i) => { if (s.b.style.visibility) { s.b.style.visibility = ''; s.b.animate([{ transform: 'scale(0) rotate(90deg)' }, { transform: `rotate(${s.j}deg)` }], { duration: calm ? 1 : 300, easing: 'cubic-bezier(.3,1.5,.5,1)' }); } });
  busy = false;
}
function finish() {
  if (busy) return;
  const G = S.game, o = G.open, c = byId(o.id), jos = [];
  sunet.gata();
  if (c.amnistie) G.laws = [];
  G.laws = G.laws.filter(l => --l.left > 0 || !jos.push(l.t));
  if (c.ture) G.laws.push({ t: c.t, d: c.d, v: o.v, de: S.players[G.turn].n, left: c.ture * n() });
  G.last = { id: o.id, v: o.v }; G.open = null; G.played++; G.turn = (G.turn + 1) % n();
  save();
  hideCard().then(() => { turnUI(); if (jos.length) toast((jos.length > 1 ? 'S-au terminat: ' : 'S-a terminat: ') + jos.join(', ')); });
}
let toastT;
function toast(text) {
  const t = $('toast'); t.replaceChildren(h('p', {}, text)); t.hidden = false;
  rotBox(t, face(S.game.turn), 330, 70, 14, `translateY(${R / 2 + 46}px)`);
  clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2800);
}

/* ---------- Mini-jocuri ---------- */
let timers = [], live = 0;
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
function stopStage() { timers.forEach(clearTimeout); timers = []; live++; }
function play(c, v) {
  stopStage(); clearInterval(clock);
  $('open').hidden = true; $('open').replaceChildren();
  const st = $('stage'); st.hidden = false; st.replaceChildren(); st.removeAttribute('style');
  ({ bomba, cartof, sticla, reflex: duel, halba: duel, degete })[c.joc](st, c, v);
}
const giata = delay => { const b = btn('go', 'Gata', () => finish()); if (delay) { b.disabled = true; setTimeout(() => b.disabled = false, delay); } return b; };

function fitil(total, onTick, onEnd) { // ticăie tot mai repede până la capăt
  const t0 = performance.now(), id = live;
  (function pas() {
    if (id !== live) return;
    const rest = 1 - (performance.now() - t0) / total;
    if (rest <= 0) return onEnd();
    sunet.tic(); onTick(rest); later(pas, Math.min(170 + 760 * rest, rest * total + 20));
  })();
}
function bum(box, titlu, text, v) {
  sunet.bum(); vibra([200, 60, 500]);
  box.classList.remove('shake', 'fast'); box.classList.add('boom');
  box.querySelector('h2').textContent = titlu; box.querySelector('p').replaceChildren(...rich(text, v));
  box.querySelector('.act').replaceChildren(giata(900)); fit(box.parentNode);
  if (!calm) box.animate([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 350, easing: 'cubic-bezier(.3,1.8,.5,1)' });
}
function bomba(st, c, v) {
  cardBox(st);
  const box = front({ tip: 'bomba', t: c.tema, d: 'Pe rând, spre stânga. Fără repetiții!' }, v, btn('alt', 'Oprește', () => finish()));
  box.classList.add('full', 'shake'); st.append(box); fit(st);
  fitil(12000 + Math.random() * (9000 + n() * 3500), r => box.classList.toggle('fast', r < .3), () => bum(box, 'BUM!', c.final, v));
}
function cartof(st, c, v) {
  rotBox(st, 0, 430, 700); // se ține în mână, deci stă drept
  let pile = []; const next = () => (pile.length || (pile = [...CARTOF].sort(() => Math.random() - .5)), pile.pop());
  const box = front({ tip: 'cartof', t: next(), d: 'Fă repede și dă telefonul în stânga.' }, v, btn('go', 'Dă mai departe', () => {
    box.querySelector('h2').textContent = next(); fit(st); sunet.gata();
    if (!calm) box.animate([{ transform: 'translateX(-30px) rotate(-3deg)' }, { transform: 'none' }], { duration: 220, easing: 'ease-out' });
  }));
  box.classList.add('full', 'shake'); st.append(box); fit(st);
  fitil(22000 + Math.random() * 28000, r => box.classList.toggle('fast', r < .25), () => bum(box, 'S-a fript!', c.final, v));
}
function pan(st, deg, kids, w = 310, ht = 216) { const p = h('div', { class: 'pan' }, kids); rotBox(p, deg, w, ht); st.append(p); p.animate([{ opacity: 0 }, { opacity: 1 }], 180); return p; }

function sticla(st, c, v) {
  st.style.inset = 0; felt.classList.add('seats-up');
  const W = felt.clientWidth, H = felt.clientHeight, me = S.game.turn, L = Math.max(170, Math.min(Math.min(W, H) - 160, 340)), w = L * 80 / 260;
  const b = h('div', { id: 'bottle' }), start = face(me) + 38, hint = h('div', { class: 'hint', style: 'place-content:end center' }, h('p', {}, 'Apasă pe sticlă'));
  rotBox(hint, face(me), 260, Math.min(L + 90, (face(me) % 180 ? W : H) - 150));
  const but = btn('', '', spin); but.setAttribute('aria-label', 'Învârte sticla'); but.append(icon('sticla')); but.firstChild.setAttribute('viewBox', '0 0 80 260');
  Object.assign(but.style, { width: w + 'px', height: L + 'px', left: -w / 2 + 'px', top: -L / 2 + 'px' });
  b.append(but); b.style.transform = `rotate(${start}deg)`; st.append(b, hint);
  let spun = false;
  async function spin() {
    if (spun) return; spun = true; hint.remove();
    const id = live, t = pick(S.players.map((_, i) => i).filter(i => i !== me)), [x, y] = seatPos(t);
    const la = Math.atan2(y - H / 2, x - W / 2) * 180 / Math.PI + 90, end = start + 360 * (4 + rnd(3)) + (((la - start) % 360) + 360) % 360;
    let d = 60; (function rr() { if (id !== live || d > 420) return; sunet.tic(); later(rr, d *= 1.11); })();
    await anim(b, [{ transform: `rotate(${start}deg)` }, { transform: `rotate(${end}deg)` }], 4300, 'cubic-bezier(.12,.72,.14,1)');
    if (id !== live) return;
    sunet.ding(); vibra(200); $('seats').children[t].classList.add('pick');
    v.x = S.players[t].n; await wait(calm ? 0 : 900); if (id !== live) return;
    // panoul îl citește cine a tras cartea („tu” e tot el)
    pan(st, face(me), [h('p', {}, rich(c.final, v)), h('div', { class: 'act' }, giata())]);
  }
}
function duel(st, c, v) {
  rotBox(st, face(S.game.turn), 9999, 9999, 6);
  const eu = S.players[S.game.turn].n, bea = c.d.match(/\{(\d)\}/)[1], race = c.joc === 'halba', TINTA = 40;
  const half = (nume, txt) => h('button', { type: 'button', class: 'half' }, race ? h('span', { class: 'beer' }) : null, h('div', {}, h('h3', {}, nume), h('p', {}, txt)));
  const txt = race ? 'Apasă repede ca să umpli halba' : 'Lovește când se face galben', H2 = [half(v.x, txt), half(eu, txt)];
  const say = (k, a, b) => { H2[k].querySelector('h3').textContent = a; H2[k].querySelector('p').replaceChildren(...rich(b)); };
  let stare = 'gata?', taps = [0, 0];
  const go = btn('go', 'Start', start), box = h('div', { class: 'duel' }, H2, go); st.append(box);
  function end(win, prea) {
    stare = 'final'; stopStage(); H2.forEach(x => x.classList.remove('now'));
    H2[win].classList.add('win'); H2[1 - win].classList.add('lose');
    say(win, 'Ai câștigat!', prea ? 'S-a grăbit singur ecranul celălalt.' : 'Respect.'); say(1 - win, prea ? 'Prea devreme!' : 'Ai pierdut!', `Bei {${bea}}.`);
    sunet.ding(); vibra(200); later(() => box.append(giata()), 700);
  }
  function start() {
    go.remove(); audio();
    if (!race) {
      stare = 'asteapta'; [0, 1].forEach(k => say(k, 'Așteaptă…', 'Nu încă'));
      later(() => { stare = 'acum'; H2.forEach(x => x.classList.add('now')); [0, 1].forEach(k => say(k, 'ACUM!', 'Lovește!')); ton(990, .15, 'square', .12); }, 1700 + Math.random() * 4500);
    } else {
      let s = 3; stare = 'numara';
      (function cnt() { if (!s) { stare = 'toarna'; [0, 1].forEach(k => say(k, 'Toarnă!', 'Apasă, apasă, apasă')); ton(990, .2, 'square', .12); return; } [0, 1].forEach(k => say(k, String(s), 'Pregătește degetul')); sunet.tic(); s--; later(cnt, 750); })();
    }
  }
  H2.forEach((x, k) => x.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (stare === 'asteapta') { sunet.gresit(); end(1 - k, true); }
    else if (stare === 'acum') end(k);
    else if (stare === 'toarna') {
      taps[k]++; sunet.glug(); x.querySelector('.beer').style.height = Math.min(100, taps[k] / TINTA * 100) + '%';
      if (taps[k] >= TINTA) end(k);
    }
  }));
}
function degete(st, c, v) {
  st.style.inset = 0;
  const F = h('div', { id: 'fingers' }), hint = h('div', { class: 'hint' }, h('h3', {}, 'Puneți degetele'), h('p', {}, 'Țineți-le pe ecran, cel mult 5'), btn('ghost', 'Renunță', () => finish()));
  hint.lastChild.style.pointerEvents = 'auto'; rotBox(hint, face(S.game.turn), 320, 260); st.append(F, hint);
  const on = new Map(); let done = false, t;
  const again = () => { clearTimeout(t); if (!done && on.size > 1) { t = setTimeout(choose, 2600); timers.push(t); } };
  const move = (d, e) => { const r = F.getBoundingClientRect(); d.style.left = e.clientX - r.left + 'px'; d.style.top = e.clientY - r.top + 'px'; };
  F.addEventListener('pointerdown', e => {
    if (done) return; const used = [...on.values()].map(d => d.dataset.c), col = CULORI.find(x => !used.includes(x)), d = h('div', { class: 'dot', 'data-c': col, style: 'background:' + col });
    move(d, e); on.set(e.pointerId, d); F.append(d); sunet.gata(); hint.style.opacity = .25; again();
  });
  F.addEventListener('pointermove', e => { const d = on.get(e.pointerId); if (d && !done) move(d, e); });
  ['pointerup', 'pointercancel'].forEach(k => addEventListener(k, off)); 
  function off(e) { if (!st.contains(F)) return ['pointerup', 'pointercancel'].forEach(k => removeEventListener(k, off)); if (done || !on.has(e.pointerId)) return; on.get(e.pointerId).remove(); on.delete(e.pointerId); if (!on.size) hint.style.opacity = 1; again(); }
  function choose() {
    done = true; const d = pick([...on.values()]); on.forEach(x => x.classList.add(x === d ? 'sel' : 'out')); hint.remove(); sunet.ding(); vibra(300);
    later(() => { // panoul stă în jumătatea liberă, ca să se vadă degetul ales
      const p = pan(st, face(S.game.turn), [h('p', {}, rich(c.final, v)), h('div', { class: 'act' }, giata())]), H = felt.clientHeight;
      p.style.transform = `translateY(${(parseFloat(d.style.top) < H / 2 ? 1 : -1) * H * .2}px) ${p.style.transform}`;
    }, 1500);
  }
}

/* ---------- Legile de pe masă ---------- */
function sheet() {
  const G = S.game, s = $('sheet'), close = () => { s.hidden = true; s.replaceChildren(); };
  const box = h('div', { role: 'dialog', 'aria-label': 'Legi în vigoare' }, h('h2', {}, 'Legi pe masă'),
    h('ul', {}, G.laws.length ? G.laws.map(l => { const t = Math.ceil(l.left / n()); return h('li', {}, h('div', {}, h('strong', {}, l.t), rich(l.d, l.v), h('small', {}, `Trasă de ${l.de}, încă ${t === 1 ? 'o tură' : t + ' ture'}`)),
      h('button', { type: 'button', class: 'ico', 'aria-label': 'Scoate legea', onclick: () => { G.laws = G.laws.filter(x => x !== l); save(); turnUI(); sheet(); } }, line('M6 6l12 12M18 6L6 18'))); }) : h('p', {}, 'Nicio lege acum. Vin ele, cu pachetul „Legi și viruși”.')),
    h('div', { class: 'act' }, G.last ? btn('alt', 'Ultima carte', () => { close(); showCard(null, G.last); }) : null, btn('go', 'Închide', close)));
  s.replaceChildren(box); s.hidden = false; cardBox(box);
  s.onclick = e => { if (e.target === s) close(); };
}
$('b-laws').onclick = () => { if (!busy) sheet(); };
$('b-menu').onclick = () => { if (!busy) goHome(); };

/* ---------- Telefonul ---------- */
let lock;
async function wake() { try { if (!$('table').hidden && document.visibilityState === 'visible') lock = await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('visibilitychange', wake);
for (const g of ['gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(g, e => { if (!$('table').hidden) e.preventDefault(); }, { passive: false });
let rz; new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(layout, 80); }).observe(felt);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

/* ---------- Pornire ---------- */
{ // marginea zimțată a capacelor
  let d = ''; const k = 21, P = (r, a) => `${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`;
  for (let i = 0; i < k; i++) { const a = i / k * 2 * Math.PI, s = Math.PI / k; d += (i ? 'L' : 'M') + P(44, a - s * .5) + 'Q' + P(52, a + s * .5) + ' ' + P(44, a + s * 1.5 - .02); }
  $('cap-teeth').setAttribute('d', d + 'Z'); $('cap-teeth').setAttribute('fill', 'currentColor');
}
function boot(d) {
  load(d);
  if (S.game && S.players.length > 1 && Date.now() - S.game.ts < 6 * 36e5) goTable(); else renderHome();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
